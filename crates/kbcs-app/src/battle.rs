use anyhow::{Context, Result, ensure};
use kbcs_bridge::{battle, battle_screen, render, stage};
#[cfg(not(target_os = "emscripten"))]
use kbcs_bridge::{actor, production};
#[cfg(not(target_os = "emscripten"))]
use kbcs_data::{equipment, formations::Document, store::Database};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
#[cfg(not(target_os = "emscripten"))]
use kbcs_data::inventory::CONTINUE_CAT_FOOD_COST as CONTINUE_COST;
#[cfg(target_os = "emscripten")]
const CONTINUE_COST: i64 = 30;
use std::collections::{BTreeMap, BTreeSet, HashMap, VecDeque};
use crate::scene::{DrawMetrics, SharedWeather};
#[path = "battle_inspector.rs"]
pub(super) mod inspector;
#[path = "battle_runtime.rs"]
pub mod runtime;

#[cfg(not(target_os = "emscripten"))]
#[path = "battle_roguelike.rs"]
mod rogue;
#[cfg(not(target_os = "emscripten"))]
#[path = "battle_fixed.rs"]
pub(crate) mod fixed;
#[cfg(not(target_os = "emscripten"))]
#[path = "battle_unit.rs"]
mod unit;
#[cfg(not(target_os = "emscripten"))]
use unit::{
    UnitCombos, UnitProfile, recharge_input, spawn_request, unit_combos, unit_hit_settings,
    unit_price, unit_profile, unit_treasures,
};
#[cfg(not(target_os = "emscripten"))]
pub(crate) use unit::detail;
#[cfg(not(target_os = "emscripten"))]
#[path = "battle_action.rs"]
mod action;
#[cfg(not(target_os = "emscripten"))]
pub(crate) use action::enemy as enemy_action;

#[cfg(not(target_os = "emscripten"))]
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Start {
    pub snapshot: Value,
    pub config: battle_screen::Config,
    pub state: battle_screen::State,
    pub scene: crate::scene::Input,
    #[serde(default)]
    pub require_exact: bool,
}

