use super::*;

fn input(ticks: i32, control: i32) -> battle_screen::Input {
    battle_screen::Input { ticks, control, ..Default::default() }
}
fn draw(seed: &mut u32, bound: u32) -> i32 {
    *seed ^= *seed << 13;
    *seed ^= *seed >> 17;
    *seed ^= *seed << 15;
    (*seed % bound) as i32
}
fn advance(seed: &mut u32, count: usize) {
    for _ in 0..count { draw(seed, 1); }
}

#[test]
fn jp_classic_rng_is_battle_owned_after_each_eligible_outer_update() {
    for background in [33, 58] {
        for speed in 1..=3 {
            let mut cfg = config();
            cfg.environment.stage_width = 16000;
            cfg.screen.speed = 3;
            cfg.screen.items = 1;
            cfg.state.speed_mode = speed - 1;
            cfg.state.items_on = i32::from(speed > 1);
            let mut b = Battle::new(&cfg, &[], &[]).unwrap();
            let mut weather = [[0; 3]; 90];
            assert_eq!(b.shared_weather(&mut weather).unwrap(), None);
            assert_eq!(b.enable_outer_rng(-1), Err(1));
            b.enable_outer_rng(background).unwrap();
            assert_eq!(b.enable_outer_rng(background), Err(1));
            assert_eq!(b.shared_weather(&mut weather).unwrap(), Some(0));
            let mut seed = b.production().unwrap().1;
            b.replay_trace_mode(true).unwrap();
            for update in 1..=6 {
                b.advance(&input(1, 0)).unwrap();
                let trace = b.replay_trace().unwrap();
                assert_eq!(trace.len(), speed as usize + 1);
                assert_eq!(trace[0].seed, seed, "weather must not run before logic");
                assert_eq!(trace[0].frame, (update - 1) * speed + 1);
                let after_logic = trace[speed as usize - 1].seed;
                for (index, pixel) in weather.iter_mut().enumerate() {
                    pixel[0] = draw(&mut seed, 1600);
                    if index < 30 {
                        pixel[1] = 420 + draw(&mut seed, 90);
                        pixel[2] = 50;
                    } else {
                        pixel[1] = draw(&mut seed, 1420) - 780;
                        pixel[2] = 100 + draw(&mut seed, 100);
                    }
                }
                assert_eq!(trace[speed as usize].seed, seed);
                assert_ne!(after_logic, seed);
                let mut snapshot = [[0; 3]; 90];
                for _ in 0..3 {
                    assert_eq!(b.shared_weather(&mut snapshot).unwrap(), Some(90));
                    assert_eq!(snapshot, weather);
                }
                assert_eq!(b.production().unwrap().1, seed);
                b.advance(&input(0, 0)).unwrap();
                assert_eq!(b.shared_weather(&mut snapshot).unwrap(), Some(90));
                assert_eq!(snapshot, weather);
                assert_eq!(b.production().unwrap().1, seed);
                b.advance(&input(3, 2)).unwrap(); // paused outer updates
                assert_eq!(b.production().unwrap().1, seed);
                assert_eq!(b.shared_weather(&mut snapshot).unwrap(), Some(90));
                assert_eq!(snapshot, weather);
                b.advance(&input(0, 1)).unwrap(); // resume consumes nothing itself
            }
        }
    }
}

