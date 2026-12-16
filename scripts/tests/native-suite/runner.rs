use std::collections::HashSet;
use std::fs::File;
use std::io::Read;
use std::process::ExitCode;
use std::str::FromStr;

const MAX_BYTES: usize = 8 * 1024 * 1024;
const MAX_CASES: usize = 65_000;
const MAX_LINE: usize = 4096;
const MAX_CHECKS: u64 = 50_000_000;
const GROUPS: [&str; 3] = ["rng", "stat", "hit"];
const SOURCES: [&str; 3] = ["reference", "spec", "synthetic"];
type Checked<T> = Result<T, &'static str>;

#[repr(C)]
struct StatInput {
    base: i32,
    growth: i32,
    treasure: i32,
    combo: i32,
    talent: i32,
    extra: i32,
}
#[repr(C)]
struct StatOutput {
    stages: [i64; 6],
}
#[repr(C)]
struct HitOutput {
    damage: i64,
    stages: [i64; 21],
}

// kbcs_core.h のC ABI順。セッターと入力名を同じ宣言から作る。
macro_rules! hit_input {
    ($($name:ident),+ $(,)?) => {
        #[repr(C)]
        #[derive(Default)]
        struct HitInput { $($name: i32),+ }

        impl HitInput {
            fn parse(text: &str) -> Checked<Self> {
                let mut value = Self { weaken: 100, ..Self::default() };
                let mut seen = HashSet::new();
                for part in text.split(',') {
                    let (key, field) = part.split_once('=').ok_or("命中値は名前=整数")?;
                    if !seen.insert(key) {
                        return Err("命中入力名が重複");
                    }
                    match key {
                        $(stringify!($name) => value.$name = integer(field)?,)+
                        _ => return Err("未知の命中入力名"),
                    }
                }
                if !seen.contains("attack") {
                    return Err("attackを指定してください");
                }
                Ok(value)
            }
        }
    };
}
hit_input!(
    attack,
    raw_attack,
    critical,
    strengthen,
    weaken,
    savage,
    abilities,
    fruit,
    castle,
    castle_breaker,
    metal,
    blocked,
    strong_combo,
    massive_combo,
    resistant_combo,
    witch_combo,
    eva_combo,
    strong_orb,
    massive_orb,
    resistant_orb,
    attack_orb,
    defense_orb,
    behemoth_rate,
    sage_rate,
    base_reduction,
    decoration_reduction,
    resistance,
    immune,
    kill_strengthen,
    villain_rate,
);

unsafe extern "C" {
    fn kbcs_core_abi_version() -> u32;
    fn kbcs_core_ruleset_version() -> u32;
    fn kbcs_core_random_bounded(state: *mut u32, bound: i32, output: *mut i32) -> u32;
    fn kbcs_core_stat(input: *const StatInput, output: *mut StatOutput) -> u32;
    fn kbcs_core_unit_hit(input: *const HitInput, output: *mut HitOutput) -> u32;
    fn kbcs_core_enemy_hit(input: *const HitInput, output: *mut HitOutput) -> u32;
}

enum Input {
    Rng {
        seed: u32,
        bound: i32,
        code: u32,
        next: u32,
        roll: i32,
    },
    Stat {
        input: StatInput,
        code: u32,
        stages: [i64; 6],
    },
    Hit {
        input: HitInput,
        incoming: bool,
        code: u32,
        damage: i64,
        probes: Vec<(usize, i64)>,
    },
}
struct Case<'a> {
    group: usize,
    source: usize,
    id: &'a str,
    input: Input,
}
struct Difference {
    field: &'static str,
    stage: Option<usize>,
    expected: i64,
    actual: i64,
}

fn integer<T: FromStr>(text: &str) -> Checked<T> {
    let digits = text.strip_prefix('-').unwrap_or(text);
    if digits.is_empty() || !digits.bytes().all(|byte| byte.is_ascii_digit()) {
        return Err("整数形式または範囲が不正");
    }
    text.parse().map_err(|_| "整数形式または範囲が不正")
}
fn code(text: &str) -> Checked<u32> {
    let code = integer(text)?;
    if code > 3 {
        return Err("未対応のC ABI結果コード");
    }
    Ok(code)
}
fn selection(names: &[&str], value: &str) -> Checked<usize> {
    names
        .iter()
        .position(|name| *name == value)
        .ok_or("未対応のテスト系統または出典種別")
}

