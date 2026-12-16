// JP 16.1.0 ARM64の命中入口を、既存の公開計算・戦闘側の両方から検査する。
// 実データの補正を暗黙に必要としないよう、以下の入力はすべて試験用に固定。
use kbcs_bridge::{
    HitInput,
    actor::{
        Clock, DirectHit, EffectContext, Environment, HitContext, HitState, Hits, Pool, SLOTS,
        SecondaryHit,
    },
    enemy_hit,
    random::Random,
};

struct HitCase {
    pool: Pool,
    owner: Hits,
    random: Random,
    context: HitContext,
    call: SecondaryHit,
}
impl HitCase {
    fn new(side: i32, target: i32) -> Self {
        let mut pool = Pool::default();
        for row in pool.records_mut() {
            for (slot, actor) in row[..2].iter_mut().enumerate() {
                let w = &mut actor.words;
                w[0] = if slot == 0 { 1 } else { 2 };
                w[7] = 10001;
                w[8] = w[7];
                w[11] = 1000;
                w[119] = 313;
                w[120] = 419;
                w[126] = -1;
                // 00a5382c → 00afd0e8: 非負だと対象不一致でも属性軽減が通る。
                w[214] = -1;
                w[240] = 42 + slot as i32;
            }
        }
        pool.records_mut()[0][1].words[16] = 1;
        pool.records_mut()[1][1].words[17] = 1;
        Self {
            pool,
            owner: Hits::new().unwrap(),
            random: Random::new(1572).unwrap(),
            context: HitContext {
                effects: EffectContext {
                    target_count: 1,
                    scenario_level: 1,
                    ..Default::default()
                },
                form: 2,
                parameters: [20, 2500, 1200, 600, 500],
                ..Default::default()
            },
            call: SecondaryHit {
                hit: DirectHit {
                    side,
                    slot: 1,
                    target,
                    hit: 0,
                    kind: 0,
                    parameter: 0,
                    rate: 100,
                    flags: [0; 12],
                },
                attack_type: 0,
            },
        }
    }
    fn apply(&mut self) -> i32 {
        let env = Environment {
            unit_modes: [1, 0],
            castle_slot: -1,
            ..Default::default()
        };
        let clock = Clock {
            encoded: [0; 4],
            plain: [0; 4],
            forms: [[0; SLOTS]; 2],
            kill_orb: [0; SLOTS],
            kill_threshold: 15,
        };
        let actors = self.pool.records_mut();
        let (applied, _) = self
            .owner
            .apply(
                HitState {
                    actors,
                    environment: &env,
                    clock: &clock,
                    rows: &[],
                    states: &[],
                    guard_enabled: false,
                    notice: &mut [0; 2],
                    random: &mut self.random,
                },
                &self.context,
                &self.call,
            )
            .unwrap();
        let hit = self.call.hit;
        assert!(applied, "{hit:?}");
        actors[1 - hit.side as usize][hit.target as usize].words[19]
    }
}

#[test]
fn incoming_castle_hit_keeps_stage_numbers_but_skips_foundation_and_decoration() {
    // 007147dc/e0/ec→00714c50: 被弾枠0は土台・装飾の両方を飛ばす。
    for (target, breaker, expected) in [(1, 0, 600), (1, 1, 600), (0, 0, 1000), (0, 1, 4000)] {
        let mut battle = HitCase::new(1, target);
        battle.call.attack_type = 1;
        battle.context.base_reductions[0] = 2500;
        battle.context.decoration_reductions[0] = 2000;
        battle.pool.records_mut()[1][1].words[59] = breaker;
        let pending = battle.apply();
        assert_eq!(pending, expected, "battle slot={target} breaker={breaker}");
        let hit = enemy_hit(&HitInput {
            attack: 1000,
            castle: i32::from(target == 0),
            castle_breaker: breaker,
            base_reduction: 2500,
            decoration_reduction: 2000,
            ..Default::default()
        })
        .unwrap();
        assert_eq!(
            hit.damage,
            i64::from(expected),
            "enemy_hit slot={target} breaker={breaker}"
        );
        let before = if target == 0 { hit.damage } else { 1000 };
        let base = if target == 0 { hit.damage } else { 750 };
        assert_eq!(&hit.stages[15..19], &[before, before, base, hit.damage]);
    }
}