#[test]
fn boss_shake_consumes_nine_rolls_before_logic_and_pausing_discards_pending_request() {
    for speed in 1..=3 {
        for (flag, pause, observed_rolls) in [(1, false, 0), (2, true, 0), (2, false, 9)] {
            let mut cfg = config();
            cfg.boss_frames = 40;
            cfg.screen.speed = 3;
            cfg.screen.items = 1;
            cfg.state.speed_mode = speed - 1;
            cfg.state.items_on = i32::from(speed > 1);
            let mut b = Battle::new(&cfg, &[], &[]).unwrap();
            b.enable_outer_rng(0).unwrap();
            b.replay_trace_mode(true).unwrap();
            edit(&mut b, 1, 0, |w| { w[64] = flag; w[65] = 0; });
            let mut seed = b.production().unwrap().1;
            b.advance(&input(1, 0)).unwrap();
            assert_eq!(b.production().unwrap().1, seed, "request must not consume");
            if pause {
                b.advance(&input(0, 2)).unwrap();
                b.advance(&input(2, 0)).unwrap();
                b.advance(&input(0, 1)).unwrap();
                assert_eq!(b.production().unwrap().1, seed);
            }
            for n in 0..11 {
                let displacement = if n < observed_rolls {
                    let angle = draw(&mut seed, 360);
                    let distance = 15 + (2 - 15) * (n + 1) / 10;
                    let theta = f64::from(angle) * core::f64::consts::PI / 180.;
                    (theta.sin() as f32 * distance as f32) as i32
                } else { 0 };
                b.advance(&input(1, 0)).unwrap();
                for _ in 0..3 { assert_eq!(b.shake_y().unwrap(), displacement); }
                let trace = b.replay_trace().unwrap();
                assert_eq!(trace[0].seed, seed, "shake must precede even the first logical frame");
                assert_eq!(b.production().unwrap().1, seed);
            }
        }
    }
}

#[test]
fn god_discards_pending_boss_shake_and_owns_the_whole_display() {
    for background in [33, 58] {
        let mut cfg = config();
        cfg.environment.stage_width = 16000;
        cfg.boss_frames = 40;
        cfg.seed = 1572;
        cfg.state.intro = 24;
        let mut b = Battle::new(&cfg, &[], &[]).unwrap();
        b.enable_outer_rng(background).unwrap();
        b.god_configure(true, false, 15).unwrap();
        b.god_balance(120).unwrap();
        b.advance(&input(0, 400)).unwrap();
        b.advance(&input(3, 0)).unwrap();
        edit(&mut b, 1, 0, |w| { w[64] = 2; w[65] = 0; });
        b.advance(&input(1, 0)).unwrap();
        let before = b.replay_checkpoint().unwrap();
        let mut weather = [[0; 3]; 90];
        assert_eq!(b.shared_weather(&mut weather).unwrap(), Some(90));
        b.advance(&input(1, 0)).unwrap();
        let held = b.replay_checkpoint().unwrap();
        assert_eq!(held.seed, before.seed);
        assert_eq!(held.frame, before.frame);
        assert_eq!(b.god_view().unwrap().opening, 85);
        for _ in 0..384 { b.advance(&input(1, 0)).unwrap(); }
        let mut observed = [[0; 3]; 90];
        b.shared_weather(&mut observed).unwrap();
        assert_eq!(weather, observed);
        assert_eq!(b.replay_checkpoint().unwrap().seed, held.seed);
        b.advance(&input(1, 0)).unwrap();
        let mut seed = held.seed;
        assert_eq!(b.god_view().unwrap().caption, draw(&mut seed, 33));
        b.advance(&input(0, 405)).unwrap();
        b.advance(&input(5, 0)).unwrap();
        assert_eq!(b.god_view().unwrap().active, 0);
        assert_eq!(b.replay_checkpoint().unwrap().seed, seed);
        assert_eq!(b.replay_checkpoint().unwrap().frame, held.frame);
        b.shared_weather(&mut observed).unwrap();
        assert_eq!(weather, observed);
        b.replay_trace_mode(true).unwrap();
        b.advance(&input(1, 0)).unwrap();
        let trace = b.replay_trace().unwrap();
        assert_eq!(trace[0].seed, seed, "discarded boss shake must not draw on resume");
        assert_eq!(trace[0].frame, held.frame + 1);
        advance(&mut seed, 240);
        assert_eq!(b.replay_checkpoint().unwrap().seed, seed);
        b.shared_weather(&mut observed).unwrap();
        assert_ne!(weather, observed);
    }
}

