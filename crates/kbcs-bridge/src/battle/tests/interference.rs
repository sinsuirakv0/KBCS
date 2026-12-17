use super::*;

// 制御個体。所持値と現在HPは試験だけで制御し、索敵・抽選・命中は製品処理。
fn matchup(seed: u32, boosts: [Option<[i32; 4]>; 2]) -> Battle {
    let mut c = config();
    c.seed = seed;
    c.screen.present[0] = 1;
    c.hit.effects.scenario_level = 1;
    c.hit.effects.target_count = 1;
    let mut ally = [0; 119];
    for (i, v) in [
        (0, 10100),
        (1, 1),
        (3, 50),
        (5, 300),
        (10, 1),
        (12, 1),
        (13, 10),
        (55, -1),
        (57, -1),
        (63, 1),
        (66, -1),
        (110, -1),
    ] {
        ally[i] = v;
    }
    let mut enemy = [0; 113];
    for (i, v) in [
        (0, 10100),
        (1, 1),
        (3, 50),
        (5, 300),
        (10, 1),
        (11, 1),
        (12, 10),
        (50, -1),
        (51, -1),
        (53, -1),
        (59, 1),
    ] {
        enemy[i] = v;
    }
    let mut battle = Battle::new(
        &c,
        &[profile(&ally, 0, 2), profile(&enemy, 1, 37)],
        &[stage::Row([
            37, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
        ])],
    )
    .unwrap();
    for (profile, boost) in boosts.into_iter().enumerate() {
        if let Some(values) = boost {
            battle.interference(profile, values).unwrap();
        }
    }
    battle
        .advance(&battle_screen::Input {
            control: 1000,
            ticks: 6,
            ..Default::default()
        })
        .unwrap();
    assert_eq!(battle.actors().unwrap().0[0][1].words[0], 2);
    assert_eq!(battle.actors().unwrap().0[1][1].words[0], 37);
    battle
}

#[test]
fn enemy_interference_hit_clock_and_badge_do_not_cross_sides() {
    let mut b = matchup(1572, [None, Some([50, 3, 75, 15])]);
    for side in 0..2 {
        edit(&mut b, side, 1, |w| {
            w[7] = 101;
            w[8] = 51;
            w[52] = 25;
        });
    }
    // 僅差での閾値、回復、Clockの再開、所持しないときは非表示。
    for (hp, has_slow, expected) in [
        (51, true, None),
        (50, true, Some(1)),
        (49, true, Some(2)),
        (51, true, None),
        (50, false, None),
        (50, true, Some(3)),
    ] {
        edit(&mut b, 1, 1, |w| {
            w[8] = hp;
            w[52] = if has_slow { 25 } else { 0 };
        });
        tick(&mut b, 1);
        let badges = b
            .visuals()
            .unwrap()
            .iter()
            .filter(|v| [0x34c8, 0x3500].contains(&v.phase))
            .map(|v| (v.side, v.slot, v.frame))
            .collect::<Vec<_>>();
        assert_eq!(
            badges,
            expected
                .map(|frame| (1, 1, frame))
                .into_iter()
                .collect::<Vec<_>>()
        );
    }
}

fn first_hit(
    side: usize,
    seed: u32,
    boost: Option<[i32; 4]>,
    hp: i32,
    status: (usize, i32, usize, i32, usize),
    resist: Option<(usize, i32)>,
) -> (u32, i32, i32) {
    let mut boosts = [None; 2];
    boosts[side] = boost;
    let mut b = matchup(seed, boosts);
    let x = b.actors().unwrap().0[0][1].words[3];
    edit(&mut b, 1, 1, |w| {
        w[3] = x - 100;
    });
    let (chance_word, chance, frame_word, frames, _) = status;
    edit(&mut b, side, 1, |w| {
        w[1] = 0;
        w[2] = 0;
        w[7] = 101;
        w[8] = hp;
        w[11] = 30;
        w[chance_word] = chance;
        w[frame_word] = frames;
        // ワープ距離は固定、弱体の倍率は基礎60%。
        if chance_word == 135 {
            w[137] = 100;
            w[138] = 0;
        }
        if chance_word == 68 {
            w[70] = 60;
        }
    });
    edit(&mut b, 1 - side, 1, |w| {
        w[7] = 10000;
        w[8] = 10000;
        // 反対側に余計な命中や効果を出させない。
        w[3] = if side == 0 { x - 100 } else { x };
        w[11] = 0;
        w[12] = 0;
        if let Some((word, value)) = resist {
            w[word] = value;
        }
    });
    for _ in 0..60 {
        tick(&mut b, 1);
        let t = &b.actors().unwrap().0[1 - side][1].words;
        if t[8] < 10000 {
            return (b.production().unwrap().1, t[8], t[status.4]);
        }
    }
    panic!("control attack did not land for {side}/{seed}/{status:?}");
}

