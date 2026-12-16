// JP16.1.0。アプリの出撃・行動・被弾・保護・結果処理を一緒に進める。
use super::*;

fn striker(attack: i32) -> Profile {
    let mut raw = [0; 119];
    for (i, v) in [
        (0, 10000),
        (1, 1),
        (3, attack),
        (4, 100),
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
        raw[i] = v;
    }
    profile(&raw, 0, 2)
}
fn send_unit(battle: &mut Battle) {
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ticks: 1,
            ..Default::default()
        })
        .unwrap();
    tick(battle, 5);
}
fn siege(special: bool, guard: bool, attack: i32, blast: bool) -> Battle {
    let mut c = config();
    c.environment.stage_width = 16000;
    c.screen.present[0] = 1;
    c.castle_hp[1] = 100;
    c.guard_enabled = i32::from(guard);
    c.boss_frames = 33;
    c.hit.effects.notifications = 1;
    c.rules.bonus[12] = 1234;
    c.areas.explosion_frames = [1, 1, 1, 2];
    c.areas.explosion_widths = [30000, 500, 400];
    c.areas.explosion_damage = [100, 50, 25];
    let mut unit = striker(attack);
    if blast {
        unit.definition.cells[113] = 100;
    }
    let mut enemy = [0; 113];
    enemy[0] = 100;
    enemy[1] = 1;
    enemy[53] = -1;
    let mut profiles = vec![unit, profile(&enemy, 1, 3)];
    let mut rows = vec![];
    if guard {
        rows.push(stage::Row([
            3, 1, 100, 10, 10, 100, 0, 0, 1, 100, 0, 100, 0, 0,
        ]));
    }
    if special {
        c.environment.special_castle = 2;
        c.environment.castle_slot = 1;
        profiles.push(profile(&enemy, 1, 2));
        rows.push(stage::Row([2, 1, 0, 1, 1, 0, 0, 0, 0, 100, 0, 100, 0, 0]));
    }
    let mut battle = Battle::new(&c, &profiles, &rows).unwrap();
    send_unit(&mut battle);
    battle
}

#[test]
fn enemy_castle_clocks_use_only_visible_castle() {
    for special in [false, true] {
        for guard in [true, false] {
            let mut battle = siege(special, guard, 5, false);
            for f in 0..=5 {
                let actors = battle.actors().unwrap().0;
                let castle = &actors[1][0].words;
                let body = &actors[1][1].words;
                let count = if guard { 0 } else { (4 - f).max(0) };
                let expected = if special {
                    (0, 0, count)
                } else {
                    (i32::from(count > 0), count, 0)
                };
                let w = if special { body } else { castle };
                assert_eq!(w[8], if guard { 100 } else { 95 });
                assert_eq!(
                    (castle[1], castle[2], body[195]),
                    expected,
                    "special={special}, guard={guard}, f={f}"
                );
                tick(&mut battle, 1);
            }
        }
    }
}

#[test]
fn player_castle_clock_counts_from_hit() {
    let raw: Vec<i32> = serde_json::from_value(fixture()["breakerEnemy"].clone()).unwrap();
    let mut battle = Battle::new(
        &config(),
        &[profile(&raw, 1, 37)],
        &[stage::Row([
            37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
        ])],
    )
    .unwrap();
    tick(&mut battle, 1);
    edit(&mut battle, 1, 1, |w| w[3] = 16800);
    for _ in 0..120 {
        tick(&mut battle, 1);
        if battle.actors().unwrap().0[0][0].words[8] < 1000000 {
            break;
        }
    }
    let mut w = battle.actors().unwrap().0[0][0].words;
    assert!(w[8] < 1000000);
    for count in [4, 3, 2, 1, 0] {
        assert_eq!((w[1], w[2]), (i32::from(count > 0), count));
        tick(&mut battle, 1);
        w = battle.actors().unwrap().0[0][0].words;
    }
}

