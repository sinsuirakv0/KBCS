// JP16.1.0。通常の生産・攻撃・被弾・HP反映を通す。基礎値は丸めの違いが出る端数。
use super::*;

fn setup(id: i32, skills: &[usize], effects: Option<[i32; 8]>) -> Battle {
    with_unit(id, skills, effects, |_| {})
}

fn with_unit(
    id: i32,
    skills: &[usize],
    effects: Option<[i32; 8]>,
    set: impl FnOnce(&mut Profile),
) -> Battle {
    controlled(id, skills, effects, |_, unit, _| set(unit))
}

fn controlled(
    id: i32,
    skills: &[usize],
    effects: Option<[i32; 8]>,
    set: impl FnOnce(&mut Config, &mut Profile, &mut Profile),
) -> Battle {
    let mut c = config();
    c.seed = 1610;
    c.screen.present[0] = 1;
    c.hit.effects.scenario_level = 1;
    c.hit.effects.target_count = 1;
    c.clock.kill_threshold = 10;
    c.hit.parameters = [20, 2500, 1200, 600, 500];
    c.effect_clocks[0] = [0x10e8, 30, 30];
    c.effect_clocks[1] = [0x35b8, 30, 30];
    c.clock.encoded = [30; 4];
    c.clock.plain = [30; 4];
    let mut raw = [0; 119];
    for (i, value) in [
        (0, 10000),
        (1, 1),
        (3, 101),
        (4, 20),
        (5, 300),
        (10, 1),
        (12, 1),
        (13, 6),
        (55, -1),
        (57, -1),
        (63, 1),
        (66, -1),
        (110, -1),
    ] {
        raw[i] = value;
    }
    for &i in skills {
        raw[i] = 1;
    }
    let mut enemy = [0; 113];
    for (i, value) in [
        (0, 10000),
        (1, 1),
        (2, 1),
        (3, 1007),
        (4, 20),
        (5, 300),
        (10, 1),
        (11, 1),
        (12, 6),
        (50, -1),
        (51, -1),
        (53, -1),
        (59, 1),
    ] {
        enemy[i] = value;
    }
    let mut profiles = [profile(&raw, 0, id + 2), profile(&enemy, 1, 37)];
    let [unit, enemy] = &mut profiles;
    set(&mut c, unit, enemy);
    let rows = [stage::Row([
        37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
    ])];
    let mut battle = Battle::new(&c, &profiles, &rows).unwrap();
    if let Some(values) = effects {
        battle.rogue_damage(0, values).unwrap();
    }
    battle
}

fn hit(mut battle: Battle, kills: i32) -> (u32, i32, i32) {
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    assert_eq!(battle.rogue_damage(0, [0; 8]), Err(1));
    let x = battle.actors().unwrap().0[0][1].words[3];
    edit(&mut battle, 0, 1, |w| w[241] = kills);
    edit(&mut battle, 1, 1, |w| w[3] = x - 100);
    tick(&mut battle, 14);
    let actors = battle.actors().unwrap().0;
    (
        battle.production().unwrap().1,
        10000 - actors[1][1].words[8],
        10000 - actors[0][1].words[8],
    )
}

#[test]
fn strong_massive_resistant_round_before_next_step_and_keep_rng() {
    let plain = hit(setup(24, &[], None), 0);
    assert_eq!(plain, (3312024911, 101, 1007));
    for level in 0..=5 {
        let rate = 15 * level;
        let buffs = Some([rate, 50 * level, rate, 0, 0, 0, 0, 0]);
        // 非対象・通常・複合を交互に作り、乱数・ActorPoolの寿命を同時に検証する。
        let enhanced = setup(24, &[23, 29, 30], buffs);
        let ordinary = setup(24, &[23, 29, 30], None);
        assert_eq!(hit(setup(24, &[], buffs), 0), plain);
        assert_eq!(hit(setup(24, &[80, 81], buffs), 0), (plain.0, 505, 167));
        let strong = 101 * (1500 + 10 * rate) / 1000;
        let defend = (1007 / 2) * (100 - rate) / 100;
        assert_eq!(hit(setup(24, &[23], buffs), 0), (plain.0, strong, defend));
        assert_eq!(
            hit(setup(24, &[30], buffs), 0),
            (plain.0, 101 * (900 + 150 * level) / 300, 1007)
        );
        assert_eq!(
            hit(setup(24, &[29], buffs), 0),
            (plain.0, 101, (1007 / 4) * (100 - rate) / 100)
        );
        assert_eq!(
            hit(enhanced, 0),
            (
                plain.0,
                strong * (900 + 150 * level) / 300,
                (defend / 4) * (100 - rate) / 100
            )
        );
        assert_eq!(hit(ordinary, 0), (plain.0, 453, 125));
    }
}

