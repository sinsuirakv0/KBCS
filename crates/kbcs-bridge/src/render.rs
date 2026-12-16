use serde::{Deserialize, Serialize};

#[repr(C)]
#[derive(Clone, Copy, serde::Serialize, serde::Deserialize)]
struct Part {
    cells: [i32; 13],
}
#[repr(C)]
#[derive(Clone, Copy, Serialize, serde::Deserialize)]
pub struct Cut {
    pub x: i32,
    pub y: i32,
    pub width: i32,
    pub height: i32,
}
#[repr(C)]
#[derive(Clone, Copy, serde::Serialize, serde::Deserialize)]
struct Key {
    frame: i32,
    value: i32,
    easing: i32,
    power: i32,
}
#[repr(C)]
#[derive(Clone, Copy, serde::Serialize, serde::Deserialize)]
struct Track {
    part: i32,
    property: i32,
    repeat: i32,
    first: i32,
    count: i32,
}
#[repr(C)]
struct PoseInput {
    units: [i32; 3],
    frame: i32,
    repeat: i32,
    anchor: i32,
    facing: i32,
    config: [i32; 6],
    root_override: i32,
    root: [f64; 5],
}
#[repr(C)]
#[derive(Default, Clone, Copy, Serialize, Deserialize, Debug, PartialEq)]
pub struct Packet {
    pub part: i32,
    pub cut: i32,
    pub blend: i32,
    #[serde(default, skip_serializing_if = "is_zero")]
    pub texture: i32,
    pub opacity: f64,
    pub points: [i32; 8],
}
fn is_zero(value: &i32) -> bool {
    *value == 0
}
#[repr(C)]
#[derive(Clone, Copy)]
pub struct RenderTexture {
    pub first_cut: i32,
    pub cut_count: i32,
    pub width: i32,
    pub height: i32,
    pub whole: i32,
}
#[repr(C)]
struct PoseTextures {
    textures: *const RenderTexture,
    count: i32,
    direct: i32,
    group_zero: i32,
}
#[repr(C)]
#[derive(Clone, Default)]
pub struct PoseGeometry {
    matrix: [f32; 6],
    points: [i32; 8],
}
enum PoseRoot {
    Absolute([f64; 5]),
    Scale([i32; 2]),
}
#[repr(C)]
#[derive(Default, Debug)]
pub struct WarpPose {
    pub scale: f32,
    pub y: i32,
    pub alpha: i32,
}
#[repr(C)]
#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct SceneInput {
    pub width: f64,
    pub center: f64,
    pub zoom: f64,
    pub cut_height: i32,
    pub castle: [i32; 3],
    pub focus: i32,
    #[serde(default)]
    pub viewport_width: i32,
    #[serde(default)]
    pub battle_rows: i32,
}
#[repr(C)]
#[derive(Default, Serialize)]
pub struct Layout {
    pub width: f64,
    pub center: f64,
    pub zoom: f64,
    pub minimum: f64,
    pub top: f64,
    pub bottom: f64,
    pub enemy: [f64; 4],
    pub player_x: f64,
    pub viewport_width: f64,
    pub y_origin: f64,
    pub y_offset: f64,
}
#[repr(C)]
#[derive(Default, Clone, Serialize)]
pub struct Command {
    pub texture: i32,
    pub layer: i32,
    pub count: i32,
    pub blend: i32,
    pub opacity: f64,
    pub points: [f64; 16],
    pub cut: [i32; 4],
    pub colors: [i32; 6],
}
#[repr(C)]
pub struct PaintInput {
    pub scene: SceneInput,
    pub cut: [i32; 4],
    pub top: [i32; 4],
    pub colors: [i32; 12],
    pub overlay: [i32; 7],
    pub self_sizes: [i32; 6],
    pub show_enemy: i32,
    pub show_player: i32,
}
#[repr(C)]
pub struct SpriteInput {
    pub rect: [f64; 4],
    pub angle: f64,
    pub opacity: f64,
    pub texture: i32,
    pub layer: i32,
    pub blend: i32,
    pub cut: [i32; 4],
}
unsafe extern "C" {
    fn kbcs_core_warp_pose(
        input: *const PoseInput,
        parts: *const Part,
        count: i32,
        tracks: *const Track,
        track_count: i32,
        keys: *const Key,
        key_count: i32,
        output: *mut WarpPose,
    ) -> u32;
    fn kbcs_core_warp_packets(
        warp: *const WarpPose,
        anchor: *const i32,
        origin: *const i32,
        input: *const Packet,
        count: i32,
        output: *mut Packet,
    ) -> u32;
    fn kbcs_core_pose_point(
        input: *const PoseInput,
        parts: *const Part,
        count: i32,
        cuts: *const Cut,
        cut_count: i32,
        tracks: *const Track,
        track_count: i32,
        keys: *const Key,
        key_count: i32,
        geometry: *mut PoseGeometry,
        out: *mut i32,
    ) -> u32;
    fn kbcs_core_motion_lengths(
        tracks: *const Track,
        count: i32,
        keys: *const Key,
        key_count: i32,
        out: *mut i32,
    ) -> u32;
    fn kbcs_core_live_scene_paint(
        input: *const PaintInput,
        slot_slide: i32,
        player_castle_state: i32,
        battle_frame: i32,
        layout: *mut Layout,
        output: *mut Command,
        capacity: i32,
        written: *mut i32,
    ) -> u32;
    fn kbcs_core_scene_sprite(
        layout: *const Layout,
        input: *const SpriteInput,
        output: *mut Command,
    ) -> u32;
    fn kbcs_core_scene_transform(
        layout: *const Layout,
        input: *const Command,
        x: f64,
        y: f64,
        angle: f64,
        output: *mut Command,
    ) -> u32;
    fn kbcs_core_scene_pose_commands(
        layout: *const Layout,
        packets: *const Packet,
        count: i32,
        cuts: *const Cut,
        cut_count: i32,
        texture: i32,
        origin: *const f64,
        clip: i32,
        output: *mut Command,
        written: *mut i32,
        culled: *mut i32,
    ) -> u32;
}
pub fn paint<'a>(
    input: &PaintInput,
    output: &'a mut [Command],
) -> Result<(Layout, &'a [Command]), u32> {
    battle_paint(input, 0, output)
}
pub fn battle_paint<'a>(
    input: &PaintInput,
    slot_slide: i32,
    output: &'a mut [Command],
) -> Result<(Layout, &'a [Command]), u32> {
    live_paint(input, slot_slide, 0, 0, output)
}

