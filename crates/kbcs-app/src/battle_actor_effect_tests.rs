use super::*;

fn actor_local_clip(texture: i32, center: i32) -> Clip {
    Clip {
        model: render::Model::parse(
            "[imgcut]\n0\nfixture.png\n1\n0,0,10,8",
            &format!(
                "[modelanim:model2]\n4\n2\n-1,-1,0,0,0,0,0,0,1000,1000,0,1000,0\n0,0,0,1,0,0,0,0,1000,1000,0,1000,0\n1000,3600,1000\n1\n0,0,{center},33,0,0"
            ),
            None,
        )
        .unwrap(),
        texture,
    }
}

fn actor_local_session() -> Session {
    // Config/Profileは整数と浮動小数点を含むC POD。必要な入力だけ設定する。
    let mut config: battle::Config = unsafe { std::mem::zeroed() };
    config.seed = 1572;
    config.environment.unit_modes = [1, 0];
    config.environment.stage_width = 16000;
    config.environment.castle_slot = -1;
    config.environment.castle_x = 3200;
    config.environment.castle_scale = 100;
    config.environment.crown = 100;
    config.environment.hp_percent = 100;
    config.environment.attack_percent = 100;
    config.screen.speed = 2;
    config.screen.fixed_money = 10_000;
    config.screen.viewport_width = 960;
    config.screen.present[0] = 1;
    config.state.rows = 2;
    config.state.intro = 24;
    config.state.holding = -1;
    config.state.pending_control = -1;
    config.state.description_item = -1;
    config.castle_hp = [1_000_000; 2];
    config.enemy_max = 1;
    config.unit_max = 50;
    config.rules.total_limit = -1;
    config.red_gauge_frames = 15;
    config.cannon.encoded = [-1; 4];

    let profile = |raw: &[i32], side: i32| {
        let mut out: battle::Profile = unsafe { std::mem::zeroed() };
        out.definition = actor::Definition::from_raw(raw, side == 0).unwrap();
        out.definition.growth = [100; 20];
        out.spawn = production::SpawnRequest {
            side,
            raw: 2,
            ..Default::default()
        };
        out.deployment_slot = if side == 0 { 0 } else { -1 };
        out.motion.encoded = [30, 30, 30, 30, 30, 30, 30, 5];
        out.motion.plain = [29, 29, 29, 29, 29, 29, 29, 4];
        out.motion.soul_frames = 5;
        out.death_body_frames = 1;
        out.death_soul_frames = 1;
        out.recharge = 600;
        out.recharge_plain = 600;
        out
    };
    let mut ally = [0; 119];
    for (index, value) in [
        (0, 1_000_000),
        (1, 1),
        (2, 20),
        (3, 400),
        (4, 20),
        (5, 350),
        (10, 1),
        (12, 1),
        (13, 6),
        (55, -1),
        (57, -1),
        (63, 1),
        (110, -1),
    ] {
        ally[index] = value;
    }
    // 列66=0で共通登場。敵はゾンビで、通常攻撃で倒されてから蘇生する。
    let mut enemy = [0; 113];
    for (index, value) in [
        (0, 100),
        (1, 1),
        (2, 60),
        (5, 100),
        (19, 1),
        (45, 1),
        (46, 6),
        (47, 100),
        (49, 0),
        (50, -1),
        (51, -1),
        (53, -1),
    ] {
        enemy[index] = value;
    }
    let core = battle::Battle::new(
        &config,
        &[profile(&ally, 0), profile(&enemy, 1)],
        &[stage::Row([2, 1, 0, 1, 1, 100, 0, 0, 0, 100, 0, 100, 0, 0])],
    )
    .unwrap();
    let motion = |name: &str, texture, x| MotionSet {
        death_frames: 1,
        clips: (0..=9).map(|i| (i, actor_local_clip(texture, x))).collect(),
        name: name.to_owned(),
        character: Value::Null,
    };
    let mut ally = motion("味方", 30, 51);
    ally.clips.insert(10, actor_local_clip(31, 177));
    let data = BattleData {
        models: vec![ally, motion("敵", 40, -51)],
        effects: [(0x1258, 41), (0x12c8, 41), (0x1290, 42)]
            .into_iter()
            .map(|(phase, texture)| ((6, 0, phase), actor_local_clip(texture, 177)))
            .collect(),
        key: String::new(),
        title: Value::Null,
        stage_sounds: Vec::new(),
        stage_music: [-1; 2],
        combos: Vec::new(),
        defeat_hints: Vec::new(),
        boss_hp: None,
        continue_notice: None,
        continue_text: None,
        cannon_clips: BTreeMap::new(),
        cannon_cuts: Vec::new(),
        cannon_texture: -1,
        range_cuts: vec![
            render::Cut {
                x: 0,
                y: 0,
                width: 10,
                height: 8
            };
            2
        ],
        range_texture: -1,
        castle_slot: -1,
        orb_icons: Default::default(),
        sniper_cuts: [
            Vec::new(),
            vec![
                render::Cut {
                    x: 0,
                    y: 0,
                    width: 10,
                    height: 8
                };
                14
            ],
        ],
        sniper_textures: [-1; 2],
        top_cuts: Default::default(),
        top_textures: [-1; 2],
        fever: None,
        title_draw: None,
        precision: Value::Null,
    };
    let scene = serde_json::from_value(json!({
        "background": {"cut": [0,0,768,510], "colors": [[0,0,0],[0,0,0],[0,0,0],[0,0,0]]},
        "textures": [null,null,null,null,null], "sizes": [[0,0],[0,0],[0,0],[0,0],[0,0]],
        "castle": [0,0,100], "assets": [], "actor": null, "classic": 0,
        "cuts": [], "common": [], "issues": 0, "missing": []
    }))
    .unwrap();
    Session {
        scene,
        core,
        data,
        rules: config.rules,
        combo_skipped: true,
        saved: None,
        receipt_error: None,
        continue_balance: None,
        continue_error: None,
        continues_on_camera: 0,
        ending_camera_applied: false,
        poses: PoseCache::default(),
    }
}

