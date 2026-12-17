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
    actor_local_scenario(|_, _, _| {})
}

fn actor_local_scenario(
    setup: impl FnOnce(&mut battle::Config, &mut [i32; 119], &mut [i32; 113]),
) -> Session {
    actor_local_boss_scenario(0, setup)
}

fn actor_local_boss_scenario(
    boss: i32,
    setup: impl FnOnce(&mut battle::Config, &mut [i32; 119], &mut [i32; 113]),
) -> Session {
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
    setup(&mut config, &mut ally, &mut enemy);
    let core = battle::Battle::new(
        &config,
        &[profile(&ally, 0), profile(&enemy, 1)],
        &[stage::Row([
            2, 1, 0, 1, 1, 100, 0, 0, boss, 100, 0, 100, 0, 0,
        ])],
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
        god: None,
        ex_messages: Vec::new(),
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
        replay_observation: false,
        saved: None,
        receipt_error: None,
        continue_balance: None,
        continue_error: None,
        god_balance: None,
        god_error: None,
        continues_on_camera: 0,
        ending_camera_applied: false,
        poses: PoseCache::default(),
    }
}

fn survival_session(side: usize, chance: i32) -> Session {
    let mut session = actor_local_scenario(|config, ally, enemy| {
        // JP16.1.0のskill_shield_e: ループ長なし、実長36F。
        config.clock.encoded[0] = -1;
        config.clock.plain[0] = 36;
        config.screen.items = 1;
        config.screen.speed = 3;
        ally[2] = 21;
        ally[4] = 36;
        enemy[2] = 59;
        enemy[3] = 400;
        enemy[4] = 36;
        enemy[5] = 350;
        enemy[12] = 6;
        enemy[45..48].fill(0);
        if side == 0 {
            ally[0] = 100;
            ally[42] = chance;
            enemy[0] = 1_000_000;
        } else {
            enemy[34] = chance;
        }
    });
    for (phase, texture) in [(0x17c8, 61), (0x1de8, 62)] {
        session
            .data
            .effects
            .insert((6, 0, phase), actor_local_clip(texture, 177));
    }
    session
}

fn stage_input(session: &mut Session, control: i32, ticks: i32) {
    session
        .core
        .advance(&battle_screen::Input {
            ticks,
            control,
            ..Default::default()
        })
        .unwrap();
}

fn assert_stage_anchor(
    session: &mut Session,
    texture: i32,
    raw_x: i32,
    y: i32,
    integer_margin: bool,
) {
    assert_offset_anchor(session, texture, raw_x, 0, y, integer_margin);
}

fn assert_offset_anchor(
    session: &mut Session,
    texture: i32,
    raw_x: i32,
    offset_x: i32,
    y: i32,
    integer_margin: bool,
) {
    let seed = session.core.production().unwrap().1;
    for (view, zoom, center) in [(1280, 1., 800.), (1281, 1., 800.7), (1423, 0.75, 900.3)] {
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
            let layout = &image.layout;
            let zoom = layout.zoom;
            let camera = ((layout.center - 480. / zoom) * 10.).round() as i32;
            let margin = f64::from(view - 960) / 2.;
            let relative = f64::from((raw_x - camera) / 10 + offset_x);
            let screen = if integer_margin {
                relative + margin.trunc()
            } else {
                (relative + margin).trunc()
            };
            let expected_x = margin + (screen - margin) * zoom;
            let expected_y =
                layout.y_origin + (f64::from(y) - layout.y_origin + layout.y_offset) * zoom;
            let matching: Vec<_> = image
                .commands
                .iter()
                .filter(|c| c.texture == texture)
                .collect();
            assert_eq!(
                matching.len(),
                1,
                "view={view}, texture={texture}, x={raw_x}"
            );
            let actual = &matching[0].points;
            assert!(
                (actual[0] - expected_x).abs() < 0.001 && (actual[1] - expected_y).abs() < 0.001,
                "view={view} texture={texture} raw={raw_x} camera={camera} actual={:?} expected=({expected_x},{expected_y})",
                &actual[..2]
            );
        }
    }
    assert_eq!(session.core.production().unwrap().1, seed);
}

