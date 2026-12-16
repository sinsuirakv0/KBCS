// JP 16.1.0：説明と解放の優先順、表示フレーム、段切替と入力の競合を検査する。
use super::*;
use battle_screen::{Input, State};

fn event(phase: i32, (x, y): (i32, i32), direct: bool) -> Input {
    Input {
        ticks: i32::from(!direct),
        control: if direct { 11 } else { 0 },
        phase,
        x,
        y,
    }
}

fn step(c: &Config, state: State, input: Input) -> State {
    battle_screen::frame(&battle_screen::Request {
        config: c.screen.clone(),
        state,
        input,
    })
    .unwrap()
    .state
}

#[test]
fn common_item_edge_uses_different_priorities_for_description_and_activation() {
    // 00a4c458, 009e12a4: 四辺を含む。00702fd4: 説明は後勝ち、解放は0→3→5の先勝ち。
    let mut c = config();
    let (mut tested, mut wrong) = (0, 0);
    for w in [960, 961, 1280, 3840] {
        c.screen.viewport_width = w;
        for mask in 0..64 {
            c.screen.items = mask;
            let ids: Vec<i32> = (0..6).filter(|i| mask & (1 << i) != 0).collect();
            let left = w - 88 * ids.len() as i32;
            for edge in 0..=ids.len() as i32 {
                for dx in -1..=1 {
                    for y in [42, 43, 87, 131, 132] {
                        let x = left + 88 * edge + dx;
                        let mut hits = ids.iter().enumerate().filter_map(|(pos, &id)| {
                            let start = left + 88 * pos as i32;
                            ((43..=131).contains(&y) && (start..=start + 88).contains(&x))
                                .then_some(id)
                        });
                        let description = hits.clone().next_back().unwrap_or(-1);
                        let action = hits
                            .find(|id| matches!(id, 0 | 3 | 5))
                            .map_or(-1, |id| 200 + id);
                        let held = step(&c, c.state.clone(), event(1, (x, y), false));
                        assert_eq!(held.description_item, description);
                        for direct in [false, true] {
                            let released = step(&c, held.clone(), event(2, (x, y), direct));
                            tested += 1;
                            wrong += i32::from(released.pending_control != action);
                        }
                    }
                }
            }
        }
    }
    assert_eq!(wrong, 0, "解放の不一致 {wrong}/{tested}");
}

#[test]
fn item_hold_blocks_other_controls_until_lift_but_not_a_new_tap() {
    let mut c = config();
    c.screen.items = 63;
    c.screen.present.fill(1);
    c.state.money = 200000;
    let (mut tested, mut wrong) = (0, 0);
    for rows in [1, 2] {
        c.state.rows = rows;
        for id in 0..6 {
            for direct in [false, true] {
                let held = step(&c, c.state.clone(), event(1, (476 + 88 * id, 90), direct));
                for delay in [0, 1, 3, 5, 19] {
                    let moved = if delay == 0 {
                        held.clone()
                    } else {
                        step(
                            &c,
                            held.clone(),
                            Input {
                                ticks: delay,
                                ..event(4, (502, 253), false)
                            },
                        )
                    };
                    for point in [(200, 575), (30, 575), (913, 575), (35, 35)] {
                        let end = step(&c, moved.clone(), event(2, point, direct));
                        tested += 1;
                        wrong += i32::from(
                            end.guard != 0
                                || end.request_cannon != 0
                                || end.worker != 0
                                || end.page_frame != 0,
                        );
                    }
                    for (x, ctrl) in [(476, 200), (740, 203), (916, 205)] {
                        let end = step(&c, moved.clone(), event(2, (x, 92), direct));
                        tested += 1;
                        wrong += i32::from(end.pending_control != ctrl);
                    }
                }
            }
        }
    }
    assert_eq!(wrong, 0, "アイテム移動の不一致 {wrong}/{tested}");
    let pressed = step(&c, c.state.clone(), event(1, (476, 90), false));
    let end = step(&c, pressed, event(2, (500, 300), false));
    let tap = step(&c, end, event(1, (200, 575), true));
    assert_eq!(step(&c, tap, event(2, (200, 575), true)).pending_control, 5);
}

#[test]
fn changing_slots_does_not_restart_the_long_press_clock() {
    let mut c = config();
    c.screen.present.fill(1);
    for dwell in [12, 13, 14, 15, 16] {
        let held = step(
            &c,
            c.state.clone(),
            Input {
                ticks: 1 + dwell,
                ..event(1, (201, 490), false)
            },
        );
        for point in [(330, 490), (331, 580)] {
            for direct in [false, true] {
                let moved = step(&c, held.clone(), event(4, point, false));
                let end = step(&c, moved.clone(), event(2, point, direct));
                assert_eq!(
                    (moved.hold_frames, end.guard),
                    (dwell, i32::from(dwell < 14))
                );
                let one_more = step(
                    &c,
                    moved,
                    Input {
                        ticks: 1,
                        ..Default::default()
                    },
                );
                assert_eq!(one_more.hold_frames, dwell + 1);
                let end = step(&c, one_more, event(2, point, direct));
                assert_eq!(end.guard, i32::from(dwell + 1 < 14));
            }
        }
    }
}

