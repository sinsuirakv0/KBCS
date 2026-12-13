//! キャラ作成専用。閲覧側の自動取得を使わず、導入済みの本体素材だけを検証して読む。
use crate::{
    source::{Descriptor, safe_path, snapshot_origin, verify},
    store::Database,
};
use anyhow::{Context, Result, ensure};
use serde::Deserialize;
use std::{fs::File, io::Read, path::Path};

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Request {
    kind: String,
    id: u32,
    form: usize,
    motion: String,
    region: String,
    version: String,
    build_id: String,
    revision: String,
    file: String,
}

impl Request {
    pub fn is_image(&self) -> bool {
        self.file == "png"
    }

    pub fn read(&self, database: &Database, root: &Path, region: &str) -> Result<Option<Vec<u8>>> {
        ensure!(
            matches!(self.kind.as_str(), "unit" | "enemy")
                && self.form <= 3
                && (self.kind == "unit" || self.form == 0),
            "対象の種別・形態が不正です"
        );
        // 共有IDも既存ビューアと同じmotion_pathから解決する。files=0相当のため外部取得なし。
        let manifest = super::resources(database, region, &self.kind, self.id, self.form)?;
        let metadata = &manifest["metadata"];
        ensure!(
            self.region == region
                && metadata["region"] == region
                && metadata["version"] == self.version
                && metadata["build_id"] == self.build_id
                && metadata["revision"] == self.revision,
            "参照した統合データと版が違います。"
        );
        let body = &manifest["body"];
        let stem = body["stem"].as_str().context("本体の識別子がありません")?;
        let (number, suffix) = stem.split_once('_').context("本体の識別子が不正です")?;
        ensure!(
            (3..=10).contains(&number.len())
                && number.bytes().all(|b| b.is_ascii_digit())
                && ((self.kind == "unit" && matches!(suffix, "f" | "c" | "s" | "u" | "m"))
                    || (self.kind == "enemy" && suffix == "e")),
            "本体の識別子が不正です"
        );
        let motion = self.motion.as_str();
        if motion != "static" {
            ensure!(
                matches!(
                    motion,
                    "00" | "01" | "02" | "03" | "04" | "05" | "06" | "_soul"
                ) && body["animations"]
                    .as_array()
                    .is_some_and(|clips| clips.iter().any(|clip| clip["key"] == motion)),
                "この動きは収録されていません。"
            );
        }
        let path = match self.file.as_str() {
            "mamodel" | "imgcut" => format!("ImageData/{stem}.{}", self.file),
            "maanim" if motion != "static" => format!("ImageData/{stem}{motion}.maanim"),
            "png" => format!("Number/{stem}.png"),
            _ => anyhow::bail!("未対応の素材形式です"),
        };
        local_bytes(
            database,
            root,
            &path,
            if self.is_image() { 8 << 20 } else { 1 << 20 },
        )
    }
}

fn local_bytes(
    database: &Database,
    root: &Path,
    logical: &str,
    limit: u64,
) -> Result<Option<Vec<u8>>> {
    let (descriptor, stored) = database.connection.query_row(
        "SELECT original_path,sha256,length(bytes),1 FROM source_file WHERE path=?1
         UNION ALL SELECT original_path,sha256,size,0 FROM asset_reference WHERE path=?1 LIMIT 1",
        [logical],
        |row| {
            Ok((
                Descriptor {
                    path: row.get(0)?,
                    sha256: row.get(1)?,
                    size: row.get::<_, i64>(2)? as u64,
                    source_kind: String::new(),
                },
                row.get::<_, bool>(3)?,
            ))
        },
    )?;
    ensure!(
        descriptor.size <= limit,
        "作成ツールの読込上限を超えています。"
    );
    ensure!(
        descriptor.sha256.len() == 64 && descriptor.sha256.bytes().all(|b| b.is_ascii_hexdigit()),
        "素材のSHA-256が不正です。"
    );
    if stored {
        let (_, _, _, bytes) = database
            .stored_source(logical)?
            .context("導入済みの素材がありません")?;
        verify(&bytes, &descriptor)?;
        return Ok(Some(bytes));
    }
    // 明示導入したローカルの原本を優先。旧GitHub版等は端末の既存SHAキャッシュのみ。
    let (origin, _) = snapshot_origin(root, &database.metadata()?)?;
    safe_path(&descriptor.path)?;
    let mut bases = Vec::new();
    if Path::new(&origin).is_absolute() {
        bases.push((Path::new(&origin).to_path_buf(), &descriptor.path));
    }
    bases.push((root.join("assets/objects"), &descriptor.sha256));
    for (base, file) in bases {
        let path = base.join(file);
        if !path.try_exists()? {
            continue;
        }
        let path = path.canonicalize()?;
        ensure!(
            path.starts_with(base.canonicalize()?) && path.is_file(),
            "原本フォルダ外は参照できません。"
        );
        let mut bytes = Vec::new();
        File::open(path)?
            .take(descriptor.size + 1)
            .read_to_end(&mut bytes)?;
        verify(&bytes, &descriptor)?;
        return Ok(Some(bytes));
    }
    Ok(None)
}
