use anyhow::{Context, Result, ensure};
use kbcs_bridge::{
    render::{self, Command, Cut, Model, PaintInput, SceneInput},
    render_effects,
};
#[cfg(not(target_os = "emscripten"))]
use kbcs_data::{stage_media, store::Database};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::BTreeSet;

// JP16.1.0 0070b420 / 0070bec4。揺らすのは城の絵のみ。カメラ・HP表示・判定は動かさない。
pub(crate) fn castle_shift(frame: i32, active: bool) -> i32 {
    if active && frame % 2 == 1 { 4 } else { 0 }
}

fn shift_enemy_castle(commands: &mut [Command], zoom: f64, frame: i32, state: i32) {
    let shift = castle_shift(frame, state != 0);
    if shift != 0 {
        // 通常敵城はテクスチャ1の矩形で、背景を投影した後の座標。
        for command in commands.iter_mut().filter(|c| c.layer == 2 && c.texture == 1) {
            for x in command.points[..8].iter_mut().step_by(2) {
                *x += f64::from(shift) * zoom;
            }
        }
    }
}

fn yes() -> bool {
    true
}
fn zoom() -> f64 {
    1.
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Input {
    #[serde(default)]
    pub session: String,
    pub background: i64,
    pub width: f64,
    pub castle: Option<i64>,
    pub castle_set: i32,
    pub enemy_castle: Option<u32>,
    #[serde(default)]
    pub focus: i32,
    pub center: Option<f64>,
    #[serde(default = "zoom")]
    pub zoom: f64,
    #[serde(default)]
    pub frame: i32,
    #[serde(default = "yes")]
    pub show_enemy: bool,
    #[serde(default = "yes")]
    pub show_player: bool,
    #[serde(default = "yes")]
    pub show_effects: bool,
    #[serde(default)]
    pub viewport_width: i32,
    #[serde(default)]
    pub safe_left: u16,
    #[serde(default)]
    pub battle_rows: i32,
    #[serde(skip)]
    pub battle_slide: i32,
}
impl Input {
    pub fn key(&self) -> String {
        format!(
            "{}:{}:{:?}:{}:{:?}:{}",
            self.background,
            self.width,
            self.castle,
            self.castle_set,
            self.enemy_castle,
            self.session
        )
    }
}
fn core(code: u32) -> anyhow::Error {
    anyhow::anyhow!("描画コアの入力・計算エラー: {code}")
}
fn array<const N: usize>(value: &Value) -> Result<[i32; N]> {
    value
        .as_array()
        .context("描画の数値配列なし")?
        .iter()
        .map(|n| {
            n.as_i64()
                .and_then(|n| i32::try_from(n).ok())
                .context("描画の整数値が不正です")
        })
        .collect::<Result<Vec<_>>>()?
        .try_into()
        .map_err(|_| anyhow::anyhow!("描画の列数が不正です"))
}
#[cfg(not(target_os = "emscripten"))]
fn parsed_cuts(database: &Database, path: &str) -> Result<Vec<Cut>> {
    Ok(stage_media::cuts(database, path)
        .with_context(|| format!("分割定義の読み込み失敗: {path}"))?
        .into_iter()
        .map(|[x, y, width, height]| Cut {
            x,
            y,
            width,
            height,
        })
        .collect())
}
#[derive(Serialize, Deserialize)]
struct Asset {
    model: Model,
    texture: i32,
}
#[derive(Serialize)]
pub struct Frame<'a> {
    pub layout: render::Layout,
    pub commands: Vec<Command>,
    pub textures: &'a [Option<String>],
    pub animated: bool,
    pub missing: &'a [String],
    #[serde(rename = "backgroundMissing", skip_serializing_if = "Option::is_none")]
    pub background_missing: Option<&'a str>,
    pub issues: usize,
    pub frame: i32,
    pub core: &'static str,
    pub ruleset: u32,
    #[serde(rename = "computeMs")]
    pub compute_ms: f64,
    #[serde(rename = "drawMetrics", skip_serializing_if = "Option::is_none")]
    pub draw_metrics: Option<DrawMetrics>,
    #[serde(skip)]
    pub(crate) replay_scene_digest: Option<u64>,
}

#[derive(Default)]
pub(crate) struct SharedWeather<'a> {
    pub(crate) classic: Option<&'a [[i32; 3]]>,
    pub(crate) dust: &'a [kbcs_bridge::battle::Dust],
    pub(crate) snow: &'a [[i32; 5]],
    pub(crate) drift: &'a [[i32; 4]],
    pub(crate) rain: &'a [[i32; 7]],
    pub(crate) wind: &'a [[i32; 5]],
    pub(crate) bubbles: &'a [[i32; 6]],
    pub(crate) twilight: &'a [[i32; 8]],
}

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DrawMetrics {
    pub actor_commands: usize,
    pub effect_commands: usize,
    pub background_commands: usize,
    pub hud_commands: usize,
    pub culled_commands: usize,
    pub early_culled_commands: usize,
    pub pose_cache_hits: usize,
    pub pose_cache_misses: usize,
    pub pose_ms: f64,
    pub command_ms: f64,
}

