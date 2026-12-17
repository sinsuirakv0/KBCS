use super::*;
use serde_json::Value;
mod combat_extras;
mod ex_prompt;
mod interference;
mod replay_checkpoints;
mod outer_rng;
mod rogue_damage;
mod surge_reflection;

fn fixture() -> Value {
    serde_json::from_str(
        include_str!("../../../../native/kbcs-core/tests/battle-traits-vectors.json")
            .trim_start_matches('\u{feff}'),
    )
    .unwrap()
}

#[test]
fn equipment_matches_arm64_grade_and_sum_witnesses() {
    let fixture: Value = serde_json::from_str(
        include_str!("../../../../native/kbcs-core/tests/equipment-vectors.json")
            .trim_start_matches('\u{feff}'),
    )
    .unwrap();
    let items = fixture["list"]["ID"].as_array().unwrap();
    for case in fixture["cases"].as_array().unwrap() {
        let (orbs, grades): (Vec<_>, Vec<_>) = case["ids"]
            .as_array()
            .unwrap()
            .iter()
            .map(|id| {
                let item = &items[id.as_u64().unwrap() as usize - 30000];
                let mut values = [0; 4];
                for (out, value) in values.iter_mut().zip(item["value"].as_array().unwrap()) {
                    *out = value.as_i64().unwrap() as i32;
                }
                (
                    Orb {
                        effect: item["content"].as_i64().unwrap() as i32,
                        mask: item["attribute"].as_u64().map_or(0, |bit| 1 << bit),
                        values,
                    },
                    item["gradeID"].as_i64().unwrap() as i32,
                )
            })
            .unzip();
        let mut definition = actor::Definition::from_raw(&[0; 119], true).unwrap();
        equipment(&orbs, &grades, &mut definition).unwrap();
        for result in case["results"].as_array().unwrap() {
            let effect = result[0].as_u64().unwrap() as usize;
            assert_eq!(
                definition.orb_present[effect],
                result[2].as_i64().unwrap() as i32
            );
            if effect >= 5 {
                let values: Vec<i32> = serde_json::from_value(result[1].clone()).unwrap();
                assert_eq!(definition.orbs[effect][..values.len()], values);
            }
        }
    }
}
fn config() -> Config {
    // 全フィールドが整数/浮動小数点のC POD。必須の状態だけ明示する。
    let mut c: Config = unsafe { std::mem::zeroed() };
    c.seed = 1572;
    c.environment.unit_modes = [1, 0];
    c.environment.stage_width = 20000;
    c.environment.castle_slot = -1;
    c.environment.castle_x = 3200;
    c.environment.castle_scale = 100;
    c.environment.stage_kind = 3;
    c.environment.crown = 100;
    c.environment.hp_percent = 100;
    c.environment.attack_percent = 100;
    c.screen.speed = 2;
    c.screen.fixed_money = 0;
    c.screen.viewport_width = 960;
    c.state.rows = 2;
    c.state.intro = 24;
    c.state.holding = -1;
    c.state.pending_control = -1;
    c.state.description_item = -1;
    c.castle_hp = [1000000; 2];
    c.enemy_max = 50;
    c.unit_max = 50;
    c.rules.total_limit = -1;
    c.red_gauge_frames = 15;
    c.waves.motion_frames = [13; 2];
    c.cannon.encoded = [-1; 4];
    c
}
mod death_surge_rng;

fn profile(raw: &[i32], side: i32, id: i32) -> Profile {
    let mut p: Profile = unsafe { std::mem::zeroed() };
    p.definition = actor::Definition::from_raw(raw, side == 0).unwrap();
    p.definition.growth = [100; 20];
    p.spawn = production::SpawnRequest {
        side,
        raw: id,
        ..Default::default()
    };
    p.deployment_slot = if side == 0 { 0 } else { -1 };
    p.motion.encoded = [30; 8];
    p.motion.plain = [30; 8];
    p.motion.soul_frames = 30;
    p.death_soul_frames = 30;
    p.recharge = 600;
    p.recharge_plain = 600;
    p
}
// C++所有個体へテスト時だけ入力を注入する。Rustの借用参照とは同時に保持しない。
fn edit(battle: &mut Battle, side: usize, slot: usize, f: impl FnOnce(&mut [i32; 251])) {
    let mut actors = std::ptr::null();
    let mut profiles = std::ptr::null();
    assert_eq!(
        unsafe { kbcs_core_battle_actors(battle.0.as_ptr(), &mut actors, &mut profiles) },
        0
    );
    unsafe { f(&mut (*actors.cast_mut().add(side * 51 + slot)).words) };
}
mod death_boundaries;

fn tick(battle: &mut Battle, ticks: i32) {
    battle
        .advance(&battle_screen::Input {
            ticks,
            ..Default::default()
        })
        .unwrap();
}

// 基準の停止35%と、強化対象の鈍足だけを持つ制御個体。生産・抽選・命中は通常の戦闘。
fn interference_battle(seed: u32, chance: i32, boosted: bool) -> Battle {
    let mut c = config();
    c.seed = seed;
    c.screen.present[..2].fill(1);
    c.hit.effects.scenario_level = 1;
    c.hit.effects.target_count = 1;
    let mut raw = [0; 119];
    for (index, value) in [
        (0, 101), (1, 1), (3, 100), (4, 20), (5, 300), (10, 1), (12, 1), (13, 6),
        (25, 35), (26, 8), (27, chance), (28, 50), (55, -1), (57, -1), (63, 1),
        (66, -1), (110, -1),
    ] {
        raw[index] = value;
    }
    let mut enemy = [0; 113];
    enemy[0] = 10000;
    enemy[1] = 1;
    enemy[10] = 1;
    enemy[53] = -1;
    let mut second = profile(&raw, 0, 3);
    second.deployment_slot = 1;
    let profiles = [profile(&raw, 0, 2), profile(&enemy, 1, 37), second];
    let rows = [stage::Row([37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0])];
    let mut battle = Battle::new(&c, &profiles, &rows).unwrap();
    if boosted {
        let values = [50, 3, chance, 0];
        assert_eq!(battle.interference(3, values), Err(1));
        for invalid in [
            [0, 3, chance, 0], [50, 4, chance, 0], [50, 83, chance, 1],
            [101, 3, chance, 0], [50, 3, 101, 0], [50, 3, chance, -1], [50, 3, chance, 32768],
        ] {
            assert_eq!(battle.interference(0, invalid), Err(1));
        }
        battle.interference(0, values).unwrap();
    }
    battle.advance(&battle_screen::Input { control: 1000, ticks: 6, ..Default::default() }).unwrap();
    let actor = &battle.actors().unwrap().0[0][1].words;
    assert_eq!((actor[0], actor[52], actor[53]), (2, chance, 50));
    edit(&mut battle, 0, 1, |w| { w[7] = 101; w[8] = 101; });
    battle
}

#[test]
fn interference_badge_uses_current_hp_and_one_clock_per_actor() {
    let mut battle = interference_battle(1610, 25, true);
    assert_eq!(battle.interference(0, [50, 3, 25, 0]), Err(1));
    for (maximum, hp, expected) in [
        (100, 51, None), (100, 50, Some(1)), (100, 49, Some(2)), (101, 51, None),
        (101, 50, Some(3)), (101, 49, Some(4)), (101, 100, None), (1, 1, None),
    ] {
        edit(&mut battle, 0, 1, |w| { w[7] = maximum; w[8] = hp; });
        tick(&mut battle, 1);
        let badges: Vec<_> = battle.visuals().unwrap().iter()
            .filter(|v| v.kind == 7 && v.phase == 0x34c8)
            .map(|v| (v.side, v.slot, v.frame)).collect();
        assert_eq!(badges, expected.map(|f| (0, 1, f)).into_iter().collect::<Vec<_>>());
        assert_eq!(battle.actors().unwrap().0[0][1].words[52], 25);
    }
    edit(&mut battle, 0, 1, |w| { w[7] = 100; w[8] = 50; w[52] = 0; });
    tick(&mut battle, 1);
    assert!(!battle.visuals().unwrap().iter().any(|v| v.phase == 0x34c8));
}

#[test]
fn interference_does_not_follow_a_reused_slot_or_a_missed_attack() {
    let mut battle = interference_battle(1610, 50, true);
    let x = battle.actors().unwrap().0[0][1].words[3];
    edit(&mut battle, 0, 1, |w| w[8] = 50);
    edit(&mut battle, 1, 1, |w| w[3] = x - 100);
    tick(&mut battle, 3);
    assert_eq!(battle.actors().unwrap().0[0][1].words[1], 2);
    assert!(battle.visuals().unwrap().iter().any(|v| v.phase == 0x34c8));
    let seed = battle.production().unwrap().1;
    edit(&mut battle, 1, 1, |w| w[3] = 3200);
    tick(&mut battle, 8);
    assert_eq!(battle.production().unwrap().1, seed);
    let target = &battle.actors().unwrap().0[1][1].words;
    assert_eq!((target[8], target[61], target[62]), (10000, 0, 0));
    edit(&mut battle, 0, 1, |w| { w[1] = 4; w[2] = 1000; });
    tick(&mut battle, 1);
    battle.advance(&battle_screen::Input { control: 1001, ticks: 6, ..Default::default() }).unwrap();
    assert_eq!(battle.actors().unwrap().0[0][1].words[0], 3);
    edit(&mut battle, 0, 1, |w| { w[7] = 101; w[8] = 50; });
    tick(&mut battle, 1);
    assert!(!battle.visuals().unwrap().iter().any(|v| v.phase == 0x34c8));
}

#[test]
fn interference_rolls_on_hit_without_extra_rng_or_duration_change() {
    let hit = |seed, chance, enabled, start, impact| {
        let mut battle = interference_battle(seed, chance, enabled);
        let x = battle.actors().unwrap().0[0][1].words[3];
        edit(&mut battle, 0, 1, |w| w[8] = start);
        edit(&mut battle, 1, 1, |w| w[3] = x - 100);
        tick(&mut battle, 3);
        assert_eq!(battle.actors().unwrap().0[0][1].words[1], 2);
        assert_eq!(battle.actors().unwrap().0[1][1].words[8], 10000);
        edit(&mut battle, 0, 1, |w| w[8] = impact);
        for _ in 0..12 {
            tick(&mut battle, 1);
            let w = &battle.actors().unwrap().0[1][1].words;
            if w[8] < 10000 {
                return (battle.production().unwrap().1, w[8], w[61], w[62]);
            }
        }
        panic!("直撃が成立しない");
    };
    for chance in [25, 50] {
        let mut changed = false;
        for seed in 1..=16 {
            let normal = hit(seed, chance, false, 51, 51);
            let high = hit(seed, chance, true, 50, 51);
            let low = hit(seed, chance, true, 51, 50);
            let reference = hit(seed, 2 * chance, false, 50, 49);
            assert_eq!(high, normal);
            assert_eq!(low, reference);
            assert_eq!((normal.0, normal.1, normal.2), (low.0, low.1, low.2));
            assert!(matches!(low.3, 0 | 50));
            if chance == 50 {
                assert_eq!(low.3, 50);
            }
            changed |= low.3 != normal.3;
        }
        assert!(changed);
    }
}

