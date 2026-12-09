use anyhow::{Context, Result};
use kbcs_bridge::render::Command;
use std::io::Write;
use std::time::Instant;

#[cfg(target_os = "windows")]
const DESKTOP_GZIP_MIN_BYTES: usize = 2 * 1024 * 1024;

#[derive(Clone, Copy)]
pub enum FrameCompression {
    Raw,
    Http,
    #[cfg(target_os = "windows")]
    LargeDesktop,
}

impl FrameCompression {
    fn gzip(self, frame: &[u8]) -> Result<Option<Vec<u8>>> {
        let body = &frame[32..];
        match self {
            Self::Http if frame.len() > 8 * 1024 => gzip_if_smaller(body),
            #[cfg(target_os = "windows")]
            Self::LargeDesktop if frame.len() >= DESKTOP_GZIP_MIN_BYTES => {
                let config = zlib_rs::DeflateConfig {
                    level: 1,
                    window_bits: 31, // gzipのヘッダーと32 KiBの辞書を使う。
                    ..Default::default()
                };
                let mut compressed = vec![0; body.len() - 1];
                let (payload, status) = zlib_rs::compress_slice(&mut compressed, body, config);
                if status != zlib_rs::ReturnCode::Ok {
                    return Ok(None);
                }
                let written = payload.len();
                compressed.truncate(written);
                Ok(Some(compressed))
            }
            _ => Ok(None),
        }
    }
}

#[cfg(not(target_os = "emscripten"))]
pub fn retain_visible_quads(
    commands: &mut Vec<Command>,
    width: f64,
    preview: &mut Option<[usize; 2]>,
) {
    let [start, end] = preview.unwrap_or_default();
    let mut index = 0;
    let mut removed_before = 0;
    commands.retain(|command| {
        // 個体詳細は同じ命令を別の位置へ投影する。画面端にはGPUの丸めに備えて余白を残す。
        let remove = !(start..end).contains(&index)
            && command.texture >= 0
            && command.count == 4
            && ([0, 2, 4, 6].into_iter().all(|x| command.points[x] < -1.)
                || [0, 2, 4, 6].into_iter().all(|x| command.points[x] > width + 1.)
                || [1, 3, 5, 7].into_iter().all(|y| command.points[y] < -1.)
                || [1, 3, 5, 7].into_iter().all(|y| command.points[y] > 641.));
        removed_before += usize::from(remove && index < start);
        index += 1;
        !remove
    });
    if let Some(range) = preview {
        *range = [start - removed_before, end - removed_before];
    }
}

// C ABIのメモリを送らず、明示したLE形式で全値をそのまま渡す。
pub fn encode(
    metadata: &impl serde::Serialize,
    commands: &[Command],
    started: Instant,
    compression: FrameCompression,
) -> Result<Vec<u8>> {
    encode_frame(metadata, commands, started, compression, false)
}

pub fn encode_compact(
    metadata: &impl serde::Serialize,
    commands: &[Command],
    started: Instant,
    compression: FrameCompression,
) -> Result<Vec<u8>> {
    encode_frame(metadata, commands, started, compression, true)
}

fn encode_frame(
    metadata: &impl serde::Serialize,
    commands: &[Command],
    started: Instant,
    compression: FrameCompression,
    compact: bool,
) -> Result<Vec<u8>> {
    let encoding = Instant::now();
    let json = serde_json::to_vec(metadata)?;
    let json_len = u32::try_from(json.len()).context("戦闘ヘッダーが大きすぎます")?;
    let count = u32::try_from(commands.len()).context("描画命令が多すぎます")?;
    let offset = (32 + json.len() + 7) & !7;
    let mut bytes = Vec::with_capacity(offset + commands.len() * if compact { 128 } else { 192 });
    bytes.extend_from_slice(if compact { b"KBP1" } else { b"KBF1" });
    for value in [json_len, count, if compact { 0 } else { 192 }] {
        bytes.extend_from_slice(&value.to_le_bytes());
    }
    bytes.resize(32, 0);
    bytes.extend_from_slice(&json);
    bytes.resize(offset, 0);
    for command in commands {
        for value in [command.texture, command.layer, command.count, command.blend] {
            bytes.extend_from_slice(&value.to_le_bytes());
        }
        bytes.extend_from_slice(&command.opacity.to_le_bytes());
        // 可変長レコードは使用する頂点だけを送る。座標の精度・描画順は維持する。
        let points = if compact {
            usize::try_from(command.count)
                .ok()
                .filter(|count| *count <= 8)
                .context("描画命令の頂点数が不正です")?
                * 2
        } else {
            command.points.len()
        };
        for value in &command.points[..points] {
            bytes.extend_from_slice(&value.to_le_bytes());
        }
        for value in command.cut.into_iter().chain(command.colors) {
            bytes.extend_from_slice(&value.to_le_bytes());
        }
    }
    if let Some(payload) = compression.gzip(&bytes)? {
        bytes.truncate(32);
        bytes[..4].copy_from_slice(b"KBG1");
        bytes.extend_from_slice(&payload);
    }
    bytes[16..24].copy_from_slice(&(started.elapsed().as_secs_f64() * 1000.).to_le_bytes());
    bytes[24..32].copy_from_slice(&(encoding.elapsed().as_secs_f64() * 1000.).to_le_bytes());
    Ok(bytes)
}

