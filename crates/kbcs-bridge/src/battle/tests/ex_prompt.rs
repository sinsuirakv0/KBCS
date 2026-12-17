// JP16.1.0 006091cc／008bbea0／008bce38／008bd3ac。勝敗だけを制御して所有戦闘を進める。
use super::*;

fn ended(win: bool, chance: i32) -> Battle {
    let mut b = Battle::new(&config(), &[], &[]).unwrap();
    let rules = RewardRules {
        ex: crate::transition::Input {
            chance,
            map_index: 72,
            ..Default::default()
        },
        ..Default::default()
    };
    b.reward_rules(&rules).unwrap();
    edit(&mut b, usize::from(win), 0, |w| w[8] = 0);
    for _ in 0..480 {
        tick(&mut b, 1);
        if b.ending().unwrap().phase == if win { 7 } else { 4 } {
            return b;
        }
    }
    panic!("result did not settle");
}

fn input(b: &mut Battle, phase: i32, x: i32, y: i32) {
    b.advance(&battle_screen::Input {
        control: 11,
        phase,
        x,
        y,
        ..Default::default()
    })
    .unwrap();
}

#[test]
fn only_selected_victory_opens_the_prompt() {
    let lost = ended(false, 100);
    assert_eq!(lost.ex().unwrap().consumed, 0);
    assert_eq!(lost.ex_prompt().unwrap().resolved_seed, 0);
    let ordinary = ended(true, 0);
    assert_eq!(ordinary.ex().unwrap().consumed, 1);
    assert_eq!(ordinary.ex().unwrap().source, 0);
    assert_eq!(ordinary.ex_prompt().unwrap().resolved_seed, 0);
    let b = ended(true, 100);
    let ex = b.ex().unwrap();
    assert_eq!((ex.source, ex.map_index, ex.stage), (1, 72, 0));
    assert_eq!(ex.bounds, [100, 1, 0]);
    // 選出直後と同じ更新に破壊城の煙が続く。直後の状態へ巻き戻さない。
    let mut smoke = crate::random::Random::new(b.ex_prompt().unwrap().resolved_seed).unwrap();
    smoke.bounded(241).unwrap();
    smoke.bounded(323).unwrap();
    assert_eq!(smoke.state(), b.production().unwrap().1);
}

#[test]
fn ex_buttons_and_guard_follow_the_display_clock() {
    for choice in [1, 2] {
        let mut b = ended(true, 100);
        let at_draw = b.ex_prompt().unwrap().resolved_seed;
        let selected = b.ex().unwrap();
        for scale in 0..=4 {
            let p = b.ex_prompt().unwrap();
            assert_eq!((p.phase, p.scale_frame), (0, scale));
            input(&mut b, 2, 346, 414);
            tick(&mut b, 1);
        }
        assert_eq!(
            b.ex_prompt().unwrap().buttons,
            [[262, 378, 168, 72], [530, 378, 168, 72]]
        );
        b.viewport(1422).unwrap();
        assert_eq!(
            b.ex_prompt().unwrap().buttons,
            [[493, 378, 168, 72], [761, 378, 168, 72]]
        );
        input(&mut b, 1, 577, 414);
        assert_eq!(b.ex_prompt().unwrap().pressed, 1);
        input(&mut b, 2, 711, 414);
        tick(&mut b, 6);
        assert_eq!(b.ex_prompt().unwrap().phase, 1);
        let x = if choice == 1 { 577 } else { 845 };
        input(&mut b, 2, x, 414);
        input(&mut b, 2, 1422 - x, 414);
        for wait in 1..=4 {
            tick(&mut b, 1);
            let p = b.ex_prompt().unwrap();
            assert_eq!((p.phase, p.choice, p.wait), (2, choice, wait));
        }
        tick(&mut b, 1);
        assert_eq!(b.ex_prompt().unwrap().phase, 3);
        for _ in 0..20 {
            tick(&mut b, 1);
            if b.ending().unwrap().action == 302 {
                break;
            }
        }
        assert_eq!(b.ex_prompt().unwrap().resolved_seed, at_draw);
        assert_eq!(b.ex().unwrap(), selected);
        assert_eq!(b.ending().unwrap().action == 302, choice == 1);
    }
}

#[test]
fn ex_button_includes_both_edges_and_rejects_one_unit_outside() {
    // JP16.1.0／16.1.1 008bce38→009e12a4。論理座標の右端・下端も範囲内。
    for width in [960, 1422] {
        for i in 0..2 {
            for (dx, dy, inside) in [
                (0, 0, true),
                (168, 36, true),
                (84, 72, true),
                (168, 72, true),
                (-1, 36, false),
                (169, 36, false),
                (84, -1, false),
                (84, 73, false),
            ] {
                let mut b = ended(true, 100);
                tick(&mut b, 5);
                b.viewport(width).unwrap();
                let [x, y, _, _] = b.ex_prompt().unwrap().buttons[i];
                let expected = if inside { i as i32 + 1 } else { 0 };
                input(&mut b, 1, x + dx, y + dy);
                assert_eq!(b.ex_prompt().unwrap().pressed, expected);
                input(&mut b, 2, x + dx, y + dy);
                tick(&mut b, 1);
                assert_eq!(b.ex_prompt().unwrap().choice, expected);
            }
        }
    }
}
