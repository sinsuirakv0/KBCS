use super::{FEEDS, FRESH, SCHEMA, Snapshot, iso, merge_feeds, revision_ok};
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use serde_json::{Value, json};
use std::{
    collections::BTreeMap,
    fs::{self, File, OpenOptions},
    io::{Read, Write},
    path::{Path, PathBuf},
    sync::{
        Arc, Mutex,
        atomic::{AtomicU64, Ordering},
    },
    time::{Duration, Instant},
};
use time::OffsetDateTime;

const DATA_REPO: &str = "sinsuirakv0/KBC-rakv0-event";
const COOLDOWN: Duration = Duration::from_secs(5 * 60);
const MAX_CACHE: u64 = 6 * 1024 * 1024;
const SOURCES: [(&str, usize); 10] = [
    ("gatya.json", 512 * 1024),
    ("sale.json", 2 * 1024 * 1024),
    ("item.json", 512 * 1024),
    ("stage_type.csv", 16 * 1024),
    ("sale_name.csv", 256 * 1024),
    ("Mission_Name.csv", 512 * 1024),
    ("gatya_name.csv", 256 * 1024),
    ("gatya_n_name.csv", 128 * 1024),
    ("gatya_e_name.csv", 128 * 1024),
    ("item_name.csv", 256 * 1024),
];
static NEXT_TEMP: AtomicU64 = AtomicU64::new(0);
type Loader = dyn Fn(Option<&Snapshot>, i64) -> Result<Snapshot> + Send + Sync;

#[derive(Deserialize)]
struct GitObject {
    sha: String,
    #[serde(rename = "type")]
    object_type: String,
}
#[derive(Deserialize)]
struct GitRef {
    #[serde(rename = "ref")]
    reference: String,
    object: GitObject,
}

fn bounded(mut input: impl Read, max: u64) -> Result<Vec<u8>> {
    let mut bytes = Vec::new();
    input.by_ref().take(max + 1).read_to_end(&mut bytes)?;
    ensure!(
        bytes.len() as u64 <= max,
        "イベントデータ容量が上限を超えています"
    );
    Ok(bytes)
}

fn fetch(path: &str, accepts: &str, max: usize, deadline: Instant) -> Result<Vec<u8>> {
    let left = deadline.saturating_duration_since(Instant::now());
    ensure!(!left.is_zero(), "イベント取得が時間切れです");
    let config = ureq::Agent::config_builder()
        .max_redirects(0)
        .timeout_global(Some(left.min(Duration::from_secs(7))))
        .timeout_connect(Some(left.min(Duration::from_secs(4))))
        .build();
    let agent: ureq::Agent = config.into();
    // Callers form paths from a constant repository, validated Git SHA and the fixed list.
    // No cookies, tokens, redirects or attacker-selected endpoints.
    let mut response = agent
        .get(path)
        .header("User-Agent", "KBCS-JP-Event-Schedule/1")
        .header("Accept", accepts)
        .header("Cache-Control", "no-cache")
        .call()?;
    ensure!(
        response.status().as_u16() == 200,
        "イベント配布のHTTP状態が不正です"
    );
    if let Some(len) = response.headers().get("content-length") {
        ensure!(
            len.to_str()?.parse::<usize>()? <= max,
            "イベントデータ容量が上限を超えています"
        );
    }
    let mime = response
        .headers()
        .get("content-type")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("")
        .split(';')
        .next()
        .unwrap_or("")
        .trim();
    ensure!(
        matches!(
            mime,
            "application/json" | "application/vnd.github+json" | "text/plain" | "text/csv"
        ),
        "イベント配布の応答形式が不正です"
    );
    bounded(response.body_mut().as_reader(), max as u64)
}

