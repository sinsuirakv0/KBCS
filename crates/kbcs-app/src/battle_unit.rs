use super::{catalog, cells, inputs, integer, native};
use anyhow::{Context, Result, ensure};
use kbcs_bridge::{actor, battle, production, render};
use kbcs_data::combos::Combo;
use kbcs_data::{
    equipment, formations::Member, model::Form, store::Database, support::Precision,
    talents::Talent,
};
use serde::Deserialize;
use serde_json::{Value, json};
use std::collections::BTreeMap;

pub(super) struct UnitProfile {
    pub definition: actor::Definition,
    pub orbs: [battle::Orb; 8],
    pub orb_count: usize,
    pub icons: Vec<[i32; 2]>,
    pub orb_ids: Vec<u32>,
    pub applied: Vec<usize>,
}

// 編成と詳細で、同じ原本行・本能レベル・装着枠を戦闘プロフィールへ解決する。
pub(super) fn unit_profile(
    member: &Member,
    form: &Form,
    talents: &[Talent],
    equipment: &equipment::Catalog,
    use_equipment: bool,
    precision: &mut Precision,
) -> Result<UnitProfile> {
    for (column, _) in kbcs_data::support::extension_cells(&form.raw, 119) {
        precision.note("unitColumn", column as i64);
    }
    let mut definition = native(actor::Definition::from_raw(
        &cells(&form.raw_cells[..form.raw_cells.len().min(119)])?,
        true,
    ))?;
    for (target, rate) in definition.growth.iter_mut().zip(form.growth.iter()) {
        *target = i32::try_from(rate.context("成長値なし")?)?;
    }
    let mut applied = Vec::new();
    for talent in talents {
        if !talent.support.is_supported()
            && form.index >= 2
            && member
                .talents
                .get(&(talent.index as u32))
                .is_some_and(|&level| level > 0)
        {
            precision.note("talent", talent.id);
        }
        let level = member.active_talent_level(form, talent);
        if level == 0 {
            continue;
        }
        ensure!(
            level <= talent.max_level && (0..73).contains(&talent.id),
            "本能レベル範囲外"
        );
        applied.push(talent.index);
        let id = talent.id as usize;
        definition.talent_active[id] = 1;
        for i in 0..4 {
            definition.talents[id][i] = i32::try_from(talent.values[level - 1][i])?;
        }
        definition.added_targets |= equipment::target_mask(talent) as i32;
    }
    let mut icons = Vec::new();
    let mut orb_ids = Vec::new();
    let mut orbs = [battle::Orb::default(); 8];
    let mut grades = [0; 8];
    let mut orb_count = 0;
    if use_equipment && member.orbs.iter().any(Option::is_some) {
        let eligible = equipment.eligibility(member, form, talents)?;
        for (index, id) in member.orbs.iter().enumerate() {
            let Some(id) = id else { continue };
            let orb = equipment.get(*id)?;
            if form.index >= 2
                && let Some(condition) = eligible
                    .slots
                    .get(index)
                    .and_then(|slot| slot.unsupported_condition)
            {
                precision.note("equipmentSlot", condition);
            }
            if !orb.supported() && eligible.slots.get(index).is_some_and(|slot| slot.unlocked) {
                precision.note("equipment", i64::from(orb.content));
            }
            let mask = equipment.mask(orb);
            if !eligible.active(index, orb, mask) {
                continue;
            }
            let mut values = [0; 4];
            values[..orb.value.len()].copy_from_slice(&orb.value);
            orbs[orb_count] = battle::Orb {
                effect: i32::try_from(orb.content)?,
                mask: mask as i32,
                values,
            };
            grades[orb_count] = i32::try_from(orb.grade)?;
            icons.push([
                orb.attribute.map_or(12, |value| value as i32),
                orbs[orb_count].effect,
            ]);
            orb_ids.push(*id);
            orb_count += 1;
        }
    }
    native(battle::equipment(
        &orbs[..orb_count],
        &grades[..orb_count],
        &mut definition,
    ))?;
    Ok(UnitProfile {
        definition,
        orbs,
        orb_count,
        icons,
        orb_ids,
        applied,
    })
}

