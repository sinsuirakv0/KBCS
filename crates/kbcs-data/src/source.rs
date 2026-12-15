use crate::releases::{
    Reporter,
    progress::{Meter, Phase},
};
use anyhow::{Context, Result, bail, ensure};
use serde::{Deserialize, Serialize, de::DeserializeOwned};
use sha2::{Digest, Sha256};
use std::{
    collections::BTreeMap,
    path::{Component, Path, PathBuf},
    process::Command,
    sync::{
        Mutex,
        atomic::{AtomicBool, AtomicUsize, Ordering},
    },
    time::Duration,
};

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct Header {
    pub schema_version: u32,
    pub dataset_id: String,
    pub build_id: String,
    pub source_region: String,
    pub version_code: u64,
    pub version_name: String,
}

#[derive(Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Current {
    #[serde(flatten)]
    pub header: Header,
    pub storage_version: Option<u32>,
    pub generated_path: String,
    pub manifest_sha256: String,
    pub status: String,
}

#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Descriptor {
    #[serde(default)]
    pub path: String,
    pub sha256: String,
    pub size: u64,
    #[serde(default)]
    pub source_kind: String,
}

#[derive(Deserialize)]
pub struct Manifest {
    pub header: Header,
    pub artifacts: BTreeMap<String, Descriptor>,
    pub inputs: BTreeMap<String, Descriptor>,
}

#[derive(Deserialize)]
pub struct AssetIndex {
    pub header: Header,
    pub files: BTreeMap<String, Descriptor>,
}

#[derive(Deserialize)]
pub struct CharacterIndex {
    pub header: Header,
    pub units: Vec<Character>,
}

#[derive(Deserialize)]
pub struct Character {
    #[serde(default)]
    pub kind: Option<String>,
    pub id: String,
    pub forms: Vec<CharacterForm>,
    #[serde(default)]
    pub aliases: Vec<String>,
}

#[derive(Deserialize)]
pub struct CharacterForm {
    pub name: String,
    pub description: String,
}

pub fn hash(bytes: &[u8]) -> String {
    format!("{:x}", Sha256::digest(bytes))
}

pub fn parse_json<T: DeserializeOwned>(bytes: &[u8]) -> Result<T> {
    Ok(serde_json::from_slice(
        bytes.strip_prefix(&[0xef, 0xbb, 0xbf]).unwrap_or(bytes),
    )?)
}

pub fn safe_path(value: &str) -> Result<&str> {
    ensure!(
        !value.is_empty()
            && !value.contains(['\\', ':', '\0', '?', '#', '%'])
            && value
                .split('/')
                .all(|part| !part.is_empty() && part != "." && part != "..")
            && Path::new(value)
                .components()
                .all(|part| matches!(part, Component::Normal(_))),
        "不正な相対パス: {value}"
    );
    Ok(value)
}

pub fn verify(bytes: &[u8], expected: &Descriptor) -> Result<()> {
    ensure!(
        bytes.len() as u64 == expected.size && hash(bytes) == expected.sha256,
        "サイズ/SHA-256不一致: {}",
        expected.path
    );
    Ok(())
}

enum Location {
    Local(PathBuf),
    Remote(String),
}

// 取得元と配布版管理の有無を返す。同じタグの手動原本は配布版で置き換えない。
pub fn snapshot_origin(root: &Path, metadata: &BTreeMap<String, String>) -> Result<(String, bool)> {
    let origin = metadata.get("origin").context("原本の取得元なし")?;
    ensure!(!origin.is_empty(), "原本の取得元なし");
    let Some(tag) = metadata.get("release_tag") else {
        return Ok((origin.clone(), false));
    };
    safe_path(tag)?;
    ensure!(!tag.contains('/'), "不正なリリース識別子");
    let suffix = Path::new("assets/releases").join(tag);
    // 旧DBの取得元URLと、別OSから移設した配布版のパスにも対応する。
    if !origin.starts_with("https://") && !Path::new(&origin.replace('\\', "/")).ends_with(&suffix)
    {
        return Ok((origin.clone(), false));
    }
    let current = root.join(suffix);
    if !current.is_dir() && (origin.starts_with("https://") || Path::new(origin).is_dir()) {
        return Ok((origin.clone(), true));
    }
    Ok((
        current
            .to_str()
            .context("原本保存先の文字コード不正")?
            .to_owned(),
        true,
    ))
}

// DBに索引だけ保存した画像も、取り込み時のcommit/SHAへ固定して取得する。
pub fn asset(database: &crate::store::Database, root: &Path, logical: &str) -> Result<Vec<u8>> {
    read_asset(database, root, logical, false)
}

