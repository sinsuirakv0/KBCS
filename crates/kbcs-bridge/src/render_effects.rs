use crate::render::{Command, Cut, Layout};
use serde_json::Value;
use std::{collections::BTreeMap, ffi::c_void, ptr::NonNull};

const PROPERTIES: [&str; 37] = [
    "count",
    "x",
    "y",
    "frame",
    "wait",
    "lifeTime",
    "scale",
    "scaleX",
    "scaleY",
    "angle",
    "angularV",
    "alpha",
    "v",
    "vx",
    "vy",
    "moveAngle",
    "destroyLeft",
    "destroyRight",
    "destroyTop",
    "destroyBottom",
    "z",
    "equallySpaced",
    "startX",
    "startY",
    "startFrame",
    "startWait",
    "startLifeTime",
    "startScale",
    "startScaleX",
    "startScaleY",
    "startAngle",
    "startAngularV",
    "startAlpha",
    "startV",
    "startVx",
    "startVy",
    "startMoveAngle",
];
#[repr(C)]
#[derive(Default, Clone, Copy)]
struct Spec {
    kind: i32,
    base: i32,
    low_base: i32,
    high_base: i32,
    value: f64,
    low: f64,
    high: f64,
    first: i32,
    count: i32,
    group: i32,
}
#[repr(C)]
#[derive(Clone, Copy)]
struct Segment {
    properties: [Spec; 37],
    first: i32,
    count: i32,
}
#[repr(C)]
#[derive(Default, Clone, Copy, Debug, serde::Serialize)]
pub struct Particle {
    pub asset: i32,
    pub front: i32,
    pub kind: i32,
    pub variant: i32,
    pub x: f64,
    pub y: f64,
    pub frame: f64,
    pub scale: f64,
    pub sx: f64,
    pub sy: f64,
    pub angle: f64,
    pub alpha: f64,
    pub spacing: f64,
    pub spacing_min: i32,
    pub spacing_max: i32,
    pub color: [i32; 3],
}
unsafe extern "C" {
    fn kbcs_core_effect_create(
        width: f64,
        classic: i32,
        segments: *const Segment,
        count: i32,
        values: *const f64,
        value_count: i32,
        assets: *const i32,
        lengths: *const i32,
        asset_count: i32,
        seed: u32,
        handle: *mut *mut c_void,
    ) -> u32;
    fn kbcs_core_effect_view_frame(
        handle: *mut c_void,
        frame: i32,
        viewport: i32,
        output: *mut Particle,
        capacity: i32,
        written: *mut i32,
    ) -> u32;
    fn kbcs_core_effect_destroy(handle: *mut c_void);
    fn kbcs_core_effect_checkpoint(handle: *const c_void, digest: *mut u64) -> u32;
    fn kbcs_core_weather_draw(
        layout: *const Layout,
        particle: *const Particle,
        cuts: *const Cut,
        count: i32,
        common: *const Cut,
        common_count: i32,
        sizes: *const i32,
        output: *mut Command,
    ) -> u32;
}
fn number(value: &Value) -> f64 {
    value
        .as_f64()
        .or_else(|| value.as_str().and_then(|s| s.parse().ok()))
        .filter(|v| v.is_finite())
        .unwrap_or(0.)
}
fn base(value: &Value) -> i32 {
    match value["base"].as_str().unwrap_or("") {
        "worldLeft" => 1,
        "worldRight" => 2,
        "worldTop" => 3,
        "worldBottom" => 4,
        "world" => 5,
        "screenRight" => 6,
        "screenBottom" => 7,
        "secondToFrame" => 8,
        "percentToFloat" => 9,
        "percentToAlpha" => 10,
        "animeLength" => 11,
        "animeInterval" => 12,
        "bgImage" => 13,
        "frontChara" => 14,
        _ => 0,
    }
}
pub struct Runtime {
    handle: NonNull<c_void>,
    output: Vec<Particle>,
}
// 所有権を移動できるが、同時操作は許さない。Service側ではMutexで保護する。
unsafe impl Send for Runtime {}
impl Drop for Runtime {
    fn drop(&mut self) {
        unsafe { kbcs_core_effect_destroy(self.handle.as_ptr()) }
    }
}
impl Runtime {
    /// 通常の描画では使わず、操作記録と再生時に持続状態だけを照合する。
    pub fn replay_checkpoint(&self) -> Result<u64, u32> {
        let mut digest = 0;
        let code = unsafe { kbcs_core_effect_checkpoint(self.handle.as_ptr(), &mut digest) };
        if code == 0 { Ok(digest) } else { Err(code) }
    }


