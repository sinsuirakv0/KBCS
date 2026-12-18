use super::*;
use kbcs_bridge::random::Random;

fn environment() -> actor::Environment {
    actor::Environment {
        unit_modes: [1, 0],
        stage_width: 20000,
        castle_slot: -1,
        stage_kind: 3,
        crown: 100,
        hp_percent: 100,
        attack_percent: 100,
        ..Default::default()
    }
}

fn spawn_enemy(environment: &mut actor::Environment, id: i32, raw: &[i32]) -> [i32; actor::WORDS] {
    let definition = actor::Definition::from_raw(raw, false).unwrap();
    let mut pool = actor::Pool::default();
    let request = production::SpawnRequest {
        side: 1,
        raw: id + 2,
        ..Default::default()
    };
    let slot = pool
        .initialize(
            &definition,
            environment,
            &request,
            &mut Random::new(1572).unwrap(),
        )
        .unwrap();
    assert_eq!(slot, 1);
    pool.records()[1][1].words
}

#[test]
fn space_mask_uses_the_corresponding_chapter_for_hp_and_each_hit() {
    let settings = catalog().unwrap();
    let mut profile = json!({"treasures":{}});
    for item in settings["treasures"].as_array().unwrap() {
        profile["treasures"][item["id"].as_str().unwrap()] = json!(100);
    }
    // JP16.1.0 stageSpace07～09_47 は先頭の倍率100。t_unit の列0、3、55、56、69。
    for (chapter, id, hp, attacks) in [
        (1, 367, 1_399_999, [17999, 17999, 17999]),
        (2, 419, 1_499_999, [999, 999, 65999]),
        (3, 446, 999_999, [3999, 3999, 65999]),
    ] {
        let mut raw = [0; 113];
        raw[0] = hp;
        raw[1] = 5;
        raw[3] = attacks[0];
        raw[12] = 90;
        raw[50] = -1;
        raw[53] = -1;
        raw[55..59].copy_from_slice(&[
            attacks[1],
            attacks[2],
            if id == 419 { 150 } else { 120 },
            if id == 419 { 300 } else { 150 },
        ]);
        raw[69] = chapter + 1;
        for (kind, percent) in [
            (chapter + 6, 100),
            (chapter + 6, 37),
            (chapter + 6, 0),
            (3, 0),
            (7 + chapter % 3, 0),
        ] {
            profile["treasures"][format!("2-{chapter}-10")] = json!(percent);
            let mut environment = environment();
            environment.stage_kind = kind;
            unit_treasures(
                &settings,
                &profile,
                kind,
                &mut environment,
                &mut actor::HitContext::default(),
            )
            .unwrap();
            let words = spawn_enemy(&mut environment, id, &raw);
            let expected = |value: i32| {
                if kind == chapter + 6 {
                    value + value * (100 - percent) / 10
                } else {
                    value
                }
            };
            assert_eq!(
                words[7],
                expected(hp),
                "id={id}, kind={kind}, percent={percent}"
            );
            assert_eq!([words[11], words[119], words[120]], attacks.map(expected));
            assert_eq!(&environment.crystal[..2], &[600, 1500]);
            assert_eq!(&environment.crystal_max[..2], &[600, 1500]);
        }
        profile["treasures"][format!("2-{chapter}-10")] = json!(100);
    }
}

fn basic_profile() -> battle::Profile {
    let mut raw = [0; 119];
    for (col, value) in [
        (0, 1200),
        (1, 1),
        (3, 100),
        (4, 8),
        (5, 300),
        (13, 2),
        (55, -1),
        (57, -1),
        (63, 1),
        (66, -1),
        (110, -1),
    ] {
        raw[col] = value;
    }
    battle::Profile {
        definition: actor::Definition::from_raw(&raw, true).unwrap(),
        spawn: production::SpawnRequest {
            raw: 2,
            ..Default::default()
        },
        motion: actor::Motion::default(),
        deployment_slot: 0,
        cost: 0,
        recharge: 0,
        recharge_plain: 0,
        money_base: 0,
        boundary: 0,
        death_body_frames: 0,
        death_soul_frames: 0,
        summon_mode: 0,
        raw_attack: [100, 0, 0],
        orb_count: 0,
        orbs: [battle::Orb::default(); 8],
        price: production::Cost::default(),
    }
}

