use super::{cells, inputs, integer, native, secondary_rules};
use anyhow::{Context, Result, ensure};
use kbcs_bridge::{actor, battle, production, render};
use kbcs_data::store::Database;
use serde::Deserialize;
use serde_json::{Value, json};
use std::collections::BTreeSet;

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(super) struct ActionInput {
    pub seed: u32,
    pub effects: u32,
    #[serde(default)]
    pub geometry_only: bool,
    #[serde(default)]
    pub targets: Vec<String>,
}

pub(super) fn motion_clocks(
    database: &Database,
    region: &str,
    (kind, id, form): (&str, u32, usize),
) -> Result<actor::Motion> {
    let manifest = kbcs_data::motions::manifest(database, region, kind, id, form)?;
    let clips = manifest["body"]["animations"]
        .as_array()
        .context("モーション一覧なし")?;
    let mut motion = actor::Motion::default();
    for (index, clip) in ["00", "01", "02"].into_iter().enumerate() {
        // 精霊など、原本に存在する動作の時計だけを読む。
        if clip != "02" && !clips.iter().any(|entry| entry["key"] == clip) {
            continue;
        }
        let model = crate::motion_pose::resource_model(&manifest, "body", clip)?;
        [motion.encoded[index], motion.plain[index]] = native(model.clock_lengths())?;
    }
    Ok(motion)
}

pub(super) fn response(
    profile: &battle::Profile,
    environment: &actor::Environment,
    conditions: &battle::detail::Conditions,
    constants: &Value,
    action: &ActionInput,
    mut damage_at: impl FnMut([i32; 2]) -> Result<[i32; 3]>,
) -> Result<Value> {
    let (waves, areas) = secondary_rules(constants)?;
    let result = native(battle::detail::action(
        profile,
        environment,
        conditions,
        &waves,
        &areas,
        action.seed,
        action.effects,
        action.geometry_only,
    ))?;
    let mut damage = Vec::new();
    if action.geometry_only && result.geometry.hit_count > 0 {
        let mut kinds = BTreeSet::from([(0, 100)]);
        kinds.extend(result.distribution_bands.iter().map(|entry| {
            let kind = match entry.band.kind {
                0 | 1 => 1,
                2 | 3 => 2,
                _ => 3,
            };
            (kind, entry.band.rate)
        }));
        for (kind, rate) in kinds {
            damage.push((kind, rate, damage_at([kind, rate])?));
        }
    }
    let ground_y = if action.geometry_only {
        let layout = native(render::layout(&render::SceneInput {
            width: 50_000.,
            center: 0.,
            zoom: 1.,
            cut_height: 1,
            castle: [0; 3],
            focus: 0,
            viewport_width: 960,
            battle_rows: 2,
        }))?;
        Some(
            layout.y_origin
                + (f64::from(result.position.origin_y) - layout.y_origin + layout.y_offset)
                    * layout.zoom,
        )
    } else {
        None
    };
    let mut output = serde_json::to_value(result)?;
    output["groundY"] = json!(ground_y);
    output["damage"] = json!(damage);
    Ok(output)
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(crate) struct EnemyInput {
    id: u32,
    build_id: String,
    rates: [i32; 3],
    crystals: [i32; 5],
    procs: [bool; 3],
    action: ActionInput,
}

pub(crate) fn enemy(database: &Database, region: &str, input: EnemyInput) -> Result<Value> {
    ensure!(
        kbcs_data::compatibility::calculation_version(database)?.is_some()
            && database.metadata()?.get("build_id") == Some(&input.build_id),
        "敵詳細とDBの版が一致しません"
    );
    let crystal_max = [600, 1500, 1000, 1000, 1000];
    ensure!(
        input.action.seed != 0
            && input.action.effects <= 31
            && input.action.targets.is_empty()
            // 行の体力・攻撃倍率は戦闘と同じ i32 の非負域。結果の範囲は native が検査。
            && input.rates[..2].iter().all(|&rate| rate >= 0)
            && (0..=1_000_000).contains(&input.rates[2])
            && input
                .crystals
                .into_iter()
                .zip(crystal_max)
                .all(|(rate, max)| (0..=max).contains(&rate)),
        "敵の計算条件が不正です"
    );
    let raw = kbcs_data::enemies::raw_cells(database, region, input.id)?;
    let definition = native(actor::Definition::from_raw(
        &cells(&raw[..raw.len().min(113)])?,
        false,
    ))?;
    let constants = inputs()?;
    let raw_id = i32::try_from(input.id)?
        .checked_add(2)
        .context("敵ID範囲外")?;
    let castle = kbcs_data::enemies::is_castle(input.id, definition.cells[49]);
    let env = actor::Environment {
        unit_modes: [1, 0],
        stage_width: 10000,
        castle_slot: if castle { 1 } else { -1 },
        special_castle: if castle { raw_id } else { 0 },
        stage_kind: 3,
        hp_percent: input.rates[0],
        attack_percent: input.rates[1],
        crown: input.rates[2],
        crystal: input.crystals,
        crystal_max,
        ..Default::default()
    };
    let motion = if input.action.geometry_only {
        actor::Motion::default()
    } else {
        motion_clocks(database, region, ("enemy", input.id, 0))?
    };
    let profile = battle::Profile {
        definition,
        spawn: production::SpawnRequest {
            side: 1,
            raw: raw_id,
            ..Default::default()
        },
        motion,
        deployment_slot: -1,
        cost: 0,
        recharge: 0,
        recharge_plain: 0,
        money_base: 0,
        boundary: 0,
        death_body_frames: 0,
        death_soul_frames: 0,
        summon_mode: 0,
        raw_attack: [0; 3],
        orb_count: 0,
        orbs: [battle::Orb::default(); 8],
        price: production::Cost::default(),
    };
    let conditions = battle::detail::Conditions {
        produced: 0,
        production_kind: -1,
        production_period: 0,
        kill_threshold: 0,
    };
    let mut hit = actor::HitContext::default();
    hit.parameters[0] = integer(&constants["parameters"]["battle_wave_s_st"])?;
    let [strengthen, critical, savage] = input.procs.map(i32::from);
    let flags = strengthen | (critical << 1) | (savage << 2);
    response(
        &profile,
        &env,
        &conditions,
        &constants,
        &input.action,
        |effect| {
            // 戦闘では攻撃倍率0が体力倍率継承の印。図鑑の0%は常に攻撃力0。
            if input.rates[1] == 0 {
                return Ok([0; 3]);
            }
            native(battle::detail::enemy_damage(
                &profile, &env, &hit, flags, effect,
            ))
        },
    )
}
