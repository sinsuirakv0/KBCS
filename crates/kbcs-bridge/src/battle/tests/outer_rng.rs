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
                if n < observed_rolls { advance(&mut seed, 1); }
                b.advance(&input(1, 0)).unwrap();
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
    for other in [0, 8, 27, 33, 58, 137] {
        let mut cfg = config();
        cfg.environment.stage_width = 16000;
        let mut battle = Battle::new(&cfg, &[], &[]).unwrap();
        let before = battle.production().unwrap().1;
        if matches!(other, 8 | 27) {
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