#[test]
fn cannon_base_ids_do_not_mix_angel_and_alien_on_hits() {
    let (settings, constants) = (catalog().unwrap(), inputs().unwrap());
    let conditions = battle::detail::Conditions {
        produced: 0,
        production_kind: -1,
        production_period: 0,
        kill_threshold: 0,
    };
    for (id, bit) in [(3, 4), (6, 5)] {
        let profile =
            json!({"cannon":{"base":{"id":id,"level":20},"decoration":{"id":0,"level":0}}});
        let mut hit = actor::HitContext::default();
        unit_hit_settings(&settings, &constants, &profile, &mut hit).unwrap();
        let unit = basic_profile();
        for mask in [0, 16, 32, 48] {
            let damage = battle::detail::estimate(
                &unit,
                &environment(),
                &conditions,
                &hit,
                [mask, 0],
                [0, 100],
                0,
            )
            .unwrap()
            .0;
            assert_eq!(
                damage.received,
                if mask & (1 << bit) != 0 {
                    85000
                } else {
                    100000
                },
                "id={id}, mask={mask}"
            );
        }
    }
}

// JP 16.1.0 unit126 の対象限定、SkillAcquisition の通常・超本能を再現する。
fn target_case(form_index: u8, plus: u16, enabled: bool) -> (battle::Profile, Vec<usize>) {
    use kbcs_data::talents::{Effect, support};
    let member = Member {
        unit_id: 125,
        form: form_index,
        level: 59,
        plus,
        talents: if enabled {
            BTreeMap::from([(1, 1), (5, 1), (6, 1), (7, 1)])
        } else {
            BTreeMap::new()
        },
        orbs: vec![],
    };
    let mut raw = [0; 70];
    for (col, value) in [
        (0, 7900),
        (1, 2),
        (2, 7),
        (3, 7565),
        (4, 60),
        (5, 470),
        (6, 3990),
        (7, 2550),
        (9, 320),
        (12, 1),
        (13, 111),
        (15, 9),
        (17, 1),
        (21, 1),
        (32, 1),
        (55, -1),
        (57, -1),
        (63, 1),
        (66, -1),
    ] {
        raw[col] = value;
    }
    let form = Form {
        region: "jp".into(),
        unit_id: 125,
        index: form_index.into(),
        name: String::new(),
        description: String::new(),
        rarity: 4,
        max_level: 60,
        plus_level: 70,
        is_spirit: false,
        icon_path: None,
        hp: 7900,
        speed: 7,
        range: 470,
        cost: 3990,
        respawn_raw: 2550,
        knockbacks: 2,
        interval_raw: 60,
        area: true,
        attack_cycle: None,
        animation_length: None,
        attacks: vec![],
        properties: vec![],
        raw: raw.iter().copied().map(Some).collect(),
        raw_cells: raw.iter().map(ToString::to_string).collect(),
        growth: vec![Some(20); 6],
        source_path: String::new(),
        name_source: String::new(),
        motion_path: String::new(),
    };
    let talents = [
        (1, 37, "angel", 0),
        (5, 33, "red", 1),
        (6, 39, "zombie", 1),
        (7, 57, "aku", 1),
    ]
    .map(|(index, id, key, limit)| Talent {
        id,
        index,
        name: String::new(),
        max_level: 1,
        description: String::new(),
        limit,
        costs: vec![],
        effect: Effect {
            kind: "target".into(),
            key: key.into(),
            label: None,
            fields: None,
        },
        values: vec![[0; 4]],
        targets: vec![],
        support: support(id),
        raw: None,
        combo_unlock: None,
    });
    let catalog = equipment::Catalog::parse(br#"{"ID":[]}"#, b"").unwrap();
    let profile = unit_profile(
        &member,
        &form,
        &talents,
        &catalog,
        true,
        true,
        &mut Precision::checked(),
    )
    .unwrap();
    let mut unit = basic_profile();
    unit.spawn = spawn_request(&member, &profile.definition);
    unit.raw_attack = [7565, 0, 0];
    unit.definition = profile.definition;
    (unit, profile.applied)
}

#[test]
fn target_talents_reach_the_detail_table_and_limited_hits_at_the_same_level() {
    let conditions = battle::detail::Conditions {
        produced: 0,
        production_kind: -1,
        production_period: 0,
        kill_threshold: 0,
    };
    let base = 4 | 32;
    for (form, plus, enabled, disabled, expected) in [
        (1, 1, true, 0, base),
        (2, 1, false, 0, base),
        (2, 0, true, 0, base | 16),
        (2, 1, true, 0, base | 16 | 1 | 64 | 2048),
        (2, 1, true, 1, base),
    ] {
        let (unit, applied) = target_case(form, plus, enabled);
        let mut env = environment();
        env.talents_disabled = disabled;
        let (stats, _) = battle::detail::table_stats(&unit, &env, &conditions, 160).unwrap();
        let mut hit = actor::HitContext::default();
        hit.effects.scenario_level = 1;
        for mask in [1, 4, 16, 32, 48, 64, 2048, 128] {
            let damage =
                battle::detail::estimate(&unit, &env, &conditions, &hit, [mask, 0], [0, 100], 0)
                    .unwrap()
                    .0;
            assert_eq!(
                damage.selected[0],
                if mask & expected == 0 {
                    0
                } else {
                    stats.attacks[0]
                },
                "form={form} plus={plus} applied={applied:?} mask={mask} disabled={disabled}"
            );
        }
        assert_eq!(stats.targets, expected);
        if form == 2 && plus == 0 {
            assert_eq!(stats.attacks[0], 95_319);
        }
    }
}

// JP 16.1.0/16.1.1 00b02e1c / 00b0403c の章補正→クリスタル補正。
// 通常配信の日本編とは別に、同じ章設定で合成のエイリアン個体を出す。
#[test]
fn japan_enemy_crystal_multiplier_follows_chapter_rounding() {
    let mut raw = [0; 113];
    raw[0] = 9_001;
    raw[1] = 1;
    raw[3] = 101;
    raw[12] = 5;
    raw[18] = 1;
    raw[50] = -1;
    raw[51] = -1;
    raw[53] = -1;
    raw[55] = 105;
    raw[56] = 109;
    raw[87] = 99;
    for (have, expected) in [
        (0, [94_514, 1_064, 1_106, 1_148]),
        (350, [47_257, 532, 553, 574]),
        (600, [13_502, 152, 158, 164]),
    ] {
        let mut env = environment();
        env.stage_kind = 0;
        env.chapter_rate = 5;
        env.hp_percent = 1;
        env.attack_percent = 2;
        env.crystal[0] = have;
        env.crystal_max[0] = 600;
        let words = spawn_enemy(&mut env, 173, &raw);
        assert_eq!([words[7], words[11], words[119], words[120]], expected);
        // 盾の章補正にクリスタルは使わない。
        assert_eq!([words[184], words[190]], [149, 149]);
    }
}

// JP 16.1.0 00b0b288: 最大値と残量の両方が同じ入口を通る。大倍率は合成境界例。
#[test]
fn aku_shield_matches_row_then_crown_without_crystals() {
    for (id, base, kind, zombie, row, crown, expected) in [
        (560, 1_666_666, 3, 0, 120, 150, 2_999_998),
        (552, 4_500, 3, 0, 125, 175, 9_843),
        (560, 1_666_666, 3, 0, 1500, 100, -17_949_682),
        (560, 1_666_666, 3, 0, 1000, 150, -17_949_682),
        (560, 1_666_666, 4, 0, 120, 150, 1_999_999),
        (552, 4_500, 1, 0, 125, 175, 6_750),
        (552, 4_500, 1, 1, 125, 175, 5_625),
    ] {
        let mut raw = [0; 113];
        raw[0] = 100;
        raw[1] = 1;
        raw[18] = 1;
        raw[50] = -1;
        raw[51] = -1;
        raw[53] = -1;
        raw[87] = base;
        let mut env = environment();
        env.stage_kind = kind;
        env.zombie = zombie;
        env.chapter_rate = 5;
        env.hp_percent = row;
        env.crown = crown;
        env.crystal_max[0] = 600;
        let words = spawn_enemy(&mut env, id, &raw);
        assert_eq!(
            (words[184], words[190]),
            (expected, expected),
            "id={id} kind={kind} row={row} crown={crown}"
        );
    }
}

#[test]
fn action_graph_uses_the_same_target_as_the_damage_table() {
    let constants = inputs().unwrap();
    let conditions = battle::detail::Conditions {
        produced: 0,
        production_kind: -1,
        production_period: 0,
        kill_threshold: 0,
    };
    let mut hit = actor::HitContext::default();
    hit.effects.scenario_level = 1;
    let env = environment();
    for (keys, mask, active, damage) in [
        (json!([]), [0, 0], true, 0),
        (json!(["angel"]), [16, 0], false, 0),
        (json!(["angel"]), [16, 0], true, 95_319),
        (json!(["alien"]), [32, 0], false, 95_319),
        (
            json!(["angel", "alien", "colossus", "sage"]),
            [48, 5],
            true,
            95_319,
        ),
    ] {
        let (unit, _) = target_case(2, 0, active);
        let request: ActionInput = serde_json::from_value(
            json!({"seed":1,"geometryOnly":true,"effects":0,"targets":keys}),
        )
        .unwrap();
        let target = action_target(&request.targets).unwrap();
        assert_eq!(target, mask);
        let graph = action::response(&unit, &env, &conditions, &constants, &request, |effect| {
            let (value, _) = native(battle::detail::estimate(
                &unit,
                &env,
                &conditions,
                &hit,
                target,
                effect,
                0,
            ))?;
            Ok(value.selected)
        })
        .unwrap();
        assert_eq!(
            graph["damage"][0],
            json!([0, 100, [damage, 0, 0]]),
            "keys={keys}"
        );
    }
    let old: ActionInput = serde_json::from_value(json!({"seed":1,"effects":0})).unwrap();
    assert_eq!(action_target(&old.targets).unwrap(), [0, 0]);
    assert!(action_target(&["unknown".into()]).is_err());
    assert!(action_target(&["angel".into(), "angel".into()]).is_err());
}

#[test]
fn combat_extras_sage_rates_keep_native_pair_order() {
    // 現行の同値11項目では順序の取り違えが見えないので、項目ごとに異なる値を入れる。
    let constants = json!({"parameters":{
        "battle_wave_s_st":1,"battle_super_beast_hunter":2,"battle_super_sage_hunter_damage1":3,
        "battle_super_beast_hunter_df":4,"battle_super_sage_hunter_damage2":5,
        "battle_super_sage_weaken":11,"battle_super_sage_freeze":12,
        "battle_super_sage_slow":13,"battle_super_sage_curse":14,"battle_super_sage_knockback":15,
        "battle_super_sage_hunter_weaken":16,"battle_super_sage_hunter_freeze":17,
        "battle_super_sage_hunter_slow":18,"battle_super_sage_hunter_curse":19,
        "battle_super_sage_hunter_knockback":20,"battle_super_sage_hunter_warp":21
    }});
    let profile = json!({"cannon":{"base":{"id":0,"level":0},"decoration":{"id":0,"level":0}}});
    let mut hit = actor::HitContext::default();
    unit_hit_settings(&Value::Null, &constants, &profile, &mut hit).unwrap();
    assert_eq!(hit.effects.sage, [20,15,17,12,18,13,16,11,21,19,14]);
}