#[test]
fn jp_s238_dust_uses_the_shared_seed_and_replays_its_outer_clock() {
    // Both retail JP16.1 ARM64 versions: seed1572, rendered arrangement at width960 and 1200.
    for (view, first_x, first_respawn, x_after, frame_after) in [
        (960, 1151442180, 134, 0, 74),
        (1200, 1146424599, 111, 3276098765, 51),
    ] {
        for speed in 1..=3 {
            let mut cfg = config();
            cfg.environment.stage_width = 16000;
            cfg.screen.viewport_width = view;
            cfg.screen.speed = 3;
            cfg.screen.items = 1;
            cfg.state.speed_mode = speed - 1;
            cfg.state.items_on = i32::from(speed > 1);
            let mut battle = Battle::new(&cfg, &[], &[]).unwrap();
            battle.enable_outer_rng(137).unwrap();
            let mut dust = [Dust::default(); 30];
            assert_eq!(battle.dust(&mut dust).unwrap(), 25);
            assert_eq!(battle.production().unwrap().1, 2000438707);
            assert_eq!(dust[0].x.to_bits(), first_x);
            assert_eq!(dust[0].y.to_bits(), 1142973663);
            assert_eq!(dust[0].vx.to_bits(), 1079264744);
            assert_eq!(dust[0].wait, 60);
            for tick in 1..=first_respawn {
                battle.advance(&input(1, 0)).unwrap();
                if tick == 50 {
                    battle.advance(&input(3, 2)).unwrap();
                    battle.advance(&input(0, 1)).unwrap();
                }
                battle.advance(&input(0, 0)).unwrap();
                assert_eq!(battle.production().unwrap().1,
                    if tick == first_respawn { 475864253 } else { 2000438707 });
                if tick == 50 {
                    assert_eq!(battle.dust(&mut dust).unwrap(), 25);
                    assert_eq!(dust[0].wait, 10);
                }
                if tick == first_respawn {
                    assert_eq!(battle.dust(&mut dust).unwrap(), 25);
                    assert_eq!(dust[1].wait, 60);
                    assert_eq!(dust[1].x.to_bits(), x_after);
                    assert_eq!(dust[1].frame, frame_after);
                }
            }
        }
    }
}

#[test]
fn jp_bg2_snow_initializes_and_resets_on_eligible_outer_updates_only() {
    for (width, view) in [(12800, 3840), (16000, 1200), (20800, 960), (24800, 960)] {
        for speed in 1..=3 {
            let mut cfg = config();
            cfg.environment.stage_width = width;
            cfg.screen.viewport_width = view;
            cfg.screen.speed = 3;
            cfg.screen.items = 1;
            cfg.state.speed_mode = speed - 1;
            cfg.state.items_on = i32::from(speed > 1);
            let mut battle = Battle::new(&cfg, &[], &[]).unwrap();
            let mut seed = battle.production().unwrap().1;
            let span = width / 10 + 4 * (view - 960);
            let dy = 20 * (100 - (960000 / width + 1));
            let particle = |seed: &mut u32, i| {
                [
                    (192 * i + draw(seed, 192)) % span,
                    draw(seed, (200 + dy) as u32) - dy,
                    0,
                    5 + draw(seed, 20),
                    draw(seed, 7),
                ]
            };
            let mut expected: [[i32; 5]; 100] = std::array::from_fn(|i| particle(&mut seed, i as i32));
            let mut snow = [[0; 5]; 100];
            assert_eq!(battle.snow(&mut snow).unwrap(), 0);
            battle.enable_outer_rng(2).unwrap();
            assert_eq!(battle.snow(&mut snow).unwrap(), 100);
            assert_eq!(snow, expected);
            assert_eq!(battle.production().unwrap().1, seed);
            let mut weather = [[0; 3]; 90];
            assert_eq!(battle.shared_weather(&mut weather).unwrap(), None);
            battle.replay_trace_mode(true).unwrap();
            let mut resets = 0;
            for tick in 1..=82 {
                battle.advance(&input(1, 0)).unwrap();
                let trace = battle.replay_trace().unwrap();
                assert_eq!(trace.len(), speed as usize + 1);
                assert!(trace[..speed as usize].iter().all(|q| q.seed == seed));
                for (i, p) in expected.iter_mut().enumerate() {
                    p[2] += p[3];
                    if p[2] >= 400 {
                        *p = particle(&mut seed, i as i32);
                        resets += 1;
                    }
                }
                assert_eq!(trace[speed as usize].seed, seed);
                if tick == 16 {
                    battle.advance(&input(1, 2)).unwrap(); // stop on the would-be threshold
                    battle.advance(&input(3, 0)).unwrap();
                    battle.advance(&input(0, 1)).unwrap();
                }
                battle.advance(&input(0, 0)).unwrap();
                assert_eq!(battle.snow(&mut snow).unwrap(), 100);
                assert_eq!(snow, expected);
                assert_eq!(battle.production().unwrap().1, seed);
            }
            assert!(resets > 100);
        }
    }
    for other in [0, 8, 33, 58, 137] {
        let mut cfg = config();
        cfg.environment.stage_width = 16000;
        let mut battle = Battle::new(&cfg, &[], &[]).unwrap();
        let before = battle.production().unwrap().1;
        if other == 8 {
            assert_eq!(battle.enable_outer_rng(other), Err(1));
        } else {
            battle.enable_outer_rng(other).unwrap();
        }
        if other != 137 {
            assert_eq!(battle.production().unwrap().1, before);
        }
        assert_eq!(battle.snow(&mut [[0; 5]; 100]).unwrap(), 0);
    }
}