// 画像作成の一式は同一スナップショットのローカル原本に限定。旧リモートDBでも通信しない。
pub fn local_asset_at(
    database: &crate::store::Database,
    root: &Path,
    logical: &str,
    build: &str,
    revision: &str,
) -> Result<Vec<u8>> {
    let metadata = database.metadata()?;
    ensure!(
        !build.is_empty()
            && !revision.is_empty()
            && metadata.get("build_id").is_some_and(|v| v == build)
            && metadata.get("revision").is_some_and(|v| v == revision),
        "統合データが変更されました。素材を読み直してください。"
    );
    read_asset(database, root, logical, true)
}

fn read_asset(
    database: &crate::store::Database,
    root: &Path,
    logical: &str,
    local_only: bool,
) -> Result<Vec<u8>> {
    safe_path(logical)?;
    if let Some((_, _, sha256, bytes)) = database.stored_source(logical)? {
        ensure!(
            !local_only || hash(&bytes) == sha256,
            "保存済み素材のSHA-256不一致"
        );
        return Ok(bytes);
    }
    let descriptor = database
        .connection
        .query_row(
            "SELECT original_path,sha256,size,source_kind FROM asset_reference WHERE path=?",
            [logical],
            |row| {
                Ok(Descriptor {
                    path: row.get(0)?,
                    sha256: row.get(1)?,
                    size: row.get::<_, i64>(2)? as u64,
                    source_kind: row.get(3)?,
                })
            },
        )
        .with_context(|| format!("画像の索引なし: {logical}"))?;
    let metadata = database.metadata()?;
    let (origin, _) = snapshot_origin(root, &metadata)?;
    let revision = metadata.get("revision").context("原本commitなし")?;
    ensure!(
        revision.len() == 40 && revision.bytes().all(|b| b.is_ascii_hexdigit()),
        "不正な原本commit"
    );
    // 移設・欠損時だけ固定SHAのキャッシュへ戻る。存在する原本の破損は隠さない。
    safe_path(&descriptor.path)?;
    ensure!(
        descriptor.sha256.len() == 64 && descriptor.sha256.bytes().all(|v| v.is_ascii_hexdigit()),
        "不正な原本SHA-256"
    );
    if (local_only && origin.starts_with("https://")
        || !origin.starts_with("https://") && !Path::new(&origin).join(&descriptor.path).exists())
        && let Ok(bytes) = std::fs::read(root.join("assets/objects").join(&descriptor.sha256))
        && verify(&bytes, &descriptor).is_ok()
    {
        return Ok(bytes);
    }
    ensure!(
        !local_only || !origin.starts_with("https://"),
        "この素材のローカル原本が見つかりません"
    );
    let location = if let Some(repository) = origin.strip_prefix("https://github.com/") {
        let parts: Vec<_> = repository.trim_end_matches('/').split('/').collect();
        ensure!(
            parts.len() == 2
                && parts.iter().all(|p| !p.is_empty()
                    && p.bytes()
                        .all(|b| b.is_ascii_alphanumeric() || b"-_.".contains(&b))),
            "不正な原本URL"
        );
        Location::Remote(format!(
            "https://raw.githubusercontent.com/{}/{revision}",
            parts.join("/")
        ))
    } else {
        Location::Local(Path::new(&origin).canonicalize()?)
    };
    let source = Source {
        location,
        agent: ureq::Agent::config_builder()
            .timeout_global(Some(Duration::from_secs(60)))
            .build()
            .into(),
        revision: revision.clone(),
        origin,
        cache: Some(root.join("assets")),
        previous: None,
        prefetched: None,
    };
    source.checked_named(&descriptor, logical)
}

const MEMORY_LIMIT: usize = 128 * 1024 * 1024;
#[derive(Default)]
struct MemoryFiles {
    files: BTreeMap<String, Vec<u8>>,
    bytes: usize,
}
fn is_text(path: &str) -> bool {
    matches!(
        path.rsplit('.').next(),
        Some("csv" | "tsv" | "json" | "txt" | "maanim" | "imgcut" | "mamodel")
    )
}

pub struct Source {
    location: Location,
    agent: ureq::Agent,
    pub revision: String,
    pub origin: String,
    cache: Option<PathBuf>,
    previous: Option<Mutex<crate::store::Database>>,
    prefetched: Option<Mutex<MemoryFiles>>,
}

impl Source {
    pub fn open(location: &str) -> Result<Self> {
        Self::open_with_index(location).map(|(source, _)| source)
    }