pub(super) fn unit_treasures(
    settings: &Value,
    profile: &Value,
    kind: i32,
    environment: &mut actor::Environment,
    hit: &mut actor::HitContext,
) -> Result<()> {
    for item in settings["treasures"].as_array().context("お宝定義なし")? {
        let id = item["id"].as_str().context("お宝IDなし")?;
        let effect = integer(&item["effectType"])? as usize;
        ensure!(effect < 32, "お宝種別範囲外");
        if integer(&item["effectFlag"])? != 0
            && integer(&item["chapter"])? - 1 + [0, 4, 7][integer(&item["campaign"])? as usize]
                != kind
        {
            continue;
        }
        let quality = integer(&profile["treasures"][id])?;
        ensure!((0..=100).contains(&quality), "お宝の割合が不正です");
        let maximum = integer(&item["maximumEffect"])?;
        environment.treasures[effect] += if maximum == 0 {
            quality
        } else {
            quality * maximum / 100
        };
        hit.fruit_rates[effect] += quality;
    }
    Ok(())
}

pub(super) fn unit_hit_settings(
    settings: &Value,
    constants: &Value,
    profile: &Value,
    hit: &mut actor::HitContext,
) -> Result<()> {
    let parameter = |name: &str| integer(&constants["parameters"][name]);
    hit.parameters = [
        parameter("battle_wave_s_st")?,
        parameter("battle_super_beast_hunter")?,
        parameter("battle_super_sage_hunter_damage1")?,
        parameter("battle_super_beast_hunter_df")?,
        parameter("battle_super_sage_hunter_damage2")?,
    ];
    for (i, key) in [
        "weaken",
        "freeze",
        "slow",
        "curse",
        "knockback",
        "weaken",
        "freeze",
        "slow",
        "curse",
        "knockback",
        "warp",
    ]
    .iter()
    .enumerate()
    {
        hit.effects.sage[i] = parameter(&format!(
            "battle_super_sage_{}{key}",
            if i >= 5 { "hunter_" } else { "" }
        ))?;
    }
    // 土台・装飾は選択Lvの率へ解決済み。内部getterの代用キーは1へ統一する。
    hit.effects.scenario_level = 1;
    const TARGETS: [&str; 12] = [
        "red", "floating", "black", "metal", "alien", "angel", "zombie", "relic", "white", "witch",
        "eva", "aku",
    ];
    for part in ["base", "decoration"] {
        let selected = &profile["cannon"][part];
        let id = integer(&selected["id"])?;
        let level = integer(&selected["level"])? as usize;
        if id == 0 {
            continue;
        }
        let definition = settings["cannonParts"][part]
            .as_array()
            .context("城パーツ定義なし")?
            .iter()
            .find(|v| v["id"] == id)
            .context("城パーツなし")?;
        let rate = integer(&definition["rates"][level])?;
        let name = definition["effect"].as_str().context("パーツ種別なし")?;
        if part == "base" {
            hit.base_reductions[TARGETS
                .iter()
                .position(|v| *v == name)
                .context("土台属性なし")?] = rate;
        } else {
            match name {
                "slow" => hit.effects.base_reductions[0] = rate,
                "stop" => hit.effects.base_reductions[1] = rate,
                "weaken" => hit.effects.base_reductions[2] = rate,
                "curse" => hit.effects.base_reductions[3] = rate,
                "wave" => hit.decoration_reductions[0] = rate,
                "surge" => hit.decoration_reductions[1] = rate,
                "toxic" => hit.decoration_reductions[2] = rate,
                _ => anyhow::bail!("装飾種別なし"),
            }
        }
    }
    Ok(())
}

pub(super) struct UnitCombos {
    pub groups: BTreeMap<i64, Vec<i32>>,
    pub global: [i32; 32],
    pub units: BTreeMap<i32, [i32; 32]>,
    pub prices: Vec<(i64, i32)>,
    pub active: Vec<Combo>,
}

