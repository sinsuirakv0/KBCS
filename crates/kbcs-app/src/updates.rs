use anyhow::{Context, Result, ensure};
use kbcs_data::{
    import,
    releases::{self, DataDownloadEstimate, DataRelease, Release},
    store::Database,
};
use serde_json::{Value, json};
use std::{
    fs,
    path::{Path, PathBuf},
    sync::{
        Arc, Mutex,
        atomic::{AtomicBool, Ordering},
    },
    time::Duration,
};

#[cfg(target_os = "macos")]
#[path = "updates_macos.rs"]
mod macos;
#[cfg(target_os = "macos")]
use macos::{apply as apply_files, prepare as prepare_app};

#[derive(Default)]
struct State {
    checking: bool,
    checking_data: bool,
    checked: bool,
    data: Option<DataRelease>,
    data_download: DataDownloadEstimate,
    app: Option<Release>,
    data_error: Option<String>,
    app_error: Option<String>,
    job: String,
    message: String,
    progress: Option<releases::Progress>,
    error: Option<String>,
    app_directory: Option<PathBuf>,
    app_restart_pending: bool,
    app_notified: Option<String>,
}

pub struct Manager {
    root: PathBuf,
    region: String,
    state: Mutex<State>,
    pub busy: AtomicBool,
    startup_claimed: AtomicBool,
}

impl releases::Reporter for Manager {
    fn report(&self, message: Option<String>, progress: Option<releases::Progress>) {
        let mut state = self.state.lock().unwrap();
        if let Some(message) = message {
            state.message = message;
        }
        state.progress = progress;
    }
}

impl Manager {
    pub fn new(root: PathBuf, region: String) -> Self {
        let state = State {
            error: fs::read_to_string(root.join("updates/apply-error.txt")).ok(),
            ..State::default()
        };
        Self {
            root,
            region,
            state: Mutex::new(state),
            busy: AtomicBool::new(false),
            startup_claimed: AtomicBool::new(false),
        }
    }

    pub fn start_polling(self: &Arc<Self>) {
        self.check(true);
        let manager = Arc::downgrade(self);
        std::thread::spawn(move || {
            loop {
                std::thread::sleep(Duration::from_secs(15 * 60));
                let Some(manager) = manager.upgrade() else {
                    break;
                };
                if releases::github_retry_at().is_none() && manager.begin_check(false) {
                    manager.finish_app_check(releases::latest_app());
                }
            }
        });
    }

    fn begin_check(&self, include_data: bool) -> bool {
        let mut state = self.state.lock().unwrap();
        if state.checking || self.busy.load(Ordering::SeqCst) {
            return false;
        }
        state.checking = true;
        state.checking_data = include_data;
        if include_data {
            state.data_error = None;
        }
        true
    }

    fn finish_app_check(&self, app: Result<Option<Release>>) {
        let mut state = self.state.lock().unwrap();
        match app {
            Ok(app) => {
                state.app_error = None;
                // 展開した版やダウンロード中の版を、定期確認の結果で置き換えない。
                if state.app.is_none()
                    || (state.app_directory.is_none() && !self.busy.load(Ordering::SeqCst))
                {
                    state.app = app;
                }
            }
            Err(error) => state.app_error = Some(format!("{error:#}")),
        }
        state.checking = false;
        state.checked = true;
    }

    pub fn check(self: &Arc<Self>, first_run: bool) {
        if !self.begin_check(true) {
            return;
        }
        let manager = self.clone();
        std::thread::spawn(move || {
            let data = releases::latest_data(&manager.region).map(|data| {
                let estimate = releases::data_download_estimate(&data, &manager.root);
                (data, estimate)
            });
            let metadata = Database::open(&manager.root, &manager.region)
                .and_then(|db| db.metadata())
                .ok();
            let missing = data_missing(&manager.root, metadata.as_ref());
            let has_data = {
                let mut state = manager.state.lock().unwrap();
                state.checking_data = false;
                match data {
                    Ok((data, estimate)) => {
                        state.data = Some(data);
                        state.data_download = estimate;
                    }
                    Err(error) => state.data_error = Some(format!("{error:#}")),
                }
                state.data.is_some()
            };
            if first_run && missing && has_data {
                let _ = manager.start("data");
            }
            manager.finish_app_check(releases::latest_app());
        });
    }