#[test]
fn jp_s125_rain_uses_shared_rng_and_the_current_rows() {
    let mut seeds = Vec::new();
    for rows in [1, 2] {
        for view in [960, 1200] {
            for switch in [false, true] {
                let mut cfg = config();
                cfg.environment.stage_width = 19200;
                cfg.screen.viewport_width = view;
                cfg.state.rows = rows;
                // The oracle starts at the background boundary, after the factory's R1.
                let mut prior = 1572u32;
                for i in [15, 30] { prior ^= prior << i; }
                prior ^= prior >> 17;
                for i in [13, 26] { prior ^= prior << i; }
                cfg.seed = prior;
                let mut battle = Battle::new(&cfg, &[], &[]).unwrap();
                assert_eq!(battle.production().unwrap().1, 1572);
                battle.enable_outer_rng(46).unwrap();
                let mut rain = [[0; 7]; 200];
                assert_eq!(battle.rain(&mut rain).unwrap(), 200);
                assert_eq!(rain[0], [if view == 960 {122200} else {218200}, -92300, 63, 72, 142, 1073, 2000]);
                assert_eq!(battle.production().unwrap().1, 1436133686);
                for _ in 0..22 { battle.advance(&input(1, 0)).unwrap(); }
                let before_stop = battle.replay_checkpoint().unwrap();
                battle.advance(&input(3, 2)).unwrap();
                battle.advance(&input(4, 0)).unwrap();
                assert_eq!(battle.production().unwrap().1, before_stop.seed);
                battle.advance(&input(0, 1)).unwrap();
                if switch { battle.advance(&input(0, 3)).unwrap(); }
                let mut result = Vec::new();
                for _ in 0..2 {
                    battle.advance(&input(1, 0)).unwrap();
                    let m = battle.replay_checkpoint().unwrap();
                    battle.advance(&input(0, 0)).unwrap();
                    assert_eq!(battle.replay_checkpoint().unwrap().seed, m.seed);
                    result.push(m.seed);
                }
                assert_eq!(result, if (rows == 2) ^ switch {
                    [4097023869, 895028793]
                } else { [1436133686, 4097023869] });
                seeds.push(result);
            }
        }
    }
    assert_ne!(seeds[0], seeds[1]);
}

#[test]
fn single_layer_jp_snow_variants_share_the_stage_seed() {
    let mut cfg = config();
    cfg.environment.stage_width = 20_800;
    cfg.screen.viewport_width = 960;
    let mut base = Battle::new(&cfg, &[], &[]).unwrap();
    base.enable_outer_rng(2).unwrap();
    let mut variants: Vec<_> = [14, 26, 34, 1074].into_iter().map(|id| {
        let mut fight = Battle::new(&cfg, &[], &[]).unwrap();
        fight.enable_outer_rng(id).unwrap();
        (id, fight)
    }).collect();
    // JP16.1.0/1の初期と再抽選で、Y以外の状態と消費順が同一。
    for frame in 0..=34 {
        if frame != 0 {
            base.advance(&input(1, 0)).unwrap();
        }
        let mut expected = [[0; 5]; 100];
        assert_eq!(base.snow(&mut expected).unwrap(), 100);
        for (id, test) in &mut variants {
            if frame != 0 {
                test.advance(&input(1, 0)).unwrap();
            }
            let mut actual = [[0; 5]; 100];
            assert_eq!(test.snow(&mut actual).unwrap(), 100);
            let y = match *id { 14 => -60, 34 => -200, _ => 0 };
            assert_eq!(actual, expected.map(|mut p| {p[1] += y; p}));
            assert_eq!(test.production().unwrap().1, base.production().unwrap().1);
        }
    }
}