pub fn live_paint<'a>(
    input: &PaintInput,
    slot_slide: i32,
    player_castle_state: i32,
    battle_frame: i32,
    output: &'a mut [Command],
) -> Result<(Layout, &'a [Command]), u32> {
    let mut layout = Layout::default();
    let mut written = 0;
    let code = unsafe {
        kbcs_core_live_scene_paint(
            input,
            slot_slide,
            player_castle_state,
            battle_frame,
            &mut layout,
            output.as_mut_ptr(),
            output.len() as i32,
            &mut written,
        )
    };
    if code != 0 {
        return Err(code);
    }
    Ok((layout, output.get(..written as usize).ok_or(2u32)?))
}

#[test]
fn player_castle_shakes_on_odd_battle_frames() {
    let input = PaintInput {
        scene: SceneInput {
            width: 5000.,
            center: 1000.,
            zoom: 0.5,
            cut_height: 510,
            castle: [0, 0, 100],
            focus: 4,
            viewport_width: 960,
            battle_rows: 0,
        },
        cut: [0, 0, 960, 510],
        top: [0; 4],
        colors: [0; 12],
        overlay: [0, 0, 0, 0, 0, 0, -1],
        self_sizes: [157, 126, 160, 125, 180, 173],
        show_enemy: 1,
        show_player: 1,
    };
    let mut baseline = vec![Command::default(); 16];
    let (_, baseline) = paint(&input, &mut baseline).unwrap();
    assert_eq!(
        baseline
            .iter()
            .filter(|c| (2..=4).contains(&c.texture))
            .count(),
        3
    );
    for (command, [width, height]) in baseline
        .iter()
        .filter(|c| (2..=4).contains(&c.texture))
        .zip([[199, 160], [203, 158], [228, 219]])
    {
        assert_eq!(command.points[4] - command.points[0], f64::from(width) * 0.5);
        assert_eq!(command.points[3] - command.points[1], f64::from(height) * 0.5);
    }
    let mut output = vec![Command::default(); 16];
    for (state, frame, shift) in [(0, 1, 0.), (1, 1, 2.), (2, 2, 0.), (2, 3, 2.)] {
        let (_, actual) = live_paint(&input, 0, state, frame, &mut output).unwrap();
        assert_eq!(actual.len(), baseline.len());
        for (base, command) in baseline.iter().zip(actual) {
            assert_eq!(command.texture, base.texture);
            let dx = if (2..=4).contains(&base.texture) {
                shift
            } else {
                0.
            };
            for i in 0..8 {
                assert_eq!(
                    command.points[i],
                    base.points[i] + if i % 2 == 0 { dx } else { 0. }
                );
            }
        }
    }
}

pub fn sprite(layout: &Layout, input: &SpriteInput) -> Result<Command, u32> {
    let mut command = Command::default();
    let code = unsafe { kbcs_core_scene_sprite(layout, input, &mut command) };
    if code == 0 { Ok(command) } else { Err(code) }
}
pub fn transform(
    layout: &Layout,
    input: &Command,
    x: f64,
    y: f64,
    angle: f64,
) -> Result<Command, u32> {
    let mut command = Command::default();
    let code = unsafe { kbcs_core_scene_transform(layout, input, x, y, angle, &mut command) };
    if code == 0 { Ok(command) } else { Err(code) }
}