    // 統合原本の revision とファイル一覧は同じ release.json から一度に読む。
    fn open_with_index(location: &str) -> Result<(Self, Option<crate::releases::Installed>)> {
        let config = ureq::Agent::config_builder()
            .timeout_global(Some(Duration::from_secs(60)))
            .build();
        let agent: ureq::Agent = config.into();
        if location.starts_with("https://github.com/") {
            let path = location
                .trim_start_matches("https://github.com/")
                .trim_end_matches('/');
            let parts: Vec<_> = path.split('/').collect();
            ensure!(
                parts.len() == 2
                    && parts.iter().all(|part| !part.is_empty()
                        && part
                            .chars()
                            .all(|c| c.is_ascii_alphanumeric() || "-_.".contains(c))),
                "GitHubリポジトリURLを指定してください"
            );
            let bytes = agent
                .get(format!("https://api.github.com/repos/{path}/commits/HEAD"))
                .header("User-Agent", "KBCS")
                .call()?
                .body_mut()
                .read_to_vec()?;
            let value: serde_json::Value = parse_json(&bytes)?;
            let revision = value["sha"].as_str().context("commit SHAなし")?.to_owned();
            ensure!(
                revision.len() == 40 && revision.chars().all(|c| c.is_ascii_hexdigit()),
                "不正なcommit SHA"
            );
            Ok((
                Self {
                    location: Location::Remote(format!(
                        "https://raw.githubusercontent.com/{path}/{revision}"
                    )),
                    agent,
                    revision,
                    origin: location.into(),
                    cache: None,
                    previous: None,
                    prefetched: None,
                },
                None,
            ))
        } else {
            let root = Path::new(location)
                .canonicalize()
                .context("assetsフォルダを開けません")?;
            if root.join("release.json").is_file() {
                let installed = crate::releases::installed(&root)?;
                return Ok((
                    Self {
                        revision: installed.release.manifest.revision.clone(),
                        origin: root.to_string_lossy().into_owned(),
                        location: Location::Local(root),
                        agent,
                        cache: None,
                        previous: None,
                        prefetched: Some(Mutex::new(MemoryFiles::default())),
                    },
                    Some(installed),
                ));
            }
            let git = |args: &[&str]| -> Result<String> {
                let output = Command::new("git")
                    .arg("-C")
                    .arg(&root)
                    .args(args)
                    .output()?;
                ensure!(output.status.success(), "Git情報の取得に失敗");
                Ok(String::from_utf8(output.stdout)?.trim().to_owned())
            };
            ensure!(
                git(&["status", "--porcelain", "--untracked-files=no"])?.is_empty(),
                "assetsに未コミット変更があります。確定した原本を指定してください"
            );
            let revision = git(&["rev-parse", "HEAD"])?;
            Ok((
                Self {
                    location: Location::Local(root),
                    agent,
                    revision,
                    origin: location.into(),
                    cache: None,
                    previous: None,
                    prefetched: None,
                },
                None,
            ))
        }
    }

    pub fn open_cached(location: &str, root: &Path, region: &str) -> Result<Self> {
        Self::open(location)?.with_cache(root, region)
    }

    fn with_cache(mut self, root: &Path, region: &str) -> Result<Self> {
        let cache = root.join("assets");
        std::fs::create_dir_all(cache.join("objects"))?;
        self.cache = Some(cache);
        self.previous = crate::store::Database::open(root, region)
            .ok()
            .map(Mutex::new);
        Ok(self)
    }

    fn save_cache(&self, path: &Path, bytes: &[u8]) -> Result<()> {
        static NEXT: AtomicUsize = AtomicUsize::new(0);
        std::fs::create_dir_all(path.parent().context("キャッシュ保存先なし")?)?;
        let temporary = path.with_extension(format!(
            "{}-{}.tmp",
            std::process::id(),
            NEXT.fetch_add(1, Ordering::Relaxed)
        ));
        let result = (|| -> Result<()> {
            std::fs::write(&temporary, bytes)?;
            // キャッシュは検証してから使う。電源断で不完全でも次回取り直せる。
            std::fs::rename(&temporary, path)?;
            Ok(())
        })();
        if result.is_err() {
            let _ = std::fs::remove_file(&temporary);
        }
        result
    }

    pub fn read(&self, name: &str) -> Result<Vec<u8>> {
        safe_path(name)?;
        let path = self
            .cache
            .as_ref()
            .filter(|_| matches!(self.location, Location::Remote(_)))
            .map(|root| {
                root.join("repositories")
                    .join(hash(self.origin.as_bytes()))
                    .join(&self.revision)
                    .join(name)
            });
        if let Some(path) = &path
            && let Ok(bytes) = std::fs::read(path)
        {
            return Ok(bytes);
        }
        let bytes = self.read_original(name)?;
        if let Some(path) = path {
            self.save_cache(&path, &bytes)?;
        }
        Ok(bytes)
    }