fn read_official(previous: Option<&Snapshot>, now: i64) -> Result<Snapshot> {
    let deadline = Instant::now() + Duration::from_secs(15);
    let GitRef { reference, object } = serde_json::from_slice(&fetch(
        &format!("https://api.github.com/repos/{DATA_REPO}/git/ref/heads/main"),
        "application/vnd.github+json",
        8192,
        deadline,
    )?)?;
    ensure!(
        reference == "refs/heads/main"
            && object.object_type == "commit"
            && revision_ok(&object.sha),
        "イベント配布のGitリビジョンが不正です"
    );
    if previous.is_some_and(|p| {
        p.categories.len() == FEEDS.len()
            && p.categories.values().all(|state| {
                state.revision == object.sha && state.labels_complete && state.includes_details()
            })
    }) {
        return merge_feeds(&BTreeMap::new(), object.sha, now, previous);
    }
    let root = format!(
        "https://raw.githubusercontent.com/{DATA_REPO}/{}/data",
        object.sha
    );
    let files = std::thread::scope(|scope| {
        let mut workers = Vec::new();
        for lane in 0..4 {
            let root = &root;
            workers.push(scope.spawn(move || {
                let mut result = Vec::new();
                for (name, limit) in SOURCES.iter().skip(lane).step_by(4) {
                    let url = format!("{root}/{name}");
                    let required = matches!(
                        *name,
                        "gatya.json" | "sale.json" | "item.json" | "stage_type.csv"
                    );
                    let until = if required {
                        deadline
                    } else {
                        deadline.min(Instant::now() + Duration::from_secs(3))
                    };
                    // Missing core data is isolated to just its own category below.
                    if let Ok(bytes) = fetch(
                        &url,
                        "text/plain, application/json, text/csv",
                        *limit,
                        until,
                    ) {
                        result.push((*name, bytes));
                    }
                }
                Ok::<_, anyhow::Error>(result)
            }));
        }
        let mut files = BTreeMap::new();
        for worker in workers {
            let ready = worker
                .join()
                .map_err(|_| anyhow::anyhow!("イベント取得ワーカーの失敗"))??;
            files.extend(ready);
        }
        Ok::<_, anyhow::Error>(files)
    })?;
    merge_feeds(&files, object.sha, now, previous)
}

#[derive(Default)]
struct State {
    snapshot: Option<Arc<Snapshot>>,
    last_attempt: Option<Instant>,
    refreshing: bool,
    failed: bool,
}

pub struct Events {
    file: PathBuf,
    state: Mutex<State>,
    loader: Arc<Loader>,
}

impl Events {
    pub fn new(root: &Path) -> Self {
        Self::with_loader(root, Arc::new(read_official))
    }

    fn with_loader(root: &Path, loader: Arc<Loader>) -> Self {
        let file = root.join("event-schedule").join("jp-v1.json");
        let snapshot = read_cache(&file).ok().map(Arc::new);
        Self {
            file,
            state: Mutex::new(State {
                snapshot,
                ..State::default()
            }),
            loader,
        }
    }

    pub fn view(self: &Arc<Self>, region: &str, force: bool) -> Value {
        if region != "jp" {
            return unavailable(region, iso(now()), false, "region_not_supported");
        }
        let checked_at = now();
        let (attempt, blocking) = {
            let mut state = self.state.lock().unwrap_or_else(|err| err.into_inner());
            let due = force
                || state.snapshot.as_ref().is_none_or(|s| {
                    s.categories.len() != FEEDS.len()
                        || s.categories
                            .values()
                            .any(|category| category.status(checked_at, false) != "ready")
                });
            let attempt = due
                && !state.refreshing
                && state
                    .last_attempt
                    .is_none_or(|since| since.elapsed() >= COOLDOWN);
            if attempt {
                state.refreshing = true;
                state.last_attempt = Some(Instant::now());
            }
            (attempt, force || state.snapshot.is_none())
        };
        if attempt && blocking {
            self.refresh(checked_at, force);
        } else if attempt {
            let events = self.clone();
            if std::thread::Builder::new()
                .name("kbcs-jp-events".into())
                .spawn(move || events.refresh(checked_at, false))
                .is_err()
            {
                let mut state = self.state.lock().unwrap_or_else(|err| err.into_inner());
                state.refreshing = false;
                state.failed = state.snapshot.is_none();
            }
        }
        self.peek(now())
    }

    fn refresh(&self, now: i64, force: bool) {
        let previous = self
            .state
            .lock()
            .unwrap_or_else(|e| e.into_inner())
            .snapshot
            .clone();
        let result = (|| {
            let s = (self.loader)(previous.as_deref(), now)?;
            s.validate()?;
            persist(&self.file, &s)?;
            Ok::<_, anyhow::Error>(s)
        })();
        let mut state = self.state.lock().unwrap_or_else(|err| err.into_inner());
        state.refreshing = false;
        match result {
            Ok(s) => {
                state.snapshot = Some(Arc::new(s));
                state.failed = false;
            }
            Err(error) => {
                eprintln!("イベントスケジュールを更新できませんでした: {error:#}");
                // A failed background recheck for one expired category must
                // not downgrade another category whose own check is still fresh.
                state.failed = force
                    || previous.as_ref().is_none_or(|snapshot| {
                        snapshot
                            .categories
                            .values()
                            .all(|category| category.status(now, false) != "ready")
                    });
            }
        }
    }