pub fn append_pose_commands(
    layout: &Layout,
    packets: &[Packet],
    cuts: &[Cut],
    texture: i32,
    origin: [f64; 2],
    clip: bool,
    output: &mut Vec<Command>,
) -> Result<usize, u32> {
    if packets.is_empty() {
        return Ok(0);
    }
    let count = i32::try_from(packets.len()).map_err(|_| 1u32)?;
    let cut_count = i32::try_from(cuts.len()).map_err(|_| 1u32)?;
    output.reserve(packets.len());
    let (mut written, mut culled) = (0, 0);
    // C++は渡した空き容量の先頭にだけ書く。成功して初期化済みの件数を確認した後に長さを伸ばす。
    let code = unsafe {
        kbcs_core_scene_pose_commands(
            layout,
            packets.as_ptr(),
            count,
            cuts.as_ptr(),
            cut_count,
            texture,
            origin.as_ptr(),
            i32::from(clip),
            output.spare_capacity_mut().as_mut_ptr().cast(),
            &mut written,
            &mut culled,
        )
    };
    if code != 0 {
        return Err(code);
    }
    if !(0..=count).contains(&written) || !(0..=count - written).contains(&culled) {
        return Err(1);
    }
    unsafe { output.set_len(output.len() + written as usize) };
    Ok(culled as usize)
}

#[test]
fn pose_commands_keep_projected_bits_and_skip_only_quads_outside_the_view() {
    let cuts = [Cut { x: 1, y: 2, width: 4, height: 6 }];
    let layout = Layout { center: 480., zoom: 1., viewport_width: 960., ..Layout::default() };
    let packet = |x, y| Packet {
        blend: 1,
        opacity: -0.25,
        points: [x, y, x, y + 4, x + 4, y + 4, x + 4, y],
        ..Packet::default()
    };
    let packets = [packet(3, 2), packet(-9, 2), packet(3, -9), packet(3, 642), packet(961, 2)];
    let mut all = Vec::new();
    assert_eq!(append_pose_commands(&layout, &packets, &cuts, 3, [0., 0.], false, &mut all), Ok(0));
    for (packet, command) in packets.iter().zip(&all) {
        let mut original = Command {
            texture: 3, layer: 2, count: 4, blend: packet.blend, opacity: packet.opacity,
            cut: [1, 2, 4, 6], colors: [0, 0, 0, 0, 1, 0], ..Command::default()
        };
        for (to, from) in original.points.iter_mut().zip(packet.points) {
            *to = f64::from(from);
        }
        let expected = transform(&layout, &original, 0., 0., 0.).unwrap();
        assert_eq!(command.points.map(f64::to_bits), expected.points.map(f64::to_bits));
        assert_eq!(serde_json::to_value(command).unwrap(), serde_json::to_value(expected).unwrap());
    }
    let before = all.len();
    assert_eq!(append_pose_commands(&layout, &packets, &cuts, 3, [0., 0.], true, &mut all), Ok(3));
    assert_eq!(all.len(), before + 2);
    assert_eq!(all[before].points, all[0].points);
    assert_eq!(all[before + 1].points, all[4].points);
}
unsafe extern "C" {
    fn kbcs_core_pose_textures(
        input: *const PoseInput,
        parts: *const Part,
        count: i32,
        cuts: *const Cut,
        cut_count: i32,
        tracks: *const Track,
        track_count: i32,
        keys: *const Key,
        key_count: i32,
        textures: *const PoseTextures,
        geometry: *mut PoseGeometry,
        output: *mut Packet,
        written: *mut i32,
    ) -> u32;
    fn kbcs_core_battle_scene_layout(
        input: *const SceneInput,
        slot_slide: i32,
        output: *mut Layout,
    ) -> u32;
}
pub fn layout(input: &SceneInput) -> Result<Layout, u32> {
    battle_layout(input, 0)
}
pub fn battle_layout(input: &SceneInput, slot_slide: i32) -> Result<Layout, u32> {
    let mut output = Layout::default();
    let code = unsafe { kbcs_core_battle_scene_layout(input, slot_slide, &mut output) };
    if code == 0 { Ok(output) } else { Err(code) }
}