    fn read_original(&self, name: &str) -> Result<Vec<u8>> {
        safe_path(name)?;
        match &self.location {
            Location::Local(root) => {
                let path = root
                    .join(name)
                    .canonicalize()
                    .with_context(|| format!("元ファイルなし: {name}"))?;
                ensure!(path.starts_with(root), "assets外への参照");
                Ok(std::fs::read(path)?)
            }
            Location::Remote(base) => Ok(self
                .agent
                .get(format!("{base}/{name}"))
                .call()
                .with_context(|| format!("取得失敗: {name}"))?
                .body_mut()
                .with_config()
                .limit(64 * 1024 * 1024)
                .read_to_vec()
                .with_context(|| format!("原本の受信失敗: {name}"))?),
        }
    }

    pub fn checked(&self, descriptor: &Descriptor) -> Result<Vec<u8>> {
        self.checked_named(descriptor, &descriptor.path)
    }

    pub fn checked_named(&self, descriptor: &Descriptor, logical: &str) -> Result<Vec<u8>> {
        ensure!(
            descriptor.sha256.len() == 64
                && descriptor.sha256.bytes().all(|b| b.is_ascii_hexdigit()),
            "不正な原本SHA-256"
        );
        safe_path(&descriptor.path)?;
        safe_path(logical)?;
        if let Some(memory) = &self.prefetched {
            let memory = memory
                .lock()
                .map_err(|_| anyhow::anyhow!("原本準備のロック失敗"))?;
            if let Some(bytes) = memory.files.get(&descriptor.sha256) {
                ensure!(
                    bytes.len() as u64 == descriptor.size,
                    "サイズ/SHA-256不一致: {}",
                    descriptor.path
                );
                return Ok(bytes.clone());
            }
        }
        let path = self
            .cache
            .as_ref()
            .map(|root| root.join("objects").join(&descriptor.sha256));
        let remote = matches!(self.location, Location::Remote(_));
        // ローカルの開発用原本は毎回検証し、変更をキャッシュで隠さない。
        if remote {
            if let Some(path) = &path
                && let Ok(bytes) = std::fs::read(path)
                && verify(&bytes, descriptor).is_ok()
            {
                return Ok(bytes);
            }
            if let Some(previous) = &self.previous {
                let bytes = previous
                    .lock()
                    .map_err(|_| anyhow::anyhow!("保存済み原本のロック失敗"))?
                    .connection
                    .query_row(
                        "SELECT bytes FROM source_file WHERE path=? AND sha256=?",
                        rusqlite::params![logical, descriptor.sha256],
                        |row| row.get::<_, Vec<u8>>(0),
                    )
                    .ok();
                if let Some(bytes) = bytes.filter(|bytes| verify(bytes, descriptor).is_ok()) {
                    if let Some(path) = &path {
                        self.save_cache(path, &bytes)?;
                    }
                    return Ok(bytes);
                }
            }
        }
        let bytes = self.read_original(&descriptor.path)?;
        verify(&bytes, descriptor)?;
        // 統合ZIPの固定原本だけを共有。開発用Gitの変更検出と画像の逐次照合は維持する。
        if is_text(logical)
            && let Some(memory) = &self.prefetched
        {
            let mut memory = memory
                .lock()
                .map_err(|_| anyhow::anyhow!("原本準備のロック失敗"))?;
            if !memory.files.contains_key(&descriptor.sha256)
                && bytes.len() <= MEMORY_LIMIT - memory.bytes
            {
                memory.bytes += bytes.len();
                memory
                    .files
                    .insert(descriptor.sha256.clone(), bytes.clone());
            }
        }
        if remote && let Some(path) = path {
            self.save_cache(&path, &bytes)?;
        }
        Ok(bytes)
    }

    pub fn prefetch(
        &self,
        dataset: &Dataset,
        paths: &[String],
        progress: &(impl Fn(String) + Sync),
    ) -> Result<()> {
        self.prefetch_with_progress(dataset, paths, progress)
    }

    pub(crate) fn prefetch_with_progress(
        &self,
        dataset: &Dataset,
        paths: &[String],
        progress: &(impl Reporter + Sync),
    ) -> Result<()> {
        self.prefetch_files(&dataset.files, paths, progress, true)
    }