    fn peek(&self, now: i64) -> Value {
        let (snapshot, refreshing, failed) = {
            let state = self.state.lock().unwrap_or_else(|err| err.into_inner());
            (state.snapshot.clone(), state.refreshing, state.failed)
        };
        let Some(snapshot) = snapshot else {
            return unavailable(
                "jp",
                iso(now),
                refreshing,
                if failed {
                    "source_unavailable"
                } else {
                    "no_snapshot"
                },
            );
        };
        let stale = failed || snapshot.fetched_at > now || now - snapshot.fetched_at >= FRESH;
        snapshot.view(
            now,
            if stale { "stale" } else { "ready" },
            refreshing,
            if failed {
                Some("source_unavailable")
            } else if stale {
                Some("expired")
            } else {
                None
            },
        )
    }
}
fn now() -> i64 {
    OffsetDateTime::now_utc().unix_timestamp()
}
fn unavailable(region: &str, evaluated_at: String, refreshing: bool, reason: &str) -> Value {
    json!({"schemaVersion":SCHEMA,"region":region,"status":"unavailable","refreshing":refreshing,
        "reason":reason,"evaluatedAt":evaluated_at,"fetchedAt":null,"sourceRevision":null,
        "sourceUpdatedAt":{},"labelsComplete":false,
        "categories":FEEDS.into_iter().map(|kind|(kind,super::category_view(None,0,false))).collect::<BTreeMap<_,_>>(),"entries":[]})
}
fn read_cache(path: &Path) -> Result<Snapshot> {
    let buffer = bounded(File::open(path)?, MAX_CACHE)?;
    let mut snapshot: Snapshot = serde_json::from_slice(&buffer)?;
    // Also accept a complete cache written by the initial isolated v1 build.
    if snapshot.categories.is_empty() && snapshot.updated_at.len() == FEEDS.len() {
        snapshot.categories = snapshot
            .updated_at
            .iter()
            .map(|(kind, updated_at)| {
                (
                    kind.clone(),
                    super::FeedState {
                        revision: snapshot.revision.clone(),
                        fetched_at: snapshot.fetched_at,
                        updated_at: *updated_at,
                        labels_complete: snapshot.labels_complete,
                        detail_revision: 0,
                        failed: false,
                    },
                )
            })
            .collect();
    }
    snapshot.validate()?;
    Ok(snapshot)
}
pub(super) fn persist(path: &Path, snapshot: &Snapshot) -> Result<()> {
    let bytes = serde_json::to_vec(snapshot)?;
    ensure!(
        bytes.len() as u64 <= MAX_CACHE,
        "イベントキャッシュの容量上限"
    );
    let parent = path.parent().context("イベントキャッシュ保存先なし")?;
    fs::create_dir_all(parent)?;
    // Independent of the simulator's fetch/database locks; recheck a winner
    // in another instance before the atomic replacement.
    let _gate = crate::releases::lock(&parent.join("jp-v1.lock"))?;
    if let Ok(previous) = read_cache(path) {
        ensure!(
            snapshot.fetched_at >= previous.fetched_at
                && previous.updated_at.iter().all(|(kind, prior)| snapshot
                    .updated_at
                    .get(kind)
                    .is_some_and(|value| value >= prior)),
            "同時に保存された新しいイベントキャッシュを維持します"
        );
    }
    let temp = parent.join(format!(
        ".jp-{}-{}.tmp",
        std::process::id(),
        NEXT_TEMP.fetch_add(1, Ordering::Relaxed)
    ));
    let mut file = OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&temp)?;
    let result = (|| {
        file.write_all(&bytes)?;
        file.sync_all()?;
        drop(file);
        // A single replacement, never delete the old file on a failed rename.
        fs::rename(&temp, path)?;
        Ok(())
    })();
    if result.is_err() {
        let _ = fs::remove_file(&temp);
    }
    result
}