#[test]
fn stage_rule_10_scales_ally_and_enemy_base_speeds_not_zero() {
    // 36011、36018、36021、JP16.1.0で追加された36030。内部速度の単位は表示の2倍。
    for (mode, value, base, expected) in [
        (0, 0, [11, 13], [22, 26]),
        (1, 12, [11, 13], [24, 24]),
        (1, 25, [11, 13], [50, 50]),
        (2, 200, [11, 13], [44, 52]),
        (1, 12, [0, 0], [0, 0]),
    ] {
        let mut c = config();
        c.screen.present[0] = 1;
        let mut profiles = [profile(&[1000, 2, base[0], 10, 20, 100, 0, 60], 0, 2),
                            profile(&[1000, 2, base[1], 10, 20, 100, 0, 60], 1, 3)];
        for p in &mut profiles {
            p.definition.speed_rule = mode;
            p.definition.speed_value = value;
        }
        let mut battle = Battle::new(
            &c, &profiles, &[stage::Row([3, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0])],
        ).unwrap();
        battle.advance(&battle_screen::Input { control: 1000, ticks: 6, ..Default::default() }).unwrap();
        let (actors, _) = battle.actors().unwrap();
        assert_eq!(actors[0][1].words[0], 2);
        assert_eq!(actors[1][1].words[0], 3);
        assert_eq!([actors[0][1].words[10], actors[1][1].words[10]], expected);
    }
}

#[test]
fn native_frame_marks_and_enemy_castle_are_connected() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    for side in 0..2 {
        for slot in 0..51 {
            edit(&mut battle, side, slot, |w| {
                w[107] = 1;
                w[131] = 2;
                w[191] = 2;
                w[114] = 7;
            });
        }
    }
    for _ in 0..2 {
        tick(&mut battle, 1);
        let (actors, _) = battle.actors().unwrap();
        for (side, army) in actors.iter().enumerate() {
            for actor in army {
                assert_eq!(
                    (
                        actor.words[107],
                        actor.words[131],
                        actor.words[191],
                        actor.words[114]
                    ),
                    (i32::from(side == 0), 0, 0, 7)
                );
            }
        }
    }
    let data = fixture();
    let raw: Vec<i32> = serde_json::from_value(data["castleEnemy"].clone()).unwrap();
    let row: [i32; 14] = serde_json::from_value(data["castleRow"].clone()).unwrap();
    let mut c = config();
    c.environment.special_castle = 787;
    c.environment.castle_slot = 1;
    let mut battle = Battle::new(&c, &[profile(&raw, 1, 787)], &[stage::Row(row)]).unwrap();
    for _ in 0..60 {
        tick(&mut battle, 10);
    }
    assert_eq!(
        battle
            .active_actors()
            .unwrap()
            .iter()
            .filter(|a| a.side == 1 && a.slot > 0)
            .count(),
        1
    );
}

#[test]
fn special_castle_health_anchor_uses_visible_camera_and_its_own_layer() {
    let data = fixture();
    let raw: Vec<i32> = serde_json::from_value(data["castleEnemy"].clone()).unwrap();
    let row: [i32; 14] = serde_json::from_value(data["castleRow"].clone()).unwrap();
    let mut c = config();
    c.environment.special_castle = 787;
    c.environment.castle_slot = 1;
    c.castle_offsets = [3, 4, 5, 6, 7, 8];
    let mut battle = Battle::new(&c, &[profile(&raw, 1, 787)], &[stage::Row(row)]).unwrap();
    for unknown in [0, 1] {
        edit(&mut battle, 1, 1, |w| {
            w[3] = 3202;
            w[4] = 4619;
            w[5] = 3;
            w[7] = 100_000_000;
            w[8] = 137;
            w[111] = unknown;
        });
        for (width, camera) in [(960., 9), (1139., 9), (1139., 5009)] {
            let layout = render::Layout {
                viewport_width: width,
                zoom: 1.25,
                center: 384. + f64::from(camera) / 10.,
                y_origin: 505.,
                y_offset: 2.,
                ..Default::default()
            };
            let hud = battle.hud(&layout, [-24, -64]).unwrap();
            let shift = (width - 960.) / 2.;
            let left = (f64::from((3202 - camera) / 10 - 24 + 7) + shift).trunc();
            assert_eq!(hud.anchors[1], [shift + (left - shift) * 1.25, 397.5]);
            assert_eq!(hud.health[1], [137, 99_999_999, unknown]);
        }
    }
}

#[test]
fn enemy_castle_breaker_flows_from_raw_to_owned_hp() {
    let data = fixture();
    let mut raw: Vec<i32> = serde_json::from_value(data["breakerEnemy"].clone()).unwrap();
    let mut damages = Vec::new();
    for enabled in [0, 1] {
        raw[26] = enabled;
        let mut battle = Battle::new(
            &config(),
            &[profile(&raw, 1, 37)],
            &[stage::Row([
                37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
            ])],
        )
        .unwrap();
        tick(&mut battle, 1);
        assert_eq!(battle.actors().unwrap().0[1][1].words[59], enabled);
        edit(&mut battle, 1, 1, |w| w[3] = 16800);
        for _ in 0..120 {
            tick(&mut battle, 1);
            let hp = battle.actors().unwrap().0[0][0].words[8];
            if hp < 1000000 {
                damages.push(1000000 - hp);
                break;
            }
        }
    }
    assert_eq!(damages, [2637, 10548]);
}

#[test]
fn native_production_delay_vectors() {
    unsafe extern "C" {
        fn kbcs_core_production_delay(
            recharge: i32,
            rate: i32,
            frames: i32,
            wait: *mut i32,
            maximum: *mut i32,
            red: *mut i32,
        ) -> u32;
    }
    for case in fixture()["delays"].as_array().unwrap() {
        let v: Vec<i32> = serde_json::from_value(case["input"].clone()).unwrap();
        let (mut wait, mut maximum, mut red) = (v[2], v[3], v[4]);
        assert_eq!(
            unsafe {
                kbcs_core_production_delay(v[0], v[1], 15, &mut wait, &mut maximum, &mut red)
            },
            0
        );
        let expected: Vec<i32> = serde_json::from_value(case["output"].clone()).unwrap();
        assert_eq!([wait, maximum, red].as_slice(), expected);
    }
}

#[test]
fn production_delay_reaches_owned_wait_and_red_hud() {
    // 高HP・攻撃0の制御対象へ、実敵プロフィールの遅延確率/率だけを注入する。
    let mut raw = vec![0; 119];
    for (column, value) in [
        (0, 1000000),
        (1, 1),
        (4, 1),
        (5, 100),
        (7, 300),
        (13, 1),
        (63, 1),
        (110, -1),
    ] {
        raw[column] = value;
    }
    let enemy: Vec<i32> = serde_json::from_value(fixture()["breakerEnemy"].clone()).unwrap();
    let mut c = config();
    c.screen.present[0] = 1;
    c.unit_max = 1;
    c.hit.effects.target_count = 1;
    c.hit.effects.scenario_level = 1;
    c.effect_clocks[0] = [0x16560, 30, 30];
    let mut battle = Battle::new(
        &c,
        &[profile(&raw, 0, 2), profile(&enemy, 1, 37)],
        &[stage::Row([
            37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
        ])],
    )
    .unwrap();
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    assert!(battle.actors().unwrap().0[0][1].words[0] >= 2);
    for _ in 0..10 {
        tick(&mut battle, 10);
    }
    assert_eq!(
        battle.warning().unwrap(),
        [
            1,
            if c.screen.viewport_width > 0 {
                c.screen.viewport_width / 2
            } else {
                480
            },
            220
        ]
    );
    let x = battle.actors().unwrap().0[0][1].words[3];
    edit(&mut battle, 1, 1, |w| {
        w[1] = 0;
        w[2] = 0;
        w[3] = x - 100;
        w[11] = 1;
        w[246] = 100;
        w[247] = 50;
    });
    for _ in 0..120 {
        let before = battle.production().unwrap().0.wait[0];
        tick(&mut battle, 1);
        let production = battle.production().unwrap().0;
        if production.wait[0] > before {
            assert_eq!(production.maximum[0], before);
            let hud = battle
                .hud(
                    &render::Layout {
                        zoom: 1.,
                        ..Default::default()
                    },
                    [0, 0],
                )
                .unwrap();
            assert!(
                hud.gauges[0][4] > hud.gauges[0][3],
                "red must cover delayed progress"
            );
            edit(&mut battle, 1, 1, |w| w[246] = 0);
            tick(&mut battle, 14);
            let hud = battle
                .hud(
                    &render::Layout {
                        zoom: 1.,
                        ..Default::default()
                    },
                    [0, 0],
                )
                .unwrap();
            assert!(hud.gauges[0][2] > 0, "the unit is still recharging");
            assert_eq!(hud.gauges[0][4], 0);
            return;
        }
    }
    panic!("production delay did not reach the owned runtime");
}

#[test]
fn empty_slot_sounds_after_five_display_updates() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    let frame = battle
        .advance(&battle_screen::Input {
            control: 1000,
            ..Default::default()
        })
        .unwrap();
    assert_eq!(frame.state.guard, 1);
    for _ in 0..4 {
        tick(&mut battle, 1);
        assert!(!battle.sounds().unwrap().iter().any(|v| v.id == 15));
    }
    tick(&mut battle, 1);
    assert!(battle.sounds().unwrap().iter().any(|v| v.id == 15));
}

#[test]
fn restricted_slot_reports_the_deployment_warning() {
    let mut c = config();
    c.screen.present[0] = 1;
    c.screen.blocked[0] = 1;
    let mut battle = Battle::new(&c, &[profile(&[0; 119], 0, 2)], &[]).unwrap();
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ..Default::default()
        })
        .unwrap();
    tick(&mut battle, 5);
    assert_eq!(battle.production().unwrap().0.produced[0], 0);
    assert!(battle.sounds().unwrap().iter().any(|v| v.id == 15));
    assert_eq!(battle.warning().unwrap()[0], 0);
    tick(&mut battle, 1);
    assert_eq!(battle.warning().unwrap(), [2, 480, 220]);
    tick(&mut battle, 28);
    assert_eq!(battle.warning().unwrap()[0], 0);
}

#[test]
fn deployment_checks_the_cooldown_before_the_ready_frame() {
    let mut c = config();
    c.screen.present[0] = 1;
    let mut p = profile(&[0; 119], 0, 2);
    p.definition.cells[110] = -1;
    p.recharge = 10;
    p.recharge_plain = 10;
    let mut battle = Battle::new(&c, &[p], &[]).unwrap();
    let press = battle_screen::Input {
        control: 1000,
        ..Default::default()
    };

    battle.advance(&press).unwrap();
    tick(&mut battle, 5);
    let state = battle.production().unwrap().0;
    assert_eq!(state.wait[0], 9);
    assert_eq!(state.produced[0], 1);
    tick(&mut battle, 4);
    battle.advance(&press).unwrap();
    tick(&mut battle, 5);
    let state = battle.production().unwrap().0;
    assert_eq!(state.wait[0], 0);
    assert_eq!(state.produced[0], 1);
    assert!(battle.sounds().unwrap().iter().any(|v| v.id == 27));
    assert_eq!(battle.warning().unwrap()[0], 0);

    battle.advance(&press).unwrap();
    tick(&mut battle, 5);
    assert_eq!(battle.production().unwrap().0.produced[0], 2);
}