impl DrawMetrics {
    pub(crate) fn measure_pose<T>(&mut self, evaluate: impl FnOnce() -> T) -> T {
        let started = std::time::Instant::now();
        let result = evaluate();
        self.pose_ms += started.elapsed().as_secs_f64() * 1000.;
        result
    }
}
#[derive(Serialize, Deserialize)]
struct EffectSetup {
    width: f64,
    parameters: Vec<Value>,
    counts: Vec<usize>,
}
#[derive(Serialize, Deserialize)]
pub struct Scene {
    #[serde(skip, default = "paint_buffer")]
    paint_buffer: Vec<Command>,
    background: Value,
    #[serde(skip)]
    source: Value,
    textures: Vec<Option<String>>,
    sizes: Vec<[i32; 2]>,
    castle: [i32; 3],
    assets: Vec<Asset>,
    #[serde(skip)]
    runtime: Option<render_effects::Runtime>,
    #[serde(skip)]
    replay_observation: bool,
    effect_setup: Option<EffectSetup>,
    actor: Option<Asset>,
    classic: i32,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    shared_weather: bool,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    shared_dust: bool,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    shared_snow: bool,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    shared_drift: bool,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    shared_snow_plain: bool,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    shared_rain: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    shared_wind: Option<bool>,
    #[serde(default, skip_serializing_if = "std::ops::Not::not")]
    shared_bubbles: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    shared_twilight: Option<i32>,
    cuts: Vec<Cut>,
    common: Vec<Cut>,
    issues: usize,
    missing: Vec<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    background_missing: Option<String>,
}
fn paint_buffer() -> Vec<Command> {
    vec![Command::default(); 16384]
}
impl Scene {
    #[cfg(not(target_os = "emscripten"))]
    pub fn player_parts(
        &mut self,
        database: &Database,
        cannon: u8,
        base: i32,
        decoration: i32,
    ) -> Result<()> {
        // 土台（003）、装飾（002）、主砲（000）の順に重ねる。
        for (index, part, id) in [(2, 3, base), (3, 2, decoration), (4, 0, i32::from(cannon))] {
            let path = format!("Number/nyankoCastle_{part:03}_{id:02}.png");
            self.sizes[index] = stage_media::image_size(database, &path)?;
            self.textures[index] = Some(path);
        }
        Ok(())
    }
    #[cfg(not(target_os = "emscripten"))]
    pub fn owned_castle(&mut self) {
        self.actor = None;
    }
    pub fn textures(&self) -> &[Option<String>] {
        &self.textures
    }
    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn validate_sortie_assets(&self, approval: Option<&str>) -> Result<()> {
        let other = self.missing.iter().filter(|path| Some(path.as_str()) != self.background_missing.as_deref())
            .map(String::as_str).collect::<Vec<_>>();
        ensure!(other.is_empty(), "ステージ素材が未収録です：{}", other.join(", "));
        match (self.background_missing.as_deref(), approval) {
            (Some(path), None) => anyhow::bail!("背景なしの出撃を確認してください：{path}"),
            (actual, approved) => ensure!(actual == approved, "背景なしの出撃条件が一致しません"),
        }
        Ok(())
    }