#[test]
fn boss_wave_projects_castle_before_rounding_on_stage() {
    for mode in [1, 2] {
        for (scale, dx, dy) in [(100, 0, 0), (79, -17, 11), (125, 21, -13)] {
            let mut session = actor_local_boss_scenario(mode, |config, _, _| {
                config.boss_frames = 33;
                config.environment.castle_scale = scale;
                config.environment.castle_offset = dx;
                config.castle_y_offset = dy;
            });
            session
                .data
                .effects
                .insert((6, 0, 0x1040), actor_local_clip(90, 177));
            for _ in 0..90 {
                stage_input(&mut session, 0, 1);
                if session.core.visuals().unwrap().iter().any(|v| v.kind == 8) {
                    break;
                }
            }
            let castle = session.core.actors().unwrap().0[1][0].words;
            let raw_x = castle[3] - scale * 1180 / 100;
            let offset_x = dx * scale / 100 + 64;
            let y = castle[4] / 10 - scale * 255 / 100 + dy * scale / 100 + 224;
            let v = session
                .core
                .visuals()
                .unwrap()
                .iter()
                .find(|v| v.kind == 8)
                .copied()
                .unwrap();
            assert_eq!((v.phase, v.frame), (0x1040, 1));
            assert_eq!((v.x, v.y), (raw_x / 10 + offset_x, y));
            assert_offset_anchor(&mut session, 90, raw_x, offset_x, y, false);
            assert_eq!(v.root[0], raw_x);
        }
    }
}

#[test]
fn survival_once_on_stage_follows_actor_and_expires_at_36() {
    for side in [0, 1] {
        for chance in [0, 100] {
            let mut session = survival_session(side, chance);
            let mut began = None;
            let mut sounds = Vec::new();
            let mut death = false;
            for step in 0..220 {
                stage_input(&mut session, if step == 1 { 1000 } else { 0 }, 1);
                let w = session.core.actors().unwrap().0[side][1].words;
                for s in session.core.sounds().unwrap().iter().filter(|s| s.id == 50) {
                    sounds.push((step, s.frame));
                }
                if w[77] > 0 && began.is_none() {
                    assert_eq!((w[8], w[78]), (1, 0));
                    began = Some(step);
                }
                let age = began.map(|at| step - at);
                let effects: Vec<_> = session
                    .core
                    .visuals()
                    .unwrap()
                    .iter()
                    .filter(|v| v.kind == 7 && matches!(v.phase, 0x17c8 | 0x1de8))
                    .map(|v| (v.side, v.slot, v.phase, v.frame))
                    .collect();
                if let Some(f @ 0..=35) = age {
                    assert_eq!((w[8], w[78], w[81]), (1, f, 3));
                    assert_eq!(effects, [(side as i32, 1, [0x17c8, 0x1de8][side], f)]);
                    assert_stage_anchor(
                        &mut session,
                        61 + side as i32,
                        w[3],
                        w[4] / 10 + w[5] * 4,
                        false,
                    );
                } else {
                    assert!(effects.is_empty());
                    if age == Some(36) {
                        assert_eq!((w[78], w[81]), (36, 0));
                    }
                }
                if w[1] == 4 {
                    death = true;
                    break;
                }
            }
            assert_eq!(began.is_some(), chance == 100);
            assert_eq!(sounds.len(), usize::from(chance == 100));
            assert_eq!(sounds.first().map(|e| e.0), began);
            assert!(
                death,
                "次の致命打で再発動しない: side={side},chance={chance}"
            );
        }
    }
}

#[test]
fn survival_follows_logical_clock_not_draws_or_pause() {
    let mut session = survival_session(0, 100);
    for step in 0..100 {
        stage_input(&mut session, if step == 1 { 1000 } else { 0 }, 1);
        if session.core.actors().unwrap().0[0][1].words[77] > 0 {
            break;
        }
    }
    for (control, ticks, expected) in [(2, 20, 0), (1, 1, 1), (5, 1, 3), (5, 1, 6), (10, 1, 7)] {
        stage_input(&mut session, control, ticks);
        let w = session.core.actors().unwrap().0[0][1].words;
        assert_eq!((w[81], w[78]), (3, expected));
        assert_stage_anchor(&mut session, 61, w[3], w[4] / 10 + w[5] * 4, false);
    }
}