#[test]
fn jp_rain_variants_have_the_same_draws_at_same_geometry() {
    for width in [14_000,14_400,16_000,17_600,18_000,18_400,19_200,20_000,20_400,20_800,22_000] {
        let mut cfg = config();
        cfg.environment.stage_width = width;
        cfg.screen.viewport_width = 1200;
        let mut a = Battle::new(&cfg, &[], &[]).unwrap();
        let mut b = Battle::new(&cfg, &[], &[]).unwrap();
        a.enable_outer_rng(46).unwrap();
        b.enable_outer_rng(47).unwrap();
        let mut ka = [[0; 7]; 200];
        let mut kb = [[0; 7]; 200];
        for frame in 0..=31 {
            if frame != 0 {
                a.advance(&input(1, 0)).unwrap();
                b.advance(&input(1, 0)).unwrap();
            }
            assert_eq!(a.rain(&mut ka).unwrap(), 200);
            assert_eq!(b.rain(&mut kb).unwrap(), 200);
            assert_eq!(ka, kb);
            assert_eq!(a.production().unwrap().1, b.production().unwrap().1);
        }
    }
}

#[test]
fn castle_impact_weak_shake_is_before_logic_without_moving_the_weather_clock() {
    for speed in 1..=3 {
        for (special, paused, background, expected_rolls) in [
            (false, false, 0, 2),
            (false, true, 0, 0),
            (true, false, 0, 0),
            (false, false, 33, 2),
            (false, false, 58, 2),
        ] {
            let mut cfg = config();
            cfg.environment.stage_width = 16000;
            cfg.state.intro = 24;
            cfg.screen.present[0] = 1;
            cfg.screen.speed = 3;
            cfg.screen.items = 1;
            cfg.state.speed_mode = speed - 1;
            cfg.state.items_on = i32::from(speed > 1);
            let mut raw = [0; 119];
            for (index, value) in [
                (0, 10000), (1, 1), (3, 45), (4, 1), (5, 10000), (9, 10000),
                (12, 1), (13, 1), (15, 9), (55, -1), (57, -1), (63, 1), (66, -1), (110, -1),
            ] {
                raw[index] = value;
            }
            let mut profiles = vec![profile(&raw, 0, 2)];
            let mut rows = Vec::new();
            if special {
                cfg.environment.special_castle = 2;
                cfg.environment.castle_slot = 1;
                let mut enemy = [0; 113];
                enemy[0] = 1000000;
                enemy[1] = 1;
                enemy[53] = -1;
                profiles.push(profile(&enemy, 1, 2));
                rows.push(stage::Row([2, 1, 0, 1, 1, 0, 0, 0, 0, 100, 0, 100, 0, 0]));
            }
            let mut b = Battle::new(&cfg, &profiles, &rows).unwrap();
            b.enable_outer_rng(background).unwrap();
            b.replay_trace_mode(true).unwrap();
            b.advance(&input(0, 1000)).unwrap();
            let castle_slot = usize::from(special);
            let mut hit = false;
            for _ in 0..25 {
                b.advance(&input(1, 0)).unwrap();
                let hp = b.actors().unwrap().0[1][castle_slot].words[8];
                if hp > 0 && hp < 1000000 {
                    hit = true;
                    break;
                }
            }
            assert!(hit, "test must use real attack HP application");
            assert_eq!(b.shake_y().unwrap(), 0, "draw must not move on the hit display");
            let mut after_hit = b.production().unwrap().1;
            for _ in 0..3 { b.advance(&input(0, 0)).unwrap(); }
            assert_eq!(b.production().unwrap().1, after_hit);
            if paused {
                b.advance(&input(0, 2)).unwrap();
                b.advance(&input(2, 0)).unwrap();
                b.advance(&input(0, 1)).unwrap();
                assert_eq!(b.production().unwrap().1, after_hit);
            }
            for n in 0..8 {
                let dy = if n < expected_rolls {
                    let angle = draw(&mut after_hit, 360) as f64;
                    ((angle * core::f64::consts::PI / 180.).sin() as f32 * (4 - n) as f32) as i32
                } else {
                    0
                };
                b.advance(&input(1, 0)).unwrap();
                assert_eq!(b.replay_trace().unwrap()[0].seed, after_hit, "{special}/{speed}/{background}/{n}");
                for _ in 0..3 { assert_eq!(b.shake_y().unwrap(), dy); }
                if background != 0 {
                    advance(&mut after_hit, 240);
                }
                assert_eq!(b.production().unwrap().1, after_hit);
            }
        }
    }
}