    fn prefetch_files(
        &self,
        files: &BTreeMap<String, Descriptor>,
        paths: &[String],
        progress: &(impl Reporter + Sync),
        announce: bool,
    ) -> Result<()> {
        let paths = if let Some(memory) = &self.prefetched {
            let memory = memory
                .lock()
                .map_err(|_| anyhow::anyhow!("原本準備のロック失敗"))?;
            let mut remaining = MEMORY_LIMIT - memory.bytes;
            paths
                .iter()
                .filter(|path| {
                    let Some(file) = files.get(*path) else {
                        return false;
                    };
                    if !is_text(path)
                        || memory.files.contains_key(&file.sha256)
                        || file.size > remaining as u64
                    {
                        return false;
                    }
                    remaining -= file.size as usize;
                    true
                })
                .collect::<Vec<_>>()
        } else if matches!(self.location, Location::Remote(_)) && self.cache.is_some() {
            paths.iter().collect()
        } else {
            return Ok(());
        };
        let next = AtomicUsize::new(0);
        // 各バッチで実際に選んだ原本だけを数える。転送・検証は並列のまま、
        // 完了数の採番と通知だけを直列にして遅れたworkerで表示を戻さない。
        let meter = Meter::start(progress, Phase::Source, paths.len() as u64);
        let complete = Mutex::new(0usize);
        let failed = AtomicBool::new(false);
        std::thread::scope(|scope| {
            let workers: Vec<_> = (0..8.min(paths.len()))
                .map(|_| {
                    scope.spawn(|| -> Result<()> {
                        loop {
                            if failed.load(Ordering::Relaxed) {
                                break;
                            }
                            let index = next.fetch_add(1, Ordering::Relaxed);
                            let Some(path) = paths.get(index) else {
                                break;
                            };
                            let result = files
                                .get(*path)
                                .context("取得対象が索引にありません")
                                .and_then(|descriptor| self.checked_named(descriptor, path));
                            // 通知ロックを待つ前に、新しい取得の開始を止める。
                            if result.is_err() {
                                failed.store(true, Ordering::Relaxed);
                            }
                            let mut count = complete
                                .lock()
                                .map_err(|_| anyhow::anyhow!("原本準備のロック失敗"))?;
                            if let Err(error) = result {
                                progress.report(None, None);
                                return Err(error);
                            }
                            if failed.load(Ordering::Relaxed) {
                                break;
                            }
                            *count += 1;
                            if count.is_multiple_of(200) || *count == paths.len() {
                                meter.record(
                                    *count as u64,
                                    announce
                                        .then(|| format!("原本を準備: {count}/{}", paths.len())),
                                );
                            } else if *count == 1 || count.is_multiple_of(20) {
                                meter.record(*count as u64, None);
                            }
                        }
                        Ok(())
                    })
                })
                .collect();
            for worker in workers {
                worker
                    .join()
                    .map_err(|_| anyhow::anyhow!("原本取得workerが終了しました"))??;
            }
            Ok(())
        })
    }

    pub fn dataset(&self, region: &str) -> Result<Dataset> {
        ensure!(
            ["jp", "en", "kr", "tw"].contains(&region),
            "未知のリージョン"
        );
        if let Location::Local(root) = &self.location
            && root.join("release.json").is_file()
        {
            return self.integrated_dataset(crate::releases::installed(root)?, region, true);
        }
        let current_bytes = self.read(&format!("metadata/{region}/current.json"))?;
        let current: Current = parse_json(&current_bytes)?;
        let header = &current.header;
        ensure!(
            header.schema_version == 1
                && current.status == "verified"
                && header.source_region == region,
            "current形式/状態不一致"
        );
        safe_path(&header.build_id)?;
        safe_path(&header.dataset_id)?;
        ensure!(
            !header.build_id.contains('/') && !header.dataset_id.contains('/'),
            "不正なデータ識別子"
        );
        // storageVersion=2では配置だけを版コードに切り替え、内容の識別子は保持する。
        let version_code = header.version_code.to_string();
        let (generated, local) = match current.storage_version {
            None | Some(1) => (header.build_id.as_str(), header.dataset_id.as_str()),
            Some(2) if header.version_code > 0 => (version_code.as_str(), version_code.as_str()),
            _ => bail!("未対応の原本配置です"),
        };
        ensure!(
            current.generated_path == format!("generated/{region}/datasets/{generated}"),
            "生成物パス不一致"
        );
        let manifest_path = format!("{}/manifest.json", current.generated_path);
        let manifest_bytes = self.read(&manifest_path)?;
        ensure!(
            hash(&manifest_bytes) == current.manifest_sha256,
            "manifest SHA不一致"
        );
        let manifest: Manifest = parse_json(&manifest_bytes)?;
        ensure!(&manifest.header == header, "manifest版不一致");
        let mut proofs = vec![
            (format!("metadata/{region}/current.json"), current_bytes),
            (manifest_path, manifest_bytes),
        ];
        let mut read_artifact = |name: &str| -> Result<Vec<u8>> {
            let expected = manifest.artifacts.get(name).context("必須索引なし")?;
            let path = format!("{}/{name}", current.generated_path);
            let bytes = self.read(&path)?;
            verify(&bytes, expected)?;
            proofs.push((path, bytes.clone()));
            Ok(bytes)
        };
        let assets: AssetIndex = parse_json(&read_artifact("indexes/assets.json")?)?;
        let characters: CharacterIndex = parse_json(&read_artifact("site/characters.json")?)?;
        ensure!(
            &assets.header == header && &characters.header == header,
            "索引の版不一致"
        );
        let prefixes = [
            format!("{region}/Local/{local}/"),
            format!("{region}/server/"),
            format!("overrides/{region}/assets/"),
        ];
        for (logical, descriptor) in &assets.files {
            safe_path(logical)?;
            safe_path(&descriptor.path)?;
            let music = current.storage_version == Some(2)
                && descriptor.source_kind == "music"
                && logical.starts_with("music/")
                && descriptor.path == format!("overrides/{region}/{logical}");
            ensure!(
                music
                    || prefixes
                        .iter()
                        .any(|prefix| descriptor.path.starts_with(prefix)),
                "採用元が対象版の外です"
            );
        }
        if characters.units.is_empty() {
            bail!("キャラ索引が空です");
        }
        Ok(Dataset {
            current,
            manifest,
            files: assets.files,
            characters: characters.units,
            proofs,
            release: None,
        })
    }