fn secondary_session(side: usize, kind: i32) -> Session {
    let mut session = actor_local_scenario(|config, ally, enemy| {
        config.hit.effects.scenario_level = 1;
        config.hit.effects.target_count = 1;
        config.hit.parameters = [20, 2500, 1200, 600, 500];
        config.waves.small_interval = 2;
        config.waves.small_start = 2;
        config.waves.small_end = 5;
        config.waves.motion_frames = [13; 2];
        config.areas.summon_sound_frame = 18;
        config.areas.summon_frame = 50;
        config.areas.summon_motion = [93; 2];
        config.areas.explosion_frames = [11, 15, 0, 10];
        config.areas.explosion_widths = [600, 400, 400];
        config.areas.explosion_damage = [100, 70, 40];
        ally[2] = 21;
        ally[4] = 300;
        enemy[0] = 1_000_000;
        enemy[2] = 59;
        enemy[3] = 400;
        enemy[4] = 300;
        enemy[5] = 350;
        enemy[10] = 1;
        enemy[11] = 1;
        enemy[12] = 6;
        enemy[45..48].fill(0);
        enemy[59] = 1;
        if side == 0 {
            match kind {
                0 | 1 => {
                    ally[35] = 100;
                    ally[36] = 2;
                    ally[94] = kind;
                }
                2 | 3 | 9 => {
                    ally[86] = 100;
                    ally[87] = if kind == 9 { 1380 } else { 200 };
                    ally[89] = 1;
                    ally[108] = i32::from(kind == 3);
                    enemy[103] = i32::from(kind == 9);
                }
                4 => {
                    ally[113] = 100;
                    ally[114] = 200;
                }
                _ => unreachable!(),
            }
        } else {
            match kind {
                0 | 1 => {
                    enemy[27] = 100;
                    enemy[28] = 2;
                    enemy[86] = kind;
                }
                2 | 3 | 9 => {
                    enemy[81] = 100;
                    enemy[82] = if kind == 9 { 1380 } else { 200 };
                    enemy[84] = 1;
                    enemy[102] = i32::from(kind == 3);
                    ally[109] = i32::from(kind == 9);
                }
                4 => {
                    enemy[106] = 100;
                    enemy[107] = 200;
                }
                _ => unreachable!(),
            }
        }
    });
    for side in 0..2 {
        for kind in 0..=4 {
            for phase in 0..=2 {
                session
                    .data
                    .effects
                    .insert((kind, side, phase), actor_local_clip(70 + kind, 0));
            }
        }
        session
            .data
            .effects
            .insert((6, 0, 0x29d8 + side * 0x38), actor_local_clip(79, 0));
    }
    session
}

// 005fac94 / 005fb2e4 / 005fcb38 / 005fbb9c で渡す座標を、通常の生産から検証する。
// 出撃後のXの1桁目は両陣営とも2。途中で /10 を先に行うと端数が復元できない。
#[test]
fn wave_area_and_counter_use_their_own_anchor_before_camera_division() {
    for side in 0..2 {
        for kind in [0, 1, 2, 3, 4, 9] {
            let mut session = secondary_session(side, kind);
            let mut seen = Vec::new();
            for step in 0..180 {
                stage_input(&mut session, if step == 1 { 1000 } else { 0 }, 1);
                let actors = session.core.actors().unwrap().0;
                let owner = if kind == 9 { 1 - side } else { side };
                let w = actors[owner][1].words;
                let found: Vec<_> = session
                    .core
                    .visuals()
                    .unwrap()
                    .iter()
                    .filter(|v| v.kind == kind)
                    .copied()
                    .collect();
                if found.is_empty() && !seen.is_empty() {
                    break;
                }
                for v in &found {
                    assert_eq!(v.side, owner as i32);
                    assert_eq!(v.y, 460 + w[5] * 4);
                    assert_eq!(v.x, v.root[0] / 10);
                    seen.push((v.phase, v.frame));
                }
                if found.len() != 1 || seen.len() != 1 {
                    continue;
                }
                let raw_x = w[3]
                    + match kind {
                        0 | 1 => [-530, 530][side],
                        2..=4 => [-200, 200][side],
                        9 => 0,
                        _ => unreachable!(),
                    };
                assert_eq!(found[0].root[0], raw_x);
                assert_stage_anchor(&mut session, 70 + kind, raw_x, 460 + w[5] * 4, kind >= 2);
            }
            assert!(!seen.is_empty(), "side={side}, kind={kind}");
            match kind {
                0 | 1 => {
                    seen.sort_unstable();
                    assert_eq!(seen, (1..=11).flat_map(|f| [(0, f); 2]).collect::<Vec<_>>());
                }
                2 | 3 => assert_eq!(
                    seen,
                    (1..15)
                        .map(|f| (0, f))
                        .chain((0..20).map(|f| (1, f)))
                        .chain((0..10).map(|f| (2, f)))
                        .collect::<Vec<_>>()
                ),
                4 => assert_eq!(
                    seen,
                    (1..11)
                        .map(|f| (0, f))
                        .chain((0..35).map(|f| (1, f)))
                        .collect::<Vec<_>>()
                ),
                9 => assert_eq!(
                    seen,
                    (1..93)
                        .map(|f| ([0x2a10, 0x29d8][side], f))
                        .collect::<Vec<_>>()
                ),
                _ => unreachable!(),
            }
        }
    }
}

