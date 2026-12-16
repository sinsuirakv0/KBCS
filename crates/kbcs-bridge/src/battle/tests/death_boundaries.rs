// JP16.1.0。寿命と自爆は合成データで組み、実ステージの組合せとは区別する。
use super::*;
fn spawn(seed: u32, enemy_life: i32, rate: i32, ally_life: i32, displace: bool) -> Battle {
    let mut c = config();
    c.seed = seed;
    c.screen.present[0] = 1;
    c.hit.effects.scenario_level = 1;
    c.hit.effects.target_count = 1;
    c.hit.parameters = [20, 2500, 1200, 600, 500];
    c.clock.encoded = [30; 4];
    c.clock.plain = [30; 4];
    c.death_surge_time = 21;
    c.death_surge_motion = [74; 2];
    let mut raw = [0; 119];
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
        (57, ally_life),
        (63, 1),
        (66, -1),
        (110, -1),
    ] {
        raw[i] = v;
    }
    if displace {
        raw[24] = 100;
    }
    let mut p = profile(&raw, 0, 2);
    if ally_life > 0 {
        c.rules.production_periods = [1; 6];
        p.spawn.form = 2;
        let orb = Orb {
            effect: 5,
            mask: 0,
            values: [20, 0, 0, 0],
        };
        p.orbs[0] = orb;
        p.orb_count = 1;
        equipment(&[orb], &[4], &mut p.definition).unwrap();
    }
    let mut enemy = [0; 113];
    for (k, v) in [
        (0, 100000),
        (1, 1),
        (3, 503),
        (4, 300),
        (5, 300),
        (10, 1),
        (11, 1),
        (12, 2),
        (50, -1),
        (51, enemy_life),
        (53, -1),
        (59, 1),
        (89, rate),
        (92, 1),
    ] {
        enemy[k] = v;
    }
    if displace {
        enemy[50] = 1;
        enemy[52] = 2;
    }
    let profiles = [p, profile(&enemy, 1, 37)];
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
    if displace {
        let x = b.actors().unwrap().0[0][1].words[3];
        edit(&mut b, 1, 1, |w| w[3] = x - 100);
    }
    b
}
fn next(mut seed: u32) -> u32 {
    seed ^= seed << 13;
    seed ^= seed >> 17;
    seed ^= seed << 15;
    seed
}
fn advance(b: &mut Battle, frames: i32) {
    for _ in 0..frames {
        tick(b, 1);
    }
}
fn queued(b: &Battle) -> usize {
    b.sounds().unwrap().iter().filter(|x| x.id == 143).count()
}

#[test]
fn lifetime_expiry_consumes_only_the_required_roll() {
    for (seed, rate) in [(1572, 0), (1572, 50), (1, 50), (1572, 100)] {
        let mut b = spawn(seed, 16, rate, -1, false);
        let initial = b.production().unwrap().1;
        advance(&mut b, 9);
        assert_eq!(b.actors().unwrap().0[1][1].words[117], 1);
        assert_eq!(b.production().unwrap().1, initial);
        let expected = if rate == 0 { initial } else { next(initial) };
        let hit = expected % 100 < rate as u32;
        tick(&mut b, 1);
        let w = b.actors().unwrap().0[1][1].words;
        assert_eq!(
            (w[1], w[117], queued(&b), b.production().unwrap().1),
            (if hit { 21 } else { 4 }, 0, usize::from(hit), expected),
            "seed={seed} rate={rate}"
        );
        tick(&mut b, 1);
        assert_eq!(b.production().unwrap().1, expected);
    }
}
#[test]
fn simultaneous_lifetime_expiry_draws_ally_first() {
    // 味方は生産に5Fかかるため、敵16と味方11の寿命を同じFに合わせる。
    let mut b = spawn(1572, 16, 50, 11, false);
    advance(&mut b, 9);
    let a = b.actors().unwrap().0;
    assert_eq!((a[0][1].words[117], a[1][1].words[117]), (1, 1));
    let first = next(b.production().unwrap().1);
    let second = next(first);
    assert_eq!((first % 100, second % 100), (73, 1));
    tick(&mut b, 1);
    let a = b.actors().unwrap().0;
    assert_eq!(
        (
            a[0][1].words[1],
            a[1][1].words[1],
            queued(&b),
            b.production().unwrap().1
        ),
        (21, 21, 2, second)
    );
}

#[test]
fn last_attack_followed_by_push_uses_battle_seed() {
    for rate in [0, 50, 100] {
        let mut b = spawn(1572, -1, rate, -1, true);
        advance(&mut b, 6);
        // 攻撃回数を使い切り、攻撃モーション中に味方がふっとばす。
        let w = b.actors().unwrap().0[1][1].words;
        assert_eq!((w[1], w[8], w[115], w[118]), (6, 99897, 0, 2));
        let seed = b.production().unwrap().1;
        advance(&mut b, 11);
        assert_eq!(b.actors().unwrap().0[1][1].words[1], 6);
        assert_eq!(b.production().unwrap().1, seed);
        let expected = if rate == 0 { seed } else { next(seed) };
        assert_eq!(next(seed) % 100, 91);
        tick(&mut b, 1);
        let hit = rate == 100;
        assert_eq!(
            (
                b.actors().unwrap().0[1][1].words[1],
                queued(&b),
                b.production().unwrap().1
            ),
            (if hit { 21 } else { 4 }, usize::from(hit), expected),
            "rate={rate}"
        );
    }
}

#[test]
fn released_death_surge_slot_keeps_its_action() {
    for (side, mut b, release) in [
        (0, spawn(1572, -1, 0, 16, false), 90),
        (1, spawn(1572, 16, 100, -1, false), 85),
    ] {
        advance(&mut b, release - 1);
        let w = b.actors().unwrap().0[side][1].words;
        assert_ne!(w[0], 0);
        assert_eq!(w[1], 21);
        let seed = b.production().unwrap().1;
        tick(&mut b, 1);
        let w = b.actors().unwrap().0[side][1].words;
        assert_eq!((w[0], w[1], w[27], w[28], w[29]), (0, 21, 0, 0, 0));
        assert_eq!(b.production().unwrap().1, seed);
    }
}