#[test]
fn jp_drift_and_snow_layers_run_in_the_original_order() {
    let mut cfg = config();
    cfg.environment.stage_width = 16_000;
    cfg.screen.viewport_width = 960;
    cfg.seed = 4_159_154_093; // Undo the first production R1: weather sees 1572.
    for (bg, start, last, p0, p80) in [
        (3, 1954960650, 1954960650, [2200, -2300, 117, 422], [146841, 27786, 117, 422]),
        (27, 1182685597, 2113711086, [100, -51500, 130, 795], [119141, -2700, 130, 795]),
        (197, 1954960650, 1954960650, [2200, -2300, 117, 422], [146841, 27786, 117, 422]),
    ] {
        let mut sim = Battle::new(&cfg, &[], &[]).unwrap();
        sim.enable_outer_rng(bg).unwrap();
        let mut drift = [[0; 4]; 100];
        let mut snow = [[0; 5]; 100];
        assert_eq!(sim.drift(&mut drift).unwrap(), 100);
        assert_eq!(sim.snow(&mut snow).unwrap(), if bg == 27 { 100 } else { 0 });
        assert_eq!(sim.production().unwrap().1, start);
        assert_eq!(drift[0], p0);
        for _ in 0..80 { sim.advance(&input(1, 0)).unwrap(); }
        sim.drift(&mut drift).unwrap();
        assert_eq!(sim.production().unwrap().1, last);
        assert_eq!(drift[0], p80);
    }
}

#[test]
fn jp_drift_bounds_are_checked_before_any_snow_draws() {
    for bg in [3, 27, 197] {
        for (width, view) in [(13_999, 960), (24_001, 960), (16_000, 959)] {
            let mut cfg = config();
            cfg.environment.stage_width = width;
            cfg.screen.viewport_width = view;
            let mut sim = Battle::new(&cfg, &[], &[]).unwrap();
            let seed = sim.production().unwrap().1;
            assert_eq!(sim.enable_outer_rng(bg), Err(1));
            assert_eq!(sim.production().unwrap().1, seed);
            assert_eq!(sim.snow(&mut [[0; 5]; 100]).unwrap(), 0);
            assert_eq!(sim.drift(&mut [[0; 4]; 100]).unwrap(), 0);
        }
    }
}

#[test]
fn jp_wind_families_preserve_native_start_and_outer_draw_order() {
    let mut cfg=config();
    cfg.environment.stage_width=18_000;
    cfg.state.rows=1;
    cfg.state.saved_rows=1;
    cfg.seed=4_159_154_093; // 開幕の生産R1を戻し、背景にシード1572を渡す。
    for bg in [13,15,72,81,101,123,146,169] {
        let enhanced=matches!(bg,81|101|123|146|169);
        let mut sim=Battle::new(&cfg,&[],&[]).unwrap();
        sim.enable_outer_rng(bg).unwrap();
        let mut values=[[0;5];100];
        assert_eq!(sim.wind(&mut values).unwrap(),100);
        assert_eq!(values[0],if enhanced {[81,-920,63,122,0]}else{[81,-920,63,0,0]});
        assert_eq!(sim.production().unwrap().1,if enhanced {1_608_749_439}else{2_752_342_516});
        sim.advance(&input(1,0)).unwrap();
        let initial=if enhanced {92_847_010}else{1_954_960_650};
        assert_eq!(sim.production().unwrap().1,initial);
        sim.wind(&mut values).unwrap();
        let first=values;
        for _ in 0..3 {
            sim.advance(&input(0,0)).unwrap();
            sim.wind(&mut values).unwrap();
            assert_eq!(values,first);
            assert_eq!(sim.production().unwrap().1,initial);
        }
        for _ in 1..80 {sim.advance(&input(1,0)).unwrap();}
        assert_eq!(sim.production().unwrap().1,if enhanced {1_483_104_359}else{2_303_116_117});
    }
}