    pub fn castle_geometry(&self) -> [i32; 3] {
        self.castle
    }
    #[cfg(not(target_os = "emscripten"))]
    pub fn texture(&mut self, path: &str) -> i32 {
        if let Some(index) = self
            .textures
            .iter()
            .position(|p| p.as_deref() == Some(path))
        {
            return index as i32;
        }
        let index = self.textures.len();
        self.textures.push(Some(path.into()));
        index as i32
    }
    #[cfg(not(target_os = "emscripten"))]
    pub fn new(database: &Database, input: &Input) -> Result<Self> {
        ensure!(
            input.width.is_finite()
                && input.width > 0.
                && input.width <= 10000000.
                && input.background >= 0
                && (0..=3).contains(&input.castle_set),
            "ステージ描画の指定が不正です"
        );
        let source = stage_media::scene_source(database, input.background)?;
        let background = source["background"].clone();
        let prefix = ["ec", "wc", "sc", "rc"][input.castle_set as usize];
        let castle_image = input
            .castle
            .filter(|_| input.enemy_castle.is_none())
            .map(|id| format!("Image/{prefix}{id:03}.png"));
        let mut textures = vec![
            background["path"].as_str().map(str::to_owned),
            castle_image,
            Some("Number/nyankoCastle_003_00.png".into()),
            Some("Number/nyankoCastle_002_00.png".into()),
            Some("Number/nyankoCastle_000_00.png".into()),
            Some(if input.background == 13 { "Image/bubble.png" } else { "Image/bubble02.png" }.into()),
            Some("Image/bubble03_bg040.png".into()),
            Some("Number/000_a.png".into()),
        ];
        let paths = source["paths"].as_array().context("背景素材の索引なし")?;
        let base_image = background["path"].as_str().context("背景画像の指定なし")?;
        // 原本の索引に存在しない画像だけが対象。破損・破棄済み原本を黙って置き換えない。
        let background_missing = (!paths.iter().any(|path| path == base_image))
            .then(|| base_image.to_owned());
        let mut missing = Vec::new();
        let mut sizes = vec![[0; 2]; textures.len()];
        for (index, path) in textures.iter_mut().enumerate() {
            let Some(name) = path else { continue; };
            if index == 0 && background_missing.is_none() {
                sizes[0] = stage_media::image_size(database, name)?;
                continue;
            }
            if index != 0 && let Ok(size) = stage_media::image_size(database, name) {
                sizes[index] = size;
                continue;
            }
            if index < 5 {
                missing.push(name.clone());
            }
            *path = None;
        }
        let settings_path = format!(
            "Data/enemyCastleData{}.csv",
            ["0", "1", "2", "Legend"][input.castle_set as usize]
        );
        let settings = source["files"][&settings_path].as_str().unwrap_or("");
        let rows = stage_media::numeric_rows(settings.as_bytes())?
            .into_iter()
            .map(|(_, v)| v)
            .collect::<Vec<_>>();
        let castle = input
            .castle
            .and_then(|id| usize::try_from(id).ok())
            .and_then(|id| rows.get(id))
            .map(|r| {
                [
                    r.first().copied().flatten().unwrap_or(0) as i32,
                    r.get(1).copied().flatten().unwrap_or(0) as i32,
                    r.get(2).copied().flatten().unwrap_or(127) as i32,
                ]
            })
            .unwrap_or([0, 0, 127]);
        let cut_id = background["raw"][13].as_i64().context("背景の分割IDなし")?;
        let cuts = parsed_cuts(database, &format!("ImageData/bg{cut_id:02}.imgcut"))?;
        let common = parsed_cuts(database, "ImageData/000_a.imgcut")?;
        let classic = if [
            2, 3, 13, 14, 15, 26, 27, 33, 34, 40, 41, 46, 47, 55, 58, 72, 75, 81, 101, 123, 146,
            169, 197, 1008, 1074,
        ]
        .contains(&input.background)
        {
            input.background as i32
        } else {
            -1
        };
        let mut scene = Self {
            paint_buffer: paint_buffer(),
            background,
            source,
            textures,
            sizes,
            castle,
            assets: Vec::new(),
            runtime: None,
            replay_observation: false,
            effect_setup: None,
            actor: None,
            classic,
            shared_weather: false,
            shared_dust: false,
            shared_snow: false,
            shared_drift: false,
            shared_snow_plain: false,
            shared_rain: false,
            shared_wind: None,
            shared_bubbles: false,
            shared_twilight: None,
            cuts,
            common,
            issues: 0,
            missing,
            background_missing,
        };
        if let Some(id) = input.enemy_castle {
            let manifest = kbcs_data::motions::manifest(database, "jp", "enemy", id, 0)?;
            let body = &manifest["body"];
            let animation = body["animations"]
                .as_array()
                .into_iter()
                .flatten()
                .find(|v| v["key"] == "01")
                .or_else(|| body["animations"].as_array()?.first())
                .and_then(|v| v["key"].as_str())
                .unwrap_or("static");
            let image = body["image"]
                .as_str()
                .context("城型キャラの画像なし")?
                .to_owned();
            let model = crate::motion_pose::resource_model(&manifest, "body", animation)?;
            let texture = scene.textures.len() as i32;
            scene.sizes.push(stage_media::image_size(database, &image)?);
            scene.textures.push(Some(image));
            scene.actor = Some(Asset { model, texture });
        }
        Ok(scene)
    }
    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn prepare_effects(&mut self, database: &Database, input: &Input) -> Result<()> {
        if self.runtime.is_some() {
            return Ok(());
        }
        let mut id = input.background;
        let mut seen = BTreeSet::new();
        let data = loop {
            ensure!(seen.insert(id), "背景演出の参照が循環しています");
            let value = self.source["files"][format!("Data/bg{id:03}.json")]
                .as_str()
                .filter(|v| !v.trim().is_empty())
                .map(|text| serde_json::from_str::<Value>(text.trim_start_matches('\u{feff}')))
                .transpose()?
                .unwrap_or_else(|| json!({}));
            if let Some(next) = value["id"].as_i64() {
                id = next;
                continue;
            }
            break value;
        };
        let rows = stage_media::numeric_rows(
            self.source["files"]["Data/bg.csv"]
                .as_str()
                .context("背景原本なし")?
                .as_bytes(),
        )?;
        let cut = rows
            .iter()
            .map(|(_, r)| r)
            .find(|row| row.first().copied().flatten() == Some(id))
            .and_then(|row| row.get(13))
            .copied()
            .flatten()
            .context("背景演出の分割IDなし")?;
        let mut parameters = Vec::new();
        let mut counts = Vec::new();
        for segment in data["data"].as_array().into_iter().flatten() {
            let mut group = Vec::new();
            let resolve = |name: String| -> Result<String> {
                if let Some(path) = &self.background_missing
                    && path.strip_prefix("Image/") == Some(name.as_str())
                {
                    return Ok(path.clone());
                }
                ["ImageData/", "Image/", "Number/"]
                    .into_iter()
                    .map(|p| format!("{p}{name}"))
                    .find(|p| {
                        self.source["paths"]
                            .as_array()
                            .is_some_and(|paths| paths.iter().any(|v| v == p))
                    })
                    .with_context(|| format!("背景素材が未収録です: {name}"))
            };
            if segment["file"].is_object() {
                let file = &segment["file"];
                group.push((
                    resolve(file["image"].as_str().context("演出画像なし")?.into())?,
                    resolve(file["imgcut"].as_str().context("演出分割なし")?.into())?,
                    resolve(file["model"].as_str().context("演出モデルなし")?.into())?,
                    resolve(file["anime"].as_str().context("演出モーションなし")?.into())?,
                ));
            } else {
                let values = segment["model"]["values"]
                    .as_array()
                    .cloned()
                    .unwrap_or_else(|| vec![segment["model"]["value"].clone()]);
                for value in values {
                    let model = value.as_i64().context("演出モデルIDなし")?;
                    group.push((
                        resolve(format!("bg{id:03}.png"))?,
                        resolve(format!("bg{cut:02}.imgcut"))?,
                        resolve(format!("bg{cut:02}_{model:02}.mamodel"))?,
                        resolve(format!("bg{cut:02}_{model:02}.maanim"))?,
                    ));
                }
            }
            counts.push(group.len());
            parameters.push(segment.clone());
            for (image, cut, model, animation) in group {
                let files = &self.source["files"];
                let animation = if animation.ends_with(".mamodel") {
                    self.issues += 1;
                    None
                } else {
                    Some(files[&animation].as_str().context("演出モーション未収録")?)
                };
                let model = Model::parse(
                    files[&cut].as_str().context("演出分割未収録")?,
                    files[&model].as_str().context("演出モデル未収録")?,
                    animation,
                )
                .map_err(anyhow::Error::msg)?;
                let texture = self.textures.len() as i32;
                // 同じ欠損シートを使う場合も粒と時計を維持し、画像だけを描かない。
                if Some(image.as_str()) == self.background_missing.as_deref() {
                    self.sizes.push([0; 2]);
                    self.textures.push(None);
                } else {
                    self.sizes.push(stage_media::image_size(database, &image)?);
                    self.textures.push(Some(image));
                }
                self.assets.push(Asset { model, texture });
            }
        }
        self.effect_setup = Some(EffectSetup { width: input.width, parameters, counts });
        self.source = Value::Null;
        self.restore_effects()
    }