pub(super) fn unit_combos(
    database: &Database,
    region: &str,
    members: &[Option<Member>; 10],
    precision: &mut Precision,
) -> Result<UnitCombos> {
    let combo_groups = kbcs_data::combos::target_groups(&database.connection)?;
    let mut unit_combos: BTreeMap<i32, [i32; 32]> = BTreeMap::new();
    let mut cost_combos = Vec::new();
    let mut global_combos = [0; 32];
    let mut active_combos = Vec::new();
    let effects = kbcs_data::combos::effects(&database.connection, region)?;
    for combo in kbcs_data::combos::read(&database.connection, region)? {
        if combo.members.iter().all(|m| {
            members[..5]
                .iter()
                .flatten()
                .any(|p| p.unit_id as i64 == m.id && p.form as i64 >= m.form)
        }) {
            if !combo.support.is_supported() {
                precision.note("combo", combo.id);
                continue;
            }
            if !combo.unlocked(|unlock| {
                members.iter().flatten().any(|member| {
                    member.unit_id == unlock.unit_id
                        && member.total_level() >= unlock.minimum_level
                        && member
                            .talents
                            .get(&(unlock.talent_index as u32))
                            .is_some_and(|&level| level > 0)
                })
            }) {
                continue;
            }
            let effect = effects
                .iter()
                .find(|e| e.index == combo.kind)
                .context("コンボ効果なし")?;
            ensure!((0..32).contains(&combo.kind), "コンボ範囲外");
            let value = i32::try_from(
                *effect
                    .values
                    .get(combo.grade as usize)
                    .context("コンボ等級なし")?,
            )?;
            if combo.kind == 27 {
                cost_combos.push((combo.group, value));
            }
            if combo.group == -1 {
                global_combos[combo.kind as usize] += value;
            } else if let Some(units) = combo_groups.get(&combo.group) {
                for &unit in units {
                    unit_combos.entry(unit).or_insert([0; 32])[combo.kind as usize] += value;
                }
            }
            active_combos.push(combo);
        }
    }
    Ok(UnitCombos {
        groups: combo_groups,
        global: global_combos,
        units: unit_combos,
        prices: cost_combos,
        active: active_combos,
    })
}

pub(super) fn spawn_request(
    member: &Member,
    definition: &actor::Definition,
) -> production::SpawnRequest {
    production::SpawnRequest {
        side: 0,
        raw: member.unit_id as i32 + 2,
        level_index: member.total_level() as i32 - 1,
        layer_min: definition.cells[14],
        layer_max: definition.cells[15],
        form: i32::from(member.form),
        row: 0,
    }
}

pub(super) fn recharge_input(
    definition: &actor::Definition,
    member: &Member,
    research_level: i32,
    environment: &actor::Environment,
    targeted_combo: i32,
) -> production::RechargeInput {
    production::RechargeInput {
        base: definition.cells[7],
        talent: if member.form >= 2 {
            definition.talents[26][0]
        } else {
            0
        },
        research_level,
        treasure: environment.treasures[11],
        combo: environment.combos[11] + targeted_combo,
        stage_percent: 100,
        override_frames: -1,
    }
}

pub(super) fn unit_price(
    definition: &actor::Definition,
    member: &Member,
    chapter: i32,
) -> production::Cost {
    production::Cost {
        enabled: 1,
        raw: definition.cells[6],
        talent: if member.form >= 2
            && member.total_level() as i32 >= definition.talent_min_level[25]
        {
            definition.talents[25][0]
        } else {
            0
        },
        chapter,
        fixed: -1,
        rarity_rate: 100,
        orb_rate: definition.orbs[22][0],
        ..Default::default()
    }
}

pub(super) fn apply_price_combos(
    price: &mut production::Cost,
    unit_id: i32,
    combo_groups: &BTreeMap<i64, Vec<i32>>,
    cost_combos: &[(i64, i32)],
) -> Result<()> {
    for &(group, value) in cost_combos {
        if group != -1
            && !combo_groups
                .get(&group)
                .is_some_and(|units| units.contains(&unit_id))
        {
            continue;
        }
        ensure!(
            (price.combo_count as usize) < price.combos.len(),
            "生産コストコンボが多すぎます"
        );
        price.combos[price.combo_count as usize] = value;
        price.combo_count += 1;
    }
    Ok(())
}