mod hud_input;

#[test]
fn manual_deployment_clears_a_disabled_computers_pending_choice() {
    let mut c = config();
    c.screen.present[0] = 1;
    c.screen.fixed_money = -1;
    c.screen.items = 8;
    c.state.items_on = 8;
    c.state.worker = 7;
    let mut parent = profile(&[0; 119], 0, 2);
    parent.definition.cells[110] = 1;
    parent.cost = 15000;
    let mut child = profile(&[0; 119], 0, 3);
    child.deployment_slot = -1;
    let mut battle = Battle::new(&c, &[parent, child], &[]).unwrap();
    let toggle = battle_screen::Input {
        control: 6,
        ..Default::default()
    };

    tick(&mut battle, 1);
    assert_eq!(battle.computer().unwrap().action, 3);
    battle.advance(&toggle).unwrap();
    battle.cheats(1).unwrap();
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ..Default::default()
        })
        .unwrap();
    tick(&mut battle, 5);
    assert_eq!(battle.production().unwrap().0.produced[0], 1);
    assert_eq!(battle.computer().unwrap().action, 0);

    tick(&mut battle, 15);
    battle.advance(&toggle).unwrap();
    tick(&mut battle, 8);
    assert!(
        !battle.actors().unwrap().0[0]
            .iter()
            .any(|actor| actor.words[0] == 3)
    );
}

// JP16.1.0 005fe9f8：座標・切出し・表示時計の照合。画像本体は不要。
#[test]
fn cannon_light_and_curse_fire_into_the_correct_visual_branches() {
    for (kind, action, end_frame) in [(5, 9, 16), (7, 12, 32)] {
        let mut c = config();
        c.castle.words[6] = 7;
        c.castle.words[17] = kind;
        c.castle.words[29] = 1;
        c.cannon.encoded = [30; 4];
        let mut battle = Battle::new(&c, &[], &[]).unwrap();
        battle.cheats(16).unwrap();
        battle.advance(&battle_screen::Input::default()).unwrap();
        battle
            .advance(&battle_screen::Input {
                control: 1101,
                ticks: 6,
                ..Default::default()
            })
            .unwrap();
        assert_eq!(battle.actors().unwrap().0[0][0].words[9], action);
        let layout = render::Layout {
            viewport_width: 1139.,
            zoom: 1.,
            center: 480.,
            ..Default::default()
        };
        battle.camera(&layout).unwrap();
        let cuts: [render::Cut; 7] = std::array::from_fn(|i| render::Cut {
            x: i as i32 * 256,
            y: 0,
            width: if kind == 5 { 1 } else { 126 },
            height: if kind == 5 { 8 } else { 36 },
        });
        for frame in 0..=end_frame {
            edit(&mut battle, 0, 0, |w| {
                w[3] = 11080;
                w[4] = 4600;
                w[10] = frame;
            });
            let commands = battle.cannon_draw(&layout, &cuts, 10).unwrap();
            let mut models = battle.visuals().unwrap().iter().filter(|v| v.kind == 5);
            if kind == 7 && frame < 2 {
                assert!(commands.is_empty() && models.next().is_none());
                continue;
            }
            let model = models.next().unwrap();
            assert!(models.next().is_none());
            assert_eq!((model.phase, model.frame), (0, frame));
            let distance = 1120 * frame / end_frame;
            let alpha = match frame {
                0 | 1 => 64,
                31 => 170,
                32 => 85,
                _ => 255,
            };
            assert!(commands.iter().all(|cmd| cmd.opacity == alpha as f64 / 255.));
            if kind == 5 {
                assert_eq!((model.x, model.y), (1135, 300));
                assert_eq!(commands.len(), 2);
                assert_eq!(commands[0].cut[0], 4 * 256);
                let impact = if frame % 5 < 3 { 2 } else { 3 };
                assert_eq!(commands[1].cut[0], impact * 256);
                assert_eq!(commands[1].points[0], f64::from(1224 - distance - 30));
            } else {
                assert_eq!((model.x, model.y), (1285 - distance, 480));
                let (flash, segments) = commands.split_last().unwrap();
                assert_eq!((flash.cut[0], flash.blend), (256, 1));
                assert_eq!(segments[0].cut[0], (3 + frame / 2 % 4) * 256);
                let length = (distance * distance + 190 * 190).isqrt();
                assert_eq!(segments.len() as i32, (length + 125) / 126);
                assert_eq!(segments.iter().map(|s| s.cut[2]).sum::<i32>(), length);
            }
        }
    }
}