#[test]
fn battle_zoom_and_scroll_limits_use_native_width_at_every_aspect() {
    let mut input = SceneInput {
        width: 5000.,
        center: 0.,
        zoom: 0.1,
        cut_height: 510,
        castle: [0; 3],
        focus: 0,
        viewport_width: 1422,
        battle_rows: 2,
    };
    for viewport in [960, 1422, 1493] {
        input.viewport_width = viewport;
        input.center = -1e6;
        let left = layout(&input).unwrap();
        assert_eq!((left.zoom, left.center), (0.49, 480. / 0.49));
        input.center = 1e6;
        let right = layout(&input).unwrap();
        assert_eq!(right.center, 40.8 + 480. / 0.49);
    }
    input.zoom = 2.;
    assert_eq!(layout(&input).unwrap().zoom, 0.8803);
    input.focus = 4;
    let ending = battle_layout(&input, 1000).unwrap();
    assert_eq!((ending.zoom, ending.y_offset), (0.9633, -15.));
    input.battle_rows = 1;
    let single = layout(&input).unwrap();
    assert_eq!((single.zoom, single.center), (1., 1520.));
}
#[derive(serde::Serialize, serde::Deserialize)]
pub struct Model {
    parts: Vec<Part>,
    pub cuts: Vec<Cut>,
    tracks: Vec<Track>,
    keys: Vec<Key>,
    units: [i32; 3],
    configs: Vec<[i32; 6]>,
    #[serde(default)]
    retains_geometry: bool,
}
fn columns<const N: usize>(line: &str) -> Result<[i32; N], String> {
    let values = line
        .split(',')
        .take(N)
        .map(|v| {
            v.trim()
                .parse::<i32>()
                .map_err(|_| format!("整数列が不正です: {line}"))
        })
        .collect::<Result<Vec<_>, _>>()?;
    values
        .try_into()
        .map_err(|_| "原本の列数が不足しています".into())
}
fn lines(text: &str) -> Vec<&str> {
    text.trim_start_matches('\u{feff}')
        .lines()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .collect()
}
fn line<'a>(lines: &[&'a str], cursor: &mut usize) -> Result<&'a str, String> {
    let value = lines
        .get(*cursor)
        .copied()
        .ok_or("原本が途中で終わっています")?;
    *cursor += 1;
    Ok(value)
}
fn count(lines: &[&str], cursor: &mut usize, max: usize) -> Result<usize, String> {
    let value = line(lines, cursor)?
        .parse::<usize>()
        .map_err(|_| "原本の件数が不正です")?;
    if value > max {
        return Err("原本の件数が上限を超えています".into());
    }
    Ok(value)
}
impl Model {
    pub fn warp_pose(&self, frame: i32) -> Result<WarpPose, u32> {
        let input = PoseInput {
            units: self.units,
            frame,
            repeat: 0,
            anchor: 0,
            facing: 1,
            config: [0; 6],
            root_override: 0,
            root: [0.; 5],
        };
        let mut out = WarpPose::default();
        let code = unsafe {
            kbcs_core_warp_pose(
                &input,
                self.parts.as_ptr(),
                self.parts.len() as i32,
                self.tracks.as_ptr(),
                self.tracks.len() as i32,
                self.keys.as_ptr(),
                self.keys.len() as i32,
                &mut out,
            )
        };
        if code == 0 { Ok(out) } else { Err(code) }
    }
    pub fn clock_lengths(&self) -> Result<[i32; 2], u32> {
        let mut out = [0; 2];
        let code = unsafe {
            kbcs_core_motion_lengths(
                self.tracks.as_ptr(),
                self.tracks.len() as i32,
                self.keys.as_ptr(),
                self.keys.len() as i32,
                out.as_mut_ptr(),
            )
        };
        if code == 0 { Ok(out) } else { Err(code) }
    }
    pub fn parse(
        cut_text: &str,
        model_text: &str,
        animation: Option<&str>,
    ) -> Result<Self, String> {
        let source = lines(cut_text);
        if source.first() != Some(&"[imgcut]") {
            return Err("imgcut形式が不正です".into());
        }
        let mut cursor = 3;
        let n = count(&source, &mut cursor, 8192)?;
        let cuts = (0..n)
            .map(|_| {
                let [x, y, width, height] = columns(line(&source, &mut cursor)?)?;
                Ok(Cut {
                    x,
                    y,
                    width,
                    height,
                })
            })
            .collect::<Result<Vec<_>, String>>()?;
        let source = lines(model_text);
        if !["[modelanim:model]", "[modelanim:model2]", "[mamodel]"]
            .contains(&source.first().copied().unwrap_or(""))
        {
            return Err("mamodel形式が不正です".into());
        }
        let mut cursor = 1;
        let version = count(&source, &mut cursor, 32)?;
        let n = count(&source, &mut cursor, 4096)?;
        let parts = (0..n)
            .map(|_| {
                Ok(Part {
                    cells: columns(line(&source, &mut cursor)?)?,
                })
            })
            .collect::<Result<Vec<_>, String>>()?;
        let units = if version >= 1 {
            columns(line(&source, &mut cursor)?)?
        } else {
            [100, 360, 255]
        };
        let mut configs = Vec::new();
        if version >= 3 {
            let n = count(&source, &mut cursor, 4096)?;
            for _ in 0..n {
                configs.push(columns(line(&source, &mut cursor)?)?);
            }
        }
        let (mut tracks, mut keys) = (Vec::new(), Vec::new());
        if let Some(text) = animation {
            let source = lines(text);
            if ![
                "[modelanim:animation]",
                "[modelanim:animation2]",
                "[maanim]",
            ]
            .contains(&source.first().copied().unwrap_or(""))
            {
                return Err("maanim形式が不正です".into());
            }
            let mut cursor = 1;
            let version = count(&source, &mut cursor, 32)?;
            let n = count(&source, &mut cursor, 32768)?;
            for _ in 0..n {
                let [part, property, repeat] = columns(line(&source, &mut cursor)?)?;
                let n = count(&source, &mut cursor, 262144)?;
                if keys.len() + n > 262144 {
                    return Err("モーションのキーが多すぎます".into());
                }
                tracks.push(Track {
                    part,
                    property,
                    repeat,
                    first: keys.len() as i32,
                    count: n as i32,
                });
                for _ in 0..n {
                    let row = line(&source, &mut cursor)?;
                    let [frame, value, easing, power] = if version == 0 {
                        let [frame, value, easing] = columns(row)?;
                        [frame, value, easing, 0]
                    } else {
                        columns(row)?
                    };
                    keys.push(Key {
                        frame,
                        value,
                        easing,
                        power,
                    });
                }
            }
        }
        let cut_count = cuts.len() as i32;
        let invalid = |cut| cut < 0 || cut >= cut_count;
        let retains_geometry = parts.iter().any(|part| part.cells[1] >= 0 && invalid(part.cells[2]))
            || tracks.iter().any(|track| match track.property {
                // 非描画グループも、IDが切り替わると元のcutを参照する。
                1 => track.count > 0 && parts.get(track.part as usize)
                    .is_some_and(|part| invalid(part.cells[2])),
                2 => {
                    let first = track.first as usize;
                    let rows = &keys[first..first + track.count as usize];
                    // 3点以上のラグランジュ補間はキーの値域を超え得る。
                    rows.iter().any(|key| invalid(key.value))
                        || rows.windows(3).any(|run| run[0].easing == 3 && run[1].easing == 3)
                }
                _ => false,
            });
        Ok(Self {
            parts,
            cuts,
            tracks,
            keys,
            units,
            configs,
            retains_geometry,
        })
    }
    pub fn pose(
        &self,
        frame: i32,
        repeat: bool,
        anchor: bool,
        facing: i32,
    ) -> Result<Vec<Packet>, u32> {
        self.pose_with_root(frame, repeat, anchor, facing, None)
    }
    pub fn native_point(&self, frame: i32, config_index: usize) -> Result<[i32; 2], u32> {
        self.point(frame, config_index, &self.tracks, &self.keys)
    }
    /// pose_config と同じく設定点を持たないモデルは原点をずらさない。
    pub fn origin_x(&self, frame: i32) -> Result<i32, u32> {
        if self.configs.is_empty() {
            Ok(0)
        } else {
            self.native_point(frame, 0).map(|point| point[0])
        }
    }
    pub fn contact(&self, config_index: usize) -> Result<[i32; 2], u32> {
        self.point(0, config_index, &[], &[])
    }
    fn point(&self, frame: i32, config_index: usize, tracks: &[Track], keys: &[Key]) -> Result<[i32; 2], u32> {
        let config = *self.configs.get(config_index).ok_or(1u32)?;
        self.transformed_point(frame, config, tracks, keys)
    }
    /// JP16.1.0 0070a408 → 00470ccc。特殊城ではConfig1の部位で、
    /// XにだけConfig0からの差を渡す。変換後の座標同士を引くのではない。
    pub fn castle_health_point(&self, frame: i32) -> Result<[i32; 2], u32> {
        let mut hp = *self.configs.get(1).ok_or(1u32)?;
        hp[2] = hp[2].wrapping_sub(self.configs[0][2]);
        self.transformed_point(frame, hp, &self.tracks, &self.keys)
    }
    fn transformed_point(
        &self,
        frame: i32,
        config: [i32; 6],
        tracks: &[Track],
        keys: &[Key],
    ) -> Result<[i32; 2], u32> {
        let mut input = PoseInput {
            units: self.units,
            frame,
            repeat: 0,
            anchor: 0,
            facing: 1,
            config,
            root_override: 0,
            root: [0.; 5],
        };
        let mut out = [0; 2];
        let mut history = if self.retains_geometry && !tracks.is_empty() && frame > 0 {
            self.geometry()
        } else {
            Vec::new()
        };
        let geometry = if history.is_empty() { std::ptr::null_mut() } else { history.as_mut_ptr() };
        let mut evaluate = |input: &PoseInput| unsafe {
            kbcs_core_pose_point(
                input,
                self.parts.as_ptr(),
                self.parts.len() as i32,
                self.cuts.as_ptr(),
                self.cuts.len() as i32,
                tracks.as_ptr(),
                tracks.len() as i32,
                keys.as_ptr(),
                keys.len() as i32,
                geometry,
                out.as_mut_ptr(),
            )
        };
        if !history.is_empty() {
            self.replay_geometry(&mut input, &mut evaluate)?;
        }
        let code = evaluate(&input);
        if code == 0 { Ok(out) } else { Err(code) }
    }
    pub fn pose_config(
        &self,
        frame: i32,
        config_index: usize,
        facing: i32,
    ) -> Result<Vec<Packet>, u32> {
        self.pose_internal(frame, false, true, facing, None, config_index, true, None, None)
    }
    pub fn pose_scaled(&self, frame: i32, scale: [i32; 2]) -> Result<Vec<Packet>, u32> {
        self.pose_internal(frame, false, false, 1, Some(PoseRoot::Scale(scale)), 0, false, None, None)
    }
    pub fn pose_with_root(
        &self,
        frame: i32,
        repeat: bool,
        anchor: bool,
        facing: i32,
        root: Option<[f64; 5]>,
    ) -> Result<Vec<Packet>, u32> {
        self.pose_internal(frame, repeat, anchor, facing, root.map(PoseRoot::Absolute), 0, false, None, None)
    }
    pub fn geometry(&self) -> Vec<PoseGeometry> {
        vec![PoseGeometry::default(); self.parts.len()]
    }
    // cutはModel内の平坦な配列を参照し、描画順とパケットのtextureを保持する。
    pub fn pose_atlases(
        &self, frame: i32, facing: i32, textures: &[RenderTexture], direct: Option<i32>,
        group_zero: bool, geometry: &mut [PoseGeometry],
    ) -> Result<Vec<Packet>, u32> {
        let atlases = PoseTextures {
            textures: textures.as_ptr(),
            count: i32::try_from(textures.len()).map_err(|_| 1u32)?,
            direct: direct.unwrap_or(-1),
            group_zero: i32::from(group_zero),
        };
        self.pose_internal(frame, false, false, facing, None, 0, false, Some(&atlases), Some(geometry))
    }
    #[allow(clippy::too_many_arguments)]
    fn pose_internal(
        &self,
        frame: i32,
        repeat: bool,
        anchor: bool,
        facing: i32,
        root: Option<PoseRoot>,
        config_index: usize,
        native_anchor: bool,
        textures: Option<&PoseTextures>,
        geometry: Option<&mut [PoseGeometry]>,
    ) -> Result<Vec<Packet>, u32> {
        let inherited = geometry.is_some();
        let mut history = Vec::new();
        let geometry = match geometry {
            Some(value) if value.len() == self.parts.len() => value.as_mut_ptr(),
            Some(_) => return Err(1),
            None if self.retains_geometry && frame > 0 => {
                history.resize(self.parts.len(), PoseGeometry::default());
                history.as_mut_ptr()
            }
            None => std::ptr::null_mut(),
        };
        let (root_override, root) = match root {
            Some(PoseRoot::Absolute(values)) => (1, values),
            Some(PoseRoot::Scale([x, y])) => (2, [f64::from(x), f64::from(y), 0., 0., 0.]),
            None => (0, [0.; 5]),
        };
        let mut input = PoseInput {
            units: self.units,
            frame,
            repeat: i32::from(repeat),
            anchor: if anchor && self.configs.get(config_index).is_some() {
                if native_anchor { 2 } else { 1 }
            } else {
                0
            },
            facing,
            config: self.configs.get(config_index).copied().unwrap_or_default(),
            root_override,
            root,
        };
        let mut packets = vec![Packet::default(); self.parts.len()];
        let mut written = 0;
        // バッファの所有者は呼出側。C++は描画デバイスやポインタを保持しない。
        let mut evaluate = |input: &PoseInput| unsafe {
            kbcs_core_pose_textures(
                input,
                self.parts.as_ptr(),
                self.parts.len() as i32,
                self.cuts.as_ptr(),
                self.cuts.len() as i32,
                self.tracks.as_ptr(),
                self.tracks.len() as i32,
                self.keys.as_ptr(),
                self.keys.len() as i32,
                textures.map_or(std::ptr::null(), std::ptr::from_ref),
                geometry,
                packets.as_mut_ptr(),
                &mut written,
            )
        };
        if !inherited && !history.is_empty() {
            self.replay_geometry(&mut input, &mut evaluate)?;
        }
        let code = evaluate(&input);
        if code != 0 {
            return Err(code);
        }
        packets.truncate(written as usize);
        Ok(packets)
    }
    fn replay_geometry(&self, input: &mut PoseInput, mut evaluate: impl FnMut(&PoseInput) -> u32) -> Result<(), u32> {
        let [total, last] = self.clock_lengths()?;
        let mut end = input.frame;
        if total >= 0 {
            end = end.min(last.max(total.saturating_sub(1)));
        }
        if input.repeat != 0 {
            let display_end = self.tracks.iter().filter(|track| track.count > 0).fold(1_i64, |end, track| {
                let first = i64::from(self.keys[track.first as usize].frame);
                let last = i64::from(self.keys[(track.first + track.count - 1) as usize].frame);
                end.max(last).max(if track.repeat == -1 { last } else { first + (last-first)*i64::from(track.repeat) })
            });
            end = i64::from(input.frame).rem_euclid(display_end + 1) as i32;
        }
        // 描画と設定点を同じ0Fからの保持状態で評価する。
        input.repeat = 0;
        for previous in 0..end {
            input.frame = previous;
            let code = evaluate(input);
            if code != 0 {
                return Err(code);
            }
        }
        input.frame = end;
        Ok(())
    }

}
pub fn warp_packets(
    warp: &WarpPose,
    anchor: [i32; 4],
    origin: [i32; 2],
    input: &[Packet],
) -> Result<Vec<Packet>, u32> {
    let count = i32::try_from(input.len()).map_err(|_| 1u32)?;
    let mut out = vec![Packet::default(); input.len()];
    let code = unsafe {
        kbcs_core_warp_packets(
            warp,
            anchor.as_ptr(),
            origin.as_ptr(),
            input.as_ptr(),
            count,
            out.as_mut_ptr(),
        )
    };
    if code == 0 { Ok(out) } else { Err(code) }
}