    pub(crate) fn open_for_import(
        location: &str,
        data_root: &Path,
        region: &str,
    ) -> Result<(Self, Dataset)> {
        ensure!(
            ["jp", "en", "kr", "tw"].contains(&region),
            "未知のリージョン"
        );
        let (source, index) = Self::open_with_index(location)?;
        let source = source.with_cache(data_root, region)?;
        let dataset = if let Some(index) = index {
            let managed = data_root
                .join("assets/releases")
                .canonicalize()
                .ok()
                .is_some_and(|parent| Path::new(&source.origin).parent() == Some(&parent));
            // 手動原本は従来通り、DB の再利用時も能力行と説明を確認する。
            source.integrated_dataset(index, region, !managed)?
        } else {
            source.dataset(region)?
        };
        Ok((source, dataset))
    }

    pub(crate) fn integrated_characters(
        &self,
        files: &BTreeMap<String, Descriptor>,
        progress: &(impl Reporter + Sync),
    ) -> Result<Vec<Character>> {
        let paths = files
            .keys()
            .filter(|path| {
                path.starts_with("res/Unit_Explanation")
                    || path.starts_with("Data/unit") && path.ends_with(".csv")
            })
            .cloned()
            .collect::<Vec<_>>();
        // キャラ索引の先読みは従来の文言を保ち、実件数だけを通知する。
        self.prefetch_files(files, &paths, progress, false)?;
        let mut characters = Vec::new();
        for path in files.keys() {
            let Some(id) = path
                .strip_prefix("res/Unit_Explanation")
                .and_then(|name| name.strip_suffix("_ja.csv"))
                .and_then(|id| id.parse::<u32>().ok())
                .filter(|id| *id > 0)
            else {
                continue;
            };
            let numeric = format!("Data/unit{id:03}.csv");
            if !files.contains_key(&numeric) {
                continue;
            }
            let rows = crate::model::csv_rows(&self.checked(&files[path])?)?;
            // 説明だけ先行して追加・重複する原本があるため、実在する能力行数までに限る。
            let form_count = crate::model::numeric_rows(&self.checked(&files[&numeric])?)?
                .len()
                .min(4);
            let forms = rows
                .into_iter()
                .take(form_count)
                .take_while(|row| row.first().is_some_and(|s| !s.trim().is_empty()))
                .map(|row| CharacterForm {
                    name: crate::model::plain_text(&row[0]),
                    description: row
                        .iter()
                        .skip(1)
                        .take(3)
                        .map(|s| crate::model::plain_text(s))
                        .collect::<Vec<_>>()
                        .join("\n"),
                })
                .collect::<Vec<_>>();
            if !forms.is_empty() {
                characters.push(Character {
                    kind: Some("normal".into()),
                    id: (id - 1).to_string(),
                    forms,
                    aliases: Vec::new(),
                });
            }
        }
        characters.sort_by_key(|unit| unit.id.parse::<u32>().unwrap_or(u32::MAX));
        ensure!(!characters.is_empty(), "統合データのキャラ説明が空です");
        Ok(characters)
    }

