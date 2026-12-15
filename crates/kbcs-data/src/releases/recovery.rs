//! 原本の二段階 rename の途中でプロセスが終了した場合だけ、公開前の全件検査を行う。
use super::*;

pub(super) fn real_directory(path: &Path) -> Result<bool> {
    match path.symlink_metadata() {
        Ok(info) => {
            ensure!(
                info.is_dir() && !info.is_symlink(),
                "原本の保存先がディレクトリではありません: {}",
                path.display()
            );
            Ok(true)
        }
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => Ok(false),
        Err(error) => Err(error.into()),
    }
}

// release.json は全 ZIP の展開と照合を終えてから書き出す。
// 中断後は目録だけを信用せず、通常のキャッシュ判定より厳しく検査する。
fn verify(path: &Path, data: &DataRelease) -> Result<()> {
    ensure!(
        real_directory(path)? && path.join("release.json").symlink_metadata()?.is_file(),
        "復旧用の目録がありません"
    );
    let index = installed(path)?;
    ensure!(
        index.release.release.tag_name == data.release.tag_name
            && index.release.release.published_at == data.release.published_at
            && serde_json::to_vec(&index.release.manifest)? == serde_json::to_vec(&data.manifest)?,
        "復旧対象の配布情報が一致しません"
    );
    let mut counts = BTreeMap::<&str, (usize, u64)>::new();
    let mut directories = BTreeSet::new();
    let mut names = BTreeSet::new();
    let mut buffer = vec![0; BUFFER_SIZE];
    for (name, item) in &index.files {
        zip_path(name)?;
        let (folder, _) = name.split_once('/').context("原本のフォルダがありません")?;
        ensure!(
            data.manifest.archives.contains_key(folder)
                && item.path == *name
                && names.insert(name.to_lowercase()),
            "復旧用のパスが不正または重複しています: {name}"
        );
        let (count, total) = counts.entry(folder).or_default();
        *count += 1;
        *total = total.checked_add(item.size).context("展開容量の上限超過")?;
        for parent in Path::new(name).ancestors().skip(1) {
            if !directories.insert(parent) {
                break;
            }
            ensure!(
                real_directory(&path.join(parent))?,
                "復旧用のフォルダがありません"
            );
        }
        let file = path.join(name);
        ensure!(
            file.symlink_metadata()?.is_file(),
            "復旧用の原本がファイルではありません"
        );
        let (size, sha256) = file_hash(&file, &mut buffer)?;
        ensure!(
            size == item.size && sha256 == item.sha256,
            "復旧対象の原本が破損しています: {name}"
        );
    }
    for (folder, archive) in &data.manifest.archives {
        ensure!(
            counts.get(folder.as_str()).copied().unwrap_or_default()
                == (archive.file_count, archive.uncompressed_size),
            "復旧対象の件数・サイズ不一致: {folder}"
        );
    }
    Ok(())
}

pub(super) fn restore(
    directory: &Path,
    destination: &Path,
    pending: &Path,
    data: &DataRelease,
    progress: &impl Reporter,
) -> Result<bool> {
    let has_pending = real_directory(pending)?;
    if real_directory(destination)? {
        return Ok(false);
    }
    let prefix = format!(".replaced-{}-", data.release.tag_name);
    let mut candidates = Vec::new();
    if has_pending {
        candidates.push(pending.to_owned());
    }
    for entry in fs::read_dir(directory)? {
        let entry = entry?;
        if entry
            .file_name()
            .to_str()
            .and_then(|name| name.strip_prefix(&prefix))
            .is_some_and(|id| !id.is_empty() && id.bytes().all(|n| n.is_ascii_digit()))
            && entry.file_type()?.is_dir()
        {
            candidates.push(entry.path());
        }
    }
    // 展開完了済みの新原本を優先。壊れていた場合は退避済みの同一版、最後は通常取得。
    for candidate in candidates {
        progress.message("中断された更新の原本を検証します".into());
        if verify(&candidate, data).is_ok() {
            fs::rename(candidate, destination)?;
            progress.message("検証済みの原本を復旧しました".into());
            return Ok(true);
        }
    }
    Ok(false)
}