#[test]
fn integer_pose_reference_vectors() {
    let fixture: serde_json::Value = serde_json::from_str(
        include_str!("../../../native/kbcs-core/tests/pose-vectors.json")
            .trim_start_matches('\u{feff}'),
    )
    .unwrap();
    for case in fixture["cases"].as_array().unwrap() {
        let input = &case["input"];
        let model = Model::parse(
            input["cut"].as_str().unwrap(),
            input["model"].as_str().unwrap(),
            input["animation"].as_str(),
        )
        .unwrap();
        for vector in case["vectors"].as_array().unwrap() {
            let packets = model
                .pose(
                    vector["frame"].as_i64().unwrap() as i32,
                    vector["loop"].as_bool().unwrap(),
                    true,
                    vector["facing"].as_i64().unwrap() as i32,
                )
                .unwrap();
            let expected =
                serde_json::from_value::<Vec<Packet>>(vector["packets"].clone()).unwrap();
            assert_eq!(packets.len(), expected.len());
            for (actual, expected) in packets.iter().zip(expected) {
                assert!((actual.opacity - expected.opacity).abs() < 1e-14);
                let adjusted = Packet {
                    opacity: expected.opacity,
                    ..*actual
                };
                assert_eq!(
                    adjusted, expected,
                    "{} frame {} loop {} facing {}",
                    case["stem"], vector["frame"], vector["loop"], vector["facing"]
                );
            }
        }
    }
}

