// JP16.1.0 007061d0..00706234。出撃から攻撃・防御・反射発生と反撃ダメージまでを通す。
// 個体は境界を再現するための合成入力。初期距離だけを出撃後に固定する。
use super::*;

#[derive(Clone, Copy, Default, Debug)]
struct Case {
    shield: i32,
    barrier: i32,
    immune: bool,
    breaker: bool,
    no_counter: bool,
    extra_hit: i32,
    mini_attack: i32,
    second_cycle: bool,
    recover: bool,
}

fn spawn(case: Case) -> Battle {
    let Case {
        shield,
        barrier,
        immune,
        breaker,
        no_counter,
        extra_hit: extra,
        mini_attack,
        second_cycle,
        ..
    } = case;
    let mut c = config();
    c.screen.present[0] = 1;
    c.hit.effects.scenario_level = 1;
    c.hit.effects.target_count = 1;
    c.hit.parameters = [20, 2500, 1200, 600, 500];
    c.areas.summon_sound_frame = 18;
    c.areas.summon_frame = 50;
    c.areas.summon_motion = [75; 2];
    c.clock.encoded = [30; 4];
    c.clock.plain = [30; 4];
    for (index, phase) in [
        0x2328, 0x2360, 0x2398, 0x2478, 0x24b0, 0x24e8, 0x2520, 0x2558,
    ]
    .into_iter()
    .enumerate()
    {
        c.effect_clocks[index] = [phase, 30, 30];
    }
    let mut ally = [0; 119];
    for (i, v) in [
        (0, 100000),
        (1, 1),
        (3, 103),
        (4, 300),
        (5, 300),
        (10, 1),
        (12, 1),
        (13, 6),
        (55, -1),
        (57, -1),
        (63, 1),
        (66, -1),
        (86, 100),
        (89, 1),
        (110, -1),
    ] {
        ally[i] = v;
    }
    if mini_attack > 0 {
        ally[3] = mini_attack;
        ally[108] = 1;
    }
    if second_cycle {
        ally[89] = 2;
    }
    if breaker {
        ally[70] = 100;
        ally[95] = 100;
    }
    let mut enemy = [0; 113];
    for (i, v) in [
        (0, 100000),
        (1, 1),
        (3, 503),
        (4, 300),
        (10, 1),
        (11, 1),
        (12, 6),
        (50, -1),
        (51, -1),
        (53, -1),
        (59, 1),
        (64, barrier),
        (85, i32::from(immune)),
        (87, shield),
        (103, i32::from(!no_counter)),
    ] {
        enemy[i] = v;
    }
    let mut profiles = vec![profile(&ally, 0, 2), profile(&enemy, 1, 37)];
    if extra > 0 {
        c.screen.present[1] = 1;
        ally[3] = 11;
        ally[86] = 0;
        ally[13] = extra;
        let mut unit = profile(&ally, 0, 3);
        unit.deployment_slot = 1;
        profiles.push(unit);
    }
    let rows = [stage::Row([
        37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
    ])];
    let mut b = Battle::new(&c, &profiles, &rows).unwrap();
    b.advance(&battle_screen::Input {
        control: 1000,
        ticks: 6,
        ..Default::default()
    })
    .unwrap();
    if extra > 0 {
        b.advance(&battle_screen::Input {
            control: 1001,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    }
    let x = b.actors().unwrap().0[0][1].words[3];
    edit(&mut b, 1, 1, |w| w[3] = x - 100);
    b
}

// 最初の接触から49F後に烈波、さらに15F後に味方のダメージを観測。
fn run(case: Case, expected: bool, hp_at_20: i32, shield_at_20: i32) -> u32 {
    let mut b = spawn(case);
    let mut sounds = vec![];
    let mut first = None;
    for frame in 1..=84 {
        if case.recover && frame == 60 {
            // 命中後に盾が復活しても、既に確定した待ちを取り消さない。
            edit(&mut b, 1, 1, |w| {
                w[184] = 1000;
                w[190] = 1000;
            });
        }
        tick(&mut b, 1);
        let enemy = b.actors().unwrap().0[1][1].words;
        if frame == 20 {
            assert_eq!((enemy[8], enemy[190]), (hp_at_20, shield_at_20), "{case:?}");
        }
        if frame == 40 && case.second_cycle {
            assert_eq!(enemy[8], 99897);
        }
        if b.sounds().unwrap().iter().any(|s| s.id == 159) {
            sounds.push(frame);
        }
        let visuals = b.visuals().unwrap();
        if frame == 20 || frame == 21 {
            let queued = visuals.iter().any(|v| v.side == 1 && v.kind == 9);
            assert_eq!(
                queued,
                !case.no_counter && (frame == 20 || expected),
                "{case:?}, frame={frame}"
            );
        }
        if visuals
            .iter()
            .any(|v| v.side == 1 && matches!(v.kind, 2 | 3))
        {
            first.get_or_insert(frame);
        }
    }
    assert_eq!(sounds, if expected { vec![38] } else { vec![] }, "{case:?}");
    assert_eq!(first, expected.then_some(69), "{case:?}");
    let damage = if !expected {
        0
    } else if case.mini_attack > 0 {
        100
    } else {
        503
    };
    assert_eq!(
        b.actors().unwrap().0[0][1].words[8],
        100000 - damage,
        "{case:?}"
    );
    b.production().unwrap().1
}

#[test]
fn absorbed_or_immune_drops_the_queue_without_rolling() {
    let plain = Case::default();
    for (case, hp, remaining) in [
        (
            Case {
                shield: 1000,
                ..plain
            },
            100000,
            794,
        ),
        (
            Case {
                shield: 206,
                ..plain
            },
            100000,
            0,
        ),
        (
            Case {
                shield: 205,
                ..plain
            },
            100000,
            0,
        ),
        (
            Case {
                barrier: 1000,
                ..plain
            },
            100000,
            0,
        ),
        (
            Case {
                immune: true,
                ..plain
            },
            99897,
            0,
        ),
    ] {
        let without = run(
            Case {
                no_counter: true,
                ..case
            },
            false,
            hp,
            remaining,
        );
        assert_eq!(run(case, false, hp, remaining), without, "{case:?}");
    }
}

#[test]
fn direct_damage_on_the_same_frame_counts_but_neighbors_do_not() {
    for extra_hit in [20, 19, 21] {
        run(
            Case {
                immune: true,
                extra_hit,
                ..Default::default()
            },
            extra_hit == 20,
            if extra_hit <= 20 { 99886 } else { 99897 },
            0,
        );
    }
}

#[test]
fn once_damage_passes_the_decision_is_final() {
    let plain = Case::default();
    for case in [
        plain,
        Case {
            shield: 1000,
            breaker: true,
            ..plain
        },
        Case {
            barrier: 1000,
            breaker: true,
            ..plain
        },
        Case {
            recover: true,
            ..plain
        },
    ] {
        run(case, true, 99794, 0);
    }
    run(
        Case {
            shield: 103,
            ..plain
        },
        true,
        99897,
        0,
    );
}

#[test]
fn absorbed_first_cycle_is_not_requeued() {
    run(
        Case {
            shield: 206,
            second_cycle: true,
            ..Default::default()
        },
        false,
        100000,
        0,
    );
}

#[test]
fn mini_surge_needs_positive_damage_after_rounding() {
    for mini_attack in [5, 4] {
        run(
            Case {
                mini_attack,
                ..Default::default()
            },
            mini_attack >= 5,
            100000 - mini_attack - mini_attack / 5,
            0,
        );
    }
}