#[test]
fn cannon_cheat_recharges_without_interrupting_the_shot() {
    let mut c = config();
    c.state.cannon = 500;
    c.cannon.encoded = [30; 4];
    c.castle.words[6] = 12;
    c.castle.words[29] = 1;
    let mut battle = Battle::new(&c, &[], &[]).unwrap();
    battle.cheats(16).unwrap();
    assert_eq!(
        battle
            .advance(&battle_screen::Input::default())
            .unwrap()
            .state
            .cannon,
        0
    );
    battle
        .advance(&battle_screen::Input {
            control: 1101,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    let (actors, _) = battle.actors().unwrap();
    assert_ne!(actors[0][0].words[9], 0);
    assert_eq!(actors[0][0].words[12], 0);
    let shots = actors[0][0].words[13];
    battle
        .advance(&battle_screen::Input {
            control: 1101,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    assert_eq!(battle.actors().unwrap().0[0][0].words[13], shots);
    assert!(battle.cheats(32).is_err());
    battle
        .advance(&battle_screen::Input {
            ticks: 12,
            ..Default::default()
        })
        .unwrap();
    let sounds: Vec<_> = battle.sounds().unwrap().iter().map(|v| v.id).collect();
    let stop = sounds.iter().position(|&id| id == !25).unwrap();
    let wave = sounds.iter().position(|&id| id == 26).unwrap();
    assert!(stop < wave);
}

#[test]
fn ending_camera_respects_the_updated_zoom_and_scroll_bounds() {
    for rows in [1, 2] {
        for lost in [false, true] {
            let mut c = config();
            c.state.rows = rows;
            let mut battle = Battle::new(&c, &[], &[]).unwrap();
            let zoom = 0.49;
            battle
                .camera(&render::Layout {
                    center: 480. / zoom + if lost { 0. } else { 40. },
                    zoom,
                    ..Default::default()
                })
                .unwrap();
            edit(&mut battle, usize::from(!lost), 0, |w| w[8] = 0);
            tick(&mut battle, 1);
            assert!(battle.camera_limits().unwrap().automatic);
            for _ in 0..40 {
                tick(&mut battle, 1);
                let camera = battle.end_camera().unwrap();
                let limits = battle.camera_limits().unwrap();
                assert!(f64::from(camera.zoom) / 10000. <= limits.maximum);
                let right =
                    c.environment.stage_width as f32 - 9600. / ((camera.zoom as f32 / 100.) / 100.);
                assert!((0..=right as i32).contains(&camera.left));
                if !limits.automatic {
                    assert_eq!(battle.outcome().unwrap().mode, if lost { 2 } else { 1 });
                    assert_eq!(camera.left == 0, !lost);
                    break;
                }
            }
            assert!(!battle.camera_limits().unwrap().automatic);
        }
    }
}

#[test]
fn destroyed_player_castle_keeps_emitting_smoke_during_defeat() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    let layout = render::Layout {
        viewport_width: 960.,
        zoom: 1.,
        ..Default::default()
    };
    let cuts: [render::Cut; 14] = std::array::from_fn(|i| render::Cut {
        x: i as i32,
        y: 0,
        width: 137,
        height: 117,
    });
    let draw = |battle: &Battle| {
        battle
            .hit_draw(&layout, &cuts, 1)
            .unwrap()
            .into_iter()
            .map(|draw| (draw.points[0] as i32, draw.points[1] as i32, draw.cut[0]))
            .collect::<Vec<_>>()
    };
    assert!(draw(&battle).is_empty());
    edit(&mut battle, 0, 0, |words| words[8] = 0);
    tick(&mut battle, 1);
    assert_eq!(battle.outcome().unwrap().mode, 2);
    // JP 15.7.2 ARM64の006ec31cと乱数本体で得た座標。6F目で最初の枠を再使用する。
    assert_eq!(draw(&battle), [(1764, 85, 8)]);
    tick(&mut battle, 5);
    assert_eq!(
        draw(&battle),
        [
            (1777, 119, 8),
            (1801, 110, 8),
            (1701, 249, 10),
            (1803, 142, 9),
            (1702, 346, 9)
        ]
    );
    assert_eq!(battle.production().unwrap().1, 2630914406);
}

#[test]
fn defeat_title_finishes_moving_before_the_hint_opens() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    battle.hints(&[7], &[3], 3).unwrap();
    edit(&mut battle, 0, 0, |w| w[8] = 0);
    for _ in 0..300 {
        tick(&mut battle, 1);
        let e = battle.ending().unwrap();
        if e.phase == 2 && e.frame == 80 {
            break;
        }
    }
    let e = battle.ending().unwrap();
    assert_eq!((e.phase, e.frame, e.title[1]), (2, 80, 242));
    for step in 1..=10 {
        tick(&mut battle, 1);
        let e = battle.ending().unwrap();
        assert_eq!(e.title[1], 242 - step * 10);
        assert_eq!(battle.hint().unwrap().id, if step == 10 { 7 } else { -1 });
    }
    assert_eq!(battle.hint().unwrap().panel[2], 0);
    tick(&mut battle, 1);
    assert!(battle.sounds().unwrap().iter().any(|v| v.id == 42));
    tick(&mut battle, 3);
    assert_eq!(battle.ending().unwrap().title[1], 142);
    assert_eq!(battle.hint().unwrap().panel[2], 690);
    assert_eq!(battle.hint().unwrap().ready, 1);
    assert_eq!(battle.ending_map().unwrap(), [879, 10, 71, 71]);
    for phase in [1, 2] {
        battle
            .advance(&battle_screen::Input {
                control: 11,
                phase,
                x: 900,
                y: 48,
                ..Default::default()
            })
            .unwrap();
    }
    for _ in 0..20 {
        let frame = battle
            .advance(&battle_screen::Input {
                ticks: 1,
                ..Default::default()
            })
            .unwrap();
        assert_eq!(battle.ending().unwrap().guard, 0);
        if frame.state.request_action == 302 {
            assert_eq!(frame.layout.fade_count, 1);
            assert_eq!(frame.layout.fade_sizes[0], 4);
            assert_eq!(frame.layout.fade[0][4], 960);
            return;
        }
    }
    panic!("map return did not finish");
}

#[test]
fn defeat_boss_hp_reports_living_and_pending_bosses() {
    let enemy: Vec<i32> = serde_json::from_value(fixture()["breakerEnemy"].clone()).unwrap();
    let row = stage::Row([37, 1, 2000, 1000, 1000, 100, 0, 0, 2, 100, 0, 100, 0, 0]);
    let mut battle = Battle::new(&config(), &[profile(&enemy, 1, 37)], &[row]).unwrap();
    assert_eq!(battle.defeat_boss_hp().unwrap(), None);
    edit(&mut battle, 0, 0, |w| w[8] = 0);
    tick(&mut battle, 1);
    assert_eq!(battle.defeat_boss_hp().unwrap(), Some(100));
    edit(&mut battle, 1, 2, |w| {
        (w[7], w[8], w[64]) = (300, 119, 2);
    });
    assert_eq!(battle.defeat_boss_hp().unwrap(), Some(39));
    edit(&mut battle, 1, 1, |w| {
        (w[7], w[8], w[64]) = (300, 1, 2);
    });
    assert_eq!(battle.defeat_boss_hp().unwrap(), Some(1));

    let mut no_boss = Battle::new(&config(), &[], &[]).unwrap();
    edit(&mut no_boss, 0, 0, |w| w[8] = 0);
    tick(&mut no_boss, 1);
    assert_eq!(no_boss.defeat_boss_hp().unwrap(), None);
}

#[test]
fn forbidden_continue_shows_notice_before_the_hint() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    battle.continue_policy(ContinuePolicy::Forbidden).unwrap();
    battle.hints(&[7], &[3], 3).unwrap();
    edit(&mut battle, 0, 0, |w| w[8] = 0);
    for _ in 0..200 {
        tick(&mut battle, 1);
        if battle.ending().unwrap().phase == 5 {
            break;
        }
    }
    tick(&mut battle, 10);
    let ending = battle.ending().unwrap();
    assert_eq!(
        (ending.phase, ending.popup.phase, ending.shade),
        (5, 1, 255)
    );
    assert_eq!(battle.hint().unwrap().id, -1);
    battle
        .advance(&battle_screen::Input {
            control: 11,
            phase: 2,
            ..Default::default()
        })
        .unwrap();
    for _ in 0..6 {
        tick(&mut battle, 1);
        assert!(battle.sounds().unwrap().is_empty());
    }
    assert_eq!(battle.ending().unwrap().phase, 4);
    assert_eq!(battle.hint().unwrap().id, 7);
    tick(&mut battle, 1);
    let sounds = battle.sounds().unwrap();
    assert_eq!(sounds.len(), 1);
    assert_eq!(sounds[0].id, 42);
}

#[test]
fn continue_resumes_the_same_battle_and_decline_opens_the_hint() {
    let mut c = config();
    c.screen.fixed_money = -1;
    let enemy: Vec<i32> = serde_json::from_value(fixture()["breakerEnemy"].clone()).unwrap();
    let row = stage::Row([37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0]);
    let mut battle = Battle::new(&c, &[profile(&enemy, 1, 37)], &[row]).unwrap();
    battle.continue_policy(ContinuePolicy::Offer).unwrap();
    let open = |battle: &mut Battle| {
        edit(battle, 0, 0, |w| w[8] = 0);
        for _ in 0..300 {
            tick(battle, 1);
            if battle.continue_view().unwrap().ready != 0 {
                return;
            }
        }
        panic!("continue offer did not open");
    };
    let choose = |battle: &mut Battle, button: usize| {
        let [x, y, _, _] = battle.continue_view().unwrap().buttons[button];
        for phase in [1, 2] {
            battle
                .advance(&battle_screen::Input {
                    control: 11,
                    phase,
                    x: x + 10,
                    y: y + 10,
                    ..Default::default()
                })
                .unwrap();
        }
        tick(battle, 5);
    };
    tick(&mut battle, 1);
    open(&mut battle);
    assert_eq!(battle.continue_view().unwrap().panel, [135, 348, 690, 229]);
    assert_eq!(battle.ending().unwrap().shade, 255);
    assert_eq!(battle.hint().unwrap().id, -1);
    choose(&mut battle, 0);
    assert_eq!(battle.continue_view().unwrap().pending, 1);
    battle.continue_payment(false).unwrap();
    assert_eq!(battle.outcome().unwrap().mode, 2);
    choose(&mut battle, 0);
    let (hp, raw, serial) = {
        let w = &battle.actors().unwrap().0[1][1].words;
        (w[8], w[0], w[240])
    };
    assert!(raw >= 2 && hp > 0);
    let elapsed = battle.outcome().unwrap().elapsed;
    let seed = battle.production().unwrap().1;
    battle.continue_payment(true).unwrap();
    assert!(battle.continue_payment(true).is_err());
    let frame = battle
        .advance(&battle_screen::Input {
            ticks: 11,
            ..Default::default()
        })
        .unwrap();
    assert_eq!((frame.state.battle_mode, frame.state.intro), (0, 12));
    assert_eq!(frame.layout.fade_count, 1);
    assert_eq!((frame.state.worker, frame.state.cannon), (7, 0));
    assert_eq!(frame.state.money, frame.layout.wallet_max);
    assert_eq!(battle.actors().unwrap().0[0][0].words[8], c.castle_hp[0]);
    let w = &battle.actors().unwrap().0[1][1].words;
    assert_eq!((w[8], w[0], w[240], w[3]), (hp, raw, serial, 2800));
    assert_eq!(
        (
            battle.outcome().unwrap().elapsed,
            battle.production().unwrap().1
        ),
        (elapsed, seed)
    );
    assert_eq!(battle.rewards().unwrap().ready, 0);
    assert_eq!(battle.continue_view().unwrap().resumes, 1);
    open(&mut battle);
    choose(&mut battle, 1);
    assert_eq!(battle.ending().unwrap().phase, 4);
    assert_eq!(battle.continue_view().unwrap().pending, 0);
}

#[test]
fn warp_visuals_follow_actor_phase_and_layer() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    for side in 0..2 {
        for (action, phase) in [
            (18, Some(0x2b98)),
            (19, None),
            (20, Some(0x2bd0)),
            (4, None),
        ] {
            edit(&mut battle, side, 1, |w| {
                w[0] = 2;
                w[1] = action;
                w[2] = 7;
                w[3] = 8000;
                w[4] = 4400;
                w[5] = 3;
            });
            let rows: Vec<_> = battle
                .visuals()
                .unwrap()
                .iter()
                .filter(|v| v.kind == 11 && v.side == side as i32)
                .collect();
            assert_eq!(rows.len(), usize::from(phase.is_some()));
            if let Some(phase) = phase {
                assert_eq!(
                    (rows[0].phase, rows[0].frame, rows[0].x, rows[0].y),
                    (phase, 7, 800, 102)
                );
            }
        }
        edit(&mut battle, side, 1, |w| w[0] = 0);
        assert!(
            !battle
                .visuals()
                .unwrap()
                .iter()
                .any(|v| v.kind == 11 && v.side == side as i32)
        );
    }
}

#[test]
fn devil_soul_follows_the_enemy_layer_without_moving_the_body() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    for side in 0..=1 {
        for layer in [0, 2, 9, 16] {
            edit(&mut battle, side, 1, |w| {
                w[0] = 7;
                w[1] = 21;
                w[2] = 6;
                w[3] = 13240;
                w[4] = 4610;
                w[5] = 9;
            });
            edit(&mut battle, 1, 1, |w| w[5] = layer);
            let soul = battle.visuals().unwrap().iter()
                .find(|v| v.kind == 10 && v.side == side as i32).unwrap();
            assert_eq!((soul.x, soul.y), (1324, 461 + layer * 4 - 97));
            assert_eq!(battle.actors().unwrap().0[0][1].words[5], 9);
        }
    }
}

#[test]
fn inspector_tracks_revival_retirement_and_reused_slots_without_rng() {
    let raw: Vec<i32> = serde_json::from_value(fixture()["breakerEnemy"].clone()).unwrap();
    let mut c = config();
    c.enemy_max = 1;
    let mut battle = Battle::new(
        &c,
        &[profile(&raw, 1, 37)],
        &[stage::Row([
            37, 0, 0, 1, 1, 100, 0, 0, 0, 100, 0, 100, 0, 0,
        ])],
    )
    .unwrap();
    tick(&mut battle, 1);
    let first = battle.inspection().unwrap()[0];
    assert_eq!(
        (first.id, first.side, first.slot, first.retired_frame),
        (1, 1, 1, -1)
    );
    let seed = battle.production().unwrap().1;
    for _ in 0..3 {
        assert_eq!(battle.inspection().unwrap()[0].serial, first.serial);
    }
    assert_eq!(battle.production().unwrap().1, seed);
    edit(&mut battle, 1, 1, |w| {
        w[1] = 14;
        w[2] = 0;
        w[205] = 1;
    });
    tick(&mut battle, 1);
    assert_eq!(
        (
            battle.inspection().unwrap()[0].action,
            battle.inspection().unwrap()[0].revivals
        ),
        (15, 1)
    );
    edit(&mut battle, 1, 1, |w| {
        w[1] = 4;
        w[2] = 1000;
        w[205] = 0;
    });
    tick(&mut battle, 1);
    assert!(battle.inspection().unwrap()[0].retired_frame >= 0);
    assert_eq!(
        battle.inspection().unwrap()[0].last_frame,
        battle.inspection().unwrap()[0].retired_frame
    );
    let retired = battle.inspection().unwrap()[0];
    tick(&mut battle, 1);
    let records = battle.inspection().unwrap();
    assert_eq!(records.len(), 2);
    assert_eq!((records[0].id, records[1].id, records[1].slot), (1, 2, 1));
    assert_ne!(records[1].serial, first.serial);
    assert_eq!(records[0].revivals, 1);
    assert_eq!(
        (records[0].last_frame, records[0].animation),
        (retired.last_frame, retired.animation)
    );
}