#[test]
fn interference_duration_matches_an_adjusted_base_for_five_effects_on_both_sides() {
    // ARM64 00712870 の適用直前に加算する5種。耐性部分も同じ基礎値と結果が一致する。
    for (kind, chance_word, frame_word, actual, resistance_word) in [
        (2, 50, 51, 61, 154),
        (3, 52, 53, 62, 155),
        (0, 68, 69, 75, 153),
        (31, 135, 136, 139, 158),
        (60, 147, 148, 150, 159),
    ] {
        for side in 0..2 {
            for resist in [None, Some((resistance_word, 40))] {
                let base = (chance_word, 100, frame_word, 50, actual);
                let raised = (chance_word, 100, frame_word, 65, actual);
                let plain = first_hit(side, 1572, None, 50, base, resist);
                let reference = first_hit(side, 1572, None, 50, raised, resist);
                assert!(
                    reference.2 > plain.2,
                    "{side}/{kind}/{resist:?}: {plain:?} {reference:?}"
                );
                assert_eq!(
                    first_hit(side, 1572, Some([50, kind, 0, 15]), 50, base, resist),
                    reference,
                    "threshold at exactly 50/{side}/{kind}/{resist:?}"
                );
                assert_eq!(
                    first_hit(side, 1572, Some([50, -1, 0, 15]), 50, base, resist),
                    reference,
                    "wildcard {side}/{kind}/{resist:?}"
                );
                assert_eq!(
                    first_hit(side, 1572, Some([50, kind, 0, 15]), 51, base, resist),
                    plain,
                    "too-high HP/{side}/{kind}/{resist:?}"
                );
                let other = if kind == 3 { 2 } else { 3 };
                assert_eq!(
                    first_hit(side, 1572, Some([50, other, 0, 15]), 50, base, resist),
                    plain,
                    "other target unchanged {side}/{kind}/{resist:?}"
                );
            }
        }
    }
}

#[test]
fn enemy_interference_uses_existing_rng_and_never_creates_a_missing_slow() {
    let mut changed = 0;
    for seed in 1..=16 {
        let main = (52, 25, 53, 50, 62);
        let adjusted = (52, 75, 53, 65, 62);
        let native = first_hit(1, seed, Some([50, 3, 50, 15]), 50, main, None);
        let ordinary = first_hit(1, seed, None, 50, main, None);
        assert_eq!(native, first_hit(1, seed, None, 50, adjusted, None));
        assert_eq!((ordinary.0, ordinary.1), (native.0, native.1));
        assert!(native.2 == 0 || native.2 == 65, "{native:?}");
        changed += usize::from(native.2 != ordinary.2);
        let absent = (52, 0, 53, 50, 62);
        let duration_zero = (52, 100, 53, 0, 62);
        for row in [absent, duration_zero] {
            assert_eq!(
                first_hit(1, seed, Some([50, 3, 75, 15]), 50, row, None),
                first_hit(1, seed, None, 50, row, None)
            );
        }
    }
    assert!(changed > 0);
}

#[test]
fn owned_enemy_interference_changes_replay_profile_digest() {
    let normal = matchup(1572, [None, None]).replay_checkpoint().unwrap();
    let a = matchup(1572, [None, Some([50, 3, 75, 15])])
        .replay_checkpoint()
        .unwrap();
    let same = matchup(1572, [None, Some([50, 3, 75, 15])])
        .replay_checkpoint()
        .unwrap();
    let b = matchup(1572, [None, Some([50, 3, 75, 16])])
        .replay_checkpoint()
        .unwrap();
    assert_eq!(a, same);
    assert_ne!(normal, a);
    assert_ne!(a, b);
}