pub(super) fn raw_attack(definition: &actor::Definition) -> [i32; 3] {
    [
        definition.cells[3],
        definition.cells[59],
        definition.cells[60],
    ]
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct ActionInput {
    seed: u32,
    effects: u32,
    #[serde(default)]
    geometry_only: bool,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(crate) struct DetailInput {
    build_id: String,
    unit_id: u32,
    form: u8,
    level: u16,
    talents: BTreeMap<u32, u16>,
    orbs: Vec<Option<u32>>,
    combo_forms: BTreeMap<u32, u8>,
    #[serde(default)]
    combo_grades: BTreeMap<usize, Vec<usize>>,
    profile: Value,
    treasure_enabled: bool,
    chapter: i32,
    #[serde(default)]
    orb_stage: i32,
    #[serde(default = "first_production")]
    production: i32,
    #[serde(default)]
    assume_orb_effects: bool,
    #[serde(default)]
    growth: bool,
    #[serde(default)]
    all_levels: bool,
    #[serde(default)]
    attribute_summary: bool,
    hit: Option<battle::detail::Hit>,
    action: Option<ActionInput>,
}
fn first_production() -> i32 {
    1
}

pub(crate) fn detail(database: &Database, region: &str, input: DetailInput) -> Result<Value> {
    let metadata = database.metadata()?;
    ensure!(
        kbcs_data::compatibility::calculation_version(database)?.is_some()
            && metadata.get("build_id") == Some(&input.build_id),
        "キャラ詳細とDBの版が一致しません"
    );
    ensure!(
        (1..=3).contains(&input.chapter)
            && matches!(input.orb_stage, 0 | 9 | 16)
            && (1..=1_000_000).contains(&input.production)
            && input.combo_forms.len() <= 5
            && input.form <= 3
            && input.talents.len() <= 32
            && input.action.as_ref().is_none_or(|action| action.seed != 0
                && action.effects <= 31
                && !input.growth
                && !input.all_levels
                && !input.attribute_summary
                && input.hit.is_none())
            && !(input.all_levels && (input.growth || input.hit.is_some()))
            && !(input.attribute_summary
                && (input.all_levels || input.growth || input.hit.is_some())),
        "キャラの計算条件が不正です"
    );
    let equipment = equipment::Catalog::read(database)?;
    ensure!(
        input.orbs.len() <= equipment.capacity(input.unit_id),
        "本能玉の枠数が不正です"
    );
    let form = database.form(region, input.unit_id, usize::from(input.form))?;
    let talents = kbcs_data::talents::read(&database.connection, region, input.unit_id)?;
    let settings = catalog()?;
    let constants = inputs()?;
    let path = "Data/param.tsv";
    if kbcs_data::compatibility::source_matches(
        database,
        path,
        constants["sources"][path]["sha256"]
            .as_str()
            .context("入力SHAなし")?,
    )? == Some(false)
    {
        ensure!(
            kbcs_data::compatibility::parameters_match(database, &constants["parameters"])?,
            "戦闘入力の原本と参照値が一致しません: {path}"
        );
    }
    let parameter = |key: &str| integer(&constants["parameters"][key]);
    let kind = if input.orb_stage == 0 {
        input.chapter - 1
    } else {
        3
    };
    let mut env = actor::Environment {
        unit_modes: [1, 0],
        stage_width: 10000,
        castle_slot: -1,
        stage_kind: kind,
        orb_stage: input.orb_stage,
        parameters: [
            parameter("battle_af_death_volcano_distance")?,
            parameter("battle_af_death_volcano_width")?,
        ],
        ..Default::default()
    };
    let conditions = battle::detail::Conditions {
        produced: input.production - 1,
        production_kind: if input.assume_orb_effects {
            -1
        } else {
            parameter("battle_af_condition_production_type")?
        },
        production_period: parameter(&format!("battle_af_condition_production_{}", form.rarity))?,
        kill_threshold: parameter("battle_powerup_kill_enemy")?,
    };
    let mut hit = actor::HitContext::default();
    if input.treasure_enabled {
        unit_treasures(&settings, &input.profile, kind, &mut env, &mut hit)?;
    }
    unit_hit_settings(&settings, &constants, &input.profile, &mut hit)?;
    let research = &input.profile["facilities"]["research"];
    let (level, plus) = (integer(&research["level"])?, integer(&research["plus"])?);
    ensure!(
        (1..=20).contains(&level) && (0..=10).contains(&plus),
        "研究力の範囲外です"
    );
    let research_level = level + plus - 1;

    let mut precision = Precision::checked();
    if metadata.get("version").map(String::as_str) != settings["version"].as_str() {
        precision.note("ruleset", kbcs_bridge::ruleset_version().into());
    }
    let mut team: [Option<Member>; 10] = Default::default();
    for (slot, (&id, &index)) in team.iter_mut().zip(&input.combo_forms) {
        let teammate = database.form(region, id, usize::from(index))?;
        *slot = Some(Member {
            unit_id: id,
            form: index,
            level: u16::try_from(teammate.max_level)?,
            plus: u16::try_from(teammate.plus_level)?,
            talents: BTreeMap::new(),
            orbs: Vec::new(),
        });
    }
    let combos = unit_combos(database, region, &team, &mut precision)?;
    let targeted = combos
        .units
        .get(&(input.unit_id as i32))
        .copied()
        .unwrap_or_default();
    env.combos = std::array::from_fn(|i| combos.global[i] + targeted[i]);
    if !input.combo_grades.is_empty() {
        ensure!(input.combo_forms.is_empty(), "コンボの指定が重複しています");
        let effects = kbcs_data::combos::effects(&database.connection, region)?;
        for (&kind, grades) in &input.combo_grades {
            ensure!(
                matches!(kind, 0 | 1 | 14 | 15 | 16) && grades.len() <= 3,
                "コンボの組み合わせが不正です"
            );
            let effect = effects
                .iter()
                .find(|effect| effect.index == kind as i64)
                .context("コンボの効果なし")?;
            for &grade in grades {
                let value = *effect
                    .values
                    .get(grade)
                    .filter(|&&value| value > 0 && grade <= 3)
                    .context("コンボの効果量が不正です")?;
                env.combos[kind] += i32::try_from(value)?;
            }
        }
    }
    let max_level = (form.max_level + form.plus_level).clamp(1, 200) as u16;
    ensure!((1..=max_level).contains(&input.level), "キャラレベル範囲外");
    let fallback = if form.index == 3
        && form.rarity == 4
        && (input.growth || input.all_levels || input.level < 60)
    {
        Some(database.form(region, input.unit_id, 2)?)
    } else {
        None
    };
    let mut observed = Vec::new();
    let mut current = Value::Null;
    let mut damage = None;
    let mut explanation = None;
    let mut estimates = None;
    let mut samples = Vec::new();
    let mut profiles = Vec::new();
    let levels = if input.growth || input.all_levels {
        1..=max_level
    } else {
        input.level..=input.level
    };
    for level in levels {
        let mut env = env.clone();
        let effective = fallback.as_ref().filter(|_| level < 60).unwrap_or(&form);
        let ordinary = level.min(u16::try_from(effective.max_level)?);
        let member = Member {
            unit_id: form.unit_id,
            form: effective.index as u8,
            level: ordinary,
            plus: level - ordinary,
            talents: input.talents.clone(),
            orbs: input.orbs.clone(),
        };
        let mut level_precision = Precision {
            status: precision.status,
            issues: precision.issues.clone(),
        };
        let UnitProfile {
            definition,
            orbs,
            orb_count,
            orb_ids,
            applied,
            ..
        } = unit_profile(
            &member,
            effective,
            &talents,
            &equipment,
            true,
            &mut level_precision,
        )?;
        if input.assume_orb_effects && effective.index >= 2 {
            env.orb_stage = [9, 16]
                .into_iter()
                .filter(|&id| definition.orb_present[id] != 0)
                .max_by_key(|&id| definition.orbs[id][0] + definition.orbs[id][1])
                .unwrap_or(0) as i32;
        }
        let full = !input.growth;
        let mut profile = battle::Profile {
            spawn: spawn_request(&member, &definition),
            motion: actor::Motion::default(),
            cost: 0,
            deployment_slot: 0,
            recharge: if full {
                native(production::recharge(&recharge_input(
                    &definition,
                    &member,
                    research_level,
                    &env,
                    0,
                )))?
            } else {
                0
            },
            recharge_plain: 0,
            money_base: 0,
            boundary: 0,
            death_body_frames: 0,
            death_soul_frames: 0,
            summon_mode: 0,
            raw_attack: raw_attack(&definition),
            orb_count: orb_count as i32,
            orbs,
            price: unit_price(&definition, &member, if kind < 3 { kind } else { 1 }),
            definition,
        };
        if let Some(action) = &input.action {
            if !action.geometry_only {
                let manifest = kbcs_data::motions::manifest(
                    database,
                    region,
                    "unit",
                    input.unit_id,
                    effective.index,
                )?;
                for (index, clip) in ["00", "01", "02"].into_iter().enumerate() {
                    let model = crate::motion_pose::resource_model(&manifest, "body", clip)?;
                    [profile.motion.encoded[index], profile.motion.plain[index]] =
                        native(model.clock_lengths())?;
                }
            }
            let (waves, areas) = super::secondary_rules(&constants)?;
            let (geometry, position, frames) = native(battle::detail::action(
                &profile,
                &env,
                &conditions,
                &waves,
                &areas,
                action.seed,
                action.effects,
                action.geometry_only,
            ))?;
            let mut damage = Vec::new();
            if action.geometry_only && geometry.hit_count > 0 {
                let (stats, _) =
                    native(battle::detail::table_stats(&profile, &env, &conditions, 0))?;
                let rows = stats.abilities;
                let kinds = [(0, 100)]
                    .into_iter()
                    .chain((rows[12][0] > 0).then_some((1, 100)))
                    .chain((rows[13][0] > 0).then_some((2, 100)))
                    .chain(
                        areas
                            .explosion_damage
                            .into_iter()
                            .filter(|_| rows[14][0] > 0)
                            .map(|rate| (3, rate)),
                    );
                for (kind, rate) in kinds {
                    let (value, _) = native(battle::detail::estimate(
                        &profile,
                        &env,
                        &conditions,
                        &hit,
                        [0, 0],
                        [kind, rate],
                        0,
                    ))?;
                    damage.push((kind, rate, value.selected));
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
                        + (f64::from(position.origin_y) - layout.y_origin + layout.y_offset) * layout.zoom,
                )
            } else {
                None
            };
            return Ok(json!({"geometry":geometry,"position":position,"groundY":ground_y,"frames":frames,"damage":damage}));
        }
        apply_price_combos(
            &mut profile.price,
            form.unit_id as i32,
            &combos.groups,
            &combos.prices,
        )?;
        if input.attribute_summary {
            let blast_rates = [
                parameter("battle_explosion_damage1")?,
                parameter("battle_explosion_damage2")?,
                parameter("battle_explosion_damage3")?,
            ];
            let mut result = attribute_estimates(&profile, &env, &conditions, &hit, blast_rates)?;
            result["orbs"] = json!(orb_ids);
            result["orbStage"] = json!(env.orb_stage);
            estimates = Some(result);
        } else if let Some(options) = &input.hit {
            let (result, trace) = native(battle::detail::explain(
                &profile,
                &env,
                &conditions,
                &hit,
                options,
            ))?;
            damage = Some(result);
            explanation = Some(trace);
        } else {
            if full {
                let animation = i32::try_from(effective.animation_length.unwrap_or(0))?;
                let (mut stats, wait) = native(battle::detail::table_stats(
                    &profile,
                    &env,
                    &conditions,
                    animation,
                ))?;
                let selection =
                    equipment.selection(&equipment.eligibility(&member, effective, &talents)?);
                let abilities = detail_abilities(&stats.abilities);
                let targets: Vec<_> = equipment::TARGETS
                    .iter()
                    .enumerate()
                    .filter_map(|(i, key)| (stats.targets & (1 << i) != 0).then_some(key))
                    .collect();
                let sample = input.all_levels.then(|| {
                    // 各Lvの実測値を保持し、体力・攻撃力を除いた同一プロフィールの転送をまとめる。
                    (
                        std::mem::take(&mut stats.hp),
                        std::mem::take(&mut stats.attacks),
                    )
                });
                let entry = json!({"stats":stats,"wait":wait,"applied":applied,"form":effective.index,"equipment":selection,"abilities":abilities,"targets":targets,"partial":level_precision.status=="partial"});
                if let Some((hp, attacks)) = sample {
                    if profiles.last() != Some(&entry) {
                        profiles.push(entry);
                    }
                    samples.push((hp, attacks, profiles.len() - 1));
                } else {
                    current = entry;
                }
            } else {
                let stats = native(battle::detail::stats(&profile, &env, &conditions, false))?;
                observed.push([
                    i64::from(stats.hp),
                    stats.attacks.into_iter().map(i64::from).sum(),
                ]);
            }
        }
        if !input.all_levels {
            precision = level_precision;
        }
    }
    if input.all_levels {
        return Ok(json!({"levels":samples,"profiles":profiles}));
    }
    Ok(
        json!({"current":current,"growth":observed,"damage":damage,"explanation":explanation,"estimates":estimates,"precision":precision}),
    )
}

fn attribute_estimates(
    profile: &battle::Profile,
    env: &actor::Environment,
    conditions: &battle::detail::Conditions,
    context: &actor::HitContext,
    blast_rates: [i32; 3],
) -> Result<Value> {
    use battle::detail::{Breakdown, Damage, FormulaStep, estimate};
    let probe = |target, attack, incoming| {
        native(estimate(
            profile, env, conditions, context, target, attack, incoming,
        ))
    };
    let direct = |target| probe(target, [0, 100], 0);
    let (stats, _) = native(battle::detail::table_stats(profile, env, conditions, 0))?;
    let mut effects = Vec::new();
    let wave = if stats.abilities[12][2] != 0 {
        "mini-wave"
    } else {
        "wave"
    };
    let surge = if stats.abilities[29][0] != 0 {
        "mini-surge"
    } else {
        "surge"
    };
    if stats.abilities[12][0] > 0 {
        effects.push((wave, "", 1, 100, 1, stats.abilities[12][0]));
    }
    if stats.abilities[13][0] > 0 {
        effects.push((
            surge,
            "",
            2,
            100,
            stats.abilities[13][1],
            stats.abilities[13][0],
        ));
    }
    if stats.abilities[14][0] > 0 {
        for (zone, rate) in ["中心", "内側", "外側"].into_iter().zip(blast_rates) {
            effects.push(("blast", zone, 3, rate, 1, stats.abilities[14][0]));
        }
    }
    if stats.abilities[27][2] > 0 {
        let icon = if stats.abilities[27][3] != 0 {
            "mini-surge"
        } else {
            "surge"
        };
        effects.push((icon, "死亡時", 4, 100, stats.abilities[27][2], 0));
    }
    let row = |keys: &[&str],
               target,
               damage: &Damage,
               formula: &Breakdown,
               defense: &[FormulaStep]|
     -> Result<Value> {
        let mut secondary = Vec::new();
        for &(key, label, kind, rate, hits, probability) in &effects {
            let (extra, trace) = probe(target, [kind, rate], 0)?;
            secondary.push(json!({"key":key,"label":label,"hits":hits,"probability":probability,"attacks":extra.selected,"outgoing":trace.outgoing()}));
        }
        let mut resistance = Vec::new();
        for (kind, key) in ["wave", "surge", "blast"].into_iter().enumerate() {
            let (_, trace) = probe(target, [0, 100], kind as i32 + 1)?;
            let rates = trace.defense_rates();
            if rates != defense {
                resistance.push(json!({"key":key,"defense":rates}));
            }
        }
        Ok(
            json!({"keys":keys,"attacks":damage.selected,"outgoing":formula.outgoing(),"defense":defense,"secondary":secondary,"resistance":resistance}),
        )
    };
    let (base, trace) = direct([0, 0])?;
    let mut rows = Vec::new();
    let mut primary = Vec::new();
    let base_defense = trace.defense_rates();
    // 通常の補正と同じ数値の属性は省き、両方の効果が表れる組み合わせを残す。
    for (i, key) in equipment::TARGETS.iter().enumerate() {
        let mask = 1 << i;
        let (damage, formula) = direct([mask, 0])?;
        let defense = formula.defense_rates();
        // 非クリティカルが1になるメタル共通仕様は、キャラ固有の補正としては表示しない。
        let ordinary = if *key == "metal" {
            base.selected.map(|value| value.clamp(0, 1))
        } else {
            base.selected
        };
        if damage.selected != ordinary || defense != base_defense {
            rows.push(row(&[key], [mask, 0], &damage, &formula, &defense)?);
            primary.push((key, mask, damage.selected, defense));
        }
    }
    for (i, key) in ["colossus", "behemoth", "sage", "villain"]
        .into_iter()
        .enumerate()
    {
        let mask = 1 << i;
        let (damage, formula) = direct([0, mask])?;
        let defense = formula.defense_rates();
        if damage.selected != base.selected || defense != base_defense {
            rows.push(row(&[key], [0, mask], &damage, &formula, &defense)?);
        }
        for &(target, traits, attack, ref reduction) in &primary {
            let (combined, formula) = direct([traits, mask])?;
            let rates = formula.defense_rates();
            if (combined.selected != attack || rates != *reduction)
                && (combined.selected != damage.selected || rates != defense)
            {
                rows.push(row(
                    &[target, key],
                    [traits, mask],
                    &combined,
                    &formula,
                    &rates,
                )?);
            }
        }
    }
    Ok(json!({"stats":trace.stats,"base":row(&[],[0,0],&base,&trace,&base_defense)?,"rows":rows}))
}

// 生成個体から読んだ値を既存の図鑑表示のキー・単位へ変換する。
fn detail_abilities(rows: &[[i32; 4]; 30]) -> Value {
    let probability = |i: usize| json!({"probability":rows[i][0]});
    let timed = |i: usize| json!({"probability":rows[i][0],"duration":rows[i][1]});
    let distance = |start: i32, span: i32| {
        let a = i64::from(start);
        let b = a + i64::from(span);
        [a.min(b) as f64 / 4.0, a.max(b) as f64 / 4.0]
    };
    let wave = if rows[12][2] == 1 {
        "mini-wave"
    } else {
        "wave"
    };
    let surge = if rows[29][0] != 0 {
        "mini-surge"
    } else {
        "surge"
    };
    let mut values = serde_json::Map::new();
    for (key, index, data) in [
        ("knockback", 0, probability(0)),
        ("stop", 1, timed(1)),
        ("slow", 2, timed(2)),
        ("critical", 3, probability(3)),
        (
            "weaken",
            4,
            json!({"probability":rows[4][0],"duration":rows[4][1],"percent":rows[4][2]}),
        ),
        (
            "strengthen",
            5,
            json!({"health":rows[5][0],"power":rows[5][1]}),
        ),
        ("survive", 6, probability(6)),
        ("barrier", 7, probability(7)),
        (
            "savage",
            8,
            json!({"probability":rows[8][0],"power":rows[8][1]}),
        ),
        ("dodge", 9, timed(9)),
        ("curse", 10, timed(10)),
        ("shield", 11, probability(11)),
        (
            wave,
            12,
            json!({"probability":rows[12][0],"level":rows[12][1]}),
        ),
        (
            surge,
            13,
            json!({"probability":rows[13][0],"level":rows[13][1],"range":distance(rows[13][2],rows[13][3])}),
        ),
        (
            "blast",
            14,
            json!({"probability":rows[14][0],"range":distance(rows[14][1],rows[14][2])}),
        ),
        ("metal-killer", 15, json!({"percent":rows[15][0]})),
        (
            "behemoth",
            16,
            json!({"probability":rows[16][0],"duration":rows[16][1]}),
        ),
        ("surge-counter", 27, json!({"percent":rows[27][1]})),
        ("orb-nullify", 28, timed(28)),
    ] {
        if rows[index][0] > 0 {
            values.insert(key.into(), data);
        }
    }
    if rows[29][1] > 0 {
        values.insert("colossus".into(), json!({}));
    }
    if rows[29][2] > 0 {
        values.insert("alternate-respawn".into(), json!({"percent":rows[29][2]}));
    }
    for (key, row) in [
        "weaken-immune",
        "stop-immune",
        "slow-immune",
        "knockback-immune",
        "wave-immune",
        "curse-immune",
        "toxic-immune",
        "surge-immune",
        "blast-immune",
        "warp-immune",
    ]
    .into_iter()
    .zip(&rows[17..27])
    {
        if row[0] > 0 {
            values.insert(key.into(), json!({"resistance":row[0]}));
        }
    }
    values.into()
}