#[test]
fn inspector_keeps_both_damage_sources_and_discards_barrier_absorption() {
    // 既存の原本照合済みネコ定義から、攻撃元を2体に制御する。
    let data: Value = serde_json::from_str(
        include_str!("../../../../native/kbcs-core/tests/actor-vectors.json")
            .trim_start_matches('\u{feff}'),
    )
    .unwrap();
    let cat: Vec<i32> =
        serde_json::from_value(data["cases"][0]["definition"]["cells"].clone()).unwrap();
    for protected in [false, true] {
        let mut first = profile(&cat, 0, 2);
        first.definition.cells = cat.clone().try_into().unwrap();
        let mut second = profile(&cat, 0, 3);
        second.definition.cells = cat.clone().try_into().unwrap();
        second.deployment_slot = 1;
        let raw: Vec<i32> = serde_json::from_value(fixture()["breakerEnemy"].clone()).unwrap();
        let mut enemy = profile(&raw, 1, 37);
        enemy.definition.cells[3] = 0;
        enemy.definition.cells[15] = 1;
        let mut c = config();
        c.screen.present[0] = 1;
        c.screen.present[1] = 1;
        c.enemy_max = 1;
        c.hit.effects.target_count = 1;
        c.hit.effects.scenario_level = 1;
        for (index, phase) in [0x2328, 0x2360, 0x2398].into_iter().enumerate() {
            c.effect_clocks[index] = [phase, 30, 30];
        }
        let mut battle = Battle::new(
            &c,
            &[first, second, enemy],
            &[stage::Row([
                37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
            ])],
        )
        .unwrap();
        battle.cheats(5).unwrap();
        for control in [1000, 1001] {
            battle
                .advance(&battle_screen::Input {
                    control,
                    ticks: 6,
                    ..Default::default()
                })
                .unwrap();
        }
        let allies: Vec<_> = battle
            .inspection()
            .unwrap()
            .iter()
            .filter(|actor| actor.side == 0)
            .copied()
            .collect();
        assert_eq!(allies.len(), 2);
        for slot in [1, 2] {
            edit(&mut battle, 0, slot, |w| {
                w[3] = 8100;
                w[1] = 0;
                w[2] = 0;
            });
        }
        edit(&mut battle, 1, 1, |w| {
            w[3] = 8000;
            w[1] = 0;
            w[2] = 0;
            w[7] = 2;
            w[8] = 2;
            w[130] = if protected { 1000 } else { 0 };
        });
        let victim = battle
            .inspection()
            .unwrap()
            .iter()
            .find(|actor| actor.side == 1)
            .unwrap()
            .id;
        if protected {
            tick(&mut battle, 30);
            assert_eq!(battle.actors().unwrap().0[1][1].words[8], 2);
            assert!(battle.inspection_sources(victim).unwrap().is_empty());
            edit(&mut battle, 0, 1, |w| {
                w[1] = 0;
                w[61] = 10000;
            });
            edit(&mut battle, 0, 2, |w| {
                w[1] = 0;
                w[2] = 0;
            });
            edit(&mut battle, 1, 1, |w| {
                w[130] = 0;
                w[7] = 1;
                w[8] = 1;
            });
        }
        for _ in 0..90 {
            tick(&mut battle, 1);
            if battle
                .inspection()
                .unwrap()
                .iter()
                .any(|actor| actor.id == victim && actor.deaths > 0)
            {
                break;
            }
        }
        let sources = battle.inspection_sources(victim).unwrap();
        let ids: Vec<_> = sources.iter().map(|source| source.actor_id).collect();
        assert_eq!(
            ids,
            if protected {
                vec![allies[1].id]
            } else {
                vec![allies[0].id, allies[1].id]
            }
        );
        assert!(
            sources
                .iter()
                .all(|source| source.kind == 1 && source.side == 0 && source.reserved > 0)
        );
        assert!(sources.iter().all(|source| source.profile
            == if source.actor_id == allies[0].id {
                0
            } else {
                1
            }));
    }
}

mod slot_effects;

#[test]
fn production_orb_is_visible_only_for_the_ready_eligible_deployment() {
    let mut c = config();
    c.screen.present[0] = 1;
    c.rules.production_periods = [2; 6];
    let mut p = profile(&[0; 119], 0, 2);
    p.spawn.form = 2;
    p.definition.cells[110] = -1;
    p.recharge = 10;
    p.recharge_plain = 10;
    let orbs = [Orb { effect: 5, mask: 0, values: [0; 4] }, Orb { effect: 5, mask: 0, values: [0; 4] }];
    p.orbs[..orbs.len()].copy_from_slice(&orbs);
    p.orb_count = orbs.len() as i32;
    equipment(&orbs, &[0, 1], &mut p.definition).unwrap();
    let mut battle = Battle::new(&c, &[p], &[]).unwrap();
    let press = battle_screen::Input {
        control: 1000,
        ..Default::default()
    };

    assert_eq!(battle.orb_visibility().unwrap()[0], 0);
    battle.advance(&press).unwrap();
    tick(&mut battle, 5);
    assert_eq!(battle.production().unwrap().0.produced[0], 1);
    assert_eq!(battle.orb_visibility().unwrap()[0], 0);

    let wait = battle.production().unwrap().0.wait[0];
    tick(&mut battle, wait);
    assert_eq!(battle.orb_visibility().unwrap()[0], 1);

    battle.advance(&press).unwrap();
    tick(&mut battle, 5);
    assert_eq!(battle.production().unwrap().0.produced[0], 2);
    let wait = battle.production().unwrap().0.wait[0];
    tick(&mut battle, wait);
    assert_eq!(battle.orb_visibility().unwrap()[0], 0);
}

#[test]
fn detail_barrier_breaker_reads_its_own_probability_not_warp() {
    let c = config();
    let conditions = detail::Conditions {
        produced: 0,
        production_kind: 0,
        production_period: 2,
        kill_threshold: 10,
    };
    // 味方CSV列70はバリアブレイカー、列71はワープ。どちらも同じ確率として扱わない。
    for (barrier, warp) in [(0, 0), (24, 0), (100, 0), (0, 50), (35, 50)] {
        let mut raw = [0; 119];
        raw[..6].copy_from_slice(&[1200, 1, 9, 100, 8, 300]);
        raw[13] = 2;
        raw[55] = -1;
        raw[63] = 1;
        raw[70] = barrier;
        raw[71] = warp;
        raw[110] = -1;
        let unit = profile(&raw, 0, 2);
        let stats = detail::stats(&unit, &c.environment, &conditions, true).unwrap();
        assert_eq!(stats.abilities[7], [barrier, 0, 0, 0], "warp={warp}");
    }
}

#[test]
fn unit_detail_matches_owned_spawn_recharge_and_hits() {
    let mut raw = [0; 119];
    for (column, value) in [
        (0, 1200),
        (1, 1),
        (3, 100),
        (4, 8),
        (5, 300),
        (13, 2),
        (55, -1),
        (63, 1),
        (110, -1),
    ] {
        raw[column] = value;
    }
    let mut unit = profile(&raw, 0, 2);
    unit.spawn.form = 2;
    unit.raw_attack = [raw[3], 0, 0];
    let orbs = [
        Orb {
            effect: 0,
            mask: 1,
            values: [20, 0, 0, 0],
        },
        Orb {
            effect: 9,
            mask: 0,
            values: [10, 10, 0, 0],
        },
        Orb {
            effect: 19,
            mask: 0,
            values: [25, 0, 0, 0],
        },
    ];
    unit.orbs[..orbs.len()].copy_from_slice(&orbs);
    unit.orb_count = orbs.len() as i32;
    equipment(&orbs, &[4; 3], &mut unit.definition).unwrap();
    let mut c = config();
    c.environment.orb_stage = 9;
    c.screen.present[0] = 1;
    c.rules.production_periods = [2; 6];
    c.hit.effects.scenario_level = 1;
    let conditions = detail::Conditions {
        produced: 0,
        production_kind: 0,
        production_period: 2,
        kill_threshold: 10,
    };
    let detail = detail::stats(&unit, &c.environment, &conditions, true).unwrap();
    let hit = detail::Hit {
        traits: 1,
        special: 0,
        castle: 0,
        cursed: 0,
        strengthen: 0,
        critical: 0,
        savage: 0,
        weaken: 100,
        kills: 0,
        enemy_hp: 10000,
        incoming: 1000,
        incoming_type: 0,
        incoming_critical: 0,
        poison: 20,
    };
    let damage = detail::damage(&unit, &c.environment, &conditions, &c.hit, &hit).unwrap();
    let damage_other = detail::damage(
        &unit,
        &c.environment,
        &conditions,
        &c.hit,
        &detail::Hit { traits: 2, ..hit },
    )
    .unwrap();
    assert_eq!(damage.selected[0] - damage_other.selected[0], 20);

    let mut enemy = [0; 113];
    enemy[0] = 10000;
    enemy[1] = 1;
    enemy[10] = 1;
    enemy[53] = -1;
    let mut battle = Battle::new(
        &c,
        &[unit, profile(&enemy, 1, 37)],
        &[stage::Row([
            37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
        ])],
    )
    .unwrap();
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    let (actors, _) = battle.actors().unwrap();
    let ally = &actors[0][1].words;
    assert_eq!((detail.hp, detail.attacks[0]), (ally[7], ally[11]));
    assert_eq!(detail.recharge, battle.production().unwrap().0.maximum[0]);
    assert_eq!(detail.recharge, 450);
    let x = ally[3];
    assert_eq!(actors[1][1].words[0], 37);
    edit(&mut battle, 1, 1, |w| w[3] = x - 100);

    let mut frames = Vec::new();
    let mut hp = 10000;
    for frame in 0..90 {
        tick(&mut battle, 1);
        let current = battle.actors().unwrap().0[1][1].words[8];
        if current < hp {
            assert_eq!(hp - current, damage.selected[0]);
            frames.push(frame);
            hp = current;
            if frames.len() == 2 {
                break;
            }
        }
    }
    assert_eq!(frames.len(), 2);
    assert_eq!(frames[1] - frames[0], detail.cycle);
}

#[test]
fn deploy_history_round_trips_accepted_inputs_at_the_native_frame() {
    let mut c = config();
    c.seed = u32::MAX;
    c.screen.present[0] = 1;
    let mut unit = profile(&[0; 119], 0, 2);
    unit.definition.cells[110] = -1;
    unit.recharge = 10;
    unit.recharge_plain = 10;
    let units = [unit];
    let mut manual = Battle::new(&c, &units, &[]).unwrap();
    assert!(manual.deploy_history().unwrap().events.is_empty());
    let press = battle_screen::Input {
        control: 1000,
        ..Default::default()
    };
    manual.advance(&press).unwrap();
    tick(&mut manual, 5);
    manual.advance(&press).unwrap();
    tick(&mut manual, 5); // 再生産待ちの失敗は保存しない。
    let history = serde_json::to_value(manual.deploy_history().unwrap()).unwrap();
    assert_eq!(history["initialSeed"], u32::MAX);
    assert_eq!(
        history["events"],
        serde_json::json!([{"frame":4,"slot":0,"kind":"deploy","source":"manual","count":1}])
    );
    let mut replay = Battle::new(&c, &units, &[]).unwrap();
    let orders: Vec<DeployOrder> = serde_json::from_value(serde_json::json!([
        {"frame":history["events"][0]["frame"],"slot":history["events"][0]["slot"]},
        {"frame":4,"slot":0}
    ]))
    .unwrap();
    replay.set_deploy_orders(&orders).unwrap();
    tick(&mut replay, 10);
    let history = replay.deploy_history().unwrap();
    assert_eq!(history.initial_seed, c.seed);
    assert_eq!(
        (history.planned, history.processed, history.rejected),
        (2, 2, 1)
    );
    assert_eq!(history.events.len(), 1);
    assert_eq!(history.events[0].source, "plan");
    assert_eq!(history.events[0].frame, 4);
    let (produced, current_seed) = manual.production().unwrap();
    let (reproduced, replay_seed) = replay.production().unwrap();
    assert_eq!(produced.produced, reproduced.produced);
    assert_eq!(produced.wait, reproduced.wait);
    assert_eq!(current_seed, replay_seed);
    assert!(replay.set_deploy_orders(&[]).is_err());
    replay.cheats(4).unwrap();
    replay.cheats(0).unwrap();
    assert_eq!(replay.deploy_history().unwrap().cheats, 4);
}