#[test]
fn defeat_bonus_requires_id_and_threshold_but_not_third_form() {
    let boost = [0, 0, 0, 0, 0, 0, 0, 100];
    for id in [137, 271, 830] {
        // JP16.1.0 の param.tsv は 10。00afd92c のフォールバック 15 と混同しない。
        for threshold in [10, 15] {
            for kills in [threshold - 1, threshold, threshold + 1] {
                let expected = if kills >= threshold { 202 } else { 101 };
                let b = controlled(id, &[], Some(boost), |c, _, _| {
                    c.clock.kill_threshold = threshold
                });
                assert_eq!(hit(b, kills), (3312024911, expected, 1007));
                assert_eq!(hit(setup(id, &[], None), kills), (3312024911, 101, 1007));
            }
        }
    }
    let mut other = setup(24, &[], None);
    assert_eq!(other.rogue_damage(0, boost), Err(1));
    assert_eq!(other.rogue_damage(1, [0; 8]), Err(1));
    assert_eq!(other.rogue_damage(2, [0; 8]), Err(1));
    for n in [-15, 1, 90] {
        assert_eq!(other.rogue_damage(0, [n, 0, 0, 0, 0, 0, 0, 0]), Err(1));
    }
    other.rogue_damage(0, [15, 0, 0, 0, 0, 0, 0, 0]).unwrap();
    assert_eq!(other.rogue_damage(0, [0; 8]), Err(1));
    assert_eq!(hit(other, 15), (3312024911, 101, 1007));
}

#[test]
fn acquired_first_form_skills_do_not_enable_account_talents() {
    for flag in [1, 2] {
        let battle = with_unit(24, &[], Some([0; 8]), |p| {
            p.definition.talent_active[5] = flag;
            p.definition.talent_active[31] = flag;
            p.definition.talents[31][0] = 100;
        });
        let expected = if flag == 2 { (303, 503) } else { (101, 1007) };
        let (_, dealt, taken) = hit(battle, 0);
        assert_eq!((dealt, taken), expected);
    }
}

#[test]
fn hp_and_attack_grants_work_on_all_forms_and_do_not_leak() {
    for form in 0..=2 {
        for (flag, rogue) in [(1, false), (1, true), (2, true)] {
            let mut battle = with_unit(24, &[], rogue.then_some([0; 8]), |p| {
                p.spawn.form = form;
                p.definition.talent_active[31] = flag;
                p.definition.talent_active[32] = flag;
                p.definition.talents[31][0] = 100;
                p.definition.talents[32][0] = 40;
            });
            battle
                .advance(&battle_screen::Input {
                    control: 1000,
                    ticks: 6,
                    ..Default::default()
                })
                .unwrap();
            let w = &battle.actors().unwrap().0[0][1].words;
            let active = if rogue { flag == 2 } else { form >= 2 };
            assert_eq!(
                (w[7], w[11]),
                if active { (14000, 202) } else { (10000, 101) }
            );
        }
    }
}