#[test]
fn three_hits_use_signed_word_product_then_wide_multipliers() {
    // 007111f0 / 00714214 MUL W → 符号付 /100 (小烈波のみ /500)。
    // 小波動の追加の積は 00711250 / 00714274 SMULL X。最後の負値のみ0へ。
    for side in 0..=1 {
        for (hit, word) in [11, 119, 120].into_iter().enumerate() {
            for (kind, rate) in [(0, 100), (0, 37), (1, 233), (2, 233)] {
                for raw in [
                    i32::MIN,
                    -1,
                    0,
                    1,
                    99,
                    100,
                    101,
                    997,
                    21_474_836,
                    21_474_837,
                    i32::MAX,
                ] {
                    for enhanced in [false, true] {
                        let mut c = HitCase::new(side, 1);
                        let src = &mut c.pool.records_mut()[side as usize][1].words;
                        src[word] = raw;
                        c.call.hit.hit = hit as i32;
                        c.call.hit.kind = kind;
                        c.call.hit.rate = rate;
                        let product = raw.wrapping_mul(rate);
                        let mut expected = i64::from(product / if kind == 2 { 500 } else { 100 });
                        if kind == 1 {
                            // 境界で誤った32ビット積を区別できる率も含む。
                            c.context.parameters[0] = 337;
                            expected = expected * 337 / 100;
                        }
                        if enhanced {
                            src[8] = 1234;
                            src[71] = 50;
                            src[72] = 71;
                            src[75] = 71;
                            src[76] = 10;
                            src[79] = 37;
                            src[164] = 211;
                            c.call.hit.flags[0] = 1;
                            c.call.hit.flags[5] = 1;
                            expected = expected * 2 * 171 / 100 * 37 / 100 * 311 / 100;
                        }
                        let pending = c.apply();
                        let w = &c.pool.records()[1 - side as usize][1].words;
                        assert_eq!(
                            (pending, w[112], w[162]),
                            (expected.max(0) as i32, expected.max(0) as i32, 1),
                            "side={side}, hit={hit}, kind={kind}, rate={rate}, raw={raw}, enhanced={enhanced}"
                        );
                    }
                }
            }
        }
    }
}

#[test]
fn one_strike_breaches_barrier_but_shield_uses_accumulated_damage() {
    // 00afff08判定は「一撃がバリアを超えたか」。同Fの保留合計で判定しない。
    for (first, second, barrier, broken) in
        [(600, 600, 1000, 0), (1000, 0, 1000, 0), (1001, 0, 0, 1)]
    {
        let mut c = HitCase::new(0, 1);
        c.pool.records_mut()[1][1].words[130] = 1000;
        c.pool.records_mut()[0][1].words[11] = first;
        assert_eq!(c.apply(), first);
        if second > 0 {
            c.pool.records_mut()[0][1].words[11] = second;
            assert_eq!(c.apply(), first + second);
        }
        c.pool.protect(1, 1).unwrap();
        let w = &c.pool.records()[1][1].words;
        assert_eq!(
            (w[19], w[112], w[130], w[131]),
            (0, first + second, barrier, broken)
        );
    }
    for (first, second, shield, broken) in [(500, 499, 1, 0), (500, 500, 0, 1), (600, 600, 0, 1)] {
        let mut c = HitCase::new(0, 1);
        c.pool.records_mut()[1][1].words[184] = 1000;
        c.pool.records_mut()[1][1].words[190] = 1000;
        c.pool.records_mut()[0][1].words[11] = first;
        assert_eq!(c.apply(), first);
        c.pool.records_mut()[0][1].words[11] = second;
        assert_eq!(c.apply(), first + second);
        let result = c.pool.protect(1, 1).unwrap();
        let w = &c.pool.records()[1][1].words;
        assert_eq!(
            (result.shield_hit, w[19], w[112], w[190], w[191]),
            (1, 0, first + second, shield, broken)
        );
    }
}

