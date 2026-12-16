use super::*;

fn key(control: i32) -> battle_screen::Input {
    battle_screen::Input {
        control,
        ..Default::default()
    }
}

fn advance(ticks: i32) -> battle_screen::Input {
    battle_screen::Input {
        ticks,
        ..Default::default()
    }
}

#[test]
fn checkpoint_comes_from_resolved_state_before_any_input() {
    let mut c = config();
    c.global_min = 0;
    c.global_max = 59;
    let mut first = Battle::new(&c, &[], &[]).unwrap();
    let next = first.replay_checkpoint().unwrap();
    assert_eq!((next.frame, next.display_tick, next.kind), (0, 0, 0));
    assert_eq!(next.seed, first.production().unwrap().1);
    assert_ne!(next.seed, c.seed); // 開始時の待ち抽選は既に完了済み。
    assert_eq!(first.deploy_history().unwrap().initial_seed, c.seed);
    assert_eq!(first.replay_checkpoint().unwrap(), next);
    first.replay_trace_mode(true).unwrap();
    assert_eq!(first.replay_checkpoint().unwrap(), next);
    assert!(first.replay_trace().unwrap().is_empty());

    // 種も最初の実状態も同じでも、出撃物の定義が違う場合は開始点で判別する。
    let a = profile(&[0; 119], 0, 2);
    let mut b = profile(&[0; 119], 0, 2);
    b.recharge += 1;
    let left = Battle::new(&c, &[a], &[])
        .unwrap()
        .replay_checkpoint()
        .unwrap();
    let right = Battle::new(&c, &[b], &[])
        .unwrap()
        .replay_checkpoint()
        .unwrap();
    assert_eq!(left.seed, right.seed);
    assert_ne!(left.digest, right.digest);

    let mut a = Battle::new(&c, &[], &[]).unwrap();
    c.state.bgm_level = 1;
    let b = Battle::new(&c, &[], &[]).unwrap();
    assert_ne!(
        a.replay_checkpoint().unwrap().digest,
        b.replay_checkpoint().unwrap().digest
    );
    assert!(a.advance(&advance(0)).is_ok());
}

#[test]
fn replay_trace_is_read_only_and_covers_menu_wait_and_speed_control() {
    let mut c = config();
    c.screen.items = 1 | 8 | 32;
    c.screen.speed = 3;
    c.state.items_on = 1 | 8 | 32;
    c.state.speed_mode = 2;
    c.state.money = 1000000;
    c.screen.fixed_money = -1;
    c.screen.present[4] = 1;
    let mut unit = profile(&[0; 119], 0, 2);
    unit.deployment_slot = 4;
    unit.definition.cells[110] = -1;
    let mut a = Battle::new(&c, std::slice::from_ref(&unit), &[]).unwrap();
    let mut b = Battle::new(&c, std::slice::from_ref(&unit), &[]).unwrap();
    a.replay_trace_mode(true).unwrap();
    let controls = [
        key(1100),
        advance(5),
        advance(8),
        key(1300),
        advance(5),
        key(1004),
        advance(5),
        key(1203),
        advance(5),
        key(1205),
        advance(5),
        key(1200),
        advance(5),
        advance(30),
    ];
    let mut previous = a.replay_checkpoint().unwrap();
    for input in controls {
        let x = a.advance(&input).unwrap();
        let y = b.advance(&input).unwrap();
        assert_eq!(
            serde_json::to_value(x).unwrap(),
            serde_json::to_value(y).unwrap()
        );
        let next = a.replay_checkpoint().unwrap();
        assert_eq!(next, b.replay_checkpoint().unwrap());
        assert!(b.replay_trace().unwrap().is_empty());
        assert_eq!(next.seed, a.production().unwrap().1);
        let trace = a.replay_trace().unwrap();
        assert_eq!(
            trace.iter().filter(|p| p.kind == 1).count() as i32,
            next.frame - previous.frame
        );
        assert_eq!(
            trace.iter().filter(|p| p.kind == 2).count() as i32,
            next.display_tick - previous.display_tick
        );
        assert_eq!(trace.last().map(|p| p.seed).unwrap_or(next.seed), next.seed);
        assert!(
            trace
                .windows(2)
                .all(|p| p[0].display_tick <= p[1].display_tick)
        );
        assert!(trace.len() <= 120);
        previous = next;
    }
    assert_eq!(a.sniper_status().unwrap()[0], 0);
    assert_eq!(
        a.computer().unwrap().selected,
        b.computer().unwrap().selected
    );
    a.replay_trace_mode(false).unwrap();
    assert!(a.replay_trace().unwrap().is_empty());
    assert_eq!(
        a.replay_checkpoint().unwrap(),
        b.replay_checkpoint().unwrap()
    );
}

