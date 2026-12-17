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