    pub fn set_replay_observation(&mut self, enabled: bool) {
        self.replay_observation = enabled;
    }

    /// 背景がない場合はNone。素材の版と描画要求はリプレイ側で別に照合する。
    pub fn replay_checkpoint(&self) -> Result<Option<u64>> {
        self.runtime
            .as_ref()
            .map(|value| value.replay_checkpoint().map_err(core))
            .transpose()
    }

    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn has_retail_bg137(&self) -> bool {
        self.source["files"]["Data/bg137.json"].as_str().is_some_and(|v|
            kbcs_data::source::hash(v.as_bytes())
                == "7ec9f3dcc596a26738fed1039457de8e06d183554207c0d45d403176050e6cf2"
        )
    }

    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn has_retail_snow(&self, background: i32) -> bool {
        if self.classic != background {
            return false;
        }
        let overlay = &self.source["files"][format!("Data/bg{background:03}.json")];
        match background {
            2 | 14 | 26 | 34 => overlay.is_null(),
            // 配信2版で共通のJSON重ね描画を保ち、雪の旧描画だけを無効化する。
            1074 => overlay.as_str().is_some_and(|value|
                kbcs_data::source::hash(value.as_bytes())
                    == "0b43853e8fcc09de6955f158e9495ff8fd1584f57db79d4d81d246113b0a215e"
            ),
            _ => false,
        }
    }

    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn has_retail_drift(&self, background: i32) -> bool {
        if self.classic != background {
            return false;
        }
        let overlay = &self.source["files"][format!("Data/bg{background:03}.json")];
        match background {
            3 | 27 => overlay.is_null(),
            197 => overlay.as_str().is_some_and(|value|
                kbcs_data::source::hash(value.as_bytes())
                    == "1fcbbf3ea1cbc0d68bafa236d42a742da8a12b55d883c4100a5614fdb8c75ac3"
            ),
            _ => false,
        }
    }

    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn has_retail_rain(&self, background: i32) -> bool {
        matches!(background, 46 | 47) && self.classic == background
            && self.source["files"][format!("Data/bg{background:03}.json")].is_null()
    }

    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn has_retail_wind_or_bubbles(&self, background: i32) -> bool {
        if self.classic != background || !self.source["files"][format!("Data/bg{background:03}.json")].is_null() {
            return false;
        }
        match background {
            13 | 15 | 72 => self.textures[5].is_some(),
            81 | 101 | 123 | 146 | 169 => self.textures[0].is_some() && self.cuts.get(20..22).is_some(),
            40 => self.textures[6].is_some(),
            _ => false,
        }
    }

    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn has_retail_twilight(&self, background: i32) -> bool {
        if self.classic != background {
            return false;
        }
        let overlay = &self.source["files"][format!("Data/bg{background:03}.json")];
        let cut = |id: usize| self.cuts.get(id).map(|c| [c.x, c.y, c.width, c.height]);
        match background {
            41 => overlay.is_null() && self.textures[0].as_deref() == Some("Image/bg041.png")
                && cut(20) == Some([916, 408, 107, 103]) && cut(21) == Some([772, 387, 45, 124]),
            55 => overlay.is_null() && self.textures[0].as_deref() == Some("Image/bg055.png")
                && cut(20) == Some([970, 458, 52, 52]),
            75 | 1008 => {
                let expected_overlay = if background == 1008 {
                    overlay.as_str().is_some_and(|value| kbcs_data::source::hash(value.as_bytes())
                        == "4335cc73ef366b9f998d0d7fcd42d6c1e3e678123c18801411cfa4dbddb9e6a9")
                } else {
                    overlay.is_null()
                };
                expected_overlay && self.textures[0].as_deref() == Some("Image/bg075.png")
                    && cut(21) == Some([916, 408, 107, 103]) && cut(22) == Some([772, 432, 66, 87])
            }
            _ => false,
        }
    }

    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn set_shared_weather(&mut self, background: i32) {
        // Leave the JSON/model overlay intact, only disable its old private classic particles.
        self.classic = -1;
        self.shared_weather = matches!(background, 33 | 58);
        self.shared_dust = background == 137;
        self.shared_snow = matches!(background, 2 | 14 | 26 | 27 | 34 | 1074);
        self.shared_drift = matches!(background, 3 | 27 | 197);
        self.shared_snow_plain = background == 14;
        self.shared_rain = matches!(background, 46 | 47);
        self.shared_wind = match background {
            13 | 15 | 72 => Some(false),
            81 | 101 | 123 | 146 | 169 => Some(true),
            _ => None,
        };
        self.shared_bubbles = background == 40;
        self.shared_twilight = matches!(background, 41 | 55 | 75 | 1008).then_some(background);
    }