#[test]
fn special_castle_health_uses_local_x_difference_but_absolute_y() {
    let model = Model::parse(
        "[imgcut]\n0\nimage\n1\n0,0,10,10",
        "[mamodel]\n3\n2\n-1,-1,-1,0,0,0,0,0,100,100,0,255,0\n0,0,0,1,5,7,0,0,200,100,0,255,0\n100,360,255\n2\n0,0,12,8,0,0\n1,0,42,25,0,0",
        None,
    ).unwrap();
    assert_eq!(model.native_point(0, 1).unwrap(), [89, 32]);
    assert_eq!(model.castle_health_point(0).unwrap(), [65, 32]);
}

#[test]
fn invalid_cut_keeps_parent_geometry_for_draw_and_configuration_point() {
    let model = Model::parse(
        "[imgcut]\n0\nimage\n1\n0,0,10,10",
        "[mamodel]\n3\n3\n-1,-1,-1,0,0,0,0,0,100,100,0,255,0\n0,0,0,1,0,0,0,0,100,100,0,255,0\n1,0,0,2,2,0,0,0,100,100,0,255,0\n100,360,255\n1\n2,0,0,0,0,0",
        Some("[maanim]\n0\n2\n1,2,1\n2\n0,0,1\n1,9,1\n1,4,1\n2\n0,5,1\n1,30,1"),
    ).unwrap();
    let packets = model.pose(1, false, false, 1).unwrap();
    assert_eq!(packets.len(), 1);
    assert_eq!((packets[0].part, packets[0].points[0]), (2, 7));
    assert_eq!(model.native_point(1, 0).unwrap(), [7, 0]);
}