#[cfg(test)]
pub(super) fn fixture_files(root: &Path) -> Result<BTreeMap<&'static str, Vec<u8>>> {
    SOURCES
        .iter()
        .map(|(name, limit)| Ok((*name, bounded(File::open(root.join(name))?, *limit as u64)?)))
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::event_schedule::{normalize, tests::fixtures, timestamp};
    use std::sync::atomic::{AtomicUsize, Ordering as AtomicOrdering};

    struct Folder(PathBuf);
    impl Folder {
        fn new() -> Self {
            let root = std::env::temp_dir().join(format!(
                "kbcs-jp-event-test-{}-{}",
                std::process::id(),
                NEXT_TEMP.fetch_add(1, Ordering::Relaxed)
            ));
            fs::create_dir(&root).unwrap();
            Self(root)
        }
    }
    impl Drop for Folder {
        fn drop(&mut self) {
            let _ = fs::remove_dir_all(&self.0);
        }
    }

    #[test]
    fn failing_refresh_keeps_disk_and_stale_memory_and_rate_limits() {
        let root = Folder::new();
        let file = root.0.join("event-schedule/jp-v1.json");
        let time = timestamp("20261215", "2100").unwrap();
        let baseline = normalize(&fixtures(), "a".repeat(40), time).unwrap();
        persist(&file, &baseline).unwrap();
        let bytes = fs::read(&file).unwrap();
        let calls = Arc::new(AtomicUsize::new(0));
        let current = calls.clone();
        let source = Arc::new(move |_: Option<&Snapshot>, _: i64| -> Result<Snapshot> {
            current.fetch_add(1, AtomicOrdering::SeqCst);
            anyhow::bail!("simulated invalid source")
        });
        let manager = Arc::new(Events::with_loader(&root.0, source));
        let status = manager.view("jp", true);
        assert_eq!(status["status"], "stale");
        assert_eq!(status["reason"], "source_unavailable");
        assert!(!status["entries"].as_array().unwrap().is_empty());
        assert_eq!(manager.view("jp", true)["status"], "stale");
        assert_eq!(calls.load(AtomicOrdering::SeqCst), 1);
        assert_eq!(fs::read(&file).unwrap(), bytes);
        assert_eq!(read_cache(&file).unwrap().revision, baseline.revision);
    }

    #[test]
    fn failed_background_retry_does_not_invalidate_fresh_categories() {
        let root = Folder::new();
        let file = root.0.join("event-schedule/jp-v1.json");
        let instant = timestamp("20261215", "2123").unwrap();
        let previous = normalize(&fixtures(), "a".repeat(40), instant - 1800).unwrap();
        let mut inputs = fixtures();
        inputs.remove("gatya.json");
        let partial = merge_feeds(&inputs, "b".repeat(40), instant, Some(&previous)).unwrap();
        persist(&file, &partial).unwrap();
        let loader = Arc::new(|_: Option<&Snapshot>, _: i64| -> Result<Snapshot> {
            anyhow::bail!("simulated failed background ref request")
        });
        let manager = Events::with_loader(&root.0, loader);
        manager.refresh(instant, false);
        let output = manager.peek(instant);
        assert_eq!(output["status"], "stale");
        assert_eq!(output["categories"]["gacha"]["status"], "stale");
        assert_eq!(output["categories"]["stage"]["status"], "ready");
        assert_eq!(output["categories"]["item"]["status"], "ready");
        assert_eq!(
            read_cache(&file).unwrap().categories["stage"].fetched_at,
            instant
        );
    }

    #[test]
    fn corrupted_cache_and_unavailable_region_are_not_empty_success() {
        let root = Folder::new();
        let file = root.0.join("event-schedule/jp-v1.json");
        fs::create_dir_all(file.parent().unwrap()).unwrap();
        fs::write(&file, b"{ not json }").unwrap();
        let loader = Arc::new(|_: Option<&Snapshot>, _: i64| -> Result<Snapshot> {
            anyhow::bail!("simulated missing source")
        });
        let manager = Arc::new(Events::with_loader(&root.0, loader));
        assert_eq!(manager.view("kr", true)["reason"], "region_not_supported");
        let state = manager.view("jp", true);
        assert_eq!(state["status"], "unavailable");
        assert!(state["fetchedAt"].is_null());
        assert_eq!(fs::read(&file).unwrap(), b"{ not json }");
    }

    #[test]
    fn disk_rollback_never_replaces_newer_verified_cache() {
        let root = Folder::new();
        let file = root.0.join("event-schedule/jp-v1.json");
        let time = timestamp("20261215", "2100").unwrap();
        let newer = normalize(&fixtures(), "a".repeat(40), time).unwrap();
        persist(&file, &newer).unwrap();
        let mut older = newer.clone();
        older.revision = "b".repeat(40);
        older.fetched_at -= 1;
        assert!(persist(&file, &older).is_err());
        assert_eq!(read_cache(&file).unwrap().revision, "a".repeat(40));
    }

    #[test]
    fn rejects_oversized_stream_before_deserializing() {
        assert_eq!(bounded(b"hello".as_slice(), 5).unwrap(), b"hello");
        assert!(bounded(b"hello".as_slice(), 4).is_err());
    }
}