    pub(crate) fn uses_shared_weather(&self) -> bool { self.shared_weather }
    pub(crate) fn uses_shared_dust(&self) -> bool { self.shared_dust }
    pub(crate) fn uses_shared_drift(&self) -> bool { self.shared_drift }
    pub(crate) fn uses_shared_snow(&self) -> bool { self.shared_snow }
    pub(crate) fn uses_shared_rain(&self) -> bool { self.shared_rain }
    pub(crate) fn uses_shared_wind(&self) -> bool { self.shared_wind.is_some() }
    pub(crate) fn uses_shared_bubbles(&self) -> bool { self.shared_bubbles }
    pub(crate) fn uses_shared_twilight(&self) -> bool { self.shared_twilight.is_some() }

    fn draw_shared_wind_or_bubbles(
        &self,
        layout: &render::Layout,
        wind: &[[i32; 5]],
        bubbles: &[[i32; 6]],
        commands: &mut Vec<Command>,
    ) -> Result<()> {
        if wind.is_empty() && bubbles.is_empty() {
            return Ok(());
        }
        // 005f0be8: 元の整数カメラへ直してから、原本と同じfloat演算で座標を切り捨てる。
        let left = layout.center - 480. / layout.zoom;
        let shift = (left * 10.).round() as i32 / 10 + layout.viewport_width as i32 - 960;
        let cosine = |degrees: i32| ((f64::from(degrees as f32) * std::f64::consts::PI) / 180.).cos() as f32;
        let sprite = |x: i32,y: i32,width: i32,height: i32,texture: i32,cut: [i32; 4]| {
            render::sprite(layout, &render::SpriteInput {
                rect: [left + f64::from(x),f64::from(y),f64::from(width),f64::from(height)],
                angle:0.,opacity:1.,texture,layer:3,blend:0,cut,
            }).map_err(core)
        };
        if self.shared_wind == Some(true) {
            // 100粒の状態を進めるが、拡張演出が表示するのは最初の50粒だけ。
            for p in wind.iter().take(50) {
                let cut = &self.cuts[20 + p[4] as usize];
                let (w,h) = (cut.width * p[3], cut.height * p[3]);
                let x = cosine(p[2].wrapping_mul(3)).mul_add(10., (p[0]-shift) as f32) - (w/200) as f32;
                if w/100 > 0 && h/100 > 0 {
                    commands.push(sprite(x as i32,p[1]-h/200,w/100,h/100,0,[cut.x,cut.y,cut.width,cut.height])?);
                }
            }
        } else {
            for p in wind {
                let x = cosine(p[2].wrapping_mul(18)).mul_add(10., (p[0]-shift) as f32);
                commands.push(sprite(x as i32,p[1],19,19,5,[0,0,self.sizes[5][0],self.sizes[5][1]])?);
            }
        }
        for p in bubbles {
            let wobble = (cosine(p[2].wrapping_mul(p[4])/100) * (p[3]*4) as f32) / 100.;
            let x = (wobble + (p[0]/100-shift) as f32) as i32;
            let size = p[3]/5;
            commands.push(sprite(x,p[1]/100,size,size,6,[0,0,self.sizes[6][0],self.sizes[6][1]])?);
        }
        Ok(())
    }