#[test]
fn interpolated_invalid_cut_keeps_geometry_until_a_valid_cut_returns() {
    // キーのcutはすべて0〜2だが、補間すると2〜4Fだけ3になる。
    let model = Model::parse(
        "[imgcut]\n0\nimage\n3\n0,0,10,10\n10,0,10,10\n20,0,10,10",
        "[mamodel]\n3\n3\n-1,-1,-1,0,0,0,0,0,100,100,0,255,0\n0,0,0,1,0,0,0,0,100,100,0,255,0\n1,0,0,2,2,0,0,0,100,100,0,255,0\n100,360,255\n1\n2,0,0,0,0,0",
        Some("[maanim]\n0\n2\n1,2,1\n3\n0,0,3\n1,2,3\n5,2,1\n1,4,1\n2\n0,5,1\n2,30,1"),
    ).unwrap();
    for (frame, count, x) in [(1, 2, 7), (2, 1, 7), (3, 1, 7), (4, 1, 7), (5, 2, 32)] {
        let packets = model.pose(frame, false, false, 1).unwrap();
        assert_eq!(packets.len(), count, "{frame}F");
        let child = packets.last().unwrap();
        assert_eq!((child.part, child.points[0]), (2, x), "{frame}F");
        assert_eq!(model.native_point(frame, 0).unwrap(), [x, 0], "{frame}F");
    }
}