#[test]
fn actor_local_effects_use_reference_anchor_in_live_draw() {
    let mut session = actor_local_session();
    let mut seen = [0; 3];
    let mut differences = [0; 3];
    let mut first_difference = [None; 3];
    for frame in 0..220 {
        session
            .core
            .advance(&battle_screen::Input {
                ticks: 1,
                control: if frame == 1 { 1000 } else { 0 },
                ..Default::default()
            })
            .unwrap();
        let (actors, _) = session.core.actors().unwrap();
        let [ally, enemy] = [actors[0][1].words, actors[1][1].words];
        let expects = [ally[1] == 10, enemy[1] == 14, matches!(enemy[1], 15 | 16)];
        if !expects.iter().any(|active| *active) {
            continue;
        }
        let seed = session.core.production().unwrap().1;
        for (view, zoom, center) in [(1280, 1., 800.), (1422, 0.75, 900.)] {
            let input: crate::scene::Input = serde_json::from_value(json!({
                "background": 0, "width": 4000, "castleSet": 0,
                "showEnemy": false, "showPlayer": false, "showEffects": false, "battleRows": 2,
                "viewportWidth": view, "zoom": zoom, "center": center
            }))
            .unwrap();
            for mode in [
                MotionDrawMode::PerPart,
                MotionDrawMode::Batched,
                MotionDrawMode::VisibleBatched,
            ] {
                let image = session
                    .draw(&input, 0, None, &mut ActorDrawRanges::default(), mode)
                    .unwrap();
                for (index, (texture, w, offset)) in
                    [(31, ally, 0), (41, enemy, 25), (42, enemy, 25)]
                        .into_iter()
                        .enumerate()
                {
                    let matching: Vec<_> = image
                        .commands
                        .iter()
                        .filter(|c| c.texture == texture)
                        .collect();
                    if !expects[index] {
                        assert!(matching.is_empty());
                        continue;
                    }
                    seen[index] += 1;
                    assert_eq!(
                        matching.len(),
                        1,
                        "F{frame}, texture={texture}, view={view}, x={}, y={}, action={}, wait={}, cull={}",
                        w[3],
                        w[4],
                        w[1],
                        w[205],
                        mode == MotionDrawMode::VisibleBatched
                    );
                    let origin = f64::from(w[3] / 10 + offset);
                    let x = image.layout.viewport_width / 2.
                        + (origin - image.layout.center) * image.layout.zoom;
                    let y = image.layout.y_origin
                        + (f64::from(w[4] / 10 + w[5] * 4) - image.layout.y_origin
                            + image.layout.y_offset)
                            * image.layout.zoom;
                    let dx = 10. * image.layout.zoom;
                    let dy = 8. * image.layout.zoom;
                    let expected = [x, y, x, y + dy, x + dx, y + dy, x + dx, y];
                    if matching[0].points[..8]
                        .iter()
                        .zip(expected)
                        .any(|(a, b)| (a - b).abs() > 0.001)
                    {
                        differences[index] += 1;
                        first_difference[index].get_or_insert((frame, matching[0].points[0], x));
                    }
                }
            }
        }
        assert_eq!(session.core.production().unwrap().1, seed);
    }
    println!("actor-local 照合数={seen:?}, 不一致={differences:?}, 初回={first_difference:?}");
    assert!(seen.iter().all(|count| *count > 0), "{seen:?}");
    assert!(
        differences == [0; 3],
        "一致しない登場/骨/復活の描画: {differences:?}, 初回: {first_difference:?}"
    );
}