impl Input {
    fn parse(group: usize, f: &[&str]) -> Checked<Self> {
        match (group, f) {
            (0, [seed, bound, status, next, roll]) => Ok(Self::Rng {
                seed: integer(seed)?,
                bound: integer(bound)?,
                code: code(status)?,
                next: integer(next)?,
                roll: integer(roll)?,
            }),
            (
                1,
                [
                    base,
                    growth,
                    treasure,
                    combo,
                    talent,
                    extra,
                    status,
                    expectation,
                ],
            ) => {
                let code = code(status)?;
                let mut stages = [i64::MIN; 6];
                if code == 0 {
                    let mut numbers = expectation.split(',');
                    for stage in &mut stages {
                        *stage = integer(numbers.next().ok_or("基礎ステータス段は6値")?)?;
                    }
                    if numbers.next().is_some() {
                        return Err("基礎ステータス段は6値");
                    }
                } else if *expectation != "-" {
                    return Err("エラー結果の段は - で指定");
                }
                Ok(Self::Stat {
                    input: StatInput {
                        base: integer(base)?,
                        growth: integer(growth)?,
                        treasure: integer(treasure)?,
                        combo: integer(combo)?,
                        talent: integer(talent)?,
                        extra: integer(extra)?,
                    },
                    code,
                    stages,
                })
            }
            (2, [side, assignments, status, expected, watches]) => {
                let incoming = match *side {
                    "unit" => false,
                    "enemy" => true,
                    _ => return Err("命中側はunitまたはenemy"),
                };
                let code = code(status)?;
                let mut probes = Vec::new();
                let damage = if code != 0 {
                    if *expected != "-" || *watches != "-" {
                        return Err("エラー結果のダメージ/段は - で指定");
                    }
                    probes.extend((0..21).map(|stage| (stage, i64::MIN)));
                    i64::MIN
                } else {
                    if *watches != "-" {
                        let mut seen = [false; 21];
                        for pair in watches.split(',') {
                            let (stage, number) =
                                pair.split_once('=').ok_or("命中段は番号=整数")?;
                            let index: usize = integer(stage)?;
                            let flag = seen
                                .get_mut(index)
                                .filter(|flag| !**flag)
                                .ok_or("命中段番号が範囲外または重複")?;
                            *flag = true;
                            probes.push((index, integer(number)?));
                        }
                    }
                    integer(expected)?
                };
                Ok(Self::Hit {
                    input: HitInput::parse(assignments)?,
                    incoming,
                    code,
                    damage,
                    probes,
                })
            }
            _ => Err("列数が不正"),
        }
    }

    fn evaluate(&self) -> Option<Difference> {
        let check = |field, stage, expected, actual| {
            (expected != actual).then_some(Difference {
                field,
                stage,
                expected,
                actual,
            })
        };
        let status = |expected: u32, actual: u32| {
            check("code", None, i64::from(expected), i64::from(actual))
        };
        // 失敗では出力を変更しない契約も検証する。成功時もC ABIの実値を比較する。
        match self {
            Self::Rng {
                seed,
                bound,
                code,
                next,
                roll,
            } => {
                let (mut seed, mut output) = (*seed, i32::MIN);
                let got = unsafe { kbcs_core_random_bounded(&mut seed, *bound, &mut output) };
                status(*code, got)
                    .or_else(|| check("next_seed", None, i64::from(*next), i64::from(seed)))
                    .or_else(|| check("roll", None, i64::from(*roll), i64::from(output)))
            }
            Self::Stat {
                input,
                code,
                stages,
            } => {
                let mut out = StatOutput {
                    stages: [i64::MIN; 6],
                };
                let got = unsafe { kbcs_core_stat(input, &mut out) };
                status(*code, got).or_else(|| {
                    stages.iter().zip(out.stages).enumerate().find_map(
                        |(idx, (&expected, actual))| check("stages", Some(idx), expected, actual),
                    )
                })
            }
            Self::Hit {
                input,
                incoming,
                code,
                damage,
                probes,
            } => {
                let mut out = HitOutput {
                    damage: i64::MIN,
                    stages: [i64::MIN; 21],
                };
                let got = unsafe {
                    if *incoming {
                        kbcs_core_enemy_hit(input, &mut out)
                    } else {
                        kbcs_core_unit_hit(input, &mut out)
                    }
                };
                status(*code, got)
                    .or_else(|| check("damage", None, *damage, out.damage))
                    .or_else(|| {
                        probes.iter().find_map(|&(idx, expected)| {
                            check("stages", Some(idx), expected, out.stages[idx])
                        })
                    })
            }
        }
    }
}

fn read_fixture(path: &str) -> Result<String, String> {
    let file = File::open(path).map_err(|error| format!("fixtureを開けません: {error}"))?;
    let meta = file
        .metadata()
        .map_err(|error| format!("fixtureを確認できません: {error}"))?;
    if !meta.is_file() || meta.len() > MAX_BYTES as u64 {
        return Err("通常ファイルで8MiB以下のfixtureを指定してください".into());
    }
    let mut bytes = Vec::new();
    file.take(MAX_BYTES as u64 + 1)
        .read_to_end(&mut bytes)
        .map_err(|error| format!("fixtureの読み込みに失敗: {error}"))?;
    if bytes.len() > MAX_BYTES {
        return Err("fixtureの上限を超えています".into());
    }
    String::from_utf8(bytes).map_err(|_| "fixtureの文字コードはUTF-8".into())
}