    pub fn new(
        width: f64,
        classic: i32,
        parameters: &[Value],
        lengths: &[i32],
        asset_counts: &[usize],
        seed: u32,
    ) -> Result<Self, u32> {
        if parameters.len() != asset_counts.len() {
            return Err(1);
        }
        let mut segments = Vec::new();
        let mut values = Vec::new();
        let mut groups = BTreeMap::new();
        let mut first = 0;
        for (parameters, count) in parameters.iter().zip(asset_counts) {
            let mut properties = [Spec::default(); 37];
            for (index, name) in PROPERTIES.iter().enumerate() {
                let value = &parameters[name];
                if value.is_null() {
                    continue;
                }
                let group = if value["randGroup"].is_null() {
                    -1
                } else {
                    let key = value["randGroup"].to_string();
                    let next = groups.len() as i32;
                    *groups.entry(key).or_insert(next)
                };
                let mut spec = Spec {
                    kind: 1,
                    base: base(value),
                    value: number(&value["value"]),
                    group,
                    ..Default::default()
                };
                if let Some(list) = value["values"].as_array().filter(|v| !v.is_empty()) {
                    spec.kind = 3;
                    spec.first = values.len() as i32;
                    spec.count = list.len() as i32;
                    values.extend(list.iter().map(number));
                } else if value["min"].is_object() && value["max"].is_object() {
                    spec.kind = 2;
                    spec.low_base = base(&value["min"]);
                    spec.high_base = base(&value["max"]);
                    spec.low = number(&value["min"]["value"]);
                    spec.high = number(&value["max"]["value"]);
                }
                if *name == "equallySpaced" {
                    spec.low = number(&value["pos1"]);
                    spec.high = number(&value["pos2"]);
                }
                properties[index] = spec;
            }
            segments.push(Segment {
                properties,
                first,
                count: *count as i32,
            });
            first += *count as i32;
        }
        if first as usize != lengths.len() {
            return Err(1);
        }
        let assets: Vec<_> = (0..first).collect();
        let mut handle = std::ptr::null_mut();
        let code = unsafe {
            kbcs_core_effect_create(
                width,
                classic,
                segments.as_ptr(),
                segments.len() as i32,
                values.as_ptr(),
                values.len() as i32,
                assets.as_ptr(),
                lengths.as_ptr(),
                lengths.len() as i32,
                seed,
                &mut handle,
            )
        };
        if code != 0 {
            return Err(code);
        }
        NonNull::new(handle)
            .map(|handle| Self {
                handle,
                output: vec![Particle::default(); 16384],
            })
            .ok_or(3)
    }
    // 次のframe呼出まで借用する。大きな出力領域を毎F確保・ゼロ埋めしない。
    pub fn frame(&mut self, frame: i32) -> Result<&[Particle], u32> {
        self.frame_for_view(frame, 0)
    }
    pub fn frame_for_view(&mut self, frame: i32, viewport: i32) -> Result<&[Particle], u32> {
        let mut written = 0;
        let code = unsafe {
            kbcs_core_effect_view_frame(
                self.handle.as_ptr(),
                frame,
                viewport,
                self.output.as_mut_ptr(),
                self.output.len() as i32,
                &mut written,
            )
        };
        if code != 0 {
            return Err(code);
        }
        self.output.get(..written as usize).ok_or(2)
    }
}
pub fn weather(
    layout: &Layout,
    particle: &Particle,
    cuts: &[Cut],
    common: &[Cut],
    sizes: [i32; 4],
) -> Result<Command, u32> {
    let mut output = Command::default();
    let code = unsafe {
        kbcs_core_weather_draw(
            layout,
            particle,
            cuts.as_ptr(),
            cuts.len() as i32,
            common.as_ptr(),
            common.len() as i32,
            sizes.as_ptr(),
            &mut output,
        )
    };
    if code == 0 { Ok(output) } else { Err(code) }
}

#[test]
fn scene_clock_reference_vectors() {
    let fixture: Value = serde_json::from_str(
        include_str!("../../../native/kbcs-core/tests/scene-effect-vectors.json")
            .trim_start_matches('\u{feff}'),
    )
    .unwrap();
    for case in fixture["cases"].as_array().unwrap() {
        let parameters = case["parameters"].as_array().unwrap();
        let lengths: Vec<i32> = serde_json::from_value(case["lengths"].clone()).unwrap();
        let counts: Vec<usize> = serde_json::from_value(case["counts"].clone()).unwrap();
        let mut runtime = Runtime::new(
            case["width"].as_f64().unwrap(),
            case["classic"].as_i64().unwrap() as i32,
            parameters,
            &lengths,
            &counts,
            0x12345678,
        )
        .unwrap();
        for vector in case["vectors"].as_array().unwrap() {
            let particles = runtime
                .frame(vector["frame"].as_i64().unwrap() as i32)
                .unwrap();
            assert_eq!(particles.len(), vector["count"].as_u64().unwrap() as usize);
            for sample in vector["samples"].as_array().unwrap() {
                let actual =
                    serde_json::to_value(particles[sample["index"].as_u64().unwrap() as usize])
                        .unwrap();
                for (key, expected) in sample["value"].as_object().unwrap() {
                    if let (Some(a), Some(b)) = (actual[key].as_f64(), expected.as_f64()) {
                        assert!(
                            (a - b).abs() < 0.0001,
                            "bg {} frame {} index {} field {}: {} != {}",
                            case["background"],
                            vector["frame"],
                            sample["index"],
                            key,
                            a,
                            b
                        );
                    } else {
                        assert_eq!(actual[key], *expected);
                    }
                }
            }
        }
    }
}