fn observe(mut battle: Battle, hp: i32, weaker: i32, curse: bool) -> (u32, [i32; 7]) {
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    let x = battle.actors().unwrap().0[0][1].words[3];
    edit(&mut battle, 0, 1, |w| {
        w[8] = hp;
        if weaker > 0 {
            w[75] = 90;
            w[76] = 90;
            w[79] = weaker;
        }
        if curse {
            w[150] = 90;
            w[151] = 90;
        }
    });
    edit(&mut battle, 1, 1, |w| w[3] = x - 100);
    for _ in 0..16 {
        tick(&mut battle, 1);
        let w = &battle.actors().unwrap().0[1][1].words;
        if w[8] < 10000 {
            let out = [10000 - w[8], w[61], w[62], w[75], w[79], w[3], w[1]];
            let seed = battle.production().unwrap().1;
            tick(&mut battle, 10);
            let mut diff = out;
            diff[5] -= battle.actors().unwrap().0[1][1].words[3];
            return (seed, diff);
        }
    }
    panic!("命中未成立");
}

#[test]
fn effect_strength_and_duration_do_not_reroll_or_change_weaken_percent() {
    for (buffs, timers, distance) in [
        (None, [17, 23, 11], 650),
        (Some([0, 0, 0, 20, 40, 60, 80, 0]), [27, 32, 19], 780),
        (Some([0, 0, 0, 100, 100, 100, 100, 0]), [34, 46, 22], 1300),
    ] {
        let status = with_unit(24, &[], buffs, |p| {
            let a = &mut p.definition.cells;
            a[25..29].copy_from_slice(&[100, 17, 100, 23]);
            a[37..40].copy_from_slice(&[100, 11, 37]);
        });
        let (seed, w) = observe(status, 10000, 0, false);
        assert_eq!(seed, 2511715173);
        assert_eq!(w[1..4], timers);
        assert_eq!((w[0], w[4]), (101, 37));
        let push = with_unit(24, &[], buffs, |p| p.definition.cells[24] = 100);
        let (seed, w) = observe(push, 10000, 0, false);
        assert_eq!((seed, w[5]), (3312024911, distance));
    }
}

#[test]
fn critical_strengthen_weaken_savage_and_curse_resolve_in_order() {
    for (hp, ordinary, cursed) in [(5000, 272, 165), (5001, 202, 123)] {
        for curse in [false, true] {
            let b = with_unit(24, &[23], Some([15, 0, 0, 0, 0, 0, 0, 0]), |p| {
                let a = &mut p.definition.cells;
                a[31] = 100;
                a[40] = 50;
                a[41] = 33;
                a[82] = 100;
                a[83] = 67;
            });
            // HP50%：101→202→268→99→165→272。呪い中は最後の属性段を通らない。
            let (seed, w) = observe(b, hp, 37, curse);
            assert_eq!(
                (seed, w[0]),
                if curse {
                    (2728951618, cursed)
                } else {
                    (2578541026, ordinary)
                }
            );
        }
    }
}

#[test]
fn acquired_target_uses_its_own_mask_even_before_third_form() {
    for form in 0..=2 {
        for (effect, rogue) in [(33, true), (34, true), (0, true), (0, false)] {
            let b = with_unit(
                325,
                &[23],
                rogue.then_some([15, 0, 0, 0, 0, 0, 0, 0]),
                |p| {
                    p.spawn.form = form;
                    p.definition.cells[10] = 0;
                    // 通常本能の赤追加とは排他。取得対象が浮きなら赤強化は発動しない。
                    p.definition.added_targets = 1;
                    if effect > 0 {
                        p.definition.talent_active[effect] = 2;
                    }
                },
            );
            let (_, dealt, taken) = hit(b, 0);
            let expected = if rogue && effect == 33 {
                (166, 427)
            } else if !rogue && form == 2 {
                (151, 503)
            } else {
                (101, 1007)
            };
            assert_eq!(
                (dealt, taken),
                expected,
                "form={form},effect={effect},rogue={rogue}"
            );
        }
    }
}