    pub fn status(&self, desktop: bool) -> Value {
        let metadata = Database::open(&self.root, &self.region)
            .and_then(|db| db.metadata())
            .ok();
        let state = self.state.lock().unwrap();
        let missing = data_missing(&self.root, metadata.as_ref());
        let data = state.data.as_ref().map(|data| {
            let local_tag = metadata.as_ref().and_then(|m| m.get("release_tag"));
            let rebuild = metadata.as_ref().and_then(|m|m.get("importer_version")).is_some_and(|v|v!=kbcs_data::IMPORTER_VERSION);
            let available = metadata.as_ref().is_none_or(|m| data.can_replace(m))
                && (missing || rebuild || local_tag != Some(&data.manifest.tag));
            json!({"version":data.manifest.header.version_name,"tag":data.release.tag_name,
                "available":available,"missing":missing,"rebuildRequired":rebuild,
                "size":state.data_download.bytes,"usesDelta":state.data_download.uses_delta,
                "localTag":local_tag,"localVersion":metadata.as_ref().and_then(|m|m.get("version")),"url":data.release.html_url})
        });
        let ready = state
            .app_directory
            .as_ref()
            .is_some_and(|path| path.is_dir());
        let app = state.app.as_ref().map(|release| json!({
            "version":releases::app_version(&release.tag_name).map(|v|v.to_string()),
            "available":releases::app_version(&release.tag_name).is_some_and(|v| v > semver_current()),
            "url":release.html_url,"ready":ready,
            "restartPending":desktop&&ready&&state.app_restart_pending,
            "tag":release.tag_name,"noticePending":state.app_notified.as_ref()!=Some(&release.tag_name),
        }));
        json!({"localDataPresent":!missing,"checking":state.checking,"checked":state.checked,"busy":self.busy.load(Ordering::SeqCst),
            "startupPending":!self.startup_claimed.load(Ordering::SeqCst),
            "data":data,"app":app,"currentVersion":env!("CARGO_PKG_VERSION"),"desktop":desktop,
            "dataError":state.data_error,"appError":state.app_error,
            "githubRetryAt":releases::github_retry_at(),
            "job":state.job,"message":state.message,"progress":state.progress,"error":state.error})
    }

    pub fn claim_startup(&self) -> bool {
        !self.startup_claimed.swap(true, Ordering::SeqCst)
    }

    pub fn acknowledge_app_notice(&self, tag: &str) {
        let mut state = self.state.lock().unwrap();
        if state.app.as_ref().is_some_and(|app| app.tag_name == tag) {
            state.app_notified = Some(tag.to_owned());
        }
    }

    pub fn dismiss_restart(&self) {
        self.state.lock().unwrap().app_restart_pending = false;
    }

    pub fn start(self: &Arc<Self>, kind: &str) -> Result<()> {
        ensure!(
            matches!(kind, "data" | "repair" | "app"),
            "更新対象が不正です"
        );
        {
            // statusに前回の対象・結果と今回のbusyが同時に見えないよう、開始も同じロック内で公開する。
            let mut state = self.state.lock().unwrap();
            // 古い確認結果で開始したジョブが、新しい候補を上書きしないよう直列化。
            ensure!(
                kind == "app" || !state.checking_data,
                "データの更新を確認中です"
            );
            ensure!(
                self.busy
                    .compare_exchange(false, true, Ordering::SeqCst, Ordering::SeqCst)
                    .is_ok(),
                "更新中です"
            );
            state.job = kind.into();
            state.message = "配布情報の確認".into();
            state.progress = None;
            state.error = None;
        }
        let manager = self.clone();
        let kind = kind.to_owned();
        std::thread::spawn(move || {
            let result = manager.perform(&kind);
            let mut state = manager.state.lock().unwrap();
            state.progress = None;
            if let Err(error) = result {
                state.error = Some(format!("{error:#}"));
            }
            manager.busy.store(false, Ordering::SeqCst);
        });
        Ok(())
    }

    fn perform(&self, kind: &str) -> Result<()> {
        fs::create_dir_all(&self.root)?;
        if kind == "data" || kind == "repair" {
            let cached = self.state.lock().unwrap().data.clone();
            let checked_now = cached.is_none();
            let data = match cached {
                Some(data) => data,
                None => releases::latest_data(&self.region)?,
            };
            let repair = kind == "repair";
            let report = import::import_release_with_progress(
                &data,
                &self.root,
                &self.region,
                self,
                repair,
            )?;
            let mut state = self.state.lock().unwrap();
            state.data = Some(data);
            if checked_now {
                state.data_error = None;
            }
            state.data_download = DataDownloadEstimate::default();
            state.message = format!(
                "データv{}を導入しました（{}キャラ / {}形態）",
                report.version, report.units, report.forms
            );
        } else {
            let cached = self.state.lock().unwrap().app.clone();
            let app = match cached {
                Some(app) => app,
                None => releases::latest_app()?.context("本体リリースがありません")?,
            };
            ensure!(
                releases::app_version(&app.tag_name).is_some_and(|v| v > semver_current()),
                "Kenkou Battle Cats Simulatorは最新です"
            );
            let directory = prepare_app(&app, &self.root, self)?;
            let mut state = self.state.lock().unwrap();
            state.app = Some(app);
            state.app_directory = Some(directory);
            state.app_restart_pending = true;
            state.message =
                "本体のダウンロードが完了しました。「再起動して更新」で適用できます".into();
        }
        Ok(())
    }