#[test]
fn jp_bg40_keeps_two_hundred_independent_bubbles_and_delayed_recycle() {
    let mut cfg=config();
    cfg.environment.stage_width=17_600;
    cfg.state.rows=1;
    cfg.state.saved_rows=1;
    cfg.seed=4_159_154_093;
    let mut sim=Battle::new(&cfg,&[],&[]).unwrap();
    sim.enable_outer_rng(40).unwrap();
    let mut values=[[0;6];200];
    assert_eq!(sim.bubbles(&mut values).unwrap(),200);
    assert_eq!(values[0],[42_200,55_700,63,72,142,73]);
    for _ in 0..195 {sim.advance(&input(1,0)).unwrap();}
    assert_eq!(sim.production().unwrap().1,1_436_133_686);
    sim.advance(&input(1,0)).unwrap();
    assert_eq!(sim.production().unwrap().1,4_097_023_869);
    for _ in 196..240 {sim.advance(&input(1,0)).unwrap();}
    assert_eq!(sim.production().unwrap().1,895_028_793);
}

#[test]
fn jp_twilight_handles_rubble_and_glow_on_the_display_clock() {
    // Original ARM64 JP16.1.0 and 16.1.1, seed 1572 immediately before weather init.
    for (background, width, count, initial, final_seed) in [
        (41, 20_000, 200, 3_317_735_459, 3_441_701_869),
        (55, 12_800, 100, 3_136_345_465, 1_244_540_380),
        (75, 24_000, 200, 3_317_735_459, 2_570_120_858),
        (1008, 24_800, 200, 3_317_735_459, 1_587_214_149),
    ] {
        let mut cfg = config();
        cfg.environment.stage_width = width;
        cfg.state.rows = 1;
        cfg.state.saved_rows = 1;
        cfg.seed = 4_159_154_093;
        let mut sim = Battle::new(&cfg, &[], &[]).unwrap();
        sim.enable_outer_rng(background).unwrap();
        let mut points = [[0; 8]; 200];
        assert_eq!(sim.production().unwrap().1, initial, "{background}");
        assert_eq!(sim.twilight(&mut points).unwrap(), count);
        let start = points;
        for _ in 0..3 {
            sim.advance(&input(0, 0)).unwrap();
            assert_eq!(sim.twilight(&mut points).unwrap(), count);
            assert_eq!(points, start);
            assert_eq!(sim.production().unwrap().1, initial);
        }
        if background == 41 {
            assert_eq!(points[0], [122_200, -52_200, 30, 20, 53, 92, 313, 0]);
        }
        for _ in 0..240 {
            sim.advance(&input(1, 0)).unwrap();
        }
        assert_eq!(sim.production().unwrap().1, final_seed, "{background}");
    }
}

#[test]
fn jp_twilight_excludes_unverified_geometry_without_rng_draws() {
    for (background, width) in [(41, 19_999), (55, 12_799), (75, 20_001), (1008, 24_799)] {
        let mut cfg = config();
        cfg.environment.stage_width = width;
        let mut sim = Battle::new(&cfg, &[], &[]).unwrap();
        let seed = sim.production().unwrap().1;
        assert_eq!(sim.enable_outer_rng(background), Err(1));
        assert_eq!(sim.twilight(&mut [[0; 8]; 200]).unwrap(), 0);
        assert_eq!(sim.production().unwrap().1, seed);
    }
}