    fn draw_shared_twilight(
        &self,
        layout: &render::Layout,
        particles: &[[i32; 8]],
        commands: &mut Vec<Command>,
    ) -> Result<()> {
        let Some(background) = self.shared_twilight else { return Ok(()); };
        let left = layout.center - 480. / layout.zoom;
        let shift = (left * 10.).round() as i32 / 10 + layout.viewport_width as i32 - 960;
        let cut = |id: usize| {
            let c = &self.cuts[id];
            [c.x, c.y, c.width, c.height]
        };
        if background == 55 {
            const SCALE: [i32; 11] = [0, 33, 66, 100, 88, 75, 63, 50, 38, 25, 13];
            // 005f0094: additive flash. Age 0 retains the original zero-area command.
            let cut = cut(20);
            for p in particles {
                if let Some(&scale) = usize::try_from(p[0]).ok().and_then(|age| SCALE.get(age)) {
                    let size = cut[2] * scale;
                    commands.push(render::sprite(layout, &render::SpriteInput {
                        rect: [left + f64::from(p[1] - shift - size / 200),
                               f64::from(p[2] - size / 200), f64::from(size / 100), f64::from(size / 100)],
                        angle: 0., opacity: 1., texture: 0, layer: 1, blend: 1, cut,
                    }).map_err(core)?);
                }
            }
            return Ok(());
        }
        // Draw adjacent stored pairs in separate passes. Only the first 30 front
        // particles appear even though all 100 continue advancing the shared RNG.
        for (front, limit) in [(0, 100), (1, 30)] {
            for p in particles.iter().skip(front).step_by(2).take(limit) {
                let cut = cut(p[3] as usize);
                let (w, h) = (p[4] * cut[2] / 100, p[4] * cut[3] / 100);
                let (x, y) = (p[0] / 100 - shift + 4 + front as i32 * (p[2] % 2) * 2, p[1] / 100);
                let (sin, cos) = ((f64::from(p[6]) * -std::f64::consts::PI / 180.) as f32).sin_cos();
                let (x0, y0) = (-w / 2, -h / 2);
                let mut points = [0.; 16];
                for (i, (dx, dy)) in [(x0, y0), (x0, y0 + h), (x0 + w, y0 + h), (x0 + w, y0)].into_iter().enumerate() {
                    let (dx, dy) = (dx as f32, dy as f32);
                    points[2 * i] = f64::from((dx.mul_add(cos, dy * sin) + x as f32) as i32);
                    points[2 * i + 1] = f64::from(((-dx).mul_add(sin, dy * cos) + y as f32) as i32);
                }
                let command = Command {
                    texture: 0, layer: 1 + 2 * front as i32, count: 4,
                    opacity: f64::from(p[2].min(30) * 255 / 30) / 255., points, cut,
                    ..Default::default()
                };
                commands.push(render::transform(layout, &command, left, 0., 0.).map_err(core)?);
            }
        }
        Ok(())
    }