    pub fn apply(&self) -> Result<()> {
        ensure!(!self.busy.load(Ordering::SeqCst), "更新処理中です");
        let source = self
            .state
            .lock()
            .unwrap()
            .app_directory
            .clone()
            .context("本体が未取得です")?;
        let target = std::env::current_exe()?.canonicalize()?;
        #[cfg(target_os = "macos")]
        let target = macos::bundle(&target)?;
        let plan = ApplyPlan {
            source: source.canonicalize()?,
            target,
            root: self.root.canonicalize()?,
            region: self.region.clone(),
            parent: std::process::id(),
        };
        let path = self.root.join("updates/apply.json");
        fs::write(&path, serde_json::to_vec(&plan)?)?;
        #[cfg(not(target_os = "macos"))]
        let helper = plan.source.join("kbcs.exe");
        #[cfg(target_os = "macos")]
        let helper = macos::executable(&plan.source);
        let mut command = std::process::Command::new(helper);
        command.arg("apply-update").arg("--plan").arg(path);
        #[cfg(windows)]
        {
            use std::os::windows::process::CommandExt;
            command.creation_flags(0x08000000);
        }
        command.spawn().context("更新プログラムを起動できません")?;
        Ok(())
    }
}

fn semver_current() -> kbcs_data::releases::Version {
    kbcs_data::releases::Version::parse(env!("CARGO_PKG_VERSION")).expect("本体の版")
}

fn data_missing(
    root: &Path,
    metadata: Option<&std::collections::BTreeMap<String, String>>,
) -> bool {
    let Some(metadata) = metadata else {
        return true;
    };
    // 手動原本の欠損は初回起動ではない。自動取得で別の原本へ切り替えない。
    matches!(
        kbcs_data::source::snapshot_origin(root, metadata),
        Ok((path, true)) if !Path::new(&path).join("release.json").is_file()
    )
}

#[test]
fn status_reports_real_file_progress_without_replacing_the_message() -> Result<()> {
    use releases::Reporter;
    use std::io::Write;

    struct Probe<'a>(&'a Manager, std::cell::RefCell<Vec<Value>>);
    impl Reporter for Probe<'_> {
        fn report(&self, message: Option<String>, progress: Option<releases::Progress>) {
            self.0.report(message, progress);
            self.1.borrow_mut().push(self.0.status(false));
        }
    }

    let root = std::env::temp_dir().join(format!("kbcs-update-progress-{}", std::process::id()));
    fs::create_dir_all(&root)?;
    let result = (|| -> Result<()> {
        let manager = Manager::new(root.clone(), "jp".into());
        assert_eq!(manager.status(false).get("progress"), Some(&Value::Null));
        manager.busy.store(true, Ordering::SeqCst);
        manager.message("ZIP 2/9: Data.zip".into());
        assert!(manager.status(false)["progress"].is_null());
        let path = root.join("fixture.zip");
        let mut zip = zip::ZipWriter::new(fs::File::create(&path)?);
        let options = zip::write::SimpleFileOptions::default()
            .compression_method(zip::CompressionMethod::Stored);
        for name in ["Data/one", "Data/two"] {
            zip.start_file(name, options)?;
            zip.write_all(b"1")?;
        }
        zip.finish()?;
        let events = Probe(&manager, Default::default());
        releases::extract_with_progress(&path, &root.join("data"), Some("Data"), 2, 128, &events)?;
        let log = events.1.take();
        assert_eq!(
            log[1]["progress"],
            json!({"phase":"extract","completed":1,"total":2,"unit":"files","name":"Data"})
        );
        assert_eq!(log[1]["message"], "ZIP 2/9: Data.zip");
        assert_eq!(log[1]["busy"], true);
        assert!(log.last().unwrap()["progress"].is_null());
        Ok(())
    })();
    fs::remove_dir_all(root)?;
    result
}