#[test]
fn grants_enter_actual_actor_fields_and_not_the_ordinary_inputs() {
    // JP16.1.0 00a5382c。取得テーブルから来る値を通常の生産処理に渡す。
    // この試験の行番号は本家のメモリ位置でなくKBCSのactor words。
    type GrantCase = (usize, [i32; 4], &'static [(usize, i32)]);
    let cases: &[GrantCase] = &[
        (17, [75, 3, 0, 0], &[(39, 75), (40, 3)]),
        (
            56,
            [75, 2, 1200, 1600],
            &[(174, 75), (175, 1200), (176, 1600), (177, 2)],
        ),
        (67, [75, 720, 0, 0], &[(224, 75), (225, 720)]),
        (44, [0; 4], &[(91, 1)]),
        (45, [0; 4], &[(89, 1)]),
        (46, [0; 4], &[(90, 1)]),
        (47, [0; 4], &[(88, 1)]),
        (54, [20, 0, 0, 0], &[(181, 20)]),
        (55, [0; 4], &[(179, 1)]),
        (14, [0; 4], &[(108, 1)]),
        (13, [75, 0, 0, 0], &[(56, 75)]),
        (50, [100, 200, 0, 0], &[(163, 100), (164, 200)]),
        (11, [100, 0, 0, 0], &[(73, 100)]),
        (1, [50, 90, 50, 0], &[(68, 50), (69, 90), (70, 50)]),
        (2, [50, 60, 0, 0], &[(50, 50), (51, 60)]),
        (3, [50, 60, 0, 0], &[(52, 50), (53, 60)]),
        (8, [75, 0, 0, 0], &[(49, 75)]),
        (5, [0; 4], &[(48, 1)]),
        (6, [0; 4], &[(54, 1)]),
        (7, [0; 4], &[(55, 1)]),
    ];
    for &(ability, values, expected) in cases {
        let run = |flag| {
            let mut battle = with_unit(24, &[], Some([0; 8]), |p| {
                p.definition.talent_active[ability] = flag;
                p.definition.talents[ability] = values;
            });
            battle
                .advance(&battle_screen::Input {
                    control: 1000,
                    ticks: 6,
                    ..Default::default()
                })
                .unwrap();
            battle.actors().unwrap().0[0][1].words
        };
        let (a, b) = (run(0), run(2));
        let diff = (0..a.len())
            .filter(|&i| a[i] != b[i])
            .map(|i| (i, b[i]))
            .collect::<Vec<_>>();
        assert_eq!(diff, expected, "ability={ability}");
    }
}

#[test]
fn slayer_combos_and_fruit_round_after_each_modifier() {
    // JP16.1.0 00710fe8 / 00713fec。魔女・使徒・超生命体・超獣・超賢者・敵列110。
    for (ally, enemy, combo, rate, outgoing, incoming) in [
        (53, 48, 22, 0, 505, 100),
        (53, 48, 22, 100, 1010, 80),
        (77, 71, 23, 0, 505, 201),
        (77, 71, 23, 100, 1010, 160),
        (97, 94, 0, 0, 161, 704),
        (105, 101, 0, 0, 252, 604),
        (111, 104, 0, 0, 121, 503),
        (0, 110, 25, 1500, 151, 671),
    ] {
        let b = controlled(24, &[], None, |c, u, e| {
            if ally > 0 {
                u.definition.cells[ally] = 1;
            }
            e.definition.cells[enemy] = 1;
            c.environment.combos[combo] = rate;
        });
        let (_, dealt, received) = hit(b, 0);
        assert_eq!(
            (dealt, received),
            (outgoing, incoming),
            "ally={ally}, enemy={enemy}, combo={combo}, rate={rate}"
        );
    }
    let b = controlled(
        24,
        &[23, 29, 30],
        Some([15, 50, 15, 0, 0, 0, 0, 0]),
        |c, _, _| {
            c.environment.treasures[12] = 300;
            c.hit.fruit_rates[12] = 300;
            c.environment.combos[14..=16].copy_from_slice(&[10, 20, 30]);
        },
    );
    // 101→196→215→967→1160。1007→402→361→306→61→42→35。
    assert_eq!(hit(b, 0), (3312024911, 1160, 35));
}