#[test]
fn selecting_an_atlas_on_a_group_with_no_cut_keeps_previous_geometry() {
    // 非描画グループの間はcut=-1でも親の行列を更新する。ID切替後は前の行列を使う。
    let model = Model::parse(
        "[imgcut]\n0\nimage\n1\n0,0,10,10",
        "[mamodel]\n3\n3\n-1,-1,-1,0,0,0,0,0,100,100,0,255,0\n0,-1,-1,1,0,0,0,0,100,100,0,255,0\n1,0,0,2,2,0,0,0,100,100,0,255,0\n100,360,255\n1\n2,0,0,0,0,0",
        Some("[maanim]\n0\n2\n1,1,1\n3\n0,-1,1\n1,0,1\n2,-1,1\n1,4,1\n2\n0,5,1\n1,30,1"),
    ).unwrap();
    for (frame, x) in [(0, 7), (1, 7), (2, 32)] {
        let packets = model.pose(frame, false, false, 1).unwrap();
        assert_eq!(packets.len(), 1);
        assert_eq!((packets[0].part, packets[0].points[0]), (2, x), "{frame}F");
        assert_eq!(model.native_point(frame, 0).unwrap(), [x, 0], "{frame}F");
    }
}

unsafe extern "C" {
    fn kbcs_core_scene_instance(
        layout: *const Layout,
        input: *const Command,
        x: f64,
        y: f64,
        spacing: f64,
        index: i32,
        output: *mut Command,
    ) -> u32;
}
pub fn instance(
    layout: &Layout,
    input: &Command,
    x: f64,
    y: f64,
    spacing: f64,
    index: i32,
) -> Result<Command, u32> {
    let mut output = Command::default();
    let code =
        unsafe { kbcs_core_scene_instance(layout, input, x, y, spacing, index, &mut output) };
    if code == 0 { Ok(output) } else { Err(code) }
}

#[test]
fn native_warp_vectors() {
    let fixture: serde_json::Value = serde_json::from_str(
        include_str!("../../../native/kbcs-core/tests/warp-vectors.json")
            .trim_start_matches('\u{feff}'),
    )
    .unwrap();
    for row in fixture["cases"].as_array().unwrap() {
        let warp = WarpPose {
            scale: row["warp"]["scale"].as_f64().unwrap() as f32,
            y: row["warp"]["y"].as_i64().unwrap() as i32,
            alpha: row["warp"]["alpha"].as_i64().unwrap() as i32,
        };
        let packet = Packet {
            opacity: row["baseAlpha"].as_f64().unwrap() / 255.,
            points: serde_json::from_value(row["points"].clone()).unwrap(),
            ..Default::default()
        };
        let out = warp_packets(
            &warp,
            serde_json::from_value(row["anchor"].clone()).unwrap(),
            serde_json::from_value(row["origin"].clone()).unwrap(),
            &[packet],
        )
        .unwrap();
        assert_eq!(out[0].opacity, row["alpha"].as_f64().unwrap() / 255.);
        if warp.alpha > 0 && packet.opacity > 0. {
            assert_eq!(serde_json::json!(out[0].points), row["output"]);
        }
    }
    let control = &fixture["control"];
    let model = |key: &str| {
        Model::parse(
            control["cut"].as_str().unwrap(),
            control["model"].as_str().unwrap(),
            control[key].as_str(),
        )
        .unwrap()
    };
    let entrance = model("entrance");
    assert_eq!(entrance.warp_pose(0).unwrap().alpha, 255);
    let point = entrance.warp_pose(20).unwrap();
    assert_eq!((point.y, point.alpha), (-300, 255));
    assert!((point.scale - 0.4).abs() < 1e-6);
    assert_eq!(entrance.warp_pose(22).unwrap().alpha, 0);
    let exit = model("exit");
    assert_eq!(exit.warp_pose(0).unwrap().alpha, 0);
    let point = exit.warp_pose(20).unwrap();
    assert_eq!((point.y, point.alpha), (0, 255));
    assert_eq!(point.scale, 1.);
}