#[test]
fn missing_manual_release_does_not_trigger_first_run_download() {
    let root = std::env::temp_dir().join(format!("kbcs-missing-{}", std::process::id()));
    let mut metadata = std::collections::BTreeMap::from([
        ("origin".into(), "manual/jp-test".into()),
        ("release_tag".into(), "jp-test".into()),
    ]);
    assert!(data_missing(&root, None));
    assert!(!data_missing(&root, Some(&metadata)));
    metadata.insert("origin".into(), r"C:\moved\assets\releases\jp-test".into());
    assert!(data_missing(&root, Some(&metadata)));
}

#[cfg(not(target_os = "macos"))]
fn prepare_app(app: &Release, root: &Path, progress: &impl releases::Reporter) -> Result<PathBuf> {
    let _lock = releases::lock(&root.join("download.lock"))?;
    let asset = releases::app_asset(app)?;
    let archive =
        releases::download_with_progress(asset, &root.join("updates/downloads"), progress)?;
    let directory = root.join("updates").join(&app.tag_name);
    if directory.exists() {
        fs::remove_dir_all(&directory)?;
    }
    fs::create_dir_all(&directory)?;
    let files = releases::extract_with_progress(
        &archive,
        &directory,
        None,
        512 * 1024 * 1024,
        128,
        progress,
    )?;
    let exe = files
        .keys()
        .find(|path| path.rsplit('/').next() == Some("kbcs.exe"))
        .context("本体ZIPにkbcs.exeがありません")?;
    let folder = directory
        .join(exe)
        .parent()
        .context("本体フォルダなし")?
        .to_owned();
    ensure!(
        fs::read(folder.join("kbcs.exe"))?.starts_with(b"MZ"),
        "Windows実行ファイルが不正です"
    );
    let installable: Vec<_> = files
        .values()
        .filter(|file| {
            directory.join(&file.path).parent() == Some(folder.as_path())
                && Path::new(&file.path)
                    .extension()
                    .is_some_and(|ext| ext == "exe" || ext == "dll")
        })
        .map(|file| kbcs_data::source::Descriptor {
            path: Path::new(&file.path)
                .file_name()
                .unwrap()
                .to_string_lossy()
                .into_owned(),
            ..file.clone()
        })
        .collect();
    fs::write(
        folder.join(".kbcs-update-files.json"),
        serde_json::to_vec(&installable)?,
    )?;
    Ok(folder)
}

#[derive(serde::Serialize, serde::Deserialize)]
struct ApplyPlan {
    source: PathBuf,
    target: PathBuf,
    root: PathBuf,
    region: String,
    parent: u32,
}

pub fn apply_from_plan(path: &Path) -> Result<()> {
    let plan: ApplyPlan = serde_json::from_slice(&fs::read(path)?)?;
    #[cfg(not(target_os = "macos"))]
    ensure!(
        plan.target
            .file_name()
            .is_some_and(|name| name == "kbcs.exe"),
        "更新先の本体名が不正です"
    );
    #[cfg(target_os = "macos")]
    ensure!(
        macos::bundle(&macos::executable(&plan.target))? == plan.target && plan.target.is_dir(),
        "更新先のアプリが不正です"
    );
    ensure!(
        plan.target.is_absolute() && plan.target != std::env::current_exe()?,
        "更新後の起動先が不正です"
    );
    let result = apply_files(&plan);
    if let Err(error) = &result {
        fs::write(
            plan.root.join("updates/apply-error.txt"),
            format!("{error:#}"),
        )?;
    } else {
        let _ = fs::remove_file(plan.root.join("updates/apply-error.txt"));
    }
    #[cfg(not(target_os = "macos"))]
    let mut command = std::process::Command::new(&plan.target);
    #[cfg(target_os = "macos")]
    let mut command = {
        let mut command = std::process::Command::new("/usr/bin/open");
        command.arg("-n").arg(&plan.target).arg("--args");
        command
    };
    command
        .arg("--data-dir")
        .arg(&plan.root)
        .arg("--region")
        .arg(&plan.region);
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        command.creation_flags(0x08000000);
    }
    command.spawn().context("更新後のアプリを起動できません")?;
    result
}

