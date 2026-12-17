use serde::{Deserialize, Serialize};

#[repr(C)]
#[derive(Clone, Copy, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Input {
    pub base: i32,
    pub row_percent: i32,
    pub crown_percent: i32,
    pub crystal_max: i32,
    pub crystal_treasure: i32,
    pub castle_attack: i32,
}
#[repr(C)]
#[derive(Clone, Copy, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct ShieldInput {
    pub shield_base: i32,
    pub row_percent: i32,
    pub crown_percent: i32,
    pub chapter_rate: i32,
}

#[derive(Deserialize)]
#[serde(untagged)]
pub enum Calculation {
    Stat(Input),
    Shield(ShieldInput),
}

impl Calculation {
    pub fn calculate(&self) -> Result<Output, u32> {
        match self {
            Self::Stat(input) => stat(input),
            Self::Shield(input) => {
                let mut output = Output::default();
                // 入出力は呼出中だけ借用し、コアは状態を保持しない。
                let code = unsafe { kbcs_core_enemy_shield(input, &mut output) };
                if code == 0 { Ok(output) } else { Err(code) }
            }
        }
    }
}

#[repr(C)]
#[derive(Default, Serialize)]
pub struct Output {
    pub stages: [i64; 3],
}
unsafe extern "C" {
    fn kbcs_core_enemy_shield(input: *const ShieldInput, output: *mut Output) -> u32;
    fn kbcs_core_enemy_stat(input: *const Input, output: *mut Output) -> u32;
}
pub fn stat(input: &Input) -> Result<Output, u32> {
    let mut output = Output::default();
    // 入出力は呼出中だけ借用し、コアは状態を保持しない。
    let code = unsafe { kbcs_core_enemy_stat(input, &mut output) };
    if code == 0 { Ok(output) } else { Err(code) }
}

#[test]
fn native_enemy_stat_witnesses() {
    let fixture: serde_json::Value = serde_json::from_str(include_str!(
        "../../../native/kbcs-core/tests/enemy-stat-vectors.json"
    ))
    .unwrap();
    for vector in fixture["vectors"].as_array().unwrap() {
        let mut input: Input = serde_json::from_value(vector["input"].clone()).unwrap();
        let expected: [i64; 3] = serde_json::from_value(vector["stages"].clone()).unwrap();
        assert_eq!(stat(&input).unwrap().stages, expected);
        input.base = i32::MAX;
        input.row_percent = 1000000;
        let mut output = Output { stages: [-1; 3] };
        assert_eq!(unsafe { kbcs_core_enemy_stat(&input, &mut output) }, 2);
        assert_eq!(output.stages, [-1; 3]);
        input.crystal_treasure = -1;
        assert!(matches!(stat(&input), Err(1)));
    }
}

#[test]
fn special_castle_rows_accept_official_percent_above_one_million() {
    // JP 16.1.0 special castle ID 710. Base 10, no crystals, crown 1.
    for (row, hp) in [(1_100_000, 110_000), (7_000_000, 700_000), (22_000_000, 2_200_000)] {
        let mut input = Input {
            base: 10,
            row_percent: row,
            crown_percent: 100,
            crystal_max: 0,
            crystal_treasure: 0,
            castle_attack: 0,
        };
        assert_eq!(stat(&input).unwrap().stages, [hp; 3]);
        input.base = 1;
        input.row_percent += 50;
        input.crown_percent = 150;
        assert_eq!(stat(&input).unwrap().stages, [
            i64::from(row) / 100 + 1,
            (i64::from(row) / 100 + 1) * 150 / 100,
            (i64::from(row) / 100 + 1) * 150 / 100,
        ]);
        input.castle_attack = 1;
        assert_eq!(stat(&input).unwrap().stages, [i64::from(row) / 100 + 1; 3]);
    }
    let mut input = Input {
        base: 100,
        row_percent: i32::MAX,
        crown_percent: 100,
        crystal_max: 0,
        crystal_treasure: 0,
        castle_attack: 0,
    };
    assert_eq!(stat(&input).unwrap().stages, [i64::from(i32::MAX); 3]);
    for (base, percent, crown, crystal) in [
        (101, i32::MAX, 100, 0),   // 行段階で範囲外
        (100, i32::MAX, 101, 0),   // 冠段階で範囲外
        (100, i32::MAX, 100, 1),   // クリスタル段階で範囲外
    ] {
        input.base = base;
        input.row_percent = percent;
        input.crown_percent = crown;
        input.crystal_max = crystal;
        let mut out = Output { stages: [-1; 3] };
        assert_eq!(unsafe { kbcs_core_enemy_stat(&input, &mut out) }, 2);
        assert_eq!(out.stages, [-1; 3]);
    }
    input.row_percent = -1;
    assert!(matches!(stat(&input), Err(1)));
}