#[cfg(not(target_os = "emscripten"))]
#[test]
fn enemy_areas_keep_enemy_art_and_share_motion_but_waves_do_not() {
    for (name, shared) in [
        ("skill_wave_attack", false),
        ("skill_smallwave_attack", false),
        ("skill_volcano", true),
        ("skill_smallvolcano", true),
        ("skill_explosion", true),
    ] {
        let catalog = json!({"entries": [
            {"id": name, "model": "ally", "animations": ["00", "01", "02"]},
            {"id": format!("{name}_e"), "model": "enemy", "animations": ["e00","e01","e02"]}
        ]});
        for side in 0..2 {
            let (entry, animations) = secondary_sources(&catalog, name, side).unwrap();
            assert_eq!(entry["model"], if side == 1 { "enemy" } else { "ally" });
            assert_eq!(
                animations[2],
                if side == 1 && !shared { "e02" } else { "02" },
                "{name}, side={side}"
            );
        }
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
        for (view, zoom, center) in [
            (1280, 1., 800.),
            (1422, 0.75, 900.),
            (1281, 1., 800.7),
            (1423, 0.75, 900.3),
        ] {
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
                    // 0070b3f4 / 0070b7b8 / 0070ba40。整数の相対X、左右余白、拡縮の順。
                    let zoom = image.layout.zoom;
                    let camera = ((image.layout.center - 480. / zoom) * 10.).round() as i32;
                    let margin = (view - 960) as f64 / 2.;
                    let local = (w[3] - camera) / 10 + offset;
                    let x = (f64::from(local) + margin).trunc() * zoom + margin * (1. - zoom);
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

#[test]
fn replay_checkpoint_is_opt_in_and_serialized_in_json_and_both_wire_frames() {
    let mut session = actor_local_session();
    assert!(session.set_replay_observation(false, true).is_err());
    let request = || {
        serde_json::from_value::<runtime::KeyInput>(json!({
            "session": "verify", "control": 1100, "cheats": 0,
        }))
        .unwrap()
    };
    let ordinary = session.input(request()).unwrap();
    assert!(ordinary.get("replayCheckpoint").is_none());
    let mut session = actor_local_session();
    session.set_replay_observation(true, true).unwrap();
    let initial = session.replay_checkpoint().unwrap();
    assert_eq!(
        (initial.frame, initial.display_tick, initial.version),
        (0, 0, 1)
    );
    assert_eq!(initial.digest.len(), 16);
    let response = session.input(request()).unwrap();
    let key = session.replay_checkpoint().unwrap();
    assert_eq!(
        response["replayCheckpoint"],
        serde_json::to_value(&key).unwrap()
    );
    assert_eq!(response["state"], ordinary["state"]);
    assert_eq!(response["layout"], ordinary["layout"]);
    assert_eq!(
        (key.frame, key.display_tick, key.seed),
        (0, 0, initial.seed)
    );
    assert_ne!(initial.digest, key.digest);

    let scene = json!({
        "background": 0, "width": 4000, "castleSet": 0, "session": "verify",
        "showEnemy": false, "showPlayer": false, "showEffects": false,
        "viewportWidth": 960,
    });
    session.data.top_cuts[0] = vec![
        render::Cut {
            x: 0,
            y: 0,
            width: 8,
            height: 8
        };
        109
    ];
    session.data.key = serde_json::from_value::<crate::scene::Input>(scene.clone())
        .unwrap()
        .key();
    let mut frame_request: Request = serde_json::from_value(json!({
        "scene": scene, "session": "verify",
        "input": {"ticks": 5, "control": 0, "phase": 0, "x": 0, "y": 0}
    }))
    .unwrap();
    let time = std::time::Instant::now();
    let frame = session
        .frame(&mut frame_request, None, time, |_| Ok(()))
        .unwrap();
    let json = serde_json::to_value(&frame).unwrap();
    assert_eq!(json["replayCheckpoint"]["frame"], 5);
    assert_eq!(json["replayCheckpoint"]["displayTick"], 5);
    assert_eq!(json["replayCheckpoint"]["seed"], json["runtime"]["seed"]);
    assert_eq!(json["replayTrace"].as_array().unwrap().len(), 10);
    for (magic, compact) in [(b"KBF1", false), (b"KBP1", true)] {
        let bytes = if compact {
            crate::battle_wire::encode_compact(
                &frame,
                &[],
                time,
                crate::battle_wire::FrameCompression::Raw,
            )
        } else {
            crate::battle_wire::encode(&frame, &[], time, crate::battle_wire::FrameCompression::Raw)
        }
        .unwrap();
        assert_eq!(&bytes[..4], magic);
        let size = u32::from_le_bytes(bytes[4..8].try_into().unwrap()) as usize;
        let header: Value = serde_json::from_slice(&bytes[32..32 + size]).unwrap();
        assert_eq!(header["replayCheckpoint"], json["replayCheckpoint"]);
        assert_eq!(header["replayTrace"], json["replayTrace"]);
    }
}

#[test]
fn actor_camera_rounds_after_the_pose_anchor_across_the_left_edge() {
    let mut session = actor_local_session();
    session
        .core
        .advance(&battle_screen::Input {
            ticks: 4,
            ..Default::default()
        })
        .unwrap();
    let raw = session.core.actors().unwrap().0[1][1].words[3];
    let seed = session.core.production().unwrap().1;
    assert!(raw > 0);
    for view in [960, 961] {
        for dx in [-247, -7, 0, 7, 247, 517] {
            let input: crate::scene::Input = serde_json::from_value(json!({
                "background": 0, "width": 4000, "castleSet": 0, "battleRows": 2,
                "showEnemy": false, "showPlayer": false, "showEffects": false,
                "viewportWidth": view, "zoom": 1., "center": f64::from(raw + dx) / 10. + 480.
            }))
            .unwrap();
            for mode in [MotionDrawMode::PerPart, MotionDrawMode::Batched] {
                let image = session
                    .draw(&input, 0, None, &mut ActorDrawRanges::default(), mode)
                    .unwrap();
                let camera =
                    ((image.layout.center - 480. / image.layout.zoom) * 10.).round() as i32;
                let margin = f64::from(view - 960) / 2.;
                let expected = (f64::from((raw - camera) / 10 + 51) + margin).trunc()
                    * image.layout.zoom
                    + margin * (1. - image.layout.zoom);
                let actor = image.commands.iter().find(|c| c.texture == 40).unwrap();
                assert!(
                    (actor.points[0] - expected).abs() < 1e-6,
                    "raw={raw} camera={camera} view={view} x={} expected={expected}",
                    actor.points[0]
                );
            }
        }
    }
    assert_eq!(session.core.production().unwrap().1, seed);
}

#[test]
fn damage_effect_anchors_match_camera_in_live_draw() {
    // JP16.1.0の独立演出8系統（バリア・悪魔シールドは通常破壊と能力破壊を分ける）。
    // 実際に出撃して抽選→被弾→解決→表示まで通す。画像の代わりに原点既知の1部品を使う。
    let clocks = [
        [0x10e8, 36, 35],
        [0x2248, -1, 25],
        [0x2360, 48, 47],
        [0x2398, 42, 41],
        [0x2520, 40, 39],
        [0x2558, 43, 42],
        [0x35b8, 36, 35],
        [0x3628, 26, 25],
        [0x16480, 36, 35],
        [0x16560, 25, 24],
        [0x2328, 26, 25],
        [0x2478, 14, 13],
        [0x24b0, 14, 13],
        [0x24e8, 13, 12],
    ];
    let mut checks = 0;
    let mut errors = 0;
    for &[phase, encoded, plain] in &clocks[..10] {
        let mut session = actor_local_scenario(|c, a, e| {
            c.effect_clocks[..clocks.len()].copy_from_slice(&clocks);
            c.hit.effects.target_count = 1;
            c.hit.effects.scenario_level = 1;
            a[2] = 21;
            a[4] = 90;
            e[2] = 59;
            e[4] = 90;
            if phase != 0x2248 {
                e[0] = 1_000_000;
                e[19] = 0;
                e[45..48].fill(0);
            }
            match phase {
                0x10e8 => a[31] = 100,
                0x2248 => a[52] = 1,
                0x2360 => e[64] = 100,
                0x2398 => {
                    e[64] = 2000;
                    a[70] = 100;
                }
                0x2520 => {
                    e[87] = 100;
                    e[93] = 1;
                }
                0x2558 => {
                    e[87] = 2000;
                    e[93] = 1;
                    a[95] = 100;
                }
                0x35b8 => {
                    a[82] = 100;
                    a[83] = 25;
                }
                0x16480 => {
                    a[112] = 10;
                    e[15] = 1;
                }
                0x3628 | 0x16560 => {
                    e[3] = 10;
                    e[5] = 350;
                    e[12] = 6;
                    e[59] = 1;
                    let col = if phase == 0x3628 { 79 } else { 111 };
                    e[col] = 100;
                    e[col + 1] = 10;
                }
                _ => unreachable!(),
            }
        });
        for clock in clocks {
            session
                .data
                .effects
                .insert((6, 0, clock[0]), actor_local_clip(100 + clock[0], 0));
        }
        let offset = if matches!(phase, 0x2248 | 0x2360 | 0x2398 | 0x2520 | 0x2558) {
            0
        } else {
            68
        };
        let mut last = 0;
        for tick in 0..230 {
            session
                .core
                .advance(&battle_screen::Input {
                    ticks: 1,
                    control: if tick == 1 { 1000 } else { 0 },
                    ..Default::default()
                })
                .unwrap();
            let visuals = session.core.visuals().unwrap();
            if let Some(v) = visuals
                .iter()
                .find(|v| v.kind == 6 && v.phase == phase)
                .copied()
            {
                assert_eq!(v.frame, last + 1, "tick={tick} phase={phase:x}");
                last = v.frame;
                if v.frame != 1 {
                    continue;
                }
                let target = if matches!(phase, 0x3628 | 0x16560) {
                    0
                } else {
                    1
                };
                let target_x = session.core.actors().unwrap().0[target][1].words[3];
                // 個体への5種の命中点は X−437−10×乱数、ゾンビキラーは X+250−10×乱数。
                let raw = (v.x - offset) * 10
                    + (target_x - if offset == 68 { 437 } else { 0 }).rem_euclid(10);
                let seed = session.core.production().unwrap().1;
                for (view, zoom, center) in [
                    (1280, 1., 800.),
                    (1281, 1., 800.7),
                    (1422, 0.75, 900.),
                    (1423, 0.75, 900.3),
                ] {
                    let input: crate::scene::Input = serde_json::from_value(json!({
                        "background":0,"width":4000,"castleSet":0,
                        "showEnemy":false,"showPlayer":false,"showEffects":false,"battleRows":2,
                        "viewportWidth":view,"zoom":zoom,"center":center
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
                        let commands: Vec<_> = image
                            .commands
                            .iter()
                            .filter(|cmd| cmd.texture == 100 + phase)
                            .collect();
                        assert_eq!(
                            commands.len(),
                            1,
                            "phase={phase:x},view={view},x={},y={}",
                            v.x,
                            v.y
                        );
                        let z = image.layout.zoom;
                        let camera = ((image.layout.center - 480. / z) * 10.).round() as i32;
                        let margin = view - 960;
                        let local = (raw - camera) / 10 + margin / 2 + offset;
                        let x = f64::from(local) * z + f64::from(margin) * 0.5 * (1. - z);
                        let y = image.layout.y_origin
                            + (f64::from(v.y) - image.layout.y_origin + image.layout.y_offset) * z;
                        let dx = 10. * z;
                        let dy = 8. * z;
                        let expected = [x, y, x, y + dy, x + dx, y + dy, x + dx, y];
                        if commands[0].points[..8]
                            .iter()
                            .zip(expected)
                            .any(|(actual, refval)| (actual - refval).abs() > 0.001)
                        {
                            errors += 1;
                        }
                        checks += 1;
                    }
                }
                assert_eq!(session.core.production().unwrap().1, seed);
            } else if last > 0 {
                break;
            }
        }
        let length = if matches!(phase, 0x10e8 | 0x2248 | 0x2360 | 0x2398 | 0x2520 | 0x2558) {
            plain
        } else {
            encoded
        };
        println!("phase={phase:x} last={last} length={length} checks={checks} errors={errors}");
        assert_eq!(last, length - 1, "phase={phase:x}");
    }
    assert_eq!((checks, errors), (120, 0));
}