#[cfg(not(target_os = "macos"))]
fn apply_files(plan: &ApplyPlan) -> Result<()> {
    let current = std::env::current_exe()?.canonicalize()?;
    ensure!(
        current == plan.source.join("kbcs.exe").canonicalize()?
            && plan.source.starts_with(plan.root.join("updates"))
            && plan
                .target
                .file_name()
                .is_some_and(|name| name == "kbcs.exe"),
        "更新元・更新先が不正です"
    );
    let _lock = releases::lock(&plan.root.join("updates/apply.lock"))?;
    #[cfg(windows)]
    unsafe {
        use windows_sys::Win32::System::Threading::{
            OpenProcess, PROCESS_SYNCHRONIZE, WaitForSingleObject,
        };
        let process = OpenProcess(PROCESS_SYNCHRONIZE, 0, plan.parent);
        if !process.is_null() {
            let waited = WaitForSingleObject(process, 120_000);
            windows_sys::Win32::Foundation::CloseHandle(process);
            ensure!(
                waited == 0,
                "Kenkou Battle Cats Simulatorの終了を待てませんでした"
            );
        }
    }
    let target = plan.target.parent().context("更新先フォルダなし")?;
    ensure!(target != plan.source, "更新元と更新先が同じです");
    let backup = plan.root.join("updates/rollback");
    fs::create_dir_all(&backup)?;
    let descriptors: Vec<kbcs_data::source::Descriptor> =
        serde_json::from_slice(&fs::read(plan.source.join(".kbcs-update-files.json"))?)?;
    ensure!(
        descriptors.iter().any(|file| file.path == "kbcs.exe"),
        "更新する本体がありません"
    );
    for descriptor in &descriptors {
        kbcs_data::source::safe_path(&descriptor.path)?;
        ensure!(
            !descriptor.path.contains('/')
                && Path::new(&descriptor.path)
                    .extension()
                    .is_some_and(|ext| ext == "exe" || ext == "dll"),
            "更新対象のパス不正"
        );
        kbcs_data::source::verify(&fs::read(plan.source.join(&descriptor.path))?, descriptor)?;
    }
    let files = descriptors
        .iter()
        .map(|file| plan.source.join(&file.path))
        .collect();
    replace_files(files, target, &backup)
}

#[cfg(any(not(target_os = "macos"), test))]
fn replace_files(files: Vec<PathBuf>, target: &Path, backup: &Path) -> Result<()> {
    let mut replaced: Vec<(PathBuf, Option<PathBuf>)> = Vec::new();
    let result = (|| -> Result<()> {
        for source in files {
            let name = source.file_name().context("更新ファイル名なし")?;
            let destination = target.join(name);
            let old = if destination.exists() {
                let old = backup.join(name);
                fs::copy(&destination, &old)?;
                Some(old)
            } else {
                None
            };
            replaced.push((destination.clone(), old));
            fs::copy(source, destination)?;
        }
        Ok(())
    })();
    if result.is_err() {
        for (destination, old) in replaced.iter().rev() {
            if let Some(old) = old {
                let _ = fs::copy(old, destination);
            } else {
                let _ = fs::remove_file(destination);
            }
        }
    }
    result
}

#[test]
fn replacement_rolls_back_all_files_on_error() -> Result<()> {
    let root = std::env::temp_dir().join(format!("kbcs-updater-{}", std::process::id()));
    let source = root.join("source");
    let target = root.join("target");
    let backup = root.join("backup");
    for directory in [&source, &target, &backup] {
        fs::create_dir_all(directory)?;
    }
    let result = (|| -> Result<()> {
        fs::write(source.join("kbcs.exe"), b"new")?;
        fs::write(source.join("new.dll"), b"added")?;
        fs::write(target.join("kbcs.exe"), b"old")?;
        assert!(
            replace_files(
                vec![
                    source.join("kbcs.exe"),
                    source.join("new.dll"),
                    source.join("missing.dll")
                ],
                &target,
                &backup
            )
            .is_err()
        );
        assert_eq!(fs::read(target.join("kbcs.exe"))?, b"old");
        assert!(!target.join("new.dll").exists());
        replace_files(
            vec![source.join("kbcs.exe"), source.join("new.dll")],
            &target,
            &backup,
        )?;
        assert_eq!(fs::read(target.join("kbcs.exe"))?, b"new");
        Ok(())
    })();
    fs::remove_dir_all(root)?;
    result
}

#[test]
fn data_checks_and_data_jobs_cannot_replace_each_others_candidates() {
    let manager = Arc::new(Manager::new(PathBuf::new(), "jp".into()));
    assert!(manager.begin_check(true));
    for kind in ["data", "repair"] {
        assert!(
            manager
                .start(kind)
                .unwrap_err()
                .to_string()
                .contains("確認中")
        );
    }
    assert!(!manager.busy.load(Ordering::SeqCst));
    let other = Manager::new(PathBuf::new(), "jp".into());
    other.busy.store(true, Ordering::SeqCst);
    assert!(!other.begin_check(true));
    assert!(!other.begin_check(false));
    other.busy.store(false, Ordering::SeqCst);
    assert!(other.begin_check(true));
}