    pub fn restore_effects(&mut self) -> Result<()> {
        let Some(setup) = self.effect_setup.as_ref().filter(|_| self.runtime.is_none()) else {
            return Ok(());
        };
        let lengths = self.assets.iter()
            .map(|asset| asset.model.clock_lengths().map(|lengths| lengths[1]).map_err(core))
            .collect::<Result<Vec<_>>>()?;
        self.runtime = Some(
            render_effects::Runtime::new(
                setup.width,
                self.classic,
                &setup.parameters,
                &lengths,
                &setup.counts,
                0x12345678,
            )
            .map_err(core)?,
        );
        Ok(())
    }
    #[cfg(not(target_os = "emscripten"))]
    pub fn draw(&mut self, database: &Database, input: &Input) -> Result<Frame<'_>> {
        if input.show_effects {
            self.prepare_effects(database, input)?;
        }
        self.draw_with_castle_state(
            input,
            [0; 2],
            &mut DrawMetrics::default(),
            SharedWeather::default(),
        )
    }

    pub(crate) fn draw_with_castle_state(
        &mut self,
        input: &Input,
        castle_states: [i32; 2],
        metrics: &mut DrawMetrics,
        shared: SharedWeather<'_>,
    ) -> Result<Frame<'_>> {
        let SharedWeather {
            classic: shared_weather,
            dust: shared_dust,
            snow: shared_snow,
            drift: shared_drift,
            rain: shared_rain,
            wind: shared_wind,
            bubbles: shared_bubbles,
            twilight: shared_twilight,
        } = shared;
        let started = std::time::Instant::now();
        ensure!(
            (0..=1000000).contains(&input.frame),
            "表示フレームが範囲外です"
        );
        let cut = array::<4>(&self.background["cut"])?;
        let colors: Vec<_> = self.background["colors"]
            .as_array()
            .context("背景色なし")?
            .iter()
            .map(array::<3>)
            .collect::<Result<Vec<_>>>()?
            .into_iter()
            .flatten()
            .collect();
        let overlay = if self.background_missing.is_none() && self.background["overlay"].is_object() {
            let value = &self.background["overlay"];
            let start = array::<3>(&value["start"])?;
            let end = array::<3>(&value["end"])?;
            [
                start[0],
                start[1],
                start[2],
                end[0],
                end[1],
                end[2],
                value["alpha"].as_i64().context("重ね色の不透明度なし")? as i32,
            ]
        } else {
            [0, 0, 0, 0, 0, 0, -1]
        };
        let (layout, background_commands) = render::live_paint(
            &PaintInput {
                scene: SceneInput {
                    width: input.width,
                    center: input.center.unwrap_or(input.width),
                    zoom: input.zoom,
                    cut_height: cut[3],
                    castle: self.castle,
                    focus: input.focus,
                    viewport_width: input.viewport_width,
                    battle_rows: input.battle_rows,
                },
                cut,
                top: array(&self.background["top"]).unwrap_or_default(),
                colors: colors
                    .try_into()
                    .map_err(|_| anyhow::anyhow!("背景色の列数不正"))?,
                overlay,
                self_sizes: [
                    self.sizes[2][0],
                    self.sizes[2][1],
                    self.sizes[3][0],
                    self.sizes[3][1],
                    self.sizes[4][0],
                    self.sizes[4][1],
                ],
                show_enemy: i32::from(input.show_enemy && self.textures[1].is_some()),
                show_player: i32::from(input.show_player),
            },
            input.battle_slide,
            castle_states[0],
            input.frame,
            &mut self.paint_buffer,
        )
        .map_err(core)?;
        // 原本の描画上限ぶんは所有者が再利用し、有効な命令だけを返す。
        let mut commands = background_commands.to_vec();
        // 見た目だけ省く。カメラは原本の分割寸法を使い、城や追加演出はそのまま。
        if self.background_missing.is_some() {
            commands.retain(|command| command.layer != 0);
        }
        shift_enemy_castle(&mut commands, layout.zoom, input.frame, castle_states[1]);
        if input.show_enemy
            && let Some(actor) = &self.actor
        {
            let index = commands
                .iter()
                .position(|v| v.layer >= 2 && v.texture >= 2)
                .unwrap_or(commands.len());
            let mut actor_commands = Self::model_commands(
                metrics,
                actor,
                &layout,
                input.frame,
                true,
                true,
                None,
                320.,
                440.,
                0.,
                0..=0,
            )?;
            commands.splice(index..index, actor_commands.drain(..));
        }
        metrics.background_commands = commands.len();
        if input.show_effects {
            let particles = if self.shared_dust {
                &[]
            } else {
                self.runtime.as_mut().context("演出状態なし")?
                    .frame_for_view(input.frame, input.viewport_width).map_err(core)?
            };
            let sizes = [
                self.sizes[5][0],
                self.sizes[5][1],
                self.sizes[6][0],
                self.sizes[6][1],
            ];
            // The shared 33/58 particles are fixed at the last eligible outer update.
            // Recording, resizing and extra paints only consume these stored values.
            let classic = shared_weather.unwrap_or_default().iter().enumerate().map(|(i, p)| {
                let front = i >= 30;
                render_effects::Particle {
                    asset: -1, kind: if front { 7 } else { 6 }, front: i32::from(front),
                    x: f64::from(p[0]), y: f64::from(p[1]), alpha: f64::from(p[2]),
                    angle: if front { 60. } else { 0. }, scale: 1., sx: 1., sy: 1.,
                    color: [255; 3], ..Default::default()
                }
            });
            let dust = shared_dust.iter().filter(|p| p.wait == 0).map(|p|
                render_effects::Particle {
                    asset: 0, front: 1, x: f64::from(p.x), y: f64::from(p.y),
                    frame: f64::from(p.frame), scale: f64::from(p.scale),
                    sx: 1., sy: 1., alpha: f64::from(p.alpha), color: [255; 3],
                    ..Default::default()
                }
            );
            // Same sprite/tint palette as the classic snow renderer. Only the battle
            // advances the age/positions; paint never allocates or draws random numbers.
            let palette = [[255,255,255], [255,180,180], [180,255,180], [180,180,255],
                           [255,255,180], [255,180,255], [180,255,255]];
            let snow = shared_snow.iter().map(|p| render_effects::Particle {
                asset: -1, kind: 1, x: f64::from(p[0]), y: f64::from(p[1]),
                alpha: (f64::from(p[2]) * 0.45).to_radians().sin().max(0.) * 255.,
                sx: 1., sy: 1., scale: 1., color: if self.shared_snow_plain { palette[0] } else { palette[p[4] as usize] },
                ..Default::default()
            });
            let drift = shared_drift.iter().map(|p| render_effects::Particle {
                asset: -1, kind: 2, front: 1, x: f64::from(p[0])/100.,
                y: f64::from(p[1])/100., alpha: 255., sx: 1., sy: 1.,
                scale: 1., color: [255; 3], ..Default::default()
            });
            let rain = shared_rain.iter().map(|p| render_effects::Particle {
                asset: -1, kind: 10, front: 1, x: f64::from(p[0])/100.,
                y: f64::from(p[1])/100., alpha: 255., sx: 1., sy: 1.,
                scale: f64::from(p[3])/100., color: [255; 3],
                ..Default::default()
            });
            for particle in particles.iter().copied().chain(classic).chain(dust).chain(snow).chain(drift).chain(rain) {
                let particle = &particle;
                if particle.kind != 0 {
                    let command =
                        render_effects::weather(&layout, particle, &self.cuts, &self.common, sizes)
                            .map_err(core)?;
                    if command.count > 0 {
                        commands.push(command);
                    }
                    continue;
                }
                let asset = self
                    .assets
                    .get(particle.asset as usize)
                    .context("演出素材ID不正")?;
                {
                    let mut packets = Self::model_commands(
                        metrics,
                        asset,
                        &layout,
                        particle.frame as i32,
                        false,
                        false,
                        Some([
                            particle.scale,
                            particle.sx,
                            particle.sy,
                            particle.angle,
                            particle.alpha,
                        ]),
                        particle.x,
                        particle.y,
                        particle.spacing,
                        particle.spacing_min..=particle.spacing_max,
                    )?;
                    for packet in &mut packets {
                        packet.layer = if particle.front != 0 { 3 } else { 1 };
                    }
                    commands.append(&mut packets);
                }
            }
        }
        if input.show_effects {
            self.draw_shared_wind_or_bubbles(&layout, shared_wind, shared_bubbles, &mut commands)?;
            self.draw_shared_twilight(&layout, shared_twilight, &mut commands)?;
        }
        metrics.effect_commands = commands.len() - metrics.background_commands;
        commands.sort_by_key(|v| v.layer);
        let animated = self.classic >= 0 || !self.assets.is_empty() || self.actor.is_some()
            || self.uses_shared_wind() || self.uses_shared_bubbles() || self.uses_shared_twilight();
        Ok(Frame {
            layout,
            commands,
            textures: &self.textures,
            animated,
            missing: &self.missing,
            background_missing: self.background_missing.as_deref(),
            issues: self.issues,
            frame: input.frame,
            core: "C++",
            ruleset: kbcs_bridge::ruleset_version(),
            compute_ms: started.elapsed().as_secs_f64() * 1000.,
            draw_metrics: None,
            replay_scene_digest: if self.replay_observation {
                self.replay_checkpoint()?
            } else {
                None
            },
        })
    }
    #[allow(clippy::too_many_arguments)]
    fn model_commands(
        metrics: &mut DrawMetrics,
        asset: &Asset,
        layout: &render::Layout,
        frame: i32,
        repeat: bool,
        anchor: bool,
        root: Option<[f64; 5]>,
        x: f64,
        y: f64,
        spacing: f64,
        indexes: std::ops::RangeInclusive<i32>,
    ) -> Result<Vec<Command>> {
        if indexes.is_empty() {
            return Ok(Vec::new());
        }
        // 姿勢は間隔配置の全個体で同じ。世界座標変換だけを元の順番で繰り返す。
        let local = metrics
            .measure_pose(|| asset.model.pose_with_root(frame, repeat, anchor, 1, root))
            .map_err(core)?
            .into_iter()
            .map(|packet| {
                let cut = asset
                    .model
                    .cuts
                    .get(packet.cut as usize)
                    .context("描画分割ID不正")?;
                let mut command = Command {
                    texture: asset.texture,
                    layer: 2,
                    count: 4,
                    blend: packet.blend,
                    opacity: packet.opacity,
                    cut: [cut.x, cut.y, cut.width, cut.height],
                    ..Default::default()
                };
                for (target, source) in command.points.iter_mut().zip(packet.points) {
                    *target = f64::from(source);
                }
                Ok(command)
            })
            .collect::<Result<Vec<_>>>()?;
        let mut result = Vec::new();
        for index in indexes {
            for command in &local {
                result.push(render::instance(layout, command, x, y, spacing, index).map_err(core)?);
            }
        }
        Ok(result)
    }
}

#[test]
fn combat_extras_enemy_castle_moves_only_its_own_quad() {
    for zoom in [0.49, 0.75, 1., 1.5] {
        for (state, frame, dx) in [(0, 1, 0.), (1, 1, 4.), (1, 2, 0.), (2, 3, 4.)] {
            let mut commands = [0, 1, 2].map(|texture| Command {
                texture,
                layer: 2,
                count: 4,
                ..Default::default()
            });
            shift_enemy_castle(&mut commands, zoom, frame, state);
            for c in commands {
                for (i, x) in c.points.iter().enumerate() {
                    let moved = c.texture == 1 && i < 8 && i % 2 == 0;
                    assert_eq!(*x, if moved { dx * zoom } else { 0. });
                }
            }
        }
    }
}