#[test]
fn enemy_castle_smoke_advances_two_draws_after_victory() {
    let mut battle = Battle::new(&config(), &[], &[]).unwrap();
    edit(&mut battle, 1, 0, |w| w[8] = 0);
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
    for frame in 1..=6 {
        tick(&mut battle, 1);
        let draws = battle.hit_draw(&layout, &cuts, 1).unwrap();
        let h = draws
            .iter()
            .map(|d| (d.points[0] as i32, d.points[1] as i32, d.cut[0]))
            .collect::<Vec<_>>();
        // 00719860..0071991c。城X=3200、倍率100、オフセット0。1Fで2抽選、6Fで最初の枠を再利用。
        if frame == 1 {
            assert_eq!(h, [(265, 85, 8)]);
        }
        if frame == 6 {
            assert_eq!(
                h,
                [
                    (203, 346, 9),
                    (304, 142, 9),
                    (202, 249, 10),
                    (302, 110, 8),
                    (278, 119, 8)
                ]
            );
        }
        assert_eq!(
            battle.production().unwrap().1,
            [
                588929103, 3061126042, 2278246501, 2978874964, 1356993030, 2630914406
            ][frame - 1]
        );
        assert_eq!(battle.outcome().unwrap().mode, 1);
        assert_eq!(battle.actors().unwrap().0[1][0].words[1], 2);
        assert_eq!(draws.len(), frame.min(5));
    }
}

#[test]
fn blast_bonus_requires_a_hit_stamp() {
    for guard in [false, true] {
        let mut b = siege(true, guard, 5, true);
        let w = b.actors().unwrap().0[1][1].words;
        assert_eq!((w[8], w[162]), if guard { (100, 0) } else { (90, 1) });
        let score = if guard { 0 } else { 1234 };
        assert_eq!(b.outcome().unwrap().score, score);
        tick(&mut b, 1);
        assert_eq!(b.actors().unwrap().0[1][1].words[232], 0);
        assert_eq!(b.outcome().unwrap().score, score);
    }
}

#[test]
fn first_kill_bonus_survives_without_a_money_award() {
    for (dojo, notifications, fixed, expected) in [
        (0, 0, -1, 0),
        (1, 1, -1, 0),
        (1, 0, -1, 40),
        (0, 0, 0, 40),
        (1, 1, 0, 40),
    ] {
        let mut c = config();
        c.environment.stage_width = 16000;
        c.screen.present[0] = 1;
        c.screen.fixed_money = fixed;
        c.rules.score_type = dojo;
        c.rules.time_limit = 3000;
        c.hit.effects.notifications = notifications;
        c.clock.kill_threshold = 10;
        let mut raw = [0; 113];
        raw[0] = 10;
        raw[1] = 1;
        raw[53] = -1;
        let mut enemy = profile(&raw, 1, 37);
        enemy.money_base = 10000;
        c.rules.production_periods = [1; 6];
        let mut unit = striker(40);
        unit.spawn.form = 2;
        unit.definition.orb_enabled = 1;
        let orb = Orb {
            effect: 24,
            mask: 0,
            values: [40, 0, 0, 0],
        };
        equipment(&[orb], &[4], &mut unit.definition).unwrap();
        unit.orbs[0] = orb;
        unit.orb_count = 1;
        let mut b = Battle::new(
            &c,
            &[unit, enemy],
            &[stage::Row([
                37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
            ])],
        )
        .unwrap();
        send_unit(&mut b);
        assert_eq!(b.actors().unwrap().0[0][1].words[243], 40);
        for _ in 0..80 {
            tick(&mut b, 1);
            if b.actors().unwrap().0[0][1].words[241] > 0 {
                break;
            }
        }
        let actors = b.actors().unwrap().0;
        let w = actors[0][1].words;
        assert_eq!(b.outcome().unwrap().score, dojo * 100);
        assert_eq!(w[241], 1);
        assert_eq!(w[243], expected);
    }
}