#[test]
fn checkpoints_find_first_same_frame_change_without_waiting_for_next_draw() {
    let mut c = config();
    c.screen.items = 8;
    c.state.items_on = 8;
    c.screen.present[4] = 1;
    let mut unit = profile(&[0; 119], 0, 2);
    unit.deployment_slot = 4;
    unit.definition.cells[110] = -1;
    let mut base = Battle::new(&c, std::slice::from_ref(&unit), &[]).unwrap();
    let sequence = [advance(1), key(1004), key(1100), advance(5), advance(1)];
    let original: Vec<_> = sequence
        .iter()
        .map(|packet| {
            base.advance(packet).unwrap();
            base.replay_checkpoint().unwrap()
        })
        .collect();
    let mut changed = Battle::new(&c, std::slice::from_ref(&unit), &[]).unwrap();
    let mut altered = sequence.clone();
    altered.swap(1, 2); // 同じ論理FのJ・Escの受付順だけを交換。
    let other: Vec<_> = altered
        .iter()
        .map(|packet| {
            changed.advance(packet).unwrap();
            changed.replay_checkpoint().unwrap()
        })
        .collect();
    assert_eq!(original[0], other[0]);
    assert_eq!(original[1].frame, other[1].frame);
    assert_eq!(original[1].display_tick, other[1].display_tick);
    assert_eq!(original[1].seed, other[1].seed);
    assert_ne!(original[1].digest, other[1].digest);
    assert_eq!(base.advance(&advance(0)).unwrap().state.paused, 0);
    assert_eq!(changed.advance(&advance(0)).unwrap().state.paused, 1);
}

#[test]
fn granular_trace_counts_intro_pause_and_multiple_logical_frames() {
    let mut c = config();
    c.state.intro = 22;
    c.screen.items = 1;
    c.screen.speed = 3;
    c.state.speed_mode = 2;
    c.state.items_on = 1;
    let mut battle = Battle::new(&c, &[], &[]).unwrap();
    battle.replay_trace_mode(true).unwrap();
    let mut observe = |input: battle_screen::Input| {
        battle.advance(&input).unwrap();
        battle
            .replay_trace()
            .unwrap()
            .iter()
            .map(|point| (point.kind, point.frame, point.display_tick))
            .collect::<Vec<_>>()
    };
    assert_eq!(
        observe(advance(3)),
        vec![
            (2, 0, 1),
            (2, 0, 2),
            (1, 1, 3),
            (1, 2, 3),
            (1, 3, 3),
            (2, 3, 3)
        ]
    );
    assert!(observe(key(2)).is_empty()); // 0tick停止は境界チェックポイントだけ。
    assert_eq!(observe(advance(3)), vec![(2, 3, 4), (2, 3, 5), (2, 3, 6)]);
    assert!(observe(key(1)).is_empty());
    let next = observe(advance(30));
    assert_eq!(next.len(), 120);
    assert_eq!(next[0], (1, 4, 7));
    assert_eq!(next[119], (2, 93, 36));
}