#[test]
fn plan_controls_keep_same_frame_order_and_omit_nonexistent_slots() {
    let mut c = config();
    c.screen.items = 32;
    c.state.items_on = 32;
    c.screen.charge_start_combo = 100;
    c.castle.words[17] = 4;
    c.cannon.encoded[1] = 30;
    c.screen.present[0] = 1;
    let mut unit = profile(&[0; 119], 0, 2);
    unit.definition.cells[110] = -1;
    let mut battle = Battle::new(&c, &[unit], &[]).unwrap();
    let orders: Vec<PlanOrder> = serde_json::from_value(serde_json::json!([
        {"frame":0,"action":"sniper"},{"frame":0,"slot":0},
        {"frame":0,"action":"cannon"},{"frame":0,"action":"cannon"},{"frame":1,"action":"sniper"}
    ]))
    .unwrap();
    battle.set_plan_orders(&orders).unwrap();
    assert!(battle.set_deploy_orders(&[]).is_err());
    tick(&mut battle, 1);
    assert_eq!(battle.sniper_status().unwrap()[0], 0);
    tick(&mut battle, 1);
    assert_eq!(battle.sniper_status().unwrap()[0], 1);
    assert_eq!(battle.actors().unwrap().0[0][0].words[13], 1);
    assert_eq!(battle.deploy_history().unwrap().events.len(), 1);
    let history = battle.plan_history().unwrap();
    assert_eq!(
        (history.planned, history.processed, history.rejected),
        (5, 5, 1)
    );
    assert_eq!(
        serde_json::to_value(history.events).unwrap(),
        serde_json::json!([
            {"frame":0,"kind":"sniper","source":"plan","count":1},
            {"frame":0,"kind":"deploy","source":"plan","slot":0,"count":1},
            {"frame":0,"kind":"cannon","source":"plan","count":1},
            {"frame":1,"kind":"sniper","source":"plan","count":1}
        ])
    );
}