fn parse_fixture(text: &str) -> Result<Vec<Case<'_>>, String> {
    let mut ids = HashSet::new();
    let mut cases = Vec::new();
    for (index, line) in text.lines().enumerate() {
        let mut validate = || -> Checked<()> {
            if line.len() > MAX_LINE || line.contains('\0') {
                return Err("行長上限を超えたかNULが含まれます");
            }
            match index {
                0 if line != "kbcs-native-tests\t1" => Err("fixture形式または版が一致しません"),
                0 => Ok(()),
                1 => {
                    let fields: Vec<_> = line.split('\t').collect();
                    let ["core", abi, rules] = fields[..] else {
                        return Err("ABIとルールセットを指定してください");
                    };
                    let (abi, rules): (u32, u32) = (integer(abi)?, integer(rules)?);
                    if abi != unsafe { kbcs_core_abi_version() }
                        || rules != unsafe { kbcs_core_ruleset_version() }
                    {
                        return Err("ネイティブABIまたはルールセットが一致しません");
                    }
                    Ok(())
                }
                _ if line.is_empty() || line.starts_with('#') => Ok(()),
                _ => {
                    if cases.len() >= MAX_CASES {
                        return Err("テスト件数の上限を超えています");
                    }
                    let fields: Vec<_> = line.split('\t').collect();
                    let [group, id, source, inputs @ ..] = fields.as_slice() else {
                        return Err("列数が不正");
                    };
                    if id.is_empty()
                        || id.len() > 96
                        || !id.bytes().all(|byte| {
                            byte.is_ascii_alphanumeric() || matches!(byte, b'.' | b'_' | b'-')
                        })
                    {
                        return Err("テストIDが不正");
                    }
                    let group = selection(&GROUPS, group)?;
                    if !ids.insert((group, *id)) {
                        return Err("テストIDが重複");
                    }
                    cases.push(Case {
                        group,
                        source: selection(&SOURCES, source)?,
                        id: *id,
                        input: Input::parse(group, inputs)?,
                    });
                    Ok(())
                }
            }
        };
        validate().map_err(|error| format!("行{}：{error}", index + 1))?;
    }
    if cases.is_empty() {
        return Err("fixtureにテストがありません".into());
    }
    Ok(cases)
}

fn run() -> Result<ExitCode, String> {
    let mut args = std::env::args_os().skip(1);
    let path = args
        .next()
        .ok_or("使い方: kbcs-native-tests <fixture.tsv> [--group rng|stat|hit] [--repeat N]")?;
    let mut group = None;
    let mut repeat = None;
    while let Some(option) = args.next() {
        let value = args.next().ok_or("オプションの値がありません")?;
        let value = value.to_str().ok_or("オプションの文字コードが不正")?;
        match option.to_str() {
            Some("--group") if group.is_none() => group = Some(selection(&GROUPS, value)?),
            Some("--repeat") if repeat.is_none() => repeat = Some(integer::<u32>(value)?),
            _ => return Err("未知または重複したオプション".into()),
        }
    }
    let text = read_fixture(
        path.to_str()
            .ok_or("fixtureのパスをUTF-8で指定してください")?,
    )?;
    let cases = parse_fixture(&text)?;
    let selected: Vec<_> = cases
        .iter()
        .filter(|case| group.is_none_or(|g| case.group == g))
        .collect();
    let passes = repeat.unwrap_or(1);
    let checks = selected.len() as u64 * u64::from(passes);
    if selected.is_empty() {
        return Err("指定した系統のテストがありません".into());
    }
    if passes == 0 || checks > MAX_CHECKS {
        return Err("反復試験の上限を超えています".into());
    }
    let (mut by_group, mut by_source) = ([0; 3], [0; 3]);
    for case in &selected {
        by_group[case.group] += 1;
        by_source[case.source] += 1;
    }
    let mut failed = 0;
    for _ in 0..passes {
        for case in &selected {
            if let Some(difference) = case.input.evaluate() {
                failed += 1;
                if failed <= 10 {
                    let stage = difference
                        .stage
                        .map_or_else(String::new, |i| format!("[{i}]"));
                    eprintln!(
                        "FAIL {}/{} ({}) {}{stage}: expected {}, actual {}",
                        GROUPS[case.group],
                        case.id,
                        SOURCES[case.source],
                        difference.field,
                        difference.expected,
                        difference.actual,
                    );
                }
            }
        }
    }
    if failed > 0 {
        eprintln!("FAIL {failed}/{checks}");
        return Ok(ExitCode::from(1));
    }
    print!("PASS {} cases x {passes} repeats", selected.len());
    for (name, count) in GROUPS
        .iter()
        .chain(&SOURCES)
        .zip(by_group.into_iter().chain(by_source))
    {
        print!(" {name}={count}");
    }
    println!();
    Ok(ExitCode::SUCCESS)
}

fn main() -> ExitCode {
    run().unwrap_or_else(|error| {
        eprintln!("ERROR {error}");
        ExitCode::from(2)
    })
}