#[cfg(not(target_os = "emscripten"))]
fn set_sortie_items(
    native_kind: i32,
    worker_combo: i32,
    snapshot: &Value,
    screen: &mut battle_screen::Config,
    state: &mut battle_screen::State,
) {
    // JP16.1.0 005e6ec4 / 005e6f48。受信したmapではなくDBの種別を使う。
    if native_kind == -6 {
        screen.items = 0;
        screen.speed = 2; // ABIの切替上限。速度ボタンがなく、実際は等速。
        state.items_on = 0;
        state.speed_mode = 0;
        state.worker = worker_combo.clamp(0, 7);
        state.description_item = -1;
        state.description_wait = 0;
        if (200..=205).contains(&state.pending_control) {
            state.pending_control = -1;
            state.guard = 0;
        }
        return;
    }
    // 通常面では速度ボタンは常設し、持ち込みの有無で開始倍率と切替上限を決める。
    let equipped = snapshot["items"]["speedup"].as_bool() == Some(true);
    screen.items |= 1;
    screen.speed = if equipped && snapshot["speed"] == 3 {
        3
    } else {
        2
    };
    state.items_on = (state.items_on & !1) | i32::from(equipped);
    state.speed_mode = if equipped { screen.speed - 1 } else { 0 };
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Request {
    pub session: String,
    pub input: battle_screen::Input,
    pub scene: crate::scene::Input,
    #[serde(default)]
    pub packed: bool,
    #[serde(default)]
    pub debug: bool,
    #[serde(default)]
    pub compressed: bool,
    #[serde(default)]
    pub cheats: u32,
    #[serde(default)]
    pub skip_combos: bool,
    #[serde(default)]
    pub inspection: Option<Vec<inspector::Query>>,
    pub focus_actor: Option<i32>,
    pub phone_stats: Option<Value>,
    #[serde(default)]
    pub compact: bool,
    #[serde(default)]
    pub visible_only: bool,
    pub fast_motion: Option<bool>,
}

impl Request {
    pub(crate) fn viewport_only(&self) -> bool {
        self.fast_motion != Some(false) && self.packed && self.visible_only && !self.debug
    }

    fn motion_draw_mode(&self) -> MotionDrawMode {
        if self.fast_motion == Some(false) {
            MotionDrawMode::PerPart
        } else if self.viewport_only() {
            MotionDrawMode::VisibleBatched
        } else {
            MotionDrawMode::Batched
        }
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum MotionDrawMode {
    PerPart,
    Batched,
    VisibleBatched,
}

#[derive(Default)]
pub struct ActorDrawRanges {
    pub focus: Option<(usize, usize)>,
    pub preview: Option<[usize; 2]>,
}
#[derive(Serialize, Deserialize)]
pub struct Clip {
    pub model: render::Model,
    pub texture: i32,
}
#[derive(Serialize, Deserialize)]
pub struct MotionSet {
    pub death_frames: i32,
    pub clips: BTreeMap<i32, Clip>,
    pub name: String,
    pub character: Value,
}
fn actor_clip(action: i32) -> Option<i32> {
    match action {
        0 | 7 => Some(0),
        1 | 16 | 18 | 20 => Some(1),
        2 => Some(2),
        3 | 5 | 6 | 17 => Some(3),
        10 => Some(7),
        11 => Some(4),
        12 => Some(5),
        13 => Some(6),
        4 => Some(8),
        _ => None,
    }
}

#[derive(Serialize, Deserialize)]
pub struct Prepared {
    pub scene: crate::scene::Scene,
    pub data: BattleData,
    config: battle::Config,
    profiles: Vec<battle::Profile>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    interference: Vec<(usize, [i32; 4])>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    rogue_damage: Vec<(usize, [i32; 8])>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    rogue_extras: Vec<(usize, [i32; 2])>,
    rows: Vec<stage::Row>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    outer_rng_background: Option<i32>,
    hint_candidates: Vec<i32>,
    hint_lengths: Vec<i32>,
    reward_rules: battle::RewardRules,
    continue_policy: battle::ContinuePolicy,
}

#[derive(Serialize, Deserialize)]
pub struct BattleData {
    pub models: Vec<MotionSet>,
    #[serde(with = "effect_entries")]
    effects: BTreeMap<(i32, i32, i32), Clip>,
    pub key: String,
    pub title: Value,
    pub stage_sounds: Vec<i32>,
    pub stage_music: [i32; 2],
    combos: Vec<Value>,
    defeat_hints: Vec<Vec<String>>,
    boss_hp: Option<String>,
    continue_notice: Option<String>,
    continue_text: Option<(Vec<String>, String)>,
    #[serde(default)]
    god: Option<GodText>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    ex_messages: Vec<(i32, i32, String)>,
    cannon_clips: BTreeMap<i32, Clip>,
    cannon_cuts: Vec<render::Cut>,
    cannon_texture: i32,
    range_cuts: Vec<render::Cut>,
    range_texture: i32,
    castle_slot: i32,
    orb_icons: [Vec<[i32; 2]>; 10],
    sniper_cuts: [Vec<render::Cut>; 2],
    sniper_textures: [i32; 2],
    top_cuts: [Vec<render::Cut>; 2],
    top_textures: [i32; 2],
    #[serde(default, skip_serializing_if = "Option::is_none")]
    fever: Option<Clip>,
    title_draw: Option<(render::Cut, i32)>,
    precision: Value,
}

#[derive(Serialize, Deserialize)]
struct GodText {
    names: [String; 4],
    explanations: [String; 4],
    captions: Vec<[String; 2]>,
    introduction: [String; 2],
    explanation_lines: [[String; 2]; 4],
    supported: i32,
    clips: Vec<Clip>,
}

impl BattleData {
    #[cfg(not(target_os = "emscripten"))]
    pub(crate) fn god_costs(&self) -> [i64;4] {
        let Some(god)=&self.god else {return [0;4];};
        [20,10,5,90].map(i64::from).into_iter().enumerate().map(|(i,cost)|if god.supported & (1<<i) != 0 {cost}else{0}).collect::<Vec<_>>().try_into().unwrap()
    }

    pub fn active_combo_ids(&self) -> Vec<i64> {
        self.combos.iter().filter_map(|combo| combo["id"].as_i64()).collect()
    }
}

mod effect_entries {
    use super::*;

    type Entries = BTreeMap<(i32, i32, i32), Clip>;
    pub fn serialize<S: serde::Serializer>(value: &Entries, serializer: S) -> Result<S::Ok, S::Error> {
        serializer.collect_seq(value)
    }
    pub fn deserialize<'de, D: serde::Deserializer<'de>>(deserializer: D) -> Result<Entries, D::Error> {
        Ok(Vec::<((i32, i32, i32), Clip)>::deserialize(deserializer)?.into_iter().collect())
    }
}

pub struct Session {
    pub scene: crate::scene::Scene,
    pub core: battle::Battle,
    pub data: BattleData,
    rules: battle::Rules,
    pub combo_skipped: bool,
    replay_observation: bool,
    pub saved: Option<Value>,
    pub receipt_error: Option<String>,
    continue_balance: Option<i64>,
    continue_error: Option<String>,
    god_balance: Option<i64>,
    god_error: Option<String>,
    continues_on_camera: i32,
    ending_camera_applied: bool,
    poses: PoseCache,
}

impl Prepared {
    pub fn start(mut self) -> Result<Session> {
        self.scene.restore_effects()?;
        let mut core = native(battle::Battle::new(&self.config, &self.profiles, &self.rows))?;
        if let Some(id) = self.outer_rng_background {
            native(core.enable_outer_rng(id))?;
        }
        for (profile, values) in self.rogue_damage {
            native(core.rogue_damage(profile, values))?;
        }
        for (profile, values) in self.rogue_extras {
            native(core.rogue_extra(profile, values))?;
        }
        for (profile, values) in self.interference {
            native(core.interference(profile, values))?;
        }
        native(core.hints(
            &self.hint_candidates,
            &self.hint_lengths,
            self.data.defeat_hints.first().map_or(0, |lines| lines.len() as i32),
        ))?;
        native(core.reward_rules(&self.reward_rules))?;
        native(core.continue_policy(self.continue_policy))?;
        native(core.god_configure(self.data.god.is_some(), false, self.data.god.as_ref().map_or(0,|g|g.supported)))?;
        Ok(Session {
            scene: self.scene,
            core,
            data: self.data,
            rules: self.config.rules,
            combo_skipped: false,
            replay_observation: false,
            saved: None,
            receipt_error: None,
            continue_balance: None,
            continue_error: None,
            god_balance: None,
            god_error: None,
            continues_on_camera: 0,
            ending_camera_applied: false,
            poses: PoseCache::default(),
        })
    }
}

#[cfg(not(target_os = "emscripten"))]
fn integer(value: &Value) -> Result<i32> {
    value
        .as_i64()
        .and_then(|n| i32::try_from(n).ok())
        .context("戦闘の整数入力がありません")
}
fn native<T>(value: std::result::Result<T, u32>) -> Result<T> {
    value.map_err(|code| anyhow::anyhow!("戦闘コア: {code}"))
}

// JP16.1.0 00b03eb0：特殊ルール10は味方、敵の順でそれぞれ方式と値を持つ。
// 速度0の維持と本能・コンボ後の整数計算は従来どおり個体生成側で行う。
#[cfg(not(target_os = "emscripten"))]
fn apply_speed_rule(
    profiles: &mut [battle::Profile],
    parameters: Option<&Value>,
    precision: &mut kbcs_data::support::Precision,
) -> Result<()> {
    let Some(parameters) = parameters else {
        return Ok(());
    };
    let [ally_mode, ally, enemy_mode, enemy]: [i32; 4] =
        serde_json::from_value(parameters.clone()).context("移動速度ルールの4列が不正です")?;
    let by_side = [(ally_mode, ally), (enemy_mode, enemy)];
    if by_side.iter().any(|&(mode, value)| !matches!(mode, 1 | 2) || value < 0) {
        precision.note("stageRule", 10);
        return Ok(());
    }
    for profile in profiles {
        let &(mode, value) = by_side
            .get(profile.spawn.side as usize)
            .context("移動速度ルールの陣営が不正です")?;
        profile.definition.speed_rule = mode;
        profile.definition.speed_value = value;
    }
    Ok(())
}

#[cfg(not(target_os = "emscripten"))]
fn text(db: &Database, path: &str) -> Result<String> {
    Ok(String::from_utf8(db.source(path)?.3)?
        .trim_start_matches('\u{feff}')
        .into())
}
#[cfg(not(target_os = "emscripten"))]
fn catalog() -> Result<Value> {
    Ok(serde_json::from_str(
        include_str!("../../../ui/settings-catalog.js")
            .trim_start_matches('\u{feff}')
            .trim()
            .strip_prefix("export default ")
            .context("設定定義が不正です")?
            .trim_end_matches(';'),
    )?)
}
#[cfg(not(target_os = "emscripten"))]
fn inputs() -> Result<Value> {
    Ok(serde_json::from_str(
        include_str!("../../kbcs-data/resources/battle-inputs.json").trim_start_matches('\u{feff}'),
    )?)
}
#[cfg(not(target_os = "emscripten"))]
fn secondary_rules(constants: &Value) -> Result<(actor::WaveRules, actor::AreaRules)> {
    let parameter = |key: &str| integer(&constants["parameters"][key]);
    let clock_length =
        |address: &str, index: usize| integer(&constants["clocks"][address]["lengths"][index]);
    let waves = actor::WaveRules {
        small_interval: parameter("battle_wave_s_inter")?,
        small_start: parameter("battle_wave_s_frame1")?,
        small_end: parameter("battle_wave_s_frame2")?,
        motion_frames: [clock_length("0x30d8", 0)?, clock_length("0x3148", 0)?],
        game_mode: 0,
    };
    let areas = actor::AreaRules {
        summon_sound_frame: parameter("battle_demon_summon_se_frame")?,
        summon_frame: parameter("battle_demon_summon_frame")?,
        summon_motion: [clock_length("0x29d8", 0)?, clock_length("0x2a10", 0)?],
        explosion_frames: [
            parameter("battle_explosion_frame1")?,
            parameter("battle_explosion_frame2")?,
            parameter("battle_explosion_frame3")?,
            parameter("battle_explosion_frame4")?,
        ],
        explosion_widths: [
            parameter("battle_explosion_width1")?,
            parameter("battle_explosion_width2")?,
            parameter("battle_explosion_width3")?,
        ],
        explosion_damage: [
            parameter("battle_explosion_damage1")?,
            parameter("battle_explosion_damage2")?,
            parameter("battle_explosion_damage3")?,
        ],
    };
    Ok((waves, areas))
}

// 原本のatoi同様、整数接頭辞の後の注記を値へ含めない。
#[cfg(not(target_os = "emscripten"))]
fn cells(raw: &[String]) -> Result<Vec<i32>> {
    raw.iter()
        .map(|s| {
            let s = s.trim();
            let count = s
                .bytes()
                .enumerate()
                .take_while(|(i, c)| c.is_ascii_digit() || *i == 0 && (*c == b'-' || *c == b'+'))
                .count();
            if count == 0 {
                Ok(0)
            } else {
                Ok(s[..count].parse()?)
            }
        })
        .collect()
}

#[cfg(not(target_os = "emscripten"))]
fn secondary_sources<'a>(
    catalog: &'a Value,
    name: &str,
    side: i32,
) -> Result<(&'a Value, &'a [Value])> {
    let entries = catalog["entries"].as_array().context("効果一覧なし")?;
    let find = |id: &str| {
        entries
            .iter()
            .find(|entry| entry["id"] == id)
            .with_context(|| format!("戦闘効果モデルなし: {id}"))
    };
    let id = format!("{name}{}", if side == 1 { "_e" } else { "" });
    let entry = find(&id)?;
    // JP16.1.0 00a57298 / 005fb2e4 / 005fcb38。烈波・小烈波・爆波は画像とモデルが
    // 陣営別でも動作は共通。敵小烈波の _e02 を選ぶと終了時の破片のYがずれる。
    let motion = if side == 1
        && matches!(
            name,
            "skill_volcano" | "skill_smallvolcano" | "skill_explosion"
        ) {
        find(name)?
    } else {
        entry
    };
    let animations = motion["animations"]
        .as_array()
        .context("効果モーションなし")?;
    Ok((entry, animations))
}

#[cfg(not(target_os = "emscripten"))]
fn load_model(
    db: &Database,
    cut: &str,
    model: &str,
    animation: Option<&str>,
) -> Result<render::Model> {
    let a = animation.map(|path| text(db, path)).transpose()?;
    render::Model::parse(&text(db, cut)?, &text(db, model)?, a.as_deref())
        .map_err(anyhow::Error::msg)
}
#[cfg(not(target_os = "emscripten"))]
fn motion(
    db: &Database,
    scene: &mut crate::scene::Scene,
    region: &str,
    side: i32,
    id: u32,
    form: usize,
    revive: i32,
) -> Result<(actor::Motion, i32, i32, MotionSet)> {
    let manifest = kbcs_data::motions::resources(
        db,
        region,
        if side == 0 { "unit" } else { "enemy" },
        id,
        form,
    )?;
    let mut motion = actor::Motion::default();
    let mut clips = BTreeMap::new();
    let mut body_frames = 0;
    let mut death_frames = 0;
    let resource = &manifest["body"];
    let cut = resource["cut"].as_str().context("分割原本なし")?;
    let model = resource["model"].as_str().context("モデル原本なし")?;
    let base = load_model(db, cut, model, None)?;
    let boundary = native(base.contact(if side == 0 { 1 } else { 0 }))?[0];
    for (resource, soul) in [(&manifest["body"], false), (&manifest["soul"], true)] {
        if resource.is_null() {
            continue;
        }
        let image = resource["image"].as_str().context("画像原本なし")?;
        let texture = scene.texture(image);
        let cut = resource["cut"].as_str().context("分割原本なし")?;
        let model = resource["model"].as_str().context("モデル原本なし")?;
        let cut_text = text(db, cut)?;
        let model_text = text(db, model)?;
        for animation in resource["animations"]
            .as_array()
            .context("モーション一覧なし")?
        {
            let key = animation["key"].as_str().context("モーション番号なし")?;
            let index = if soul {
                9
            } else {
                match key {
                    "_soul" => 8,
                    "_entry" => 7,
                    "_zombie00" => 4,
                    "_zombie01" => 5,
                    "_zombie02" => 6,
                    _ => {
                        let Ok(index) = key.parse::<i32>() else {
                            continue;
                        };
                        index
                    }
                }
            };
            let animation = animation["path"]
                .as_str()
                .map(|path| text(db, path))
                .transpose()?;
            let m = render::Model::parse(&cut_text, &model_text, animation.as_deref())
                .map_err(anyhow::Error::msg)?;
            let lengths = native(m.clock_lengths())?;
            if index == 9 {
                death_frames = lengths[0];
            } else if index == 8 {
                body_frames = lengths[0];
            } else if (0..8).contains(&index) {
                motion.encoded[index as usize] = lengths[0];
                motion.plain[index as usize] = lengths[1];
            }
            clips.insert(index, Clip { model: m, texture });
        }
    }
    if revive >= 0 {
        // 009f560c: 復帰はbattle_entry、通常死亡はbattle_soul。共通の時計にしない。
        let stem = format!("battle_entry_{revive:03}");
        let model = load_model(
            db,
            &format!("ImageData/{stem}.imgcut"),
            &format!("ImageData/{stem}.mamodel"),
            Some(&format!("ImageData/{stem}.maanim")),
        )?;
        motion.soul_frames = native(model.clock_lengths())?[0];
        let texture = scene.texture(&format!("Number/{stem}.png"));
        clips.insert(10, Clip { model, texture });
    }
    Ok((
        motion,
        boundary,
        body_frames,
        MotionSet {
            death_frames,
            clips,
            name: manifest["character"]["name"].as_str().unwrap_or("").into(),
            character: manifest["character"].clone(),
        },
    ))
}
impl Session {
    #[cfg(not(target_os = "emscripten"))]
    pub fn prepare(
        root: &std::path::Path,
        region: &str,
        start: Start,
        persist_rewards: bool,
        replay: bool,
    ) -> Result<(Prepared, crate::battle_rewards::Receipt)> {
        let database = Database::open(root, region)?;
        let metadata = database.metadata()?;
        let snapshot = &start.snapshot;
        let settings = catalog()?;
        let constants = inputs()?;
        for (path, source) in constants["sources"]
            .as_object()
            .context("戦闘入力の出典なし")?
        {
            if let Some(matches) = kbcs_data::compatibility::source_matches(
                &database,
                path,
                source["sha256"].as_str().context("入力SHAなし")?,
            )? {
                ensure!(
                    matches
                        || path == "Data/param.tsv"
                            && kbcs_data::compatibility::parameters_match(
                                &database,
                                &constants["parameters"]
                            )?,
                    "戦闘入力の原本SHAまたは参照値が一致しません: {path}"
                );
            }
        }
        for source in constants["clocks"]
            .as_object()
            .context("効果時計なし")?
            .values()
        {
            if let Some(path) = source["path"].as_str()
                && let Some(matches) = kbcs_data::compatibility::source_matches(
                    &database,
                    path,
                    source["source"]["sha256"].as_str().context("時計SHAなし")?,
                )?
            {
                ensure!(matches, "効果時計の原本SHAが一致しません: {path}");
            }
        }
        ensure!(
            kbcs_data::compatibility::calculation_version(&database)?.is_some()
                && (snapshot["version"].is_null()
                    || snapshot["version"].as_str() == metadata.get("version").map(String::as_str))
                && snapshot["buildId"].as_str() == metadata.get("build_id").map(String::as_str),
            "戦闘入力とDBの版が一致しません"
        );
        let mut document: Document = serde_json::from_value(snapshot["formation"].clone())?;
        let equipment = equipment::Catalog::read(&database)?;
        let map_key = snapshot["map"]["key"].as_str().context("マップIDなし")?;
        let data = if let Some(path) = snapshot["stage"]["patternSource"].as_str() {
            kbcs_data::stages::variant_catalog(
                &database,
                region,
                map_key,
                i64::from(integer(&snapshot["stage"]["index"])?),
                path,
            )?
        } else {
            kbcs_data::stages::catalog_map(&database, region, Some(map_key))?
        };
        let map = &data["maps"][0];
        let stage = data["stages"]
            .as_array()
            .context("ステージなし")?
            .iter()
            .find(|s| s["index"] == snapshot["stage"]["index"])
            .context("面が見つかりません")?;
        let mut precision = kbcs_data::support::Precision::checked();
        let known_interference = kbcs_data::support::jp_interference(&metadata);
        if metadata.get("version").map(String::as_str) != settings["version"].as_str() {
            precision.note("ruleset", kbcs_bridge::ruleset_version().into());
        }
        for rule in map["rules"].as_array().into_iter().flatten() {
            if rule["support"] == "unsupported" {
                precision.note(
                    "stageRule",
                    rule["id"].as_i64().context("特殊ルールIDが不正です")?,
                );
            }
        }
        ensure!(
            stage["source"] == snapshot["stage"]["source"],
            "ステージ原本が一致しません"
        );
        let width = integer(&stage["width"])?
            .checked_mul(4)
            .context("幅の範囲外")?;
        let kind = integer(&map["nativeMode"])?;
        let crown = integer(&snapshot["crown"])?;
        ensure!(crown > 0 && map["stars"].get((crown - 1) as usize).is_some(), "冠が範囲外です");
        let fixed_sortie = match snapshot.get("formationMode") {
            None => false,
            Some(value) if value == "fixed" => true,
            _ => anyhow::bail!("出撃編成のモードが不正です"),
        };
        if fixed_sortie {
            let supplied = serde_json::to_value(&document)?;
            document = fixed::resolve(&database, stage, crown, document, &settings)?;
            ensure!(serde_json::to_value(&document)? == supplied, "固定編成を出撃準備から読み直してください");
        }
        document.validate_with_equipment(region, &equipment)?;
        for member in document.slots.iter_mut().flatten() {
            if !fixed_sortie {
                member.form = member.effective_form(&database, region)?.index as u8;
            }
        }

        let rogue = rogue::resolve(
            &database, kbcs_data::support::jp_1610(&metadata), integer(&map["nativeId"])?, crown,
            snapshot.get("roguelikeDamageBuffs"), &mut precision,
        )?;
        if rogue.is_some() {
            // 00b0713c / 00b034f8 / 0068bde4: アカウント側の通常本能・本能玉とは併用しない。
            for member in document.slots.iter_mut().flatten() {
                member.talents.clear();
                member.orbs.clear();
            }
        }
        let mut environment = actor::Environment {
            unit_modes: [1, 0],
            stage_width: width,
            castle_slot: -1,
            stage_kind: kind,
            zombie: i32::from(map["series"].as_str().is_some_and(|s| s.ends_with('Z'))),
            chapter_rate: if kind < 3 {
                [0, 5, 30][integer(&map["number"])? as usize]
            } else {
                0
            },
            crown: integer(&map["stars"][crown as usize - 1])?,
            hp_percent: 100,
            attack_percent: 100,
            orb_stage: match integer(&map["nativeKind"])? {
                0 => 9,
                -9 => 16,
                -8 if map["number"] == 68 => 16,
                _ => 0,
            },
            ..Default::default()
        };
        let mut hit = actor::HitContext::default();
        unit_treasures(&settings, &document.profile, kind, &mut environment, &mut hit)?;
        let UnitCombos {
            groups: combo_groups,
            global,
            units: unit_combos,
            prices: cost_combos,
            active: mut active_combos,
        } = unit_combos(&database, region, &document.slots, &mut precision)?;
        environment.combos = global;
        let parameter = |name: &str| integer(&constants["parameters"][name]);
        // 0088fde0は構成数でstable_sortする。同数ならCSVの順を保つ。
        active_combos.sort_by_key(|combo| combo.members.len());
        environment.parameters = [
            parameter("battle_af_death_volcano_distance")?,
            parameter("battle_af_death_volcano_width")?,
        ];
        unit_hit_settings(&settings, &constants, &document.profile, &mut hit)?;
        if rogue.is_some() {
            rogue::damage_parts(&settings, &constants, &document.profile, &mut hit)?;
        }
        let facility = |id: &str| -> Result<i32> {
            let v = &document.profile["facilities"][id];
            Ok(integer(&v["level"])? + integer(&v["plus"])? - 1)
        };
        let clock_length =
            |address: &str, index: usize| integer(&constants["clocks"][address]["lengths"][index]);
        let (waves, areas) = secondary_rules(&constants)?;
        let mut clock = actor::Clock {
            encoded: [0; 4],
            plain: [0; 4],
            forms: [[0; 51]; 2],
            kill_orb: [0; 51],
            kill_threshold: parameter("battle_powerup_kill_enemy")?,
        };
        for (i, address) in ["0x1de8", "0x1988", "0x1a68", "0x2168"].iter().enumerate() {
            clock.encoded[i] = clock_length(address, 0)?;
            clock.plain[i] = clock_length(address, 1)?;
        }
        let native_kind = integer(&map["nativeKind"])?;
        if native_kind == -6 && snapshot.get("battleOrders").is_some() {
            ensure!(
                !snapshot["items"]
                    .as_object()
                    .is_some_and(|items| items.values().any(|v| v == true)),
                "チャレンジバトルではアイテムを使えません。アイテムなしの戦闘JSONを指定してください"
            );
        }
        let mut screen = start.config;
        let mut state = start.state;
        if fixed_sortie {
            screen.worker_level = facility("worker")?;
            screen.wallet_level = facility("wallet")?;
            screen.attack_level = facility("cannonAttack")?;
            screen.charge_level = facility("cannonCharge")?;
            screen.income_treasure = environment.treasures[3];
            screen.wallet_treasure = environment.treasures[4];
            screen.charge_treasure = environment.treasures[1];
            screen.speed_treasure = environment.treasures[17];
            screen.income_combo = global[8];
            screen.wallet_combo = global[9];
            screen.charge_combo = global[7];
            screen.charge_start_combo = global[3];
            screen.present = std::array::from_fn(|i| i32::from(document.slots[i].is_some()));
        }
        set_sortie_items(native_kind, global[4], snapshot, &mut screen, &mut state);
        let omitted_background = snapshot.get("omitBackgroundAsset").map(|value| {
            value.as_str().context("背景なしの出撃指定が不正です")
        }).transpose()?;
        if omitted_background.is_some() {
            // 欠損を理由に別の背景・城・地形へ差し替えることはできない。
            ensure!(
                stage["background"].as_i64() == Some(start.scene.background)
                    && stage["width"].as_f64() == Some(start.scene.width)
                    && stage["castle"].as_i64() == start.scene.castle
                    && stage["castleSet"].as_i64().unwrap_or(3) == i64::from(start.scene.castle_set)
                    && stage["enemyCastle"].as_u64() == start.scene.enemy_castle.map(u64::from),
                "背景なしの出撃条件がステージデータと一致しません"
            );
        }
        let mut scene = crate::scene::Scene::new(&database, &start.scene)?;
        scene.validate_sortie_assets(omitted_background)?;
        let mut sniper_cuts = [Vec::new(), Vec::new()];
        let mut sniper_textures = [-1; 2];
        {
            for (i, image, cut) in [
                (0, "Image/img043.png", "ImageData/img043.imgcut"),
                (1, "Number/000_a.png", "ImageData/000_a.imgcut"),
            ] {
                if i == 0 && screen.items & (1 << 5) == 0 {
                    continue;
                }
                sniper_textures[i] = scene.texture(image);
                sniper_cuts[i] = kbcs_data::stage_media::cuts(&database, cut)?
                    .into_iter()
                    .map(|[x, y, width, height]| render::Cut {
                        x,
                        y,
                        width,
                        height,
                    })
                    .collect();
            }
        }

        let mut profiles = Vec::new();
        let mut interference = Vec::new();
        let mut rogue_damage = Vec::new();
        let mut rogue_extras = Vec::new();
        let mut models = Vec::new();
        scene.owned_castle();
        environment.castle_x = 3200;
        environment.castle_scale = scene.castle_geometry()[2];
        environment.castle_offset = scene.castle_geometry()[0];
        let rule = |id: i32| {
            map["rules"]
                .as_array()
                .and_then(|rules| rules.iter().find(|r| r["id"] == id))
                .map(|r| &r["parameters"])
        };
        let mut rules = battle::Rules {
            native_kind,
            score_type: if matches!(native_kind, 3 | 4) {
                1
            } else if stage["scoreRewards"]
                .as_array()
                .is_some_and(|v| !v.is_empty())
                && kbcs_bridge::score::stage_available(
                    integer(&map["nativeMode"])?,
                    map["scoreId"].as_i64().unwrap_or(-1) as i32,
                    1,
                )
            {
                2
            } else {
                0
            },
            time_limit: stage["timeLimit"]
                .as_i64()
                .map(i32::try_from)
                .transpose()?
                .unwrap_or(0),
            total_limit: rule(7).map(|v| integer(&v[0])).transpose()?.unwrap_or(-1),
            production_kind: parameter("battle_af_condition_production_type")?,
            recharge_fixed: i32::from(rule(1).is_some()),
            cost_chapter: if kind < 3 {
                integer(&map["number"])?
            } else {
                1
            },
            ..Default::default()
        };
        ensure!(
            unit_combos.len() <= rules.unit_combos.len(),
            "対象限定コンボのキャラ数が多すぎます"
        );
        rules.unit_combo_count = unit_combos.len() as i32;
        for (out, (&unit_id, &values)) in rules.unit_combos.iter_mut().zip(&unit_combos) {
            *out = battle::UnitCombo { unit_id, values };
        }
        for (i, out) in rules.production_periods.iter_mut().enumerate() {
            *out = parameter(&format!("battle_af_condition_production_{i}"))?;
        }
        if let Some(parameters) = rule(8) {
            let values = parameters.as_array().context("追加生産ルールの列なし")?;
            ensure!(values.len() == 3, "追加生産ルールの列数不正");
            for (out, value) in rules.extra_rule.iter_mut().zip(values) {
                *out = integer(value)?;
            }
        }
        if let Some(point) = stage["pointRules"]["raw"].as_object() {
            let bytes = kbcs_data::source::asset(&database, root, "Data/PointStageSettings.json")?;
            let point_maps: Value =
                serde_json::from_str(std::str::from_utf8(&bytes)?.trim_start_matches('\u{feff}'))?;
            let map_id = integer(&map["nativeId"])?;
            ensure!(
                point_maps["PointID"]
                    .as_object()
                    .is_some_and(|points| points.values().any(|v| v["MapID"]
                        .as_array()
                        .is_some_and(|maps| maps.iter().any(|m| *m == map_id)))),
                "イベントPtのマップ対応なし"
            );
            rules.score_type = 3;
            rules.point.kind = integer(&point["RuleType"])?;
            let values = point["Parameters"]
                .as_array()
                .context("イベントPtの列なし")?;
            ensure!(
                values.len() >= 3 && values.len() % 2 == 1,
                "イベントPtの列数不正"
            );
            rules.point.rate = integer(&values[0])?;
            let mut tiers = BTreeMap::new();
            for pair in values[1..].as_chunks::<2>().0 {
                tiers.insert(integer(&pair[1])?, integer(&pair[0])?);
            }
            ensure!(
                tiers.len() <= rules.point.tiers.len(),
                "イベントPtの区間が多すぎます"
            );
            rules.point.tier_count = tiers.len() as i32;
            for (out, (threshold, rate)) in rules.point.tiers.iter_mut().zip(tiers) {
                *out = [threshold, rate];
            }
            if let Some(parameters) = rule(12) {
                let values = parameters.as_array().context("フィーバーの列なし")?;
                ensure!((3..=10).contains(&values.len()), "フィーバーの列数不正");
                rules.point.fever_count = values.len() as i32;
                for (out, value) in rules.point.fever.iter_mut().zip(values) {
                    *out = integer(value)?;
                }
            }
        }
        if let Some(parameters) = rule(3) {
            let values = parameters.as_array().context("同時出撃制限の列なし")?;
            ensure!(values.len() == 6, "同時出撃制限の列数不正");
            for (out, value) in rules.rarity_limits.iter_mut().zip(values) {
                *out = integer(value)?;
            }
        }
        if let Some(types) = map["scoreBonus"]["raw"]["BonusType"].as_object() {
            hit.effects.notifications = 1;
            for (key, value) in types {
                let index: usize = key.parse()?;
                ensure!(index < rules.bonus.len(), "スコアボーナス種別範囲外");
                rules.bonus[index] = integer(&value["Parameters"][0])?;
            }
        }
        let cannon_id = i32::from(document.cannon.id);
        scene.player_parts(
            &database,
            document.cannon.id,
            integer(&document.profile["cannon"]["base"]["id"])?,
            integer(&document.profile["cannon"]["decoration"]["id"])?,
        )?;
        let cannon_rows = constants["cannon"]["status"]
            .as_array()
            .context("城砲の定義なし")?;
        let status = cannon_rows
            .iter()
            .find(|row| row[0] == cannon_id)
            .context("選択した城砲の定義なし")?;
        let status: [i32; 6] = status
            .as_array()
            .context("城砲の列なし")?
            .iter()
            .skip(1)
            .take(6)
            .map(integer)
            .collect::<Result<Vec<_>>>()?
            .try_into()
            .map_err(|_| anyhow::anyhow!("城砲の列数不足"))?;
        let cannon_growth = constants["cannon"]["growth"]
            .as_array()
            .context("城砲の成長表なし")?
            .iter()
            .filter(|row| row[0] == cannon_id)
            .map(|row| {
                Ok(kbcs_bridge::cannon::Growth {
                    kind: integer(&row[1])?,
                    end: integer(&row[2])?,
                    value1: integer(&row[3])?,
                    value2: integer(&row[4])?,
                    easing: integer(&row[5])?,
                })
            })
            .collect::<Result<Vec<_>>>()?;
        let castle = native(kbcs_bridge::cannon::setup(
            &kbcs_bridge::cannon::Setup {
                kind: cannon_id,
                level: i32::from(document.cannon.level.max(1)),
                range_level: facility("cannonRange")?,
                attack_level: facility("cannonAttack")?,
                treasure: environment.treasures[2],
                combo: environment.combos[6],
                status,
            },
            &cannon_growth,
        ))?;
        let mut cannon_rules = kbcs_bridge::cannon::Rules {
            encoded: [-1, -1, -1, clock_length("0x30d8", 0)?],
            attack_rate: rule(9)
                .map(|p| p.get(0).context("砲攻撃補正なし").and_then(integer))
                .transpose()?
                .unwrap_or(100),
        };
        let mut cannon_clips = BTreeMap::new();
        let cannon_cuts = kbcs_data::stage_media::cuts(
            &database,
            &format!("ImageData/nyankoCastle_001_{cannon_id:02}_00.imgcut"),
        )?
        .into_iter()
        .map(|[x, y, width, height]| render::Cut {
            x,
            y,
            width,
            height,
        })
        .collect();
        let cannon_texture =
            scene.texture(&format!("Number/nyankoCastle_001_{cannon_id:02}_00.png"));

        for phase in 0..3 {
            let stem = format!("nyankoCastle_001_{cannon_id:02}_{phase:02}");
            let animation = format!("ImageData/{stem}.maanim");
            if !database.connection.query_row(
                "SELECT EXISTS(SELECT 1 FROM asset_reference WHERE path=?1)",
                [&animation],
                |row| row.get::<_, bool>(0),
            )? {
                break;
            }
            let model = load_model(
                &database,
                &format!("ImageData/nyankoCastle_001_{cannon_id:02}_00.imgcut"),
                &format!("ImageData/{stem}.mamodel"),
                Some(&animation),
            )?;
            cannon_rules.encoded[phase] = native(model.clock_lengths())?[0];
            let texture = scene.texture(&format!("Number/nyankoCastle_001_{cannon_id:02}_00.png"));
            cannon_clips.insert(phase as i32, Clip { model, texture });
        }
        // 008cfcf0はマップ・冠・面が固定編成の行と一致する場合に集計値を抑止する。
        let fixed_formation = stage["formation"]["selected"].as_i64() == Some(i64::from(crown) - 1);
        if fixed_formation && !fixed_sortie {
            // 00907a78 / 005b22a8: 固定編成では施設などの値も別。自由編成を強制変更しない。
            precision.note("fixedFormation", i64::from(integer(&map["nativeId"])?));
        }
        let mut orb_icons: [Vec<[i32; 2]>; 10] = Default::default();
        let mut members: Vec<_> = document
            .slots
            .iter()
            .enumerate()
            .filter_map(|(slot, member)| member.clone().map(|member| (slot, member)))
            .collect();
        if cannon_id == 2 {
            members.push((
                10,
                kbcs_data::formations::Member {
                    unit_id: u32::try_from(castle.words[26])?,
                    form: 0,
                    level: 1,
                    plus: 0,
                    talents: BTreeMap::new(),
                    orbs: Vec::new(),
                },
            ));
        }
        for (slot, member) in members.clone() {
            let parent = database.form(region, member.unit_id, member.form as usize)?;
            if let Some(id) = parent.raw.get(110).copied().flatten().filter(|id| *id >= 0) {
                let child = database.form(region, u32::try_from(id)?, 0)?;
                let level = (i64::from(member.level) + i64::from(member.plus))
                    .min(child.max_level + child.plus_level);
                members.push((
                    slot + 11,
                    kbcs_data::formations::Member {
                        unit_id: id as u32,
                        form: 0,
                        level: level.min(child.max_level) as u16,
                        plus: (level - child.max_level).max(0) as u16,
                        talents: BTreeMap::new(),
                        orbs: Vec::new(),
                    },
                ));
            }
        }
        for (slot, member) in &members {
            let slot = *slot;
            let form = database.form(region, member.unit_id, member.form as usize)?;
            if slot < 10 {
                rules.slot_rarity[slot] = i32::try_from(form.rarity)?;
            }
            ensure!(
                member.level as i64 <= form.max_level && member.plus as i64 <= form.plus_level,
                "キャラレベル範囲外"
            );
            let talents = kbcs_data::talents::read(&database.connection, region, member.unit_id)?;
            let UnitProfile {
                mut definition,
                interference: boost,
                orbs,
                orb_count,
                icons,
                ..
            } = unit_profile(
                member,
                &form,
                &talents,
                &equipment,
                !fixed_formation && rogue.is_none(),
                known_interference,
                &mut precision,
            )?;
            let mut bases = [definition.cells[6], definition.cells[7]];
            if let Some(mode) = &rogue {
                let bonus = mode.apply(member.unit_id, form.rarity, &mut definition);
                rogue_damage.push((profiles.len(), bonus.damage));
                if slot < 10 && rule(8).is_none() && bonus.extra[0] > 0 {
                    rogue_extras.push((profiles.len(), bonus.extra));
                }
                // 得点計算などで使う原本の cells は変えず、生産用の基礎値にだけ適用する。
                if bonus.rates != [0; 2] {
                    bases = native(production::rogue_bases(bases, bonus.rates))?;
                }
            }
            if let Some(out) = orb_icons.get_mut(slot) {
                *out = icons;
            }
            let (motion, boundary, death_body_frames, model) = motion(
                &database,
                &mut scene,
                region,
                0,
                member.unit_id,
                member.form as usize,
                definition.cells[66],
            )?;
            let spawn = spawn_request(member, &definition);
            let mut recharge_input = recharge_input(
                &definition, member, facility("research")?, &environment,
                unit_combos.get(&(member.unit_id as i32)).map_or(0, |v| v[11]),
            );
            recharge_input.base = bases[1];
            recharge_input.stage_percent = rule(6)
                    .map(|v| integer(&v[form.rarity as usize]))
                    .transpose()?
                    .unwrap_or(100);
            recharge_input.override_frames = rule(1).map(|v| integer(&v[0])).transpose()?.unwrap_or(-1);
            let recharge = native(production::recharge(&recharge_input))?;
            recharge_input.stage_percent = 100;
            recharge_input.override_frames = -1;
            let recharge_plain = native(production::recharge(&recharge_input))?;
            let raw_attack = unit::raw_attack(&definition);
            let mut price = unit_price(&definition, member, rules.cost_chapter);
            price.raw = bases[0];
            price.fixed = rule(4).map(|v| integer(&v[0])).transpose()?.unwrap_or(-1);
            price.rarity_rate = rule(5)
                    .map(|v| integer(&v[form.rarity as usize]))
                    .transpose()?
                    .unwrap_or(100);
            unit::apply_price_combos(&mut price, member.unit_id as i32, &combo_groups, &cost_combos)?;
            if let Some(values) = boost {
                interference.push((profiles.len(), values));
            }
            profiles.push(battle::Profile {
                price,
                definition,
                spawn,
                motion,
                deployment_slot: if slot < 10 { slot as i32 } else { -1 },
                cost: if slot < 10 {
                    screen.costs[slot] * 100
                } else {
                    0
                },
                recharge,
                recharge_plain,
                money_base: 0,
                boundary: width - boundary * 20,
                death_body_frames,
                death_soul_frames: model.death_frames,
                summon_mode: i32::from(slot < 10 && form.is_spirit),
                raw_attack,
                orb_count: orb_count as i32,
                orbs,
            });
            models.push(model);
        }
        let mut rows = Vec::new();
        let mut ids = BTreeSet::new();
        for row in stage["spawns"].as_array().context("出現行なし")? {
            let cells: [i32; 14] = serde_json::from_value(row["native"].clone())?;
            ids.insert(cells[0] - 2);
            rows.push(stage::Row(cells));
        }
        if let Some(id) = stage["enemyCastle"].as_i64() {
            ids.insert(id as i32);
            environment.special_castle = id as i32 + 2;
            environment.castle_slot = 1;
        }
        let enemies = kbcs_data::enemies::read(&database.connection, region)?;
        for id in ids {
            ensure!(id >= 0, "敵ID範囲外");
            let enemy = enemies
                .iter()
                .find(|e| e.id == id as u32)
                .context("敵原本なし")?;
            let enemy_width =
                kbcs_data::support::enemy_extension_start(&enemy.raw, known_interference);
            if let Some(values) =
                kbcs_data::support::enemy_interference(&enemy.raw, known_interference)
            {
                interference.push((profiles.len(), values));
            }
            for (column, _) in kbcs_data::support::extension_cells(&enemy.raw, enemy_width) {
                precision.note("enemyColumn", column as i64);
            }
            let definition = native(actor::Definition::from_raw(
                &cells(&enemy.raw_cells[..enemy.raw_cells.len().min(113)])?,
                false,
            ))?;
            let (motion, boundary, death_body_frames, model) = motion(
                &database,
                &mut scene,
                region,
                1,
                id as u32,
                0,
                definition.cells[53],
            )?;
            let money_base = definition.cells[6];
            profiles.push(battle::Profile {
                definition,
                spawn: production::SpawnRequest {
                    side: 1,
                    raw: id + 2,
                    row: 0,
                    ..Default::default()
                },
                motion,
                deployment_slot: -1,
                cost: 0,
                recharge: 0,
                recharge_plain: 0,
                money_base,
                boundary: boundary * 10,
                death_body_frames,
                death_soul_frames: model.death_frames,
                summon_mode: 0,
                raw_attack: [0; 3],
                orb_count: 0,
                orbs: [battle::Orb::default(); 8],
                price: production::Cost::default(),
            });
            models.push(model);
        }
        apply_speed_rule(&mut profiles, rule(10), &mut precision)?;
        let castle_treasure_bonus = environment.treasures[0];
        let config = battle::Config {
            environment,
            screen,
            state,
            clock,
            hit,
            areas,
            waves,
            castle_hp: [
                if fixed_sortie {
                    native(kbcs_bridge::battle_support::castle(&kbcs_bridge::battle_support::CastleInput {
                        facility_level: facility("castle")? + 1,
                        development_level: i32::from(document.cannon.development_level),
                        treasure_bonus: castle_treasure_bonus,
                        combo_percent: global[10],
                    }))?.maximum
                } else {
                    integer(&snapshot["castle"]["maximum"])?
                },
                integer(&stage["castleHealth"])?,
            ],
            enemy_max: integer(&stage["maxEnemies"])?.clamp(1, 50),
            unit_max: integer(&snapshot["deployment"]["maxUnits"])?.max(0),
            global_min: integer(&stage["spawnInterval"][0])?,
            global_max: integer(&stage["spawnInterval"][1])?,
            accounting_level: facility("accounting")?,
            death_surge_time: parameter("battle_death_volcano_time")?,
            // 006db434の9019f4呼出は未収録キーに15を返す。
            red_gauge_frames: constants["parameters"]["battle_red_gauge_frame"]
                .as_i64()
                .unwrap_or(15) as i32,
            death_surge_motion: [clock_length("0x27f8", 0)?, clock_length("0x2830", 0)?],
            guard_enabled: i32::from(stage["bossGuard"] == true),
            castle_offsets: [
                parameter("battle_castle_x0")?,
                parameter("battle_castle_y0")?,
                parameter("battle_castle_x1")?,
                parameter("battle_castle_y1")?,
                parameter("battle_castle_x2")?,
                parameter("battle_castle_y2")?,
            ],
            summon_position: parameter("summon_position")?,
            boss_frames: clock_length("0x1040", 1)?,
            castle_y_offset: scene.castle_geometry()[1],
            effect_clocks: {
                let mut values = [[0; 3]; 64];
                for (out, (key, clock)) in values
                    .iter_mut()
                    .zip(constants["clocks"].as_object().context("演出時計なし")?)
                {
                    *out = [
                        i32::from_str_radix(key.trim_start_matches("0x"), 16)?,
                        integer(&clock["lengths"][0])?,
                        integer(&clock["lengths"][1])?,
                    ];
                }
                values
            },
            price_rule: {
                let mut values = [0; 4];
                if let Some(rule) = rule(11) {
                    let parameters = rule.as_array().context("生産価格ルールなし")?;
                    ensure!(
                        (1..=3).contains(&parameters.len()),
                        "生産価格ルールの列数不正"
                    );
                    values[0] = parameters.len() as i32;
                    for (out, parameter) in values[1..].iter_mut().zip(parameters) {
                        *out = integer(parameter)?;
                    }
                }
                values
            },
            rules,
            castle,
            cannon: cannon_rules,
            seed: snapshot["seed"]
                .as_u64()
                .and_then(|value| u32::try_from(value).ok())
                .filter(|&value| value != 0)
                .context("戦闘乱数のシードが不正です")?,
        };
        let mut effects = BTreeMap::new();
        let effect_catalog = kbcs_data::effects::catalog(&database)?;
        for (kind, name) in [
            (0, "skill_wave_attack"),
            (1, "skill_smallwave_attack"),
            (2, "skill_volcano"),
            (3, "skill_smallvolcano"),
            (4, "skill_explosion"),
        ] {
            for side in 0..2 {
                let (entry, animations) = secondary_sources(&effect_catalog, name, side)?;
                let cut = entry["cut"].as_str().context("効果分割なし")?;
                let model = entry["model"].as_str().context("効果モデルなし")?;
                let texture = scene.texture(entry["image"].as_str().context("効果画像なし")?);
                for (phase, animation) in animations.iter().enumerate() {
                    let model = load_model(&database, cut, model, animation["path"].as_str())?;
                    effects.insert((kind, side, phase as i32), Clip { model, texture });
                }
            }
        }
        // 009f560cで対応を確認した時計から、共通演出モデルを登録する。
        let mut add_clock = |offset: &str, animation: &str| -> Result<()> {
            let entries = effect_catalog["entries"]
                .as_array()
                .context("効果一覧なし")?;
            let uses_animation = |entry: &&Value| {
                entry["animations"]
                    .as_array()
                    .is_some_and(|a| a.iter().any(|v| v["path"] == animation))
            };
            // 005d4824の陣営別モデル。敵側は味方用の画像グループへ代替しない。
            let reflection_model = matches!(offset, "0x29d8" | "0x2a10" | "0x34c8" | "0x3500")
                .then(|| animation.replace(".maanim", ".mamodel"));
            let entry = entries
                .iter()
                .filter(uses_animation)
                .find(|entry| {
                    reflection_model
                        .as_ref()
                        .is_none_or(|model| entry["model"] == model.as_str())
                })
                .with_context(|| format!("演出のモデルなし: {animation}"))?;
            let model = load_model(
                &database,
                entry["cut"].as_str().context("演出分割なし")?,
                entry["model"].as_str().context("演出モデルなし")?,
                Some(animation),
            )?;
            let texture = scene.texture(entry["image"].as_str().context("演出画像なし")?);
            let phase = i32::from_str_radix(offset.trim_start_matches("0x"), 16)?;
            effects.insert((6, 0, phase), Clip { model, texture });
            Ok(())
        };
        for (offset, clock) in constants["clocks"].as_object().context("演出時計なし")? {
            add_clock(offset, clock["path"].as_str().context("演出ファイルなし")?)?;
        }
        if config.guard_enabled != 0 {
            // 防御の時計は既存の0x2328/0x2360。描画だけは城専用モデルを使う。
            add_clock("0x2638", "ImageData/skill_guard_e.maanim")?;
            add_clock("0x2670", "ImageData/skill_guard_e_breaker.maanim")?;
        }
        // JP16.1.0 009e0500: 0x34c8 + side*0x38。時計は個体に属し、固定ABIには加えない。
        for (side, offset, animation) in [
            (0, "0x34c8", "ImageData/skill_interference_up.maanim"),
            (1, "0x3500", "ImageData/skill_interference_up_e.maanim"),
        ] {
            if interference
                .iter()
                .any(|(index, _)| profiles[*index].spawn.side == side)
            {
                add_clock(offset, animation)?;
            }
        }
        ensure!(
            !start.require_exact || precision.issues.is_empty(),
            "精度指定により戦闘を開始できません: {}",
            serde_json::to_string(&precision)?
        );
        let hints = kbcs_data::model::csv_rows(&database.source("res/Lose_ja.csv")?.3)?;
        let groups: Vec<i32> = hints
            .iter()
            .map(|row| row[0].parse().context("敗北ヒントの分類が不正です"))
            .collect::<Result<_>>()?;
        let settings =
            kbcs_data::model::numeric_rows(&database.source("Data/LoseTextSetting.csv")?.3)?
                .into_iter()
                .map(|row| {
                    row.1
                        .into_iter()
                        .map(|cell| {
                            i32::try_from(cell.context("敗北ヒントの条件がありません")?)
                                .context("敗北ヒントの条件範囲が不正です")
                        })
                        .collect::<Result<Vec<_>>>()
                })
                .collect::<Result<Vec<_>>>()?;
        let context = battle::HintContext {
            mode: integer(&map["nativeMode"])?,
            map_id: integer(&map["nativeId"])?,
            stage: integer(&stage["index"])?,
            crown: crown - 1,
            special: i32::from(
                map["nativeKind"] == -19 || map["nativeKind"] == -8 && map["number"] == 42,
            ),
            progress: 1,
            cosmos: 1,
        };
        // ユーザー指定の全章解放・進行済み状態。選択とRNGは所有C++へ渡す。
        let candidates = native(battle::hint_candidates(&context, &groups, &settings))?;
        let defeat_hints: Vec<Vec<String>> = hints
            .into_iter()
            .map(|row| {
                row.into_iter()
                    .skip(1)
                    .take_while(|cell| cell != "＠")
                    .collect()
            })
            .collect();
        let lengths: Vec<i32> = candidates
            .iter()
            .map(|&id| defeat_hints[id as usize].len() as i32)
            .collect();
        let (receipt, reward_rules) = crate::battle_rewards::Receipt::new(
            root,
            region,
            persist_rewards,
            &database,
            map,
            stage,
            crown,
            facility("study")? + 1,
            config.environment.treasures[6],
            config.environment.combos[13],
            config.screen.items as u32,
        )?;
        let mut stage_sounds: Vec<i32> = std::iter::once(reward_rules.start_sound)
            .chain(
                reward_rules
                    .win_sounds
                    .into_iter()
                    .take(reward_rules.win_count as usize),
            )
            .chain(
                reward_rules
                    .lose_sounds
                    .into_iter()
                    .take(reward_rules.lose_count as usize),
            )
            .filter(|id| *id >= 0)
            .collect();
        let continue_policy = if stage["noContinue"] == true {
            battle::ContinuePolicy::Forbidden
        } else if (persist_rewards || replay) && !matches!(rules.score_type, 1 | 3) {
            battle::ContinuePolicy::Offer
        } else {
            battle::ContinuePolicy::Hint
        };
        let (continue_text, continue_notice) =
            if matches!(continue_policy, battle::ContinuePolicy::Hint) {
                (None, None)
            } else {
                // 005eb040 / 005ecde0: Warning2の行0が不足、行2が復活確認、行122が禁止の文面。
                let bytes = kbcs_data::source::asset(&database, root, "res/Warning2_ja.csv")?;
                let warnings = kbcs_data::model::csv_rows(&bytes)?;
                let warning = |index: usize| {
                    warnings
                        .get(index)
                        .filter(|row| !row.is_empty())
                        .with_context(|| format!("Warning2の原本文面がありません。行番号 {index}"))
                };
                if matches!(continue_policy, battle::ContinuePolicy::Forbidden) {
                    (None, Some(warning(122)?[0].clone()))
                } else {
                    let lines = warning(2)?
                        .iter()
                        .take_while(|line| line.as_str() != "＠")
                        .cloned()
                        .collect();
                    (Some((lines, warning(0)?[0].clone())), None)
                }
            };
        let title = kbcs_data::stage_media::battle_title(&database, map, stage)?;
        let title_draw = title["image"]
            .as_str()
            .map(|path| -> Result<_> {
                let [x, y, width, height]: [i32; 4] = serde_json::from_value(title["cut"].clone())?;
                Ok((
                    render::Cut {
                        x,
                        y,
                        width,
                        height,
                    },
                    scene.texture(path),
                ))
            })
            .transpose()?;
        let range_cuts = kbcs_data::stage_media::cuts(&database, "ImageData/img002_ja.imgcut")?
            .into_iter()
            .take(2)
            .map(|[x, y, width, height]| render::Cut {
                x,
                y,
                width,
                height,
            })
            .collect();
        let range_texture = scene.texture("Image/img002_ja.png");
        let mut top_cuts = [Vec::new(), Vec::new()];
        let mut top_textures = [-1; 2];
        for (i, stem) in ["img001_ja", "FeverEffect"].iter().enumerate() {
            if i == 0 || rules.point.fever_count >= 3 {
                top_cuts[i] =
                    kbcs_data::stage_media::cuts(&database, &format!("ImageData/{stem}.imgcut"))?
                        .into_iter()
                        .map(|[x, y, width, height]| render::Cut {
                            x,
                            y,
                            width,
                            height,
                        })
                        .collect();
                top_textures[i] = scene.texture(&format!("Image/{stem}.png"));
            }
        }
        // 0070a408 は上部ゲージとは別に同じ画像で画面中央の演出モデルを再生する。
        let fever = if rules.point.fever_count >= 3 {
            Some(Clip {
                model: load_model(
                    &database,
                    "ImageData/FeverEffect.imgcut",
                    "ImageData/FeverEffect.mamodel",
                    Some("ImageData/FeverEffect.maanim"),
                )
                .context("フィーバー演出の読み込み")?,
                texture: top_textures[1],
            })
        } else {
            None
        };
        // 出撃時に背景演出の画像索引まで確定し、戦闘フレームからDB参照を外す。
        // Both JP16.1 builds were checked. Unknown stages/types retain their legacy effects
        // rather than making a false exactness claim from a shared seed.
        let outer_rng_background = known_interference.then_some(match stage["background"].as_i64() {
            Some(id @ (2 | 14 | 26 | 34 | 1074)) if start.scene.background == id
                && (12800..=24800).contains(&width)
                && (config.screen.viewport_width == 0
                    || (960..=3840).contains(&config.screen.viewport_width))
                && scene.has_retail_snow(id as i32) => id as i32,
            Some(id @ (3 | 27 | 197)) if start.scene.background == id
                && (14_000..=24_000).contains(&width)
                && (config.screen.viewport_width == 0
                    || (960..=3840).contains(&config.screen.viewport_width))
                && scene.has_retail_drift(id as i32) => id as i32,
            Some(id @ (46 | 47))
                if start.scene.background == id && scene.has_retail_rain(id as i32)
                    && matches!(stage["source"].as_str(),
                        Some("Data/stageRA062_09.csv" | "Data/stageRA062_10.csv"
                            | "Data/stageRNA042_04.csv" | "Data/stageRNA042_05.csv"
                            | "Data/stageRNA047_03.csv" | "Data/stageRS125_01.csv"
                            | "Data/stageRS125_02.csv" | "Data/stageRS125_03.csv"
                            | "Data/stageRS125_04.csv" | "Data/stageRS146_00.csv"
                            | "Data/stageRS237_03.csv" | "Data/stageRS237_04.csv"
                            | "Data/stageRS277_01.csv" | "Data/stageRS364_00.csv"
                            | "Data/stageRS364_01.csv" | "Data/stageRS369_00.csv"))
                    && (14_000..=22_000).contains(&width)
                    && (config.screen.viewport_width == 0
                        || (960..=3840).contains(&config.screen.viewport_width)) => id as i32,
            Some(id @ (13 | 15 | 72 | 81 | 101 | 123 | 146 | 169 | 40))
                if start.scene.background == id
                    && (if id == 40 { 16_000..=19_200 } else { 12_000..=24_800 }).contains(&width)
                    && (config.screen.viewport_width == 0
                        || (960..=3840).contains(&config.screen.viewport_width))
                    && scene.has_retail_wind_or_bubbles(id as i32) => id as i32,
            Some(id @ (41 | 55 | 75 | 1008))
                if start.scene.background == id
                    && (match id {
                        41 => width == 20_000,
                        55 => (12_800..=22_400).contains(&width),
                        75 => matches!(width, 20_000 | 24_000),
                        1008 => matches!(width, 24_000 | 24_800),
                        _ => false,
                    })
                    && (config.screen.viewport_width == 0
                        || (960..=3840).contains(&config.screen.viewport_width))
                    && scene.has_retail_twilight(id as i32) => id as i32,
            Some(id @ (33 | 58)) if width >= 9600 => id as i32,
            Some(137) if snapshot["stage"]["map"] == "S238" && snapshot["stage"]["index"] == 0
                && width == 16_000 && (config.screen.viewport_width == 0
                    || (800..=1920).contains(&config.screen.viewport_width))
                && scene.has_retail_bg137() => 137,
            _ => 0,
        });
        if outer_rng_background.is_some_and(|id| id != 0 && i64::from(id) == start.scene.background) {
            scene.set_shared_weather(outer_rng_background.unwrap());
        }
        scene.prepare_effects(&database, &start.scene)?;
        // 00707fac: 通常本編のうち宇宙編最終面は許可しない。
        // 不明なモード/未配布の説明CSVでは有効にせず、他の戦闘は継続する。
        let god = (matches!(native_kind, -2 | -3 | -7)
            && !(native_kind == -7 && stage["index"] == 47)
            && (persist_rewards || replay))
            .then(|| {
                let read = |path| {
                    let bytes = kbcs_data::source::asset(&database, root, path)?;
                    kbcs_data::model::csv_rows(&bytes)
                };
                let join = |row: Vec<String>| row.into_iter().map(|s|s.trim().to_owned())
                    .filter(|s|!s.is_empty()).collect::<Vec<_>>().join(" ");
                let names = read("res/GodItemName_ja.csv")?.into_iter().map(join).take(4)
                    .collect::<Vec<_>>().try_into().map_err(|_|anyhow::anyhow!("神様の名称がありません"))?;
                let lines = |row: Vec<String>| {
                    std::array::from_fn(|i| row.get(i).map_or("", |line| line.trim()).to_owned())
                };
                let explanation_lines: [[String; 2]; 4] = read("res/GodItemExplanation_ja.csv")?
                    .into_iter().map(lines).take(4).collect::<Vec<_>>().try_into()
                    .map_err(|_|anyhow::anyhow!("神様の説明がありません"))?;
                let explanations = explanation_lines.clone().map(|row| join(Vec::from(row)));
                let introduction = read("res/God1_ja.csv").ok().and_then(|rows| rows.into_iter().next())
                    .map(lines).unwrap_or_default();
                let captions: Vec<_> = read("res/God2_ja.csv")?.into_iter().map(lines).take(33).collect();
                ensure!(captions.len()==33,"神様の台詞データがありません");
                kbcs_data::source::asset(&database,root,"Number/000_g.png")?;
                let texture=scene.texture("Number/000_g.png");
                let mut clips=Vec::new();
                for (stem,duration) in ["000_g00_1","000_g00_2","000_g01_1","000_g01_2","000_g02_1","000_g02_2","000_g03"].into_iter().zip([191,91,171,95,161,163,445]) {
                    let model=load_model(&database,"ImageData/000_g.imgcut",&format!("ImageData/{stem}.mamodel"),Some(&format!("ImageData/{stem}.maanim")))?;
                    ensure!(native(model.clock_lengths())?[0]==duration,"神様モーションの時計が原本照合時と異なります: {stem}");
                    clips.push(Clip{model,texture});
                }
                // 実素材時計を照合済みのJP16.1系のみ。有効条件を他版へ拡大しない。
                let supported=if matches!(metadata.get("version").map(String::as_str),Some("16.1.0"|"16.1.1")) {15}else{0};
                Ok::<_,anyhow::Error>(GodText {names, explanations, captions, introduction, explanation_lines, supported, clips})
            }).transpose().unwrap_or(None);
        if god.is_some(){stage_sounds.extend(35..=40);}
        let data = BattleData {
            precision: serde_json::to_value(precision)?,
            models,
            effects,
            key: start.scene.key(),
            title,
            stage_sounds,
            stage_music: reward_rules.music,
            combos: active_combos.into_iter().map(serde_json::to_value).collect::<Result<_, _>>()?,
            defeat_hints,
            boss_hp: receipt.text("boss_hp").ok().map(str::to_owned),
            ex_messages: receipt.ex_messages(&database, region, &reward_rules)?,
            continue_notice,
            continue_text,
            god,
            cannon_clips,
            cannon_cuts,
            cannon_texture,
            range_cuts,
            range_texture,
            castle_slot: config.environment.castle_slot,
            orb_icons,
            sniper_cuts,
            sniper_textures,
            top_cuts,
            top_textures,
            fever,
            title_draw,
        };
        Ok((Prepared {
            scene,
            data,
            config,
            profiles,
            interference,
            rogue_damage,
            rogue_extras,
            rows,
            outer_rng_background,
            hint_candidates: candidates,
            hint_lengths: lengths,
            reward_rules,
            continue_policy,
        }, receipt))
    }
    fn draw(
        &mut self,
        input: &crate::scene::Input,
        combo_frame: i32,
        health: Option<&battle::Hud>,
        ranges: &mut ActorDrawRanges,
        mode: MotionDrawMode,
    ) -> Result<crate::scene::Frame<'_>> {
        let started = std::time::Instant::now();
        let mut metrics = DrawMetrics::default();
        let intro = self.combo_layout(combo_frame, input.viewport_width)?;
        let visuals = native(self.core.visuals())?.to_vec();
        let (actors, _) = native(self.core.actors())?;
        let references = native(self.core.active_actors())?;
        let mut weather = [[0; 3]; 90];
        let mut wind = [[0; 5]; 100];
        let wind_count = if self.scene.uses_shared_wind() {
            native(self.core.wind(&mut wind))?
        } else { 0 };
        let mut twilight = [[0; 8]; 200];
        let twilight_count = if self.scene.uses_shared_twilight() {
            native(self.core.twilight(&mut twilight))?
        } else { 0 };
        let mut bubbles = [[0; 6]; 200];
        let bubbles_count = if self.scene.uses_shared_bubbles() {
            native(self.core.bubbles(&mut bubbles))?
        } else { 0 };
        let mut rain = [[0; 7]; 200];
        let rain_count = if self.scene.uses_shared_rain() {
            native(self.core.rain(&mut rain))?
        } else { 0 };
        let mut drift = [[0; 4]; 100];
        let drift_count = if self.scene.uses_shared_drift() {
            native(self.core.drift(&mut drift))?
        } else { 0 };
        let mut snow = [[0; 5]; 100];
        let snow_count = if self.scene.uses_shared_snow() {
            native(self.core.snow(&mut snow))?
        } else { 0 };
        let mut dust = [battle::Dust::default(); 30];
        let dust_count = if self.scene.uses_shared_dust() {
            native(self.core.dust(&mut dust))?
        } else { 0 };
        let shared_weather = if self.scene.uses_shared_weather() {
            native(self.core.shared_weather(&mut weather))?.map(|count| &weather[..count])
        } else {
            None
        };
        let mut frame = self.scene.draw_with_castle_state(
            input,
            [actors[0][0].words[1], actors[1][0].words[1]],
            &mut metrics,
            SharedWeather {
                classic: shared_weather,
                dust: &dust[..dust_count],
                snow: &snow[..snow_count],
                drift: &drift[..drift_count],
                rain: &rain[..rain_count],
                wind: &wind[..wind_count],
                bubbles: &bubbles[..bubbles_count],
                twilight: &twilight[..twilight_count],
            },
        )
            .context("戦闘背景の描画")?;
        let shake_y = native(self.core.shake_y())?;
        // An actor just outside the unshifted viewport can become visible when
        // the world transform moves it. Leave the final clipping to the GPU.
        let mode = if shake_y != 0 && mode == MotionDrawMode::VisibleBatched {
            MotionDrawMode::Batched
        } else {
            mode
        };
        let projection = BattleProjection::new(&frame.layout);
        let mut order = Vec::new();
        for side in [1, 0] {
            order.extend(
                references
                    .iter()
                    .filter(|value| value.side == side && value.slot > 0),
            );
        }
        sort_actor_layers(&mut order);
        let mut commands = Vec::new();
        commands.extend(native(self.core.cannon_range_draw(
            &frame.layout,
            &self.data.range_cuts,
            self.data.range_texture,
        ))?);
        for value in order {
            let (side, slot) = (value.side, value.slot);
            let body_mode = if mode == MotionDrawMode::VisibleBatched
                && ranges.focus == Some((side, slot))
            {
                MotionDrawMode::Batched
            } else {
                mode
            };
            let start = commands.len();
            let words = &value.actor.words;
            let model = self.data
                .models
                .get(value.profile as usize)
                .context("個体モデルなし")?;
            let action = words[1];
            let clip = actor_clip(action);
            let bone = visuals
                .iter()
                .find(|v| v.kind == 12 && v.side == side as i32 && v.slot == slot as i32);
            let base_frame = if action == 7 { 0 } else { words[2] };
            let actor_x = projection.world(words[3], 0.);
            let actor_y = f64::from(words[4] / 10 + words[5] * 4);
            let asset = if let Some(bone) = bone {
                Some(
                    self.data.effects
                        .get(&(6, 0, bone.phase))
                        .context("蘇生待ちの骨モデルなし")?,
                )
            } else {
                clip.and_then(|clip| model.clips.get(&clip))
            };
            // 蘇生待ち14も共通の骨を描き、所有する二次演出の走査を継続する。
            if let Some(asset) = asset {
                if matches!(action, 18 | 20) {
                    let warp = self.data
                        .effects
                        .get(&(6, 0, if action == 18 { 0x2c08 } else { 0x2c40 }))
                        .context("ワープ制御モデルなし")?;
                    paint_warp(
                        &mut metrics,
                        &mut commands,
                        asset,
                        warp,
                        &frame.layout,
                        WarpPose {
                            frame: words[2],
                            origin: [projection.screen(words[3], 0.) as i32, words[4] / 10 + words[5] * 4],
                            world_origin: projection.origin,
                            unit: side == 0,
                        },
                        body_mode,
                    )?;
                } else {
                    // 0070b420: 城型の敵は個体時計。行動17では城本体の破壊状態も見る。
                    let shake = crate::scene::castle_shift(
                        input.frame,
                        side == 1 && (words[195] > 0 || (action == 17 && actors[1][0].words[1] != 0)),
                    );
                    // 0070b73c：本体は設定点Xまで引いた後に整数化する。
                    // pose_config 済みの部品には、原点側で同じ量を戻す。
                    let x = if bone.is_some() {
                        let dx = zombie_effect_offset(&mut metrics, model, clip, base_frame)?;
                        projection.world(words[3], dx)
                    } else {
                        let anchor = if projection.shift.fract() != 0. {
                            f64::from(self.poses.origin_x(&mut metrics, asset, base_frame)?)
                        } else {
                            0.
                        };
                        projection.world(words[3], f64::from(shake) - anchor) + anchor
                    };
                    paint_clip(
                        &mut metrics,
                        &mut self.poses,
                        &mut commands,
                        asset,
                        &frame.layout,
                        if bone.is_none() { base_frame } else { words[2] },
                        [x, actor_y],
                        bone.is_none(),
                        body_mode,
                    )
                    .with_context(|| {
                        format!(
                            "{}: side={side}, slot={slot}, action={action}, frame={}",
                            model.name, words[2]
                        )
                    })?;
                }
            } else if let Some(clip) = clip
                && action != 4
                && action != 10
            {
                anyhow::bail!("{}: 行動{action}のモーション{clip}がありません", model.name)
            }
            if bone.is_none() {
                metrics.actor_commands += commands.len() - start;
            }
            if action == 10
                && let Some(entry) = model.clips.get(&10)
            {
                // JP16.1.0 0070b9bc–c4: 本体の設定点Xを引いて戻す。共通の登場演出には足さない。
                paint_clip(
                    &mut metrics,
                    &mut self.poses,
                    &mut commands,
                    entry,
                    &frame.layout,
                    words[2],
                    [actor_x, actor_y],
                    false,
                    body_mode,
                )?;
            }
            if action == 4
                && let Some(soul) = model.clips.get(&9)
            {
                paint_clip(
                    &mut metrics,
                    &mut self.poses,
                    &mut commands,
                    soul,
                    &frame.layout,
                    words[2],
                    [
                        actor_x,
                        f64::from(words[4] / 10 + soul_layer(value, &actors[1]) * 4 - 97),
                    ],
                    false,
                    body_mode,
                )?;
            }
            let belonging = |v: &&battle::Visual| v.side == side as i32 && v.slot == slot as i32;
            if ranges.focus == Some((side, slot)) && commands.len() > start {
                ranges.preview = Some([start, commands.len()]);
            }
            for value in visuals
                .iter()
                .filter(belonging)
                .filter(|v| v.kind == 13)
                .chain(visuals.iter().filter(belonging).filter(|v| v.kind == 11))
                .chain(visuals.iter().filter(belonging).filter(|v| v.kind == 10))
                .chain(visuals.iter().filter(belonging).filter(|v| v.kind == 7))
                .chain(
                    visuals
                        .iter()
                        .filter(belonging)
                        .filter(|v| (0..=3).contains(&v.kind)),
                )
                .chain(visuals.iter().filter(belonging).filter(|v| v.kind == 9))
                .chain(visuals.iter().filter(belonging).filter(|v| v.kind == 4))
            {
                let asset = self.data
                    .effects
                    .get(&(
                        if matches!(value.kind, 7 | 9 | 10 | 11 | 13) {
                            6
                        } else {
                            value.kind
                        },
                        if matches!(value.kind, 7 | 9 | 10 | 11 | 13) {
                            0
                        } else {
                            value.side
                        },
                        value.phase,
                    ))
                    .context("効果描画モデルなし")?;
                let offset = if value.kind == 11 && side == 0 {
                    let idle = &model
                        .clips
                        .get(&1)
                        .context("ワープ中の待機モデルなし")?
                        .model;
                    metrics.measure_pose(|| -> Result<_> {
                        Ok(native(idle.native_point(words[2], 1))?[0]
                            - native(idle.native_point(words[2], 0))?[0])
                    })?
                } else {
                    0
                };
                let y = f64::from(value.y);
                let x = match value.kind {
                    7 => projection.world(words[3], f64::from(value.x - words[3] / 10)),
                    10 => actor_x,
                    11 => actor_x + f64::from(offset),
                    13 => {
                        let dx = zombie_effect_offset(&mut metrics, model, clip, base_frame)?;
                        projection.world(words[3], dx)
                    }
                    // 005fac94：波動は左右余白を足してから丸める。
                    0 | 1 => projection.world(value.root[0], 0.),
                    // 005fb2e4 / 005fcb38 / 005fbb9c：烈波・爆波・反射待ちは余白も先に整数化。
                    2..=4 | 9 => projection.effect_world(value.root[0], 0),
                    _ => f64::from(value.x),
                };
                paint_clip(
                    &mut metrics,
                    &mut self.poses,
                    &mut commands,
                    asset,
                    &frame.layout,
                    value.frame,
                    [x, y],
                    false,
                    mode,
                )?;
            }
        }
        commands.extend(native(self.core.sniper_draw(
            &frame.layout,
            [&self.data.sniper_cuts[0], &self.data.sniper_cuts[1]],
            self.data.sniper_textures,
        ))?);
        commands.extend(native(self.core.hit_draw(
            &frame.layout,
            &self.data.sniper_cuts[1],
            self.data.sniper_textures[1],
        ))?);
        for value in visuals.iter().filter(|v| v.kind == 6) {
            let asset = self.data
                .effects
                .get(&(6, 0, value.phase))
                .context("共通演出モデルなし")?;
            let x = if matches!(value.phase, 0x2638 | 0x2670) {
                // 005e2a50：城ガードは敵城枠のカメラ相対位置。
                projection.world(actors[1][0].words[3], 0.)
            } else {
                // JP16.1.0 005f417c..005f4ed4：カメラ相対の整数座標に独立演出の補正を足す。
                projection.effect_world(value.root[0], value.root[1])
            };
            paint_clip(
                &mut metrics,
                &mut self.poses,
                &mut commands,
                asset,
                &frame.layout,
                value.frame,
                [x, f64::from(value.y)],
                false,
                mode,
            )?;
        }
        let action = actors[0][0].words[9];
        let mut muzzle_flash = None;
        if [1, 3, 9, 12].contains(&action) {
            let mut beam = native(self.core.cannon_draw(
                &frame.layout,
                &self.data.cannon_cuts,
                self.data.cannon_texture,
            ))?;
            // JP16.1.0 005fe9f8：呪い砲だけは分割線→先端モデル→砲口の加算光。
            if action == 12 && beam.last().is_some_and(|cmd| cmd.blend == 1) {
                muzzle_flash = beam.pop();
            }
            commands.extend(beam);
        }
        for value in visuals.iter().filter(|v| v.kind == 5) {
            if let Some(asset) = self.data.cannon_clips.get(&value.phase) {
                let packets = metrics.measure_pose(|| native(asset.model.pose_scaled(value.frame, value.root)))?;
                let w = &actors[value.side as usize][0].words;
                let x = if value.phase == 0 && matches!(w[9], 9 | 12) {
                    // 005fe9f8：呪い砲の先端だけはビーム終点を整数化してから +150。
                    let tail = if w[9] == 12 { 150. } else { 0. };
                    projection.world(w[3], f64::from(value.x - w[3] / 10) - tail) + tail
                } else {
                    f64::from(value.x)
                };
                paint_packets(
                    &mut metrics,
                    &mut commands,
                    asset,
                    &frame.layout,
                    &packets,
                    [x, f64::from(value.y)],
                    mode,
                )?;
            }
        }
        commands.extend(muzzle_flash);
        for value in visuals.iter().filter(|v| v.kind == 8) {
            let asset = self.data
                .effects
                .get(&(6, 0, value.phase))
                .context("ボス演出モデルなし")?;
            paint_clip(
                &mut metrics,
                &mut self.poses,
                &mut commands,
                asset,
                &frame.layout,
                value.frame,
                // JP16.1.0 0070c8dc..0070cad0：カメラを引いて整数除算し、城補正と余白を加算後に再丸め。
                [projection.world(value.root[0], f64::from(value.root[1])), f64::from(value.y)],
                false,
                mode,
            )?;
        }
        let at = frame
            .commands
            .iter()
            .position(|c| c.layer > 2)
            .unwrap_or(frame.commands.len());
        if let Some(preview) = &mut ranges.preview {
            *preview = preview.map(|index| index + at);
        }
        metrics.effect_commands += commands.len() - metrics.actor_commands;
        frame.commands.splice(at..at, commands);
        shift_shaking_world(&mut frame.commands, shake_y);
        if let Some(clip) = &self.data.fever {
            paint_fever(
                &mut metrics,
                &mut frame.commands,
                clip,
                &native(self.core.points())?,
                frame.layout.viewport_width,
                mode,
            )?;
        }
        let before_hud = frame.commands.len();
        // 16.0.3の0070af68〜0070b4b4。城体力をステージ名・上部表示より先に合成する。
        if let Some(hud) = health {
            let first = frame.commands.len();
            draw_castle_health(
                &mut frame.commands,
                hud,
                self.data.castle_slot > 0,
                frame.layout.viewport_width,
                &self.data.top_cuts[0],
                self.data.top_textures[0],
            )?;
            // The HP digits are attached to the castles, before the screen UI.
            for command in &mut frame.commands[first..] {
                shift_command_y(command, shake_y);
            }
        }
        frame.commands.extend(native(self.core.top_draw(
            &self.data.top_cuts[0],
            &self.data.top_cuts[1],
            self.data.top_textures,
            self.data.title_draw,
            input.safe_left,
        ))?);
        if intro.index >= 0 {
            // 007082e8から呼ばれる005fb4e8の乗算帯を残り時間の後に合成する。
            let [x, y, w, h] = intro.band.map(f64::from);
            frame.commands.push(render::Command {
                texture: -2,
                layer: 11,
                count: 4,
                blend: 2,
                opacity: 1.,
                points: [
                    x,
                    y,
                    x,
                    y + h,
                    x + w,
                    y + h,
                    x + w,
                    y,
                    0.,
                    0.,
                    0.,
                    0.,
                    0.,
                    0.,
                    0.,
                    0.,
                ],
                colors: [40, 40, 77, 0, 0, 0],
                ..Default::default()
            });
        }
        if let Some(god)=&self.data.god {
            paint_god(&mut metrics,&mut self.poses,&mut frame.commands,god,&native(self.core.god_view())?,frame.layout.viewport_width,mode)?;
        }
        metrics.hud_commands = frame.commands.len() - before_hud;
        metrics.command_ms = (started.elapsed().as_secs_f64() * 1000. - metrics.pose_ms).max(0.);
        frame.draw_metrics = Some(metrics);
        frame.animated = true;
        Ok(frame)
    }
    #[cfg(not(target_os = "emscripten"))]
    pub fn settle(&mut self, receipt: &mut crate::battle_rewards::Receipt) -> Result<()> {
        if self.data.god.is_some() {
            let view = native(self.core.god_view())?;
            if view.pending != 0 {
                let cost = view.costs[view.choice as usize];
                let result = receipt.spend_god_cat_food(i64::from(cost));
                native(self.core.god_payment(result.as_ref().is_ok_and(|&paid| paid)))?;
                self.god_error = result.err().map(|e|format!("ネコカンを消費できませんでした。{e:#}"));
            }
            if view.active != 0 || self.god_balance.is_none() {
                self.set_god_balance(receipt.cat_food_display().ok())?;
            }
        }
        let outcome = native(self.core.outcome())?;
        if let Some((_, insufficient)) = &self.data.continue_text
            && outcome.mode == 2
        {
            match native(self.core.ending())?.phase {
                0..=2 => return Ok(()),
                3 => {
                    let pending = native(self.core.continue_view())?.pending != 0;
                    if pending {
                        let payment = receipt.spend_continue_cat_food();
                        let paid = payment.as_ref().is_ok_and(|&paid| paid);
                        // Sessionのロック内で、受理待ちの1操作につき一度だけ支払う。
                        native(self.core.continue_payment(paid))?;
                        self.continue_error = match payment {
                            Ok(true) => None,
                            Ok(false) => Some(insufficient.clone()),
                            Err(error) => {
                                Some(format!("ネコカンを消費できませんでした。{error:#}"))
                            }
                        };
                    }
                    if pending || (self.continue_balance.is_none() && self.continue_error.is_none())
                    {
                        match receipt.cat_food_display() {
                            Ok(balance) => self.continue_balance = Some(balance),
                            Err(error) => {
                                self.continue_error.get_or_insert_with(|| {
                                    format!("ネコカンの所持数を読み込めませんでした。{error:#}")
                                });
                            }
                        }
                    }
                    return Ok(());
                }
                _ => {}
            }
        }
        self.continue_balance = None;
        self.continue_error = None;
        // 保存側へは戦闘ハンドルを渡さず、確定した数値だけを渡す。
        let saved = receipt.settle(&outcome, || native(self.core.rewards()));
        if saved
            && let Some(notifications) = receipt
                .saved
                .as_ref()
                .and_then(|saved| saved["notifications"].as_array())
            && !notifications.is_empty()
        {
            native(self.core.notifications(notifications.len() as i32))?;
        }
        if saved {
            self.saved.clone_from(&receipt.saved);
        }
        if self.receipt_error != receipt.error {
            self.receipt_error.clone_from(&receipt.error);
        }
        Ok(())
    }
    pub(crate) fn set_god_balance(&mut self, balance: Option<i64>) -> Result<()> {
        if self.data.god.is_some() {
            self.god_balance=balance;
            native(self.core.god_balance(balance.unwrap_or(0).clamp(0,i64::from(i32::MAX)) as i32))?;
        }
        Ok(())
    }
    pub fn ending_camera(&mut self, input: &mut crate::scene::Input) -> Result<()> {
        let camera = native(self.core.end_camera())?;
        let continues = native(self.core.continue_view())?.resumes;
        if continues != self.continues_on_camera {
            self.continues_on_camera = continues;
            self.ending_camera_applied = false;
        }
        let limits = native(self.core.camera_limits())?;
        input.battle_slide = limits.slide;
        input.battle_rows = limits.rows;
        let moving = limits.automatic;
        if camera.width > 0 && (!self.ending_camera_applied || moving) {
            self.ending_camera_applied = !moving;
            input.zoom = f64::from(camera.zoom) / 10000.;
            input.center = Some(f64::from(camera.left) / 10. + 480. / input.zoom);
            input.focus = 4;
        }
        Ok(())
    }
    pub fn stats(&self, compact: bool) -> Result<Value> {
        let references = native(self.core.active_actors())?;
        let (production, seed) = native(self.core.production())?;
        let count = |side: usize| {
            references
                .iter()
                .filter(|value| value.side == side && value.slot > 0)
                .count()
        };
        let hint = native(self.core.hint())?;
        let hint_lines = self.data.defeat_hints.get(hint.id as usize);
        let ending = native(self.core.ending())?;
        let camera_limits = native(self.core.camera_limits())?;
        let boss_line = native(self.core.defeat_boss_hp())?
            .map(|hp| {
                self.data.boss_hp.as_deref()
                    .context("ボス残り体力の原本文面がありません")
                    .map(|label| format!("{label}{hp}%"))
            })
            .transpose()?;
        let continue_prompt = if ending.phase == 3
            && let Some((lines, _)) = &self.data.continue_text
            && native(self.core.outcome())?.mode == 2
        {
            let mut lines = lines.clone();
            if let Some(boss) = &boss_line
                && let Some(last_line) = lines.last_mut()
            {
                last_line.push_str(&format!("({boss})"));
            }
            json!({"layout":native(self.core.continue_view())?,"cost":CONTINUE_COST,"balance":self.continue_balance,"error":self.continue_error,"lines":lines})
        } else {
            Value::Null
        };
        let ex = native(self.core.ex())?;
        let ex_prompt = if ex.source > 0 {
            let message = self
                .data
                .ex_messages
                .iter()
                .find(|(map, stage, _)| (*map, *stage) == (ex.map_index, ex.stage))
                .map_or(
                    "EXステージ<br>この編成で出撃しますか？<br>スピードアップのみ持ち越します",
                    |(_, _, value)| value.as_str(),
                );
            // 申込み待ち中も共有乱数は動く。通常・スマホ両方へ、覆い切った時点の値だけを渡す。
            let handoff = (ending.action == 302).then_some(seed);
            json!({"layout": native(self.core.ex_prompt())?, "message": message, "handoffSeed": handoff})
        } else {
            Value::Null
        };
        let god = if let Some(text) = &self.data.god {
            let layout = native(self.core.god_view())?;
            let lines = text.captions.get(layout.caption as usize).unwrap_or(&text.introduction);
            json!({"layout":layout,"balance":self.god_balance,"error":self.god_error,
                "caption":lines.join(" "),"captionLines":lines,"names":text.names,"explanations":text.explanations,
                "explanationLines":text.explanation_lines})
        } else { Value::Null };
        let mut view = json!({
            "god": god,
            "defeatHint": {"layout":hint,"lines":hint_lines},
            "ex": ex,
            "exPrompt": ex_prompt,
            "endingHudSlide": camera_limits.slide,
            "endCameraActive": camera_limits.automatic,
            "cameraMaximum": camera_limits.maximum,
            "music": native(self.core.music())?,
            "ending": ending,
            "endingMap": native(self.core.ending_map())?,
            "continuePrompt": continue_prompt,
            "continueNotice": self.data.continue_notice,
            "defeatBossHp": boss_line,
            "receipt": self.saved,
            "receiptError": self.receipt_error,
            "units": count(0),
            "enemies": count(1),
            "precision": self.data.precision,
            "wait": production.wait,
            "costs": native(self.core.prices())?,
            "extras": native(self.core.extras())?,
            "points": native(self.core.points())?,
            "sounds": native(self.core.sounds())?,
            "result": native(self.core.outcome())?,
            "deployment": native(self.core.deployment())?,
            "rules": self.rules,
        });
        if !compact {
            let (actors, _) = native(self.core.actors())?;
            let units: Vec<_> = references.iter().filter(|value|value.slot > 0).map(|value| {
                let a = &value.actor.words;
                json!({"side":value.side,"slot":value.slot,"profile":value.profile,"raw":a[0],"layer":a[5],"frame":a[2],"action":a[1],"hp":a[8],"maximum":a[7],"x":a[3],"y":a[4],"serial":a[240]})
            }).collect();
            let diagnostic = json!({
                "endCamera":native(self.core.end_camera())?, "noContinue":self.data.continue_notice.is_some(),
                "rewardRolls":native(self.core.rewards())?, "castleHp":[actors[0][0].words[8], actors[1][0].words[8]],
                "maximum":production.maximum, "produced":production.produced, "lastCosts":production.last_cost,
                "seed":seed, "actors":units, "cannon":[actors[0][0].words[9], actors[0][0].words[10], actors[0][0].words[13]],
                "sniper":native(self.core.sniper_status())?, "computer":native(self.core.computer())?,
            });
            if let Value::Object(fields) = diagnostic {
                view.as_object_mut()
                    .expect("戦闘表示オブジェクト")
                    .extend(fields);
            }
        }
        Ok(view)
    }
    pub fn layout(&self, input: &crate::scene::Input) -> Result<render::Layout> {
        native(render::battle_layout(
            &render::SceneInput {
                width: input.width,
                center: input.center.unwrap_or(input.width),
                zoom: input.zoom,
                cut_height: 510,
                castle: self.scene.castle_geometry(),
                focus: input.focus,
                viewport_width: input.viewport_width,
                battle_rows: input.battle_rows,
            },
            input.battle_slide,
        ))
    }
    pub fn combo_intro(&self, frame: i32, width: i32) -> Result<Value> {
        let layout = self.combo_layout(frame, width)?;
        let combo = usize::try_from(layout.index)
            .ok()
            .and_then(|index| self.data.combos.get(index));
        Ok(json!({"layout":layout,"combo":combo}))
    }
    fn combo_layout(&self, frame: i32, width: i32) -> Result<kbcs_bridge::interface::ComboIntro> {
        let groups = self.data
            .combos
            .iter()
            .map(|combo| i32::try_from(combo["group"].as_i64().unwrap_or_default()))
            .collect::<Result<Vec<_>, _>>()?;
        let count = if self.combo_skipped || native(self.core.outcome())?.mode != 0 {
            &[][..]
        } else {
            &groups[..]
        };
        native(kbcs_bridge::interface::combo_intro(
            frame,
            if width == 0 { 960 } else { width },
            count,
        ))
    }
    pub fn hud(&self, layout: &render::Layout) -> Result<(battle::Hud, Value)> {
        let (actors, profiles) = native(self.core.actors())?;
        let point = usize::try_from(self.data.castle_slot)
            .ok()
            .filter(|&slot| slot > 0 && slot < 51)
            .and_then(|slot| {
                self.data.models
                    .get(profiles[1][slot] as usize)
                    .map(|model| (model, &actors[1][slot].words))
            })
            .map(|(model, words)| {
                let frame = if words[1] == 7 { 0 } else { words[2] };
                actor_clip(words[1])
                    .and_then(|index| model.clips.get(&index))
                    .or_else(|| model.clips.get(&1))
                    .map(|clip| native(clip.model.castle_health_point(frame)))
                    .transpose()
            })
            .transpose()?
            .flatten()
            .unwrap_or([0; 2]);
        let hud = native(self.core.hud(layout, point))?;
        let mut value = serde_json::to_value(&hud)?;
        if self.data.castle_slot > 0 {
            value["specialEnemyCastle"] = json!(true);
        }
        value["warning"] = json!(native(self.core.warning())?);
        let effects = native(self.core.slot_effects())?;
        if effects.iter().any(|pair| *pair != [-1, -1]) {
            value["slotEffects"] = json!(effects);
        }
        if self.data.orb_icons.iter().any(|icons| !icons.is_empty()) {
            let masks = native(self.core.orb_visibility())?;
            let visible = self.data.orb_icons.iter().zip(masks).map(|(icons, mask)| {
                icons.iter().enumerate().filter_map(move |(index, icon)| {
                    (mask & (1 << index) != 0).then_some(icon)
                }).collect::<Vec<_>>()
            }).collect::<Vec<_>>();
            value["orbIcons"] = json!(visible);
        }
        Ok((hud, value))
    }
}

// JP16.1.0 0070a408：層で選択ソートした後、同層内を枠番号で再度選択ソート。
// 同層・同枠の前後関係は途中の交換で変わるため、安定ソートとは一致しない。
fn sort_actor_layers(order: &mut [&battle::ActorRef<'_>]) {
    for i in 0..order.len() {
        let mut first = i;
        for j in i + 1..order.len() {
            if order[j].actor.words[5] < order[first].actor.words[5] {
                first = j;
            }
        }
        order.swap(i, first);
    }
    for group in order.chunk_by_mut(|a, b| a.actor.words[5] == b.actor.words[5]) {
        for i in 0..group.len() {
            let mut first = i;
            for j in i + 1..group.len() {
                if group[j].slot < group[first].slot {
                    first = j;
                }
            }
            group.swap(i, first);
        }
    }
}

// 0070a408：通常魂の高さだけは敵側の同じ枠。原本にない拡張枠は従来の層を保つ。
fn soul_layer(actor: &battle::ActorRef<'_>, enemies: &[kbcs_bridge::actor::Actor]) -> i32 {
    enemies.get(actor.slot).unwrap_or(actor.actor).words[5]
}

// JP16.1 0070a728..0070a7d4 adds shake after scaling the scene. Do not
// change the input/camera state, the full-screen tint, Fever or fixed HUD.
fn shift_shaking_world(commands: &mut [render::Command], offset: i32) {
    if offset == 0 {
        return;
    }
    for command in commands.iter_mut().filter(|command| command.layer <= 3) {
        // Keep the sky fill against the top edge while moving its seam.
        // The original background pass also fills the exposed strip.
        let sky = command.texture == -1 && command.points[1] <= 0.;
        shift_command_y(command, offset);
        if sky {
            command.points[1] = command.points[1].min(0.);
            command.points[7] = command.points[7].min(0.);
        }
    }
}

fn shift_command_y(command: &mut render::Command, offset: i32) {
    if offset != 0 {
        for point in command.points.as_chunks_mut::<2>().0.iter_mut().take(command.count as usize) {
            point[1] += f64::from(offset);
        }
    }
}

// JP16.1.0 0070cae0..0070cba8: 前景の後、城体力・ステージ名・Ptの前。
// カメラのズームとスクロールを外し、表示時計で有限トラックとループを個別に評価。
fn paint_fever(
    metrics: &mut DrawMetrics,
    commands: &mut Vec<render::Command>,
    clip: &Clip,
    points: &battle::Points,
    viewport: f64,
    mode: MotionDrawMode,
) -> Result<()> {
    if points.wait <= 0 || points.phase >= 5 {
        return Ok(());
    }
    // 0066dd68: 親の不透明度を (5-phase)/5 にしてから子に伝播する。
    // FeverEffect の根は等倍・無回転。255/5 は整数なので途中の丸めを増やさない。
    let alpha = f64::from(5 - points.phase) * 51.;
    let root = [1., 1., 1., 0., alpha];
    let packets = metrics.measure_pose(|| {
        native(clip.model.pose_with_root(points.frame, false, false, 1, Some(root)))
    })?;
    let screen = render::Layout {
        viewport_width: viewport,
        center: viewport * 0.5,
        zoom: 1.,
        ..Default::default()
    };
    let first = commands.len();
    paint_packets(
        metrics,
        commands,
        clip,
        &screen,
        &packets,
        [screen.center.trunc(), 320.],
        mode,
    )?;
    for command in &mut commands[first..] {
        command.layer = 5;
    }
    metrics.effect_commands += commands.len() - first;
    Ok(())
}

fn draw_castle_health(
    commands: &mut Vec<render::Command>,
    hud: &battle::Hud,
    special_enemy: bool,
    viewport_width: f64,
    cuts: &[render::Cut],
    texture: i32,
) -> Result<()> {
    let cut = |id| cuts.get(id).context("城体力の分割定義がありません");
    let digits = |value: i32| {
        value
            .max(0)
            .to_string()
            .bytes()
            .map(|digit| 57 + usize::from(digit - b'0'))
            .collect::<Vec<_>>()
    };
    let scale = hud.scale;
    let shift = (viewport_width - 960.) / 2.;
    // 0070a408：敵城→自城。1つずつ現在値、斜線、最大値の順で重ねる。
    for side in [1, 0] {
        let [anchor, y] = hud.anchors[side];
        let [hp, maximum, unknown] = hud.health[side];
        let (numerator, denominator) = if unknown != 0 {
            (vec![108; 7], vec![108; 7])
        } else {
            (digits(hp), digits(maximum))
        };
        let mut slash = anchor;
        if side == 1 && special_enemy {
            let digit = cut(if unknown != 0 { 108 } else { 57 })?;
            slash += denominator.len() as f64 * f64::from(digit.width) * scale;
        }
        let mut glyph = |id, x, width, height| -> Result<()> {
            let &render::Cut {
                x: sx,
                y: sy,
                width: sw,
                height: sh,
            } = cut(id)?;
            let mut command = render::Command {
                texture,
                layer: 10,
                count: 4,
                opacity: 1.,
                cut: [sx, sy, sw, sh],
                ..Default::default()
            };
            command.points[..8].copy_from_slice(&[x, y, x, y + height, x + width, y + height, x + width, y]);
            commands.push(command);
            Ok(())
        };
        let mut x = slash;
        for &id in &numerator {
            x -= f64::from(cut(id)?.width) * scale;
        }
        for id in numerator {
            let part = cut(id)?;
            let width = f64::from(part.width) * scale;
            glyph(id, x, width, f64::from(part.height) * scale)?;
            x += width;
        }
        // 通常城では数字のXはfloatのまま、斜線だけ整数。特殊城の基点は既に整数化済み。
        let slash_x = if shift.fract() != 0. && !(side == 1 && special_enemy) && scale > 0. {
            shift + (((slash - shift) / scale + shift).trunc() - shift) * scale
        } else {
            slash
        };
        glyph(67, slash_x, 18. * scale, 18. * scale)?;
        x = slash + 18. * scale;
        for id in denominator {
            let part = cut(id)?;
            let width = f64::from(part.width) * scale;
            glyph(id, x, width, f64::from(part.height) * scale)?;
            x += width;
        }
    }
    Ok(())
}

// JP16.1.0 0070b79c–b7ac / 0070ba2c–ba3c: 骨と復活は本体の設定点Xの半分を引く。
fn zombie_effect_offset(
    metrics: &mut DrawMetrics,
    body: &MotionSet,
    body_clip: Option<i32>,
    frame: i32,
) -> Result<f64> {
    let offset = metrics.measure_pose(|| {
        if let Some(clip) = body_clip.and_then(|index| body.clips.get(&index)) {
            native(clip.model.native_point(frame, 0))
        } else if let Some(clip) = body.clips.get(&1).or_else(|| body.clips.get(&0)) {
            // 蘇生14/15は本体を更新しない。JP16.1.0の蘇生敵の設定点0は静止している。
            native(clip.model.contact(0))
        } else {
            Ok([0; 2])
        }
    })?[0];
    Ok(-f64::from(offset / 2))
}

/// JP16.1.0 0070b3f4：座標は1/10単位のままカメラを引き、0方向へ整数除算。
/// 原点補正と左右余白を加えて再び0方向へ丸め、共通描画側で一度だけ拡縮する。
struct BattleProjection {
    camera: f64,
    shift: f64,
    origin: f64,
}

impl BattleProjection {
    fn new(layout: &render::Layout) -> Self {
        let left = layout.center - 480. / layout.zoom;
        let shift = (layout.viewport_width - 960.) / 2.;
        Self { camera: (left * 10.).round(), shift, origin: left - shift }
    }

    fn screen(&self, raw_x: i32, offset: f64) -> f64 {
        let relative = ((f64::from(raw_x) - self.camera) / 10.).trunc();
        (relative + offset + self.shift).trunc()
    }

    fn world(&self, raw_x: i32, offset: f64) -> f64 {
        self.origin + self.screen(raw_x, offset)
    }

    // JP16.1.0 005fb2e4 / 005fbb9c / 005fcb38：一部の演出は左右余白も独立して整数除算。
    // 奇数幅・負の相対座標では、本体や波動のように加算後に丸めると1px異なる。
    fn effect_world(&self, raw_x: i32, offset: i32) -> f64 {
        let relative = ((f64::from(raw_x) - self.camera) / 10.).trunc();
        self.origin + relative + self.shift.trunc() + f64::from(offset)
    }
}

type PoseKey = (usize, i32, bool);

#[derive(Default)]
struct PoseCache {
    packets: HashMap<PoseKey, Vec<render::Packet>>,
    order: VecDeque<PoseKey>,
    bytes: usize,
    origins: HashMap<(usize, i32), i32>,
}

impl PoseCache {
    // 奇数幅のみ必要。カメラ移動や同一キャラの大量出撃で姿勢を解き直さない。
    fn origin_x(&mut self, metrics: &mut DrawMetrics, asset: &Clip, frame: i32) -> Result<i32> {
        let key = (std::ptr::from_ref(asset) as usize, frame);
        if let Some(&x) = self.origins.get(&key) {
            return Ok(x);
        }
        let x = metrics.measure_pose(|| native(asset.model.origin_x(frame)))?;
        if self.origins.len() >= 1024 {
            self.origins.clear();
        }
        self.origins.insert(key, x);
        Ok(x)
    }
}

#[allow(clippy::too_many_arguments)]
fn paint_clip(
    metrics: &mut DrawMetrics,
    cache: &mut PoseCache,
    commands: &mut Vec<render::Command>,
    asset: &Clip,
    layout: &render::Layout,
    frame: i32,
    origin: [f64; 2],
    anchor: bool,
    mode: MotionDrawMode,
) -> Result<()> {
    const LIMIT: usize = 4 * 1024 * 1024;
    // モデルは戦闘開始後に入れ替えない。位置・ズームはキャッシュ後に適用する。
    let key = (std::ptr::from_ref(asset) as usize, frame, anchor);
    if let Some(local) = cache.packets.get(&key) {
        metrics.pose_cache_hits += 1;
        return paint_packets(metrics, commands, asset, layout, local, origin, mode);
    }
    metrics.pose_cache_misses += 1;
    let local = metrics.measure_pose(|| if anchor {
        native(asset.model.pose_config(frame, 0, 1))
    } else {
        native(asset.model.pose(frame, false, false, 1))
    })?;
    paint_packets(metrics, commands, asset, layout, &local, origin, mode)?;
    let size = local.capacity() * size_of::<render::Packet>();
    if size <= LIMIT {
        while cache.order.len() >= 1024 || cache.bytes + size > LIMIT {
            if let Some(oldest) = cache.order.pop_front()
                && let Some(value) = cache.packets.remove(&oldest)
            {
                cache.bytes -= value.capacity() * size_of::<render::Packet>();
            }
        }
        cache.bytes += size;
        cache.order.push_back(key);
        cache.packets.insert(key, local);
    }
    Ok(())
}
fn paint_god(metrics:&mut DrawMetrics,cache:&mut PoseCache,commands:&mut Vec<render::Command>,
    data:&GodText,view:&battle::GodView,width:f64,mode:MotionDrawMode)->Result<()> {
    if view.effect_frame<=60 || view.choice<0 || view.choice>3 {return Ok(());}
    let t=view.effect_frame-61;
    let layout=render::Layout {zoom:1., viewport_width:width, ..Default::default()};
    let center=width/2.;
    let mut paint=|id:usize,time:i32,x:f64,y:f64|->Result<()> {
        if time<0{return Ok(());}
        let clip=&data.clips[id];
        let start=commands.len();
        paint_clip(metrics,cache,commands,clip,&layout,time,[x,y],false,mode)?;
        for c in &mut commands[start..]{c.layer=12;}
        Ok(())
    };
    // 00725124の先行描画、続く連続の雷・回復粒子・風の姿勢。
    match view.choice {
        0=>{paint(2,t.min(170),center-480.,0.)?;for (stagger,dx) in [(0,-300.),(29,300.),(58,0.)]{let f=t-129-stagger;if (0..95).contains(&f){paint(3,f,center-480.+dx,0.)?;}}}
        1=>{paint(4,t.min(160),center-480.,0.)?;let f=t-159;if (0..163).contains(&f){paint(5,f,center-480.,0.)?;}}
        2=>{paint(0,t.min(190),center-480.,0.)?;for [age,x,y] in view.heal{if (1..91).contains(&age){paint(1,age,center-480.+f64::from(x*40),f64::from(y*30))?;}}}
        3=>paint(6,t.min(444),center-480.,0.)?,
        _=>unreachable!(),
    }
    Ok(())
}
struct WarpPose {
    frame: i32,
    origin: [i32; 2],
    world_origin: f64,
    unit: bool,
}

fn paint_warp(
    metrics: &mut DrawMetrics,
    commands: &mut Vec<render::Command>,
    asset: &Clip,
    warp: &Clip,
    layout: &render::Layout,
    WarpPose { frame, origin, world_origin, unit }: WarpPose,
    mode: MotionDrawMode,
) -> Result<()> {
    let packets = metrics.measure_pose(|| -> Result<_> {
        let shape = native(warp.model.warp_pose(frame))?;
        if shape.alpha <= 0 {
            return Ok(None);
        }
        let base = native(asset.model.native_point(frame, 0))?;
        let pivot = native(asset.model.native_point(frame, usize::from(unit)))?;
        let raw = native(asset.model.pose(frame, false, false, 1))?;
        native(render::warp_packets(&shape, [base[0], base[1], pivot[0], pivot[1]], origin, &raw)).map(Some)
    })?;
    if let Some(packets) = packets {
        paint_packets(metrics, commands, asset, layout, &packets, [world_origin, 0.], mode)?;
    }
    Ok(())
}
fn paint_packets(
    metrics: &mut DrawMetrics,
    commands: &mut Vec<render::Command>,
    asset: &Clip,
    layout: &render::Layout,
    packets: &[render::Packet],
    origin: [f64; 2],
    mode: MotionDrawMode,
) -> Result<()> {
    if mode == MotionDrawMode::PerPart {
        for packet in packets.iter().filter(|packet| packet.opacity != 0.0) {
            let cut = asset
                .model
                .cuts
                .get(packet.cut as usize)
                .context("画像の分割IDなし")?;
            let mut command = render::Command {
                texture: asset.texture,
                layer: 2,
                count: 4,
                blend: packet.blend,
                opacity: packet.opacity,
                // テクスチャ描画へモーションの整数αを伝える。
                colors: [0, 0, 0, 0, 1, 0],
                cut: [cut.x, cut.y, cut.width, cut.height],
                ..Default::default()
            };
            for (to, from) in command.points.iter_mut().zip(packet.points) {
                *to = f64::from(from);
            }
            commands.push(native(render::transform(layout, &command, origin[0], origin[1], 0.))?);
        }
        return Ok(());
    }
    let culled = native(render::append_pose_commands(
        layout,
        packets,
        &asset.model.cuts,
        asset.texture,
        origin,
        mode == MotionDrawMode::VisibleBatched,
        commands,
    ))?;
    metrics.early_culled_commands += culled;
    metrics.culled_commands += culled;
    Ok(())
}

#[cfg(test)]
mod tests {
    #[test]
    fn castle_health_glyphs_keep_digit_order_and_unknown_width() {
        use super::{battle, draw_castle_health, render};
        let cuts: [render::Cut; 109] = std::array::from_fn(|i| render::Cut {
            x: i as i32,
            y: 0,
            width: if i == 67 { 18 } else { 14 },
            height: 18,
        });
        for unknown in [0, 1] {
            let hud = battle::Hud {
                scale: 1.25,
                anchors: [[514.5, 110.], [90.125, 230.]],
                health: [[1, 2, 0], [123, 4567, unknown]],
                ..Default::default()
            };
            let mut commands = Vec::new();
            draw_castle_health(&mut commands, &hud, true, 1139., &cuts, 39).unwrap();
            let ids = commands.iter().map(|v| v.cut[0]).collect::<Vec<_>>();
            let digits = if unknown == 1 { 7 } else { 3 };
            if unknown == 1 {
                assert_eq!(&ids[..7], &[108; 7]);
                assert_eq!(&ids[8..15], &[108; 7]);
            } else {
                assert_eq!(&ids[..8], &[58, 59, 60, 67, 61, 62, 63, 64]);
            }
            let slash = 90.125 + if unknown == 1 { 7. } else { 4. } * 17.5;
            assert_eq!(commands[digits].cut[0], 67);
            assert_eq!(commands[digits].points[0], slash);
            assert_eq!(commands[digits + 1].points[0], slash + 22.5);
            let start = commands.len() - 3;
            assert_eq!(&ids[start..], &[58, 67, 59]);
            assert_eq!(commands[start].points[0], 497.);
            assert_eq!(commands[start + 1].points[0], 513.875);
            assert_eq!(commands[start + 2].points[0], 537.);
        }
    }

    #[test]
    fn fever_uses_display_clock_screen_center_and_root_fade() {
        use super::{Clip, DrawMetrics, MotionDrawMode, battle, paint_fever, render};
        let clip = Clip {
            model: render::Model::parse(
                "[imgcut]\n0\nfixture.png\n1\n0,0,10,8",
                "[modelanim:model2]\n4\n2\n-1,-1,0,0,0,0,0,0,1000,1000,0,1000,0\n0,0,0,0,0,0,5,4,1000,1000,0,1000,0\n1000,3600,1000,1\n0",
                Some("[modelanim:animation2]\n2\n1\n1,4,1,0,0\n2\n0,0,0,0\n4,20,0,0"),
            )
            .unwrap(),
            texture: 42,
        };
        for mode in [
            MotionDrawMode::PerPart,
            MotionDrawMode::Batched,
            MotionDrawMode::VisibleBatched,
        ] {
            for width in [960., 1422., 1493.] {
                // 表示時計の後で論理時計がwaitを減らす。勝敗決定時はwaitを残して消える。
                for (wait, frame, phase) in [
                    (0, 0, 0), (600, 0, 0), (599, 1, 0), (5, 595, 0), (4, 596, 1),
                    (3, 597, 2), (2, 598, 3), (1, 599, 4), (421, 179, 5), (0, 600, 5),
                ] {
                    let mut metrics = DrawMetrics::default();
                    let mut commands = Vec::new();
                    let points = battle::Points { wait, frame, phase, ..Default::default() };
                    paint_fever(&mut metrics, &mut commands, &clip, &points, width, mode).unwrap();
                    assert_eq!(metrics.effect_commands, commands.len());
                    if wait == 0 || phase == 5 {
                        assert!(commands.is_empty());
                        continue;
                    }
                    assert_eq!(commands.len(), 1);
                    let cmd = &commands[0];
                    assert_eq!((cmd.layer, cmd.texture), (5, 42));
                    assert_eq!(cmd.opacity, f64::from((5 - phase) * 51) / 255.);
                    assert_eq!(cmd.points[0], (width / 2.).trunc() + f64::from(frame.min(4) * 5 - 5));
                    assert_eq!(cmd.points[1], 316.);
                }
            }
        }
    }

    #[cfg(not(target_os = "emscripten"))]
    #[test]
    fn stage_speed_rule_is_independent_of_sortie_speed_and_actor_order() {
        use super::{apply_speed_rule, battle, json};
        use kbcs_data::support::Precision;

        // Profileは整数のみのPODで、ここでは陣営と速度補正だけを参照する。
        let mut profiles: [battle::Profile; 3] = unsafe { std::mem::zeroed() };
        profiles[1].spawn.side = 1;
        let mut precision = Precision::checked();
        apply_speed_rule(&mut profiles, None, &mut precision).unwrap();
        assert!(profiles.iter().all(|p| p.definition.speed_rule == 0));
        apply_speed_rule(&mut profiles, Some(&json!([1, 12, 2, 200])), &mut precision).unwrap();
        assert_eq!(
            profiles.each_ref().map(|p| (p.definition.speed_rule, p.definition.speed_value)),
            [(1, 12), (2, 200), (1, 12)]
        );
        assert!(precision.issues.is_empty());
        assert!(apply_speed_rule(&mut profiles, Some(&json!([1, 12])), &mut precision).is_err());
        apply_speed_rule(&mut profiles, Some(&json!([3, 12, 2, 200])), &mut precision).unwrap();
        assert_eq!(precision.issues.first().unwrap().id, 10);
    }

    #[test]
    fn challenge_battle_disables_items_even_when_the_snapshot_claims_a_normal_stage() {
        use super::{battle_screen, json, set_sortie_items};
        for combo in [0, 2, 8] {
            let snapshot = json!({
                "map": {"nativeKind":1}, "speed":3,
                "items": {"speedup":true,"rich":true,"radar":true,"computer":true,"okame":true,"sniper":true}
            });
            let mut config = battle_screen::Config {
                items: 63,
                speed: 3,
                fixed_money: -1,
                ..Default::default()
            };
            let mut state = battle_screen::State {
                rows: 2,
                intro: 24,
                worker: 7,
                items_on: 63,
                speed_mode: 2,
                guard: 5,
                pending_control: 203,
                description_wait: 4,
                description_item: 5,
                ..Default::default()
            };
            set_sortie_items(-6, combo, &snapshot, &mut config, &mut state);
            assert_eq!(
                (config.items, state.items_on, state.speed_mode, state.worker),
                (0, 0, 0, combo.min(7))
            );
            assert_eq!(
                (state.guard, state.pending_control, state.description_wait),
                (0, -1, 0)
            );
            for control in [0, 5, 6, 7, 1200, 1203, 1205] {
                let frame = battle_screen::frame(&battle_screen::Request {
                    config: config.clone(),
                    state: state.clone(),
                    input: battle_screen::Input {
                        ticks: 1,
                        control,
                        ..Default::default()
                    },
                })
                .unwrap();
                assert_eq!(
                    (frame.state.items_on, frame.state.frame, frame.state.guard),
                    (0, 1, 0)
                );
                assert!(frame.layout.item_icons.iter().all(|icon| icon[3] == 0));
            }
        }
    }

    #[test]
    fn sortie_speed_overrides_stale_battle_inputs() {
        use super::{battle_screen, json, set_sortie_items};

        for (equipped, speed, expected) in [
            (None, 3, (8, 2, 0)),
            (Some(false), 3, (8, 2, 0)),
            (Some(true), 2, (9, 2, 1)),
            (Some(true), 3, (9, 3, 2)),
        ] {
            let mut screen = battle_screen::Config {
                items: 9,
                speed: 3,
                ..Default::default()
            };
            let mut state = battle_screen::State {
                items_on: 9,
                speed_mode: 2,
                ..Default::default()
            };
            let items = equipped.map_or_else(|| json!({}), |value| json!({"speedup":value}));
            set_sortie_items(
                1,
                0,
                &json!({"items":items,"speed":speed}),
                &mut screen,
                &mut state,
            );
            assert_eq!(screen.items, 9);
            assert_eq!((state.items_on, screen.speed, state.speed_mode), expected);
        }
    }

    #[test]
    fn battle_layers_break_ties_by_slot_after_the_first_selection_pass() {
        use super::{battle, sort_actor_layers};
        let actors = [1, 1, 0, 0, 1, 0].map(|layer| {
            let mut actor = kbcs_bridge::actor::Actor::default();
            actor.words[5] = layer;
            actor
        });
        let refs: Vec<_> = actors.iter().enumerate().map(|(index, actor)| battle::ActorRef {
            actor, side: 1 - index / 3, slot: index % 3 + 1, profile: 0,
        }).collect();
        let mut order: Vec<_> = refs.iter().collect();
        sort_actor_layers(&mut order);
        assert_eq!(
            order.iter().map(|a| (a.side, a.slot)).collect::<Vec<_>>(),
            [(0, 1), (1, 3), (0, 3), (1, 1), (0, 2), (1, 2)]
        );
    }

    #[test]
    fn battle_soul_uses_the_enemy_slot_even_when_it_is_empty() {
        use super::{battle, soul_layer};
        let mut actor = kbcs_bridge::actor::Actor::default();
        actor.words[5] = 9;
        let mut enemies: [kbcs_bridge::actor::Actor; 3] = Default::default();
        enemies[1].words[5] = 16;
        let ally = |slot| battle::ActorRef { actor: &actor, side: 0, slot, profile: 0 };
        assert_eq!(soul_layer(&ally(1), &enemies), 16);
        assert_eq!(soul_layer(&ally(2), &enemies), 0);
        assert_eq!(soul_layer(&ally(51), &enemies), 9);
    }

    #[test]
    fn native_effect_bindings() {
        let fixture: serde_json::Value = serde_json::from_str(
            include_str!("../../../native/kbcs-core/tests/effect-state-vectors.json")
                .trim_start_matches('\u{feff}'),
        )
        .unwrap();
        let input = super::inputs().unwrap();
        for (phase, path) in fixture["bindings"].as_object().unwrap() {
            assert_eq!(&input["clocks"][phase]["path"], path);
        }
    }
}

#[cfg(test)]
#[path = "battle_actor_effect_tests.rs"]
mod actor_effect_tests;