#[test]
fn cancel_does_not_turn_into_a_swipe_and_a_fresh_tap_has_its_own_clock() {
    let mut c = config();
    c.state.rows = 1;
    c.screen.present.fill(1);
    let held = step(&c, c.state.clone(), event(1, (200, 580), false));
    let cancelled = step(&c, held, event(3, (200, 528), false));
    assert_eq!(
        (
            cancelled.guard,
            cancelled.page_frame,
            cancelled.pointer_down
        ),
        (0, 0, 0)
    );
    let held = step(
        &c,
        c.state.clone(),
        Input {
            ticks: 15,
            ..event(1, (200, 580), false)
        },
    );
    let end = step(&c, held, event(2, (200, 580), true));
    assert_eq!((end.guard, end.hold_wait), (0, 3));
    let tap = step(&c, end, event(1, (200, 580), true));
    assert_eq!(step(&c, tap, event(2, (200, 580), true)).pending_control, 0);
}

#[test]
fn automatic_row_switch_reserves_slots_only() {
    let mut c = config();
    c.screen.present[5] = 1;
    c.screen.items = 41;
    c.state.items_on = 8;
    c.state.worker = 7;
    c.screen.speed = 3;
    let mut p = profile(&[0; 119], 0, 2);
    p.definition.cells[110] = -1;
    p.deployment_slot = 5;
    let (mut tested, mut wrong) = (0, 0);
    for rows in [1, 2] {
        c.state.rows = rows;
        for speed in [0, 2] {
            c.state.speed_mode = speed;
            c.state.items_on = if speed == 0 { 8 } else { 9 };
            for direct in [false, true] {
                for (point, expected, cannon) in [
                    ((40, 40), 100, 0),
                    ((755, 80), 200, 0),
                    ((838, 80), 203, 0),
                    ((924, 80), 205, 0),
                    ((910, 570), -1, 1),
                    ((200, 570), -1, 0),
                ] {
                    let mut b = Battle::new(&c, std::slice::from_ref(&p), &[]).unwrap();
                    b.advance(&event(1, point, true)).unwrap();
                    if direct {
                        tick(&mut b, 1);
                    }
                    let s = b.advance(&event(2, point, direct)).unwrap().state;
                    assert_eq!(s.page_frame, 1);
                    tested += 1;
                    wrong += i32::from((s.pending_control, s.request_cannon) != (expected, cannon));
                }
            }
        }
    }
    assert_eq!(wrong, 0, "自動切替の不一致 {wrong}/{tested}");
}

#[test]
fn moving_a_held_pointer_never_spends_money_or_draws_rng_for_a_deployment() {
    let mut c = config();
    c.screen.present[..2].fill(1);
    c.screen.items = 1;
    c.state.money = 7500;
    c.screen.fixed_money = 7500;
    let squad = [0, 1].map(|i| {
        let mut p = profile(&[0; 119], 0, 2 + i);
        p.definition.cells[110] = -1;
        p.deployment_slot = i;
        p.cost = 7500;
        p
    });
    for initial in [(200, 490), (920, 90)] {
        for input in [
            event(2, (330, 490), false),
            event(2, (330, 490), true),
            Input {
                ticks: 0,
                ..event(2, (330, 490), false)
            },
        ] {
            for instant in [0, 4] {
                let mut b = Battle::new(&c, &squad, &[]).unwrap();
                b.cheats(instant).unwrap();
                let seed = b.production().unwrap().1;
                b.advance(&Input {
                    ticks: 15,
                    ..event(1, initial, false)
                })
                .unwrap();
                b.advance(&event(4, (330, 490), false)).unwrap();
                b.advance(&input).unwrap();
                let end = b
                    .advance(&Input {
                        ticks: 6,
                        ..Default::default()
                    })
                    .unwrap()
                    .state;
                let (deployed, new_seed) = b.production().unwrap();
                assert_eq!((deployed.total, new_seed, end.money), (0, seed, 7500));
            }
        }
    }
}

#[test]
fn upgrade_works_during_an_automatic_row_switch() {
    let mut c = config();
    c.state.rows = 1;
    c.screen.present[5] = 1;
    c.screen.items = 8;
    c.state.items_on = 8;
    c.state.money = 10000;
    c.screen.fixed_money = 10000;
    let mut p = profile(&[0; 119], 0, 2);
    p.definition.cells[110] = -1;
    p.deployment_slot = 5;
    let mut b = Battle::new(&c, &[p], &[]).unwrap();
    b.advance(&event(1, (30, 580), true)).unwrap();
    let s = b.advance(&event(2, (30, 580), false)).unwrap().state;
    assert_eq!((s.page_frame, s.worker, s.money), (1, 1, 6000));
}

#[test]
fn an_unavailable_computer_cannot_reactivate_from_a_pending_button() {
    let mut c = config();
    c.state.pending_control = 203;
    c.state.guard = 5;
    let s = step(
        &c,
        c.state.clone(),
        Input {
            ticks: 1,
            ..Default::default()
        },
    );
    assert_eq!((s.guard, s.items_on, s.pending_control), (0, 0, -1));
    step(&c, s, Input::default());
}