    fn integrated_dataset(
        &self,
        installed: crate::releases::Installed,
        region: &str,
        include_characters: bool,
    ) -> Result<Dataset> {
        let manifest = &installed.release.manifest;
        ensure!(
            manifest.header.source_region == region && manifest.schema_version == 1,
            "統合データの地域・形式が不一致です"
        );
        for (logical, descriptor) in &installed.files {
            safe_path(logical)?;
            ensure!(logical == &descriptor.path, "統合データのパスが不一致です");
        }
        let characters = if include_characters {
            self.integrated_characters(&installed.files, &|_| {})?
        } else {
            Vec::new()
        };
        let proof = serde_json::to_vec(manifest)?;
        Ok(Dataset {
            current: Current {
                header: manifest.header.clone(),
                storage_version: None,
                generated_path: format!("integrated/{}", manifest.tag),
                manifest_sha256: hash(&proof),
                status: "verified".into(),
            },
            manifest: Manifest {
                header: manifest.header.clone(),
                artifacts: BTreeMap::new(),
                inputs: BTreeMap::new(),
            },
            files: installed.files,
            characters,
            proofs: vec![("integrated/manifest.json".into(), proof)],
            release: Some((manifest.tag.clone(), installed.release.release.published_at)),
        })
    }
}

pub struct Dataset {
    pub current: Current,
    pub manifest: Manifest,
    pub files: BTreeMap<String, Descriptor>,
    pub characters: Vec<Character>,
    pub proofs: Vec<(String, Vec<u8>)>,
    pub release: Option<(String, String)>,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn local_asset_rejects_other_builds_and_uncached_remote_sources() -> Result<()> {
        let connection = rusqlite::Connection::open_in_memory()?;
        connection.execute_batch(
            "CREATE TABLE metadata(key, value);
             CREATE TABLE source_file(path,original_path,source_kind,sha256,bytes);
             CREATE TABLE asset_reference(path,original_path,source_kind,sha256,size);
             INSERT INTO metadata VALUES ('origin','https://github.com/owner/data'),('build_id','a');
             INSERT INTO metadata VALUES ('revision','0000000000000000000000000000000000000000');",
        )?;
        let revision = "0".repeat(40);
        connection.execute(
            "INSERT INTO source_file VALUES ('icon','local','png',?1,?2)",
            rusqlite::params![hash(b"ok"), b"ok"],
        )?;
        connection.execute(
            "INSERT INTO asset_reference VALUES ('absent','data/absent','png',?1,2)",
            [hash(b"unavailable")],
        )?;
        let db = crate::store::Database { connection };
        let root = Path::new("missing-fixture-root");
        assert_eq!(local_asset_at(&db, root, "icon", "a", &revision)?, b"ok");
        assert!(local_asset_at(&db, root, "icon", "b", &revision).is_err());
        assert!(local_asset_at(&db, root, "icon", "a", "bad").is_err());
        assert!(local_asset_at(&db, root, "../icon", "a", &revision).is_err());
        assert!(
            local_asset_at(&db, root, "absent", "a", &revision)
                .unwrap_err()
                .to_string()
                .contains("ローカル原本")
        );
        db.connection
            .execute("UPDATE source_file SET sha256='broken'", [])?;
        assert!(local_asset_at(&db, root, "icon", "a", &revision).is_err());
        Ok(())
    }