#[test]
fn attack_orb_cannot_hide_word_overflow_in_single_hit_api() {
    // 00711588 MUL W → /100 → 007115a4 SXTW加算。戦闘では積が折り返す。
    // 非負入力専用の単体APIでは、他の32bit積と同様に範囲外を2で返す。
    for raw in [21_474_836, 21_474_837] {
        let mut c = HitCase::new(0, 1);
        c.context.raw_attack[0] = raw;
        c.context.targeted_orbs[0][0] = 100;
        let pending = c.apply();
        let hit = kbcs_bridge::unit_hit(&HitInput {
            attack: 1000,
            raw_attack: raw,
            attack_orb: 100,
            ..Default::default()
        });
        if raw == 21_474_836 {
            assert_eq!(pending, 21_475_836);
            assert_eq!(hit.unwrap().damage, i64::from(pending));
        } else {
            assert_eq!(pending, 0);
            assert!(matches!(hit, Err(2)));
        }
    }
}

#[test]
fn survive_roll_is_inclusive_and_also_consumed_on_nonlethal_or_spent_hits() {
    // 0046fe6c..80: seed=1572 の次は1139246662 (mod 100 = 62)。
    // 00706fb0..6ffc: 率が正ならHP・使用済みより前に抽選。通常の proc < rate とは別。
    let health = kbcs_bridge::actor::Health {
        deployment_slot: -1,
        cooldown: 0,
        preserve_enemy_castle: 0,
    };
    for side in 0..=1 {
        for (hp, rate, spent, expected_hp, expected_spent) in [
            (1000, 0, 0, 0, 0),
            (1000, 61, 0, 0, 0),
            (1000, 62, 0, 1, 1),
            (999, 62, 0, 1, 1),
            (1001, 100, 0, 1, 0),
            (1000, 100, 1, 0, 1),
            (1000, 100, 2, 0, 2),
        ] {
            let mut c = HitCase::new(1 - side, 1);
            let w = &mut c.pool.records_mut()[side as usize][1].words;
            w[7] = hp;
            w[8] = hp;
            w[73] = rate;
            w[77] = spent;
            // 直接攻撃は回避抽選を伴うため、ここだけ予約入口から開始。
            let mut input = kbcs_bridge::actor::Damage {
                side,
                slot: 1,
                amount: 1000,
                guard_enabled: false,
                notice: [0; 2],
            };
            c.pool
                .damage(&Environment::default(), &[], &[], &mut input)
                .unwrap();
            c.pool.protect(side, 1).unwrap();
            assert_eq!(c.random.state(), 1572);
            let before = c.pool.health(side, 1, &health, &mut c.random).unwrap();
            let w = &c.pool.records()[side as usize][1].words;
            assert_eq!(
                (before.previous_hp, w[8], w[77]),
                (hp, expected_hp, expected_spent)
            );
            assert_eq!(
                c.random.state(),
                if rate == 0 { 1572 } else { 1_139_246_662 }
            );
        }
    }
}

// 誘発フラグを確定した後の命中処理を検査する。反射・死亡の範囲選択は発生側の担当。
const SECONDARY: [(i32, i32, i32); 10] = [
    (1, 0, 100),
    (1, 1, 100),
    (2, 0, 100),
    (2, 2, 100),
    (2, 0, 30),
    (2, 2, 15),
    (2, 2, 70),
    (3, 0, 100),
    (3, 0, 70),
    (3, 0, 40),
];