#[test]
fn deploy_orders_reject_invalid_or_unsupported_commands_before_registration() {
    let mut c = config();
    c.screen.present[0] = 1;
    let mut battle = Battle::new(&c, &[profile(&[0; 119], 0, 2)], &[]).unwrap();
    let order = DeployOrder { frame: 1, slot: 0 };
    for invalid in [
        DeployOrder { frame: -1, slot: 0 },
        DeployOrder {
            frame: 1_000_001,
            slot: 0,
        },
        DeployOrder { frame: 1, slot: 1 },
        DeployOrder { frame: 1, slot: 10 },
    ] {
        assert!(battle.set_deploy_orders(&[invalid]).is_err());
    }
    assert!(
        battle
            .set_deploy_orders(&[order, DeployOrder { frame: 0, slot: 0 }])
            .is_err()
    );
    assert!(battle.set_deploy_orders(&vec![order; 4097]).is_err());
    assert!(
        serde_json::from_str::<DeployOrder>(r#"{"frame":0,"slot":0,"action":"other"}"#).is_err()
    );
    assert_eq!(battle.deploy_history().unwrap().planned, 0);
    battle.set_deploy_orders(&[order]).unwrap();
}

#[test]
fn guarded_castle_breaks_once_when_the_last_boss_leaves() {
    let mut c = config();
    c.guard_enabled = 1;
    c.boss_frames = 33;
    // 時計はguard用の表示素材ではなく、通常バリア解除の長さを使う。
    c.effect_clocks[0] = [0x2360, 4, 3];
    let mut enemy = [0; 113];
    enemy[0] = 1000;
    enemy[1] = 1;
    enemy[53] = -1;
    let mut battle = Battle::new(
        &c,
        &[profile(&enemy, 1, 3)],
        &[stage::Row([3, 1, 0, 10, 10, 100, 0, 0, 1, 100, 0, 100, 0, 0])],
    )
    .unwrap();
    tick(&mut battle, 3);
    assert_ne!(battle.actors().unwrap().0[1][1].words[64], 0);
    assert!(battle.visuals().unwrap().iter().all(|v| !matches!(v.phase, 0x2638 | 0x2670)));
    // ボス印のみを外し、消滅条件の成立後を1F刻みで確認。
    edit(&mut battle, 1, 1, |w| w[64] = 0);
    for frame in 1..=5 {
        tick(&mut battle, 1);
        let sounds = battle.sounds().unwrap().iter().filter(|s| s.id == 70).count();
        assert_eq!(sounds, usize::from(frame == 1));
        let guard = battle.visuals().unwrap().iter().find(|v| v.phase == 0x2670);
        assert_eq!(guard.map(|v| v.frame), (frame < 4).then_some(frame));
    }
}

#[test]
fn guarded_castle_limits_lethal_damage_before_protection() {
    let simulate = |special: bool,
                    guard: i32,
                    boss: Option<(i32, i32)>,
                    attack: i32,
                    threshold: i32,
                    hp: i32| {
        let mut c = config();
        c.environment.stage_width = 16000;
        c.screen.present[0] = 1;
        c.castle_hp[1] = hp;
        c.guard_enabled = guard;
        c.boss_frames = 33;
        let mut raw = [0; 119];
        for (index, value) in [
            (0, 10000),
            (1, 1),
            (3, attack),
            (4, 1),
            (5, 10000),
            (9, 10000),
            (12, 1),
            (13, 1),
            (15, 9),
            (55, -1),
            (57, -1),
            (63, 1),
            (66, -1),
            (110, -1),
        ] {
            raw[index] = value;
        }
        let mut enemy = [0; 113];
        enemy[0] = hp;
        enemy[1] = 1;
        enemy[53] = -1;
        let mut profiles = vec![profile(&raw, 0, 2), profile(&enemy, 1, 3)];
        let mut rows = Vec::new();
        if let Some((count, mark)) = boss {
            rows.push(stage::Row([
                3, count, 100, 10, 10, threshold, 0, 0, mark, 100, 0, 100, 0, 0,
            ]));
        }
        let slot = usize::from(special);
        if special {
            c.environment.special_castle = 2;
            c.environment.castle_slot = 1;
            profiles.push(profile(&enemy, 1, 2));
            rows.push(stage::Row([2, 1, 0, 1, 1, 0, 0, 0, 0, 100, 0, 100, 0, 0]));
        }
        let mut battle = Battle::new(&c, &profiles, &rows).unwrap();
        battle
            .advance(&battle_screen::Input {
                control: 1000,
                ticks: 1,
                ..Default::default()
            })
            .unwrap();
        // 通常の出撃・命中・HP反映を通し、生成後の個体値は書き換えない。
        tick(&mut battle, 5);
        if guard == 1 && boss == Some((1, 1)) && threshold == 100 {
            // 攻撃を防いだ論理フレームに1回だけSE71。再描画しても進めない。
            assert_eq!(battle.sounds().unwrap().iter().filter(|s| s.id == 71).count(), 1);
            let x = battle.actors().unwrap().0[1][0].words[3] / 10;
            for _ in 0..2 {
                let guard = battle.visuals().unwrap().iter().find(|v| v.phase == 0x2638).unwrap();
                assert_eq!((guard.kind, guard.frame, guard.x, guard.y), (6, 1, x, 400));
            }
        }
        let (actors, _) = battle.actors().unwrap();
        let unit = &actors[0][1].words;
        assert_eq!((unit[1], unit[2], unit[21]), (2, 1, 1));
        let w = &actors[1][slot].words;
        (w[8], w[19], w[112], w[162])
    };
    for special in [true, false] {
        let guarded =
            |attack, threshold| simulate(special, 1, Some((1, 1)), attack, threshold, 100);
        // (HP, 保留, 累積, 被弾印)。HPを超える一撃だけでなく、ちょうど致死でも1を残す。
        assert_eq!(guarded(140, 50), (1, 99, 140, 1));
        assert_eq!(guarded(100, 50), (1, 99, 100, 1));
        assert_eq!(guarded(45, 50), (55, 45, 45, 1));
        assert_eq!(guarded(140, 100), (100, 0, 0, 0));
        // guardなし・無限出現では、この制限は無効。通常城のみ別系統のHP1保持が働く。
        let raw = (i32::from(!special), 140, 140, 1);
        assert_eq!(simulate(special, 0, Some((1, 1)), 140, 50, 100), raw);
        assert_eq!(simulate(special, 1, Some((0, 1)), 140, 50, 100), raw);
        // 有限出現でも通常敵のみ・行なし・残りHPがすでに1なら制限しない。
        for (row, hp) in [(Some((1, 0)), 100), (None, 100), (Some((1, 1)), 1)] {
            assert_eq!(simulate(special, 1, row, 140, 50, hp), (0, 140, 140, 1));
        }
    }
}

#[test]
fn battle_uses_side_specific_same_frame_hit_selection() {
    // JP16.1 007049e4..00705064は最初の一致で次個体へ進む。
    // 00705174..00705544は命中後も同じ個体の後続段を判定する。
    for side in 0..=1 {
        for timings in [[1, 2, 3], [1, 1, 1], [1, 0, 3], [0, 2, 3]] {
            let mut c = config();
            c.environment.stage_width = 16000;
            c.screen.present[0] = 1;
            let mut raw = [0; 119];
            raw[0] = 10_000;
            raw[1] = 1;
            raw[3] = 101;
            raw[4] = 1;
            raw[5] = 10_000;
            let mut rows = vec![];
            if side == 0 {
                raw[9] = 10000;
                raw[12] = 1;
                raw[13] = timings[0];
                raw[55] = -1;
                raw[57] = -1;
                raw[59..63].copy_from_slice(&[211, 317, timings[1], timings[2]]);
                raw[63] = 1;
                raw[66] = -1;
                raw[110] = -1;
            } else {
                raw[11] = 1;
                raw[12] = timings[0];
                raw[50] = -1;
                raw[51] = -1;
                raw[53] = -1;
                raw[55..59].copy_from_slice(&[211, 317, timings[1], timings[2]]);
                raw[59] = 1;
                rows.push(stage::Row([
                    2, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
                ]));
            }
            let entry = profile(&raw, side, 2);
            let mut battle = Battle::new(&c, &[entry], &rows).unwrap();
            let mut seen = Vec::new();
            for frame in 1..=15 {
                battle
                    .advance(&battle_screen::Input {
                        control: if side == 0 && frame == 1 { 1000 } else { 0 },
                        ticks: 1,
                        ..Default::default()
                    })
                    .unwrap();
                let (actors, _) = battle.actors().unwrap();
                let src = &actors[side as usize][1].words;
                let dst = &actors[1 - side as usize][0].words;
                if dst[19] != 0 {
                    seen.push((src[2], dst[19]));
                }
            }
            let expected = match timings {
                [1, 2, 3] => vec![(1, 101), (2, 211), (3, 317)],
                [1, 1, 1] if side == 1 => vec![(1, 629)],
                [1, 1, 1] | [1, 0, 3] => vec![(1, 101)],
                _ => vec![],
            };
            assert_eq!(seen, expected, "side={side} timings={timings:?}");
        }
    }
}

#[test]
fn unit_detail_uses_post_entry_defense_without_removing_live_entry_immunity() {
    let mut cfg = config();
    cfg.hit.effects.scenario_level = 1;
    cfg.hit.effects.target_count = 1;
    let conditions = detail::Conditions {
        produced: 0,
        production_kind: -1,
        production_period: 1,
        kill_threshold: 15,
    };
    // JP16.1.0 00a55b28: 共通の登場演出（列66）と個別演出（列68）は別条件。
    for (common, individual) in [(-1, 0), (0, 0), (-1, 1), (0, 1)] {
        let mut raw = [0; 119];
        for (i, value) in [
            (0, 1250),
            (1, 3),
            (
                2,
                if individual == 1 && common == -1 {
                    0
                } else {
                    8
                },
            ),
            (3, 660),
            (5, 220),
            (13, 70),
            (20, 1),
            (29, 1),
            (46, 1),
            (55, -1),
            (57, -1),
            (63, 1),
            (66, common),
            (68, individual),
            (110, -1),
        ] {
            raw[i] = value;
        }
        let mut p = profile(&raw, 0, 2);
        p.motion.soul_frames = 3;
        p.motion.encoded[7] = 5;
        let mut actors = actor::Pool::default();
        let mut random = crate::random::Random::new(1572).unwrap();
        let slot = actors
            .initialize(
                &p.definition,
                &mut cfg.environment.clone(),
                &p.spawn,
                &mut random,
            )
            .unwrap();
        let intro = if individual != 0 {
            5
        } else if common >= 0 {
            3
        } else {
            0
        };
        // 実戦は登場中だけ被弾を拒否し、通常行動に移った後は同じ攻撃を受ける。
        let mut enemy = [0; 113];
        for (i, value) in [
            (0, 2000),
            (1, 1),
            (2, 8),
            (3, 120),
            (12, 6),
            (50, -1),
            (53, -1),
            (59, 1),
        ] {
            enemy[i] = value;
        }
        let attacker = profile(&enemy, 1, 2);
        let enemy_slot = actors
            .initialize(
                &attacker.definition,
                &mut cfg.environment.clone(),
                &attacker.spawn,
                &mut random,
            )
            .unwrap();
        let mut hits = actor::Hits::new().unwrap();
        for tick in 0..=intro {
            let entering = tick < intro;
            let expected_action = if entering { 10 } else { i32::from(raw[2] == 0) };
            assert_eq!(actors.records()[0][slot as usize].words[1], expected_action);
            let (applied, _) = hits
                .apply(
                    actor::HitState {
                        actors: actors.records_mut(),
                        environment: &cfg.environment,
                        clock: &cfg.clock,
                        rows: &[],
                        states: &[],
                        guard_enabled: false,
                        notice: &mut [0; 2],
                        random: &mut random,
                    },
                    &cfg.hit,
                    &actor::SecondaryHit {
                        hit: actor::DirectHit {
                            side: 1,
                            slot: enemy_slot,
                            target: slot,
                            hit: 0,
                            kind: 0,
                            parameter: 0,
                            rate: 100,
                            flags: [0; 12],
                        },
                        attack_type: 0,
                    },
                )
                .unwrap();
            assert_eq!(applied, !entering);
            assert_eq!(
                actors.records()[0][slot as usize].words[19],
                if entering { 0 } else { 120 }
            );
            if entering {
                actors
                    .transition(&cfg.environment, 0, slot, &p.motion, 0)
                    .unwrap();
            }
        }
        for (traits, ty, expected) in [
            (0, 0, 100000),
            (16, 0, 25000),
            (16, 1, 0),
            (16, 2, 25000),
            (16, 3, 25000),
            (16, 4, 250),
        ] {
            let (out, _) = detail::estimate(
                &p,
                &cfg.environment,
                &conditions,
                &cfg.hit,
                [traits, 0],
                [0, 100],
                ty,
            )
            .unwrap();
            assert_eq!(
                out.received, expected,
                "{common}/{individual}: {traits}/{ty}"
            );
            let input = detail::Hit {
                traits,
                special: 0,
                castle: 0,
                cursed: 0,
                strengthen: 0,
                critical: 0,
                savage: 0,
                weaken: 100,
                kills: 0,
                enemy_hp: 100000,
                incoming: 100000,
                incoming_type: ty,
                incoming_critical: 0,
                poison: 20,
            };
            let (result, _) =
                detail::explain(&p, &cfg.environment, &conditions, &cfg.hit, &input).unwrap();
            assert_eq!(result.received, expected);
            assert_eq!(result.selected[0], 660);
        }
    }
}

#[test]
fn attribute_estimate_preserves_normal_and_weights_all_proc_states() {
    let mut c = config();
    c.hit.effects.scenario_level = 1;
    let conditions = detail::Conditions {
        produced: 0,
        production_kind: -1,
        production_period: 1,
        kill_threshold: 15,
    };
    for critical in [0, 25, 100] {
        for savage in [0, 40, 100] {
            let mut raw = [0; 119];
            for (index, value) in [
                (0, 1200),
                (1, 1),
                (3, 101),
                (4, 8),
                (5, 300),
                (13, 2),
                (31, critical),
                (55, -1),
                (63, 1),
                (82, savage),
                (83, 41),
                (110, -1),
            ] {
                raw[index] = value;
            }
            let unit = profile(&raw, 0, 2);
            for attack in [[0, 100], [3, 37]] {
                let (damage, _) = detail::estimate(
                    &unit,
                    &c.environment,
                    &conditions,
                    &c.hit,
                    [0, 0],
                    attack,
                    0,
                )
                .unwrap();
                // 0071632c: クリティカルと渾身は別抽選。00710fe8: 率→クリティカル→渾身。
                // 表示用 selected は確定発動だけ、normal は未発動、期待値は各結果を整数化してから重み付け。
                let n = 101 * attack[1] / 100;
                let cases = [n, n * 2, n * 141 / 100, n * 2 * 141 / 100];
                let weights = [
                    (100 - critical) * (100 - savage),
                    critical * (100 - savage),
                    (100 - critical) * savage,
                    critical * savage,
                ];
                let expected = cases.iter().zip(weights).map(|(v, w)| v * w).sum::<i32>();
                let selected = usize::from(critical == 100) + 2 * usize::from(savage == 100);
                assert_eq!(damage.selected[0], cases[selected]);
                assert_eq!(damage.normal[0], n);
                assert!(
                    (damage.expected[0] - f64::from(expected) / 10000.0).abs() < 1e-9,
                    "critical={critical} savage={savage} attack={attack:?} got={:?} want={expected}/10000",
                    damage.expected
                );
            }
        }
    }
}

// JP16.1.0 0070b24c/0070bef8: 味方は右、敵は左。非表示の枠も間隔に含む。
#[test]
fn status_icons_follow_side_and_preserve_queue_position() {
    let mut battle = interference_battle(1572, 25, false);
    let seed = battle.production().unwrap().1;
    for (side, phase, positions) in [
        (0, 0x1528, [600, 660, 720, 780, 840]),
        (1, 0x1b48, [600, 540, 480, 420, 360]),
    ] {
        for (word, x) in [81, 82, 83, 152, 170].into_iter().zip(positions) {
            for hp in [714_001, 714_000, 713_999] {
                edit(&mut battle, side, 1, |w| {
                    w[0] = if side == 0 { 2 } else { 664 };
                    w[1] = 0;
                    w[3] = 6000;
                    w[4] = 3200;
                    w[5] = 2;
                    w[7] = 2_100_000;
                    w[8] = hp;
                    w[71] = 34;
                    w[80] = 9;
                    for i in [81, 82, 83, 152, 170] {
                        w[i] = if i == word { 2 } else { 0 };
                    }
                });
                let actual: Vec<_> = battle
                    .visuals()
                    .unwrap()
                    .iter()
                    .filter(|v| {
                        v.kind == 7 && v.side == side as i32 && v.slot == 1 && v.phase == phase
                    })
                    .map(|v| (v.x, v.y, v.frame))
                    .collect();
                let expected = (hp <= 714_000).then_some((x, 328, 9));
                assert_eq!(
                    actual,
                    expected.into_iter().collect::<Vec<_>>(),
                    "{side} {word} {hp}"
                );
            }
        }
    }
    assert_eq!(battle.production().unwrap().1, seed);
}

#[test]
fn status_icons_survive_in_fifth_slot_without_interference_boost() {
    let mut battle = interference_battle(1572, 25, false);
    edit(&mut battle, 0, 1, |w| {
        w[1] = 0;
        w[3] = 12660;
        w[77] = 1;
        w[78] = 12;
        // 回避が終了しても枠は詰めない。5枠目に生き残る。
        w[81] = 5;
        w[82] = 1;
        w[83] = 2;
        w[152] = 4;
        w[170] = 3;
    });
    for action in [0, 4, 14, 15, 18, 19, 20, 21] {
        edit(&mut battle, 0, 1, |w| w[1] = action);
        let actual: Vec<_> = battle
            .visuals()
            .unwrap()
            .iter()
            .filter(|v| v.kind == 7 && v.side == 0 && v.slot == 1 && v.phase == 0x17c8)
            .map(|v| (v.x, v.frame))
            .collect();
        let expected = (action == 0).then_some((1506, 12));
        assert_eq!(actual, expected.into_iter().collect::<Vec<_>>(), "{action}");
    }
}

#[test]
fn jp161_certification_dummy_castle_does_not_abort_battle_start() {
    // G008・第1面の城ID/HP倍率。盾のない特殊城。モーションは既存テストの代用品。
    let mut cfg = config();
    cfg.environment.castle_slot = 1;
    cfg.environment.special_castle = 712; // データID 710 + 2
    cfg.castle_hp[1] = 700_000;
    let mut raw = [0; 113];
    raw[0] = 10;
    raw[1] = 1;
    raw[3] = 1;
    let prof = profile(&raw, 1, 712);
    let row = stage::Row([712, 1, 1, 1, 1, 100, 0, 0, 0, 7_000_000, 0, 0, 0, 0]);
    let battle = Battle::new(&cfg, &[prof], &[row]).unwrap();
    let (actors, _) = battle.actors().unwrap();
    assert_eq!(actors[1][0].words[8], 700_000);
    let special = &actors[1][1].words;
    assert_eq!([special[0], special[7], special[8]], [712, 700_000, 700_000]);
    assert_eq!([special[190], special[191]], [0, 0]);

    // 同じ行で盾がある合成個体は既存の盾API上限を回避しない。
    raw[87] = 1;
    assert!(matches!(Battle::new(&cfg, &[profile(&raw, 1, 712)], &[row]), Err(2)));
}

#[test]
fn god_modal_keeps_logic_stopped_and_uses_shared_rng_in_display_order() {
    let mut c = config();
    c.seed = 1572;
    c.state.intro = 24;
    for speed in 0..=2 {
        c.state.speed_mode = speed;
        c.screen.speed = 3;
        c.screen.items = 1;
        c.state.items_on = i32::from(speed != 0);
        let mut battle = Battle::new(&c, &[], &[]).unwrap();
        battle.god_configure(true, speed == 2, 0).unwrap();
        battle.god_balance(0).unwrap();
        let tick = |battle: &mut Battle, ticks| {
            for _ in 0..ticks {
                battle.advance(&battle_screen::Input {ticks:1,..Default::default()}).unwrap();
            }
        };
        let send = |battle: &mut Battle, control| {
            battle.advance(&battle_screen::Input {control,..Default::default()}).unwrap()
        };
        assert_eq!(battle.god_view().unwrap().costs,
                   if speed==2 {[6,3,2,27]}else{[20,10,5,90]});
        send(&mut battle,400);
        assert_eq!(battle.god_view().unwrap().active,0);
        tick(&mut battle,5);
        let held = battle.replay_checkpoint().unwrap();
        assert_eq!(battle.god_view().unwrap().opening,85);
        tick(&mut battle,85);
        tick(&mut battle,299);
        assert_eq!(battle.god_view().unwrap().caption_frames,1);
        // 0tickの読み直しは描画用。入力なしでは見た目を何回取得しても乱数を止める。
        for _ in 0..30 { send(&mut battle,0); }
        assert_eq!(battle.replay_checkpoint().unwrap().seed,held.seed);
        tick(&mut battle,1);
        let after=battle.replay_checkpoint().unwrap();
        let next = |mut seed: u32| {seed ^= seed << 13;seed ^= seed >> 17;seed ^= seed << 15;seed};
        let expected = next(held.seed);
        let caption = (expected % 33) as i32;
        assert_eq!((after.frame,after.seed),(held.frame,expected));
        assert_eq!(battle.god_view().unwrap().caption,caption);

        // 選択を5表示後に認識。残数不足の選択中は台詞の時計を進めない。
        send(&mut battle,403);tick(&mut battle,4);
        assert_eq!(battle.god_view().unwrap().choice,-1);
        tick(&mut battle,1);
        assert_eq!(battle.god_view().unwrap().choice,2);
        let frozen=battle.god_view().unwrap().caption_frames;
        send(&mut battle,406);tick(&mut battle,20);
        assert_eq!((battle.god_view().unwrap().pending,battle.god_view().unwrap().caption_frames),(0,frozen));
        assert!(battle.god_payment(true).is_err());
        send(&mut battle,405);tick(&mut battle,5);
        assert_eq!(battle.god_view().unwrap().choice,-1);
        let second = next(expected);
        assert_eq!(battle.replay_checkpoint().unwrap().seed,second);
        send(&mut battle,405);tick(&mut battle,5);
        assert_eq!(battle.god_view().unwrap().active,0);
        assert_eq!(battle.replay_checkpoint().unwrap().frame,held.frame);
        tick(&mut battle,1);
        assert!(battle.replay_checkpoint().unwrap().frame>held.frame);
    }
}

#[test]
fn god_miracles_use_their_asset_clock_and_shared_heal_rng() {
    let mut c = config();
    c.seed=1572;
    c.state.intro=24;
    for power in 0..4 {
        let mut b=Battle::new(&c,&[],&[]).unwrap();
        b.god_configure(true,false,15).unwrap();
        b.god_balance(120).unwrap();
        b.advance(&battle_screen::Input{control:400,..Default::default()}).unwrap();
        let tick = |b:&mut Battle| b.advance(&battle_screen::Input{ticks:1,..Default::default()}).unwrap();
        for _ in 0..90 {tick(&mut b);}
        let held=b.replay_checkpoint().unwrap();
        b.advance(&battle_screen::Input{control:401+power,..Default::default()}).unwrap();
        for _ in 0..5 {tick(&mut b);}
        assert_eq!(b.god_view().unwrap().choice,power);
        b.advance(&battle_screen::Input{control:406,..Default::default()}).unwrap();
        for _ in 0..5 {tick(&mut b);}
        assert_eq!(b.god_view().unwrap().pending,1);
        b.god_payment(true).unwrap();
        assert!(b.god_payment(true).is_err());
        let final_display = [351,391,394,481][power as usize];
        let mut prior_seed=held.seed;
        let mut draws=0;
        for i in 1..=final_display {
            let f=tick(&mut b);
            let actual=b.replay_checkpoint().unwrap();
            let view=b.god_view().unwrap();
            assert_eq!(f.state.frame,held.frame,"power={power} tick={i}");
            assert_eq!(view.active,i32::from(i<final_display));
            if actual.seed!=prior_seed{
                assert_eq!(power,2);
                assert!((250..=295).contains(&i)&&(i-250)%5==0);
                let mut expected=prior_seed;
                let mut roll=||{expected^=expected<<13;expected^=expected>>17;expected^=expected<<15;(expected%20) as i32};
                let index=((i-250)/5) as usize;
                let pair=loop {
                    let x=roll()-10;let y=roll()-5;
                    if index==0||[x,y]!=view.heal[index-1][1..] {break [x,y];}
                };
                assert_eq!(view.heal[index][1..],pair);
                assert_eq!(actual.seed,expected);
                draws+=1;
            }
            prior_seed=actual.seed;
        }
        assert_eq!(draws,if power==2 {10}else{0});
        let resumed=tick(&mut b);
        assert_eq!(resumed.state.frame,held.frame+1);
        if power==3 {
            assert_eq!(resumed.state.worker,7);
            assert_eq!(b.god_view().unwrap().rush,1799);
            for _ in 0..1799 {tick(&mut b);}
            assert_eq!(b.god_view().unwrap().rush,0);
        }
    }
}

#[test]
fn god_short_funds_cancel_preserves_two_distinct_r33_draw_sites() {
    let mut cfg=config();cfg.seed=4159154093;cfg.state.intro=24; // 出撃初期化1回後のシードを原本台座1572と揃える。
    for (balance,elapsed,draws) in [(5,0,0),(4,0,1),(4,295,2)] {
        let mut b=Battle::new(&cfg,&[],&[]).unwrap();
        b.god_configure(true,false,15).unwrap();
        b.god_balance(balance).unwrap();
        let send=|b:&mut Battle,control|b.advance(&battle_screen::Input{control,..Default::default()}).unwrap();
        let ticks=|b:&mut Battle,count|for _ in 0..count{b.advance(&battle_screen::Input{ticks:1,..Default::default()}).unwrap();};
        send(&mut b,400);ticks(&mut b,90);
        ticks(&mut b,elapsed);
        send(&mut b,403);ticks(&mut b,5);
        if elapsed>0 {assert_eq!(b.god_view().unwrap().caption_frames,1);}
        let before=b.replay_checkpoint().unwrap();
        send(&mut b,405);ticks(&mut b,5);
        let god=b.god_view().unwrap();
        assert_eq!((god.choice,god.pending,god.effect_frame),(-1,0,0));
        let mut seed=before.seed;
        let mut rolls=Vec::new();
        for _ in 0..draws {seed^=seed<<13;seed^=seed>>17;seed^=seed<<15;rolls.push((seed%33) as i32);}
        assert_eq!(b.replay_checkpoint().unwrap().seed,seed);
        assert_eq!(god.caption,rolls.last().copied().unwrap_or(-1));
        if draws==2 {assert_eq!(rolls,[4,27]);}
    }
}

#[test]
fn god_sneeze_matches_retail_motion_seed_and_battle_boundaries() {
    // 原本ARM64 JP16.1.0/16.1.1の00723178、007231d8、00723640–00723698。
    // 3初期seed × 163表示 × 7敵 × (位置・境界・経過・速度・遅延) と各表示直後seedを比較。
    // シード左列は出撃初期化の1消費前、右隣は原本台座と揃えた戦闘中の値。
    let fixtures=[(4159154093u32,1572u32,0xc0037348b4dec138u64),(655381u32,17u32,0xcf09b1bd0a28bb42u64),(1073741823u32,4294967295u32,0x0ffc72b5bcd9c34fu64)];
    let actors=[
        (1,0,135,130),(2,4,8000,28),(3,21,8000,28),(4,5,1490,950),
        (5,1,11000,0),(17,0,100,110),(50,0,1200000,17),
    ];
    for (pre_seed,seed,expected) in fixtures {
        let mut cfg=config();cfg.seed=pre_seed;cfg.state.intro=24;
        let mut definitions=Vec::new();
        for (i,&(_,_,_,bound)) in actors.iter().enumerate() {
            let mut p=profile(&[0;113],1,i as i32+2);p.boundary=bound;definitions.push(p);
        }
        let mut b=Battle::new(&cfg,&definitions,&[]).unwrap();
        b.god_configure(true,false,15).unwrap();
        b.god_balance(120).unwrap();
        let send=|b:&mut Battle,control|b.advance(&battle_screen::Input{control,..Default::default()}).unwrap();
        let tick_one=|b:&mut Battle|b.advance(&battle_screen::Input{ticks:1,..Default::default()}).unwrap();
        send(&mut b,400);for _ in 0..90{tick_one(&mut b);}
        for (i,&(slot,state,x,bound)) in actors.iter().enumerate() {
            edit(&mut b,1,slot,|w|{w[0]=i as i32+2;w[1]=state;w[3]=x;w[30]=bound;});
            let mut data=std::ptr::null();let mut profiles=std::ptr::null();
            assert_eq!(unsafe{kbcs_core_battle_actors(b.0.as_ptr(),&mut data,&mut profiles)},0);
            unsafe{*profiles.cast_mut().add(51+slot)=i as i32;}
        }
        send(&mut b,402);for _ in 0..5{tick_one(&mut b);}
        send(&mut b,406);for _ in 0..5{tick_one(&mut b);}
        assert_eq!(b.god_view().unwrap().pending,1);
        b.god_payment(true).unwrap();
        for _ in 1..220{tick_one(&mut b);}
        let prior=b.replay_checkpoint().unwrap();
        assert_eq!(prior.seed,seed);
        let mut digest=14695981039346656037u64;
        let mut feed=|word:u32|for byte in word.to_le_bytes(){digest=(digest^u64::from(byte)).wrapping_mul(1099511628211);};
        for _ in 0..163{
            tick_one(&mut b);
            let frame=b.replay_checkpoint().unwrap();
            assert_eq!(frame.frame,prior.frame);
            feed(frame.seed);
            let (data,_)=b.actors().unwrap();
            for &(slot,_,_,_) in &actors{
                for w in [3,30,31,32,33]{feed(data[1][slot].words[w] as u32);}
            }
        }
        assert_eq!(digest,expected,"seed={seed}");
    }
}
