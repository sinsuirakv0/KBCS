use anyhow::{Context, Result, ensure};
use kbcs_bridge::render::Model;
use kbcs_data::store::Database;
use serde::Deserialize;
use serde_json::{Value, json};
use std::{collections::BTreeMap, sync::Arc};

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Input {
    pub kind: String,
    pub id: Value,
    #[serde(default)]
    pub form: u8,
    pub resource: String,
    pub clip: String,
    pub frames: Vec<i32>,
    pub facing: i32,
    #[serde(default)]
    pub battle: bool,
    #[serde(default)]
    pub packed: bool,
}
impl Input {
    pub fn key(&self) -> String {
        format!(
            "{}:{}:{}:{}:{}:{}",
            self.kind, self.id, self.form, self.resource, self.clip, self.battle
        )
    }
}
pub fn resource_model(manifest: &Value, resource: &str, clip: &str) -> Result<Model> {
    ensure!(
        ["body", "soul"].contains(&resource),
        "描画リソースが不正です"
    );
    let body = &manifest[resource];
    let text = |path: &str| {
        manifest["files"]
            .as_array()
            .into_iter()
            .flatten()
            .find(|v| v["path"] == path)
            .and_then(|v| v["text"].as_str())
            .context("描画原本がありません")
    };
    let animations = body["animations"]
        .as_array()
        .context("モーション一覧なし")?;
    let animation = animations
        .iter()
        .find(|v| v["key"] == clip)
        .and_then(|v| v["path"].as_str());
    ensure!(
        animation.is_some() || (clip == "static" && animations.is_empty()),
        "モーションがありません"
    );
    Model::parse(
        text(body["cut"].as_str().context("分割なし")?)?,
        text(body["model"].as_str().context("モデルなし")?)?,
        animation.map(text).transpose()?,
    )
    .map_err(anyhow::Error::msg)
}
pub fn model(database: &Database, region: &str, input: &Input) -> Result<Model> {
    let manifest = if input.kind == "effect" {
        kbcs_data::effects::manifest(database, input.id.as_str().context("演出IDが不正です")?)?
    } else {
        ensure!(
            ["unit", "enemy"].contains(&input.kind.as_str()),
            "描画種別が不正です"
        );
        kbcs_data::motions::manifest(
            database,
            region,
            &input.kind,
            u32::try_from(input.id.as_u64().context("キャラIDが不正です")?)?,
            usize::from(input.form),
        )?
    };
    resource_model(&manifest, &input.resource, &input.clip)
}
pub fn validate_frames(input: &Input) -> Result<()> {
    ensure!(
        !input.frames.is_empty()
            && input.frames.len() <= if input.packed { 64 } else { 32 }
            && input.frames.iter().all(|v| (0..=1000000).contains(v)),
        "表示フレームが範囲外です"
    );
    Ok(())
}

fn frame_pose(
    model: &Model,
    input: &Input,
    frame: i32,
) -> Result<Vec<kbcs_bridge::render::Packet>> {
    if input.battle && matches!(input.kind.as_str(), "unit" | "enemy") {
        model.pose_config(frame, 0, input.facing)
    } else {
        model.pose(frame, false, !input.battle, input.facing)
    }
    .map_err(|code| anyhow::anyhow!("姿勢計算エラー: {code}"))
}

pub fn frames(model: Arc<Model>, input: &Input) -> Result<Value> {
    validate_frames(input)?;
    let mut frames = BTreeMap::new();
    for &frame in &input.frames {
        frames.insert(frame, frame_pose(&model, input, frame)?);
    }
    Ok(json!({"frames":frames,"core":"C++","ruleset":kbcs_bridge::ruleset_version()}))
}

pub fn packed_frames(model: Arc<Model>, input: &Input) -> Result<Vec<u8>> {
    validate_frames(input)?;
    // KMP2は頂点と分割IDに加え、符号付きαと実テクスチャ番号を送る。
    let mut bytes = b"KMP2".to_vec();
    bytes.extend((input.frames.len() as u32).to_le_bytes());
    for &frame in &input.frames {
        let packets = frame_pose(&model, input, frame)?;
        bytes.extend(frame.to_le_bytes());
        bytes.extend((packets.len() as u32).to_le_bytes());
        for packet in packets {
            let opacity = (packet.opacity * 255.).round() as i32;
            for value in [packet.part, packet.cut, packet.blend, opacity, packet.texture]
                .into_iter()
                .chain(packet.points)
            {
                bytes.extend(value.to_le_bytes());
            }
        }
    }
    Ok(bytes)
}