#[test]
fn ally_secondary_scales_before_trait_then_adds_unscaled_attack_orb() {
    // 00710fe8: 本能玉の攻撃加算は率や属性で拡大・縮小しない。同じ段の素の攻撃を使う。
    for (kind, small, rate) in SECONDARY {
        for (lane, raw) in [43, 7, 16].into_iter().enumerate() {
            let mut c = HitCase::new(0, 1);
            c.call.attack_type = kind;
            c.call.hit.kind = small;
            c.call.hit.rate = rate;
            c.call.hit.hit = lane as i32;
            let u = &mut c.pool.records_mut()[0][1].words;
            u[48] = 1;
            c.context.raw_attack = [43, 7, 16];
            c.context.targeted_orbs[0][0] = 300;
            let attack = [1000, 313, 419][lane];
            let scaled = attack * rate / if small == 0 { 100 } else { 500 };
            let expected = scaled * 1500 / 1000 + 3 * raw;
            assert_eq!(
                c.apply(),
                expected,
                "type={kind} small={small} rate={rate} lane={lane}"
            );
        }
    }
}

#[test]
fn enemy_secondary_stacks_defenses_before_poison_and_nullifies_both() {
    // 00713fec: 対象軽減、耐性、防御玉、土台、波動・烈波装飾は別々に丸める。
    // 呪い中のめっぽう強いは無効。毒は属性倍率と波動・烈波装飾を経由しない。
    for (kind, small, rate) in SECONDARY {
        if kind == 2 && rate != 100 {
            continue;
        }
        for cursed in [false, true] {
            for immune in [false, true] {
                let mut c = HitCase::new(1, 1);
                c.call.attack_type = kind;
                c.call.hit.kind = small;
                c.call.hit.rate = rate;
                c.call.hit.flags[9] = 1;
                let e = &mut c.pool.records_mut()[1][1].words;
                e[11] = 10003;
                e[172] = 13;
                let u = &mut c.pool.records_mut()[0][1].words;
                u[48] = 1;
                u[150] = if cursed { 30 } else { 0 };
                u[151] = u[150];
                u[157] = 37;
                u[181] = 23;
                u[245] = 51;
                u[180] = 37;
                if immune {
                    u[[0, 86, 179, 227][kind as usize]] = 1;
                }
                c.context.targeted_orbs[1][0] = 12;
                c.context.base_reductions[0] = 1463;
                c.context.decoration_reductions = [1265, 421, 1368];
                let mut expected = 10003 * rate / if small == 0 { 100 } else { 500 };
                if !cursed {
                    expected = expected * 1500 / 3000;
                }
                let (resistance, deco) = match kind {
                    1 => (37, 1265),
                    2 => (23, 421),
                    _ => (51, 0),
                };
                expected = expected * (100 - resistance) / 100 * 88 / 100 * 8537 / 10000
                    * (10000 - deco)
                    / 10000;
                expected += 10001 * 13 / 100 * 63 / 100 * 8632 / 10000;
                if immune {
                    expected = 0;
                }
                assert_eq!(
                    c.apply(),
                    expected,
                    "type={kind} small={small} rate={rate} curse={cursed} immune={immune}"
                );
            }
        }
    }
}

#[test]
fn secondary_immunity_keeps_both_piercing_requests_but_no_hp_loss() {
    // 00710fe8 / 00713fec / 00afff08: 両貫通の印は付くが、無効化された本体ダメージは残さない。
    // 敵の貫通、味方の両防壁は命中入口の合成条件で、実在の編成とは限らない。
    for side in 0..=1 {
        for (kind, immune) in [(1, 86), (2, 179), (3, 227)] {
            let mut c = HitCase::new(side, 1);
            c.call.attack_type = kind;
            c.call.hit.flags[7] = 1;
            c.call.hit.flags[10] = 1;
            let other = 1 - side as usize;
            let w = &mut c.pool.records_mut()[other][1].words;
            w[immune] = 1;
            w[130] = 900;
            w[184] = 950;
            w[190] = 950;
            assert_eq!(c.apply(), 0);
            c.pool.protect(other as i32, 1).unwrap();
            let w = &c.pool.records()[other][1].words;
            assert_eq!(
                (w[19], w[112], w[130], w[131], w[190], w[191]),
                (0, 0, 0, 2, 0, 2)
            );
        }
    }
}