    #[test]
    fn original_cache_reuses_database_and_repairs_corruption() -> Result<()> {
        let root = std::env::temp_dir().join(format!(
            "kbcs-original-cache-{}-{}",
            std::process::id(),
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)?
                .as_nanos()
        ));
        std::fs::create_dir_all(root.join("objects"))?;
        let result = (|| -> Result<()> {
            let bytes = b"saved original";
            let descriptor = Descriptor {
                path: "jp/server/original.csv".into(),
                sha256: hash(bytes),
                size: bytes.len() as u64,
                source_kind: "server".into(),
            };
            let connection = rusqlite::Connection::open_in_memory()?;
            connection.execute_batch(
                "CREATE TABLE source_file(path TEXT PRIMARY KEY,sha256 TEXT,bytes BLOB)",
            )?;
            connection.execute(
                "INSERT INTO source_file VALUES (?,?,?)",
                rusqlite::params!["Data/unit.csv", descriptor.sha256, bytes.as_slice()],
            )?;
            // 到達不能な接続先でも保存済み原本だけで取得できることを確認する。
            let mut source = Source {
                location: Location::Remote("http://127.0.0.1:1".into()),
                agent: ureq::Agent::new_with_defaults(),
                revision: "test".into(),
                origin: "test".into(),
                cache: Some(root.clone()),
                previous: Some(Mutex::new(crate::store::Database { connection })),
                prefetched: None,
            };
            let path = root.join("objects").join(&descriptor.sha256);
            std::fs::write(&path, b"corrupt")?;
            assert_eq!(source.checked_named(&descriptor, "Data/unit.csv")?, bytes);
            source.previous = None;
            assert_eq!(source.checked_named(&descriptor, "Data/unit.csv")?, bytes);
            assert_eq!(std::fs::read(path)?, bytes);
            let invalid = Descriptor {
                sha256: "../invalid".into(),
                ..descriptor
            };
            assert!(source.checked(&invalid).is_err());
            let connection = rusqlite::Connection::open_in_memory()?;
            connection.execute_batch("CREATE TABLE metadata(key TEXT,value TEXT); CREATE TABLE source_file(path TEXT,original_path TEXT,source_kind TEXT,sha256 TEXT,bytes BLOB); CREATE TABLE asset_reference(path TEXT,original_path TEXT,sha256 TEXT,size INTEGER,source_kind TEXT);")?;
            connection.execute(
                "INSERT INTO metadata VALUES ('origin','https://github.com/unreachable/fixture')",
                [],
            )?;
            connection.execute(
                "INSERT INTO metadata VALUES ('revision',?)",
                ["0".repeat(40)],
            )?;
            connection.execute(
                "INSERT INTO asset_reference VALUES ('Image/img043.png',?,?,?,'local')",
                rusqlite::params![invalid.path, hash(bytes), bytes.len() as i64],
            )?;
            std::fs::create_dir_all(root.join("assets/objects"))?;
            std::fs::write(root.join("assets/objects").join(hash(bytes)), bytes)?;
            let database = crate::store::Database { connection };
            assert_eq!(asset(&database, &root, "Image/img043.png")?, bytes);
            assert!(asset(&database, &root, "../img043.png").is_err());
            database
                .connection
                .execute("INSERT INTO metadata VALUES ('release_tag','fixture')", [])?;
            let managed = root.join("assets/releases/fixture/jp/server/original.csv");
            std::fs::create_dir_all(managed.parent().unwrap())?;
            std::fs::write(&managed, bytes)?;
            // 保存時のoriginが別PCを指しても、移動後のdata-dirから原本を解決する。
            assert_eq!(asset(&database, &root, "Image/img043.png")?, bytes);
            std::fs::write(&managed, b"corrupt")?;
            assert!(asset(&database, &root, "Image/img043.png").is_err());
            std::fs::remove_file(&managed)?;
            assert_eq!(asset(&database, &root, "Image/img043.png")?, bytes);
            // BLOBを省いたDBでも、移設可能なdata-dirから原本本文を取得できる。
            std::fs::write(&managed, bytes)?;
            std::fs::create_dir_all(root.join("official"))?;
            let saved = root.join("official/reference.sqlite");
            database
                .connection
                .execute("VACUUM INTO ?", [saved.to_str().unwrap()])?;
            let indexed = crate::store::Database {
                connection: rusqlite::Connection::open(saved)?,
            };
            assert_eq!(indexed.source("Image/img043.png")?.3, bytes);
            // 本文がDBにない背景も、索引と移設済み原本から寸法を読める。
            let png = b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR\0\0\0\x80\0\0\0\x40";
            std::fs::write(
                root.join("assets/releases/fixture/jp/server/bg007.png"),
                png,
            )?;
            indexed.connection.execute(
                "INSERT INTO asset_reference VALUES ('Image/bg007.png','jp/server/bg007.png',?,?,'local')",
                rusqlite::params![hash(png), png.len() as i64],
            )?;
            assert_eq!(
                crate::stage_media::image_size(&indexed, "Image/bg007.png")?,
                [128, 64]
            );
            indexed.connection.execute(
                "INSERT INTO source_file VALUES ('Image/bg007.png','jp/server/bg007.png','local',?,?)",
                rusqlite::params![hash(png), png.as_slice()],
            )?;
            assert_eq!(
                crate::stage_media::image_size(&indexed, "Image/bg007.png")?,
                [128, 64]
            );
            assert!(
                crate::stage_media::image_size(&indexed, "Image/missing.png")
                    .unwrap_err()
                    .to_string()
                    .contains("Image/missing.png")
            );
            Ok(())
        })();
        std::fs::remove_dir_all(root)?;
        result
    }
}