pub fn gzip_if_smaller(bytes: &[u8]) -> Result<Option<Vec<u8>>> {
    let mut encoder = flate2::write::GzEncoder::new(Vec::new(), flate2::Compression::fast());
    encoder.write_all(bytes)?;
    let payload = encoder.finish()?;
    Ok((payload.len() < bytes.len()).then_some(payload))
}

#[cfg(all(test, not(target_os = "emscripten")))]
#[test]
fn viewport_keeps_intersecting_quads_and_remaps_the_focused_actor() {
    let quad = |texture, left, right| Command {
        texture,
        count: 4,
        points: [left, 0., left, 4., right, 4., right, 0., 0., 0., 0., 0., 0., 0., 0., 0.],
        ..Default::default()
    };
    let mut commands = vec![
        quad(0, -8., -2.),
        quad(1, -8., 110.),
        quad(2, 115., 120.),
        quad(3, -8., -2.),
        quad(4, 101., 105.),
        quad(5, 102., 110.),
        quad(-2, 125., 130.),
    ];
    let mut preview = Some([2, 4]);
    retain_visible_quads(&mut commands, 100., &mut preview);
    assert_eq!(preview, Some([1, 3]));
    assert_eq!(commands.iter().map(|v| v.texture).collect::<Vec<_>>(), [1, 2, 3, 4, -2]);
}

#[test]
fn wire_preserves_offsets_and_float_bits() {
    use FrameCompression::{Http, Raw};
    let command = Command {
        texture: -2,
        count: 8,
        opacity: 0.1,
        points: [-0.; 16],
        cut: [-7, 8, 9, 10],
        colors: [1, 2, 3, 4, 5, 6],
        ..Default::default()
    };
    let bytes = encode(
        &serde_json::json!({"日本語":true}),
        std::slice::from_ref(&command),
        Instant::now(),
        Raw,
    )
    .unwrap();
    let length = u32::from_le_bytes(bytes[4..8].try_into().unwrap()) as usize;
    let offset = (32 + length + 7) & !7;
    assert_eq!(&bytes[..4], b"KBF1");
    assert_eq!(bytes.len(), offset + 192);
    assert_eq!(
        i32::from_le_bytes(bytes[offset..offset + 4].try_into().unwrap()),
        -2
    );
    assert_eq!(
        f64::from_le_bytes(bytes[offset + 16..offset + 24].try_into().unwrap()).to_bits(),
        command.opacity.to_bits()
    );
    assert_eq!(
        f64::from_le_bytes(bytes[offset + 24..offset + 32].try_into().unwrap()).to_bits(),
        (-0_f64).to_bits()
    );
    assert_eq!(
        i32::from_le_bytes(bytes[offset + 152..offset + 156].try_into().unwrap()),
        -7
    );
    assert_eq!(
        i32::from_le_bytes(bytes[offset + 188..offset + 192].try_into().unwrap()),
        6
    );
    let repeated = vec![command; 100];
    let plain = encode(&serde_json::json!({}), &repeated, Instant::now(), Raw).unwrap();
    let packed = encode(&serde_json::json!({}), &repeated, Instant::now(), Http).unwrap();
    assert_eq!(&packed[..4], b"KBG1");
    assert!(packed.len() < plain.len());
    let mut expanded = Vec::new();
    std::io::Read::read_to_end(
        &mut flate2::read::GzDecoder::new(&packed[32..]),
        &mut expanded,
    )
    .unwrap();
    assert_eq!(expanded, plain[32..]);
    let mut quad = repeated[0].clone();
    quad.count = 4;
    let mobile = encode_compact(
        &serde_json::json!({}),
        std::slice::from_ref(&quad),
        Instant::now(),
        Raw,
    )
    .unwrap();
    let offset = 40;
    assert_eq!(&mobile[..4], b"KBP1");
    assert_eq!(mobile.len(), offset + 128);
    assert_eq!(&mobile[offset + 88..offset + 92], &(-7i32).to_le_bytes());
    let commands = vec![quad; 150];
    let plain = encode_compact(&serde_json::json!({}), &commands, Instant::now(), Raw).unwrap();
    let packed = encode_compact(&serde_json::json!({}), &commands, Instant::now(), Http).unwrap();
    assert_eq!(&packed[..4], b"KBG1");
    assert_eq!(&packed[12..16], &[0; 4]);
    expanded.clear();
    std::io::Read::read_to_end(
        &mut flate2::read::GzDecoder::new(&packed[32..]),
        &mut expanded,
    )
    .unwrap();
    assert_eq!(expanded, plain[32..]);
}

#[cfg(target_os = "windows")]
#[test]
fn desktop_gzip_preserves_bytes_at_the_size_threshold() {
    let bytes = vec![0; DESKTOP_GZIP_MIN_BYTES];
    let compression = FrameCompression::LargeDesktop;
    assert!(compression.gzip(&bytes[..bytes.len() - 1]).unwrap().is_none());
    let payload = compression.gzip(&bytes).unwrap().unwrap();
    let mut expanded = Vec::new();
    std::io::Read::read_to_end(&mut flate2::read::GzDecoder::new(&payload[..]), &mut expanded)
        .unwrap();
    assert_eq!(expanded, bytes[32..]);
}
