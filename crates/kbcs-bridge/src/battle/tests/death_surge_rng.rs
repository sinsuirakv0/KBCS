// JP16.1.0。出撃した個体が通常攻撃で倒れ、KB終了時に死亡行動へ入るまでを確認する。
use super::*;

fn spawn(seed: u32, chances: &[i32], ally_orb: bool) -> Battle {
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
        (0, if ally_orb { 100 } else { 100000 }),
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
        (110, -1),
    ] {
        raw[i] = v;
    }
    let mut ally = profile(&raw, 0, 2);
    if ally_orb {
        // 30209相当。1体目から有効にし、発動率とダメージ倍率（20×5）は生成処理で決める。
        c.rules.production_periods = [1; 6];
        ally.spawn.form = 2;
        let orb = Orb {
            effect: 5,
            mask: 0,
            values: [20, 0, 0, 0],
        };
        ally.orbs[0] = orb;
        ally.orb_count = 1;
        equipment(&[orb], &[4], &mut ally.definition).unwrap();
    }
    let mut profiles = vec![ally];
    let mut rows = vec![];
    for (i, &chance) in chances.iter().enumerate() {
        let mut enemy = [0; 113];
        for (k, v) in [
            (0, if ally_orb { 100000 } else { 100 }),
            (1, 1),
            (3, 503),
            (4, 300),
            (5, if ally_orb { 300 } else { 0 }),
            (10, 1),
            (11, 1),
            (12, 6),
            (50, -1),
            (51, -1),
            (53, -1),
            (59, 1),
            (89, chance),
            (92, 1),
        ] {
            enemy[k] = v;
        }
        let id = 37 + i as i32;
        profiles.push(profile(&enemy, 1, id));
        rows.push(stage::Row([
            id, 1, 0, 1000, 1000, 100, 0, 0, 0, 100, 0, 100, 0, 0,
        ]));
    }
    let mut b = Battle::new(&c, &profiles, &rows).unwrap();
    b.advance(&battle_screen::Input {
        control: 1000,
        ticks: 6,
        ..Default::default()
    })
    .unwrap();
    let x = b.actors().unwrap().0[0][1].words[3];
    for i in 1..=chances.len() {
        edit(&mut b, 1, i, |w| w[3] = x - 100);
    }
    b
}
fn next(mut seed: u32) -> u32 {
    seed ^= seed << 13;
    seed ^= seed >> 17;
    seed ^= seed << 15;
    seed
}

// 基準は配置直後を0Fとする。6Fで致死→24FのKB終了。途中に乱数を伴う別行動は入れない。
fn resolve(seed: u32, chances: &[i32], orb: bool, expected_rolls: &[u32]) {
    let mut b = spawn(seed, chances, orb);
    let side = usize::from(!orb);
    let n = chances.len();
    for _ in 1..=29 {
        tick(&mut b, 1);
    }
    let mut expected_seed = b.production().unwrap().1;
    let mut results = vec![];
    let mut rolls = vec![];
    // このステージは末尾行を先に生成。判定は生成された枠順で行う。
    for (slot, &rate) in (1..=n).zip(chances.iter().rev()) {
        let w = b.actors().unwrap().0[side][slot].words;
        let rate = if orb { 100 } else { rate };
        assert_eq!((w[1], w[2], w[8], w[186]), (3, 23, 0, rate));
        let mut triggered = false;
        if rate != 0 {
            expected_seed = next(expected_seed);
            rolls.push(expected_seed % 100);
            triggered = expected_seed % 100 < rate as u32;
        }
        results.push(if triggered { 21 } else { 4 });
    }
    assert_eq!(rolls, expected_rolls);
    let count = results.iter().filter(|&&v| v == 21).count();
    tick(&mut b, 1);
    let after: Vec<_> = (1..=n)
        .map(|slot| b.actors().unwrap().0[side][slot].words[1])
        .collect();
    let sounds = b.sounds().unwrap().iter().filter(|v| v.id == 143).count();
    assert_eq!(
        (after, sounds, b.production().unwrap().1),
        (results, count, expected_seed),
        "seed={seed}, rates={chances:?}, orb={orb}"
    );
    tick(&mut b, 1);
    assert_eq!(b.production().unwrap().1, expected_seed);
    assert!(!b.sounds().unwrap().iter().any(|s| s.id == 143));
    for _ in 32..=51 {
        tick(&mut b, 1);
    }
    // 設定値21に到達した次の更新で発生。デス烈波玉の効果は小烈波。
    let surges = |b: &mut Battle| {
        b.visuals()
            .unwrap()
            .iter()
            .filter(|v| v.side == side as i32 && v.kind == if orb { 3 } else { 2 })
            .count()
    };
    assert_eq!(surges(&mut b), 0);
    tick(&mut b, 1);
    assert_eq!(surges(&mut b), count);
}
#[test]
fn enemy_half_chance_is_strict() {
    resolve(11, &[50], false, &[50]);
    resolve(147, &[50], false, &[49]);
    resolve(15, &[50], false, &[0]);
    resolve(17, &[50], false, &[99]);
}
#[test]
fn guaranteed_enemy_draws_but_absent_does_not() {
    resolve(1572, &[0], false, &[]);
    resolve(1572, &[100], false, &[41]);
}
#[test]
fn simultaneous_enemies_draw_in_slot_order() {
    resolve(2457, &[100, 50], false, &[55, 65]);
    resolve(908, &[50, 50], false, &[30, 70]);
    resolve(16312, &[50, 50], false, &[70, 30]);
    resolve(2457, &[50, 0], false, &[55]);
}
#[test]
fn ally_orb_draws_even_when_guaranteed() {
    resolve(1572, &[0], true, &[22]);
    resolve(17, &[0], true, &[99]);
}