#[test]
fn live_effects_follow_the_viewport_without_advancing_or_rerolling() {
    use serde_json::json;
    let parameters = [
        json!({"x":{"value":1030},"scale":{"value":1.3}}),
        json!({"x":{"value":0,"base":"worldLeft"},"equallySpaced":{"value":784,"pos1":"0","pos2":"7"}}),
        json!({"x":{"value":30,"base":"worldRight"}}),
        json!({"x":{"min":{"value":0,"base":"worldLeft"},"max":{"value":0,"base":"worldRight"}}}),
        json!({"x":{"value":20},"startX":{"value":20,"base":"worldLeft"},"vx":{"value":1},"lifeTime":{"value":120}}),
    ];
    let mut run = Runtime::new(5000., -1, &parameters, &[0; 5], &[1; 5], 0x12345678).unwrap();
    let original = run.frame(0).unwrap()[3].x;
    for (width, margin) in [(960,0.), (1138,181.8), (1280,326.6), (1422,471.4), (1493,544.2), (1920,979.6), (3840,2939.)] {
        let v = run.frame_for_view(23, width).unwrap();
        assert_eq!(v.len(), 5);
        assert_eq!(v[0].x, 1030.);
        assert_eq!((v[1].spacing, v[1].spacing_min, v[1].spacing_max), (784., 0, 7));
        assert!((v[1].x + margin).abs() < 0.001);
        assert!((v[2].x - 2030. - margin).abs() < 0.001);
        assert!(((v[3].x + margin) / (2000. + 2. * margin) - original / 2000.).abs() < 0.0001);
        assert!((v[4].x - 43. + margin).abs() < 0.001);
        assert_eq!(v[4].frame, 23.);
    }
    let reset = run.frame_for_view(0, 1422).unwrap();
    assert_eq!(reset[1].x, f64::from(-471.4_f32));
    assert_eq!(reset[4].x, f64::from(-451.4_f32));
    assert_eq!(run.frame_for_view(121, 1422).unwrap()[4].x, 20.);
    assert!(run.frame_for_view(121, -1).is_err());
    assert!(run.frame_for_view(121, 3841).is_err());
}

#[test]
fn effect_replay_checkpoint_tracks_frame_viewport_and_rewind() {
    let make = |classic, seed| Runtime::new(4000., classic, &[], &[], &[], seed).unwrap();
    for classic in [0, 2, 33, 46, 58] {
        let mut a = make(classic, 1572);
        let mut b = make(classic, 1572);
        let mut other_seed = make(classic, 17);
        assert_eq!(a.replay_checkpoint(), b.replay_checkpoint());
        assert_ne!(a.replay_checkpoint(), other_seed.replay_checkpoint());
        let digests: Vec<_> = [0, 1, 2, 23, 40]
            .map(|frame| {
                let before = a.replay_checkpoint().unwrap();
                a.frame_for_view(frame, 960).unwrap();
                let after = a.replay_checkpoint().unwrap();
                assert_ne!(before, after);
                a.frame_for_view(frame, 960).unwrap();
                assert_eq!(after, a.replay_checkpoint().unwrap());
                after
            })
            .into();
        b.frame_for_view(40, 960).unwrap();
        assert_eq!(a.replay_checkpoint(), b.replay_checkpoint());
        other_seed.frame_for_view(40, 960).unwrap();
        assert_ne!(a.replay_checkpoint(), other_seed.replay_checkpoint());
        b.frame_for_view(40, 1422).unwrap();
        assert_ne!(a.replay_checkpoint(), b.replay_checkpoint());
        b.frame_for_view(40, 960).unwrap();
        assert_eq!(a.replay_checkpoint(), b.replay_checkpoint());
        a.frame_for_view(23, 960).unwrap();
        assert_eq!(a.replay_checkpoint().unwrap(), digests[3]);
    }
}
