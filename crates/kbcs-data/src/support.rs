use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};

// 旧版や未確認の版に新しい列の意味を仮定しない。列番号は原本の0起算。
pub fn jp_1610(metadata: &BTreeMap<String, String>) -> bool {
    metadata.get("region").is_some_and(|v| v == "jp")
        && metadata.get("version_code").is_some_and(|v| v == "1601000")
        && metadata.get("version").is_some_and(|v| v == "16.1.0")
}

// 戦闘・図鑑の版判定は検定の版判定とは分離する。JP16.1.1 でも当該
// CSV 群・図鑑行は 16.1.0 と同一。未知の版や非JPには自動で適用しない。
pub fn jp_interference(metadata: &BTreeMap<String, String>) -> bool {
    jp_1610(metadata)
        || (metadata.get("region").is_some_and(|v| v == "jp")
            && metadata.get("version_code").is_some_and(|v| v == "1601010")
            && metadata.get("version").is_some_and(|v| v == "16.1.1"))
}

const INACTIVE_INTERFERENCE: [Option<i64>; 4] = [Some(0), Some(-1), Some(0), Some(0)];
const UNIT_WIDTH: usize = 119;
const ENEMY_WIDTH: usize = 113;

fn interference_at(row: &[Option<i64>], width: usize, known_schema: bool) -> Option<[i32; 4]> {
    if !known_schema {
        return None;
    }
    let &[
        Some(threshold @ 1..=100),
        Some(target @ (-1 | 0 | 2 | 3 | 12 | 31 | 60 | 83)),
        Some(chance @ 0..=100),
        Some(frames @ 0..=32767),
    ] = row.get(width..width + 4)?
    else {
        return None;
    };
    // JP 00712870: ふっとばし・遅延に加算時間の入口はない。
    // 未確認範囲は未対応セルのまま保持し、値の丸めや意味の推測はしない。
    (frames == 0 || !matches!(target, 12 | 83)).then_some([
        threshold as i32,
        target as i32,
        chance as i32,
        frames as i32,
    ])
}

fn interference_width(row: &[Option<i64>], width: usize, known_schema: bool) -> usize {
    if known_schema
        && (row.get(width..width + 4) == Some(&INACTIVE_INTERFERENCE)
            || interference_at(row, width, known_schema).is_some())
    {
        width + 4
    } else {
        width
    }
}

pub fn enemy_extension_start(row: &[Option<i64>], known_schema: bool) -> usize {
    interference_width(row, ENEMY_WIDTH, known_schema)
}

pub fn unit_extension_start(row: &[Option<i64>], known_schema: bool) -> usize {
    interference_width(row, UNIT_WIDTH, known_schema)
}

pub fn enemy_interference(row: &[Option<i64>], known_schema: bool) -> Option<[i32; 4]> {
    interference_at(row, ENEMY_WIDTH, known_schema)
}

pub fn unit_interference(row: &[Option<i64>], known_schema: bool) -> Option<[i32; 4]> {
    interference_at(row, UNIT_WIDTH, known_schema)
}

pub fn interference_ability(values: [i32; 4], slow: [i32; 2]) -> serde_json::Value {
    let [threshold, target, chance, frames] = values;
    let (target, target_label) = match target {
        0 => ("weaken", "攻撃力ダウン"),
        2 => ("stop", "停止"),
        3 => ("slow", "鈍足"),
        12 => ("knockback", "ふっとばし"),
        31 => ("warp", "ワープ"),
        60 => ("curse", "呪い"),
        83 => ("delay", "再生産遅延"),
        _ => ("all", "対象の妨害"),
    };
    let mut ability = serde_json::json!({
        "key":"interference-up", "label":"妨害効果アップ", "threshold":threshold,
        "target":target, "targetLabel":target_label, "chanceBonus":chance, "durationBonus":frames,
    });
    if target == "slow" {
        let [before, base_frames] = slow;
        ability["before"] = before.into();
        ability["after"] = (if before == 0 {
            0
        } else {
            before.saturating_add(chance)
        })
        .into();
        ability["baseFrames"] = base_frames.into();
        ability["afterFrames"] = (if base_frames == 0 {
            0
        } else {
            base_frames.saturating_add(frames)
        })
        .into();
    }
    ability
}

#[derive(Clone, Copy, Debug, Default, Eq, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum Support {
    #[default]
    Supported,
    Unsupported,
}

impl Support {
    pub fn is_supported(self) -> bool {
        self == Self::Supported
    }
}

#[derive(Clone, Debug, Eq, Ord, PartialEq, PartialOrd, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Issue {
    pub domain: &'static str,
    pub id: i64,
}

#[derive(Serialize)]
pub struct Precision {
    pub status: &'static str,
    pub issues: BTreeSet<Issue>,
}

// 既知の構造の末尾に追加された有効値だけを別枠で表示する。
pub fn extension_cells(
    row: &[Option<i64>],
    width: usize,
) -> impl Iterator<Item = (usize, i64)> + '_ {
    row.iter()
        .enumerate()
        .skip(width)
        .filter_map(|(column, value)| {
            value
                .filter(|&value| value != 0)
                .map(|value| (column, value))
        })
}

pub fn extension_abilities(
    row: &[Option<i64>],
    width: usize,
) -> impl Iterator<Item = serde_json::Value> + '_ {
    // 診断や戦闘側は版と使用する原本行を確認する。
    // 表示では、既知の無効組を特性として列挙しない。
    let first = if matches!(width, 113 | 119)
        && row.get(width..width + 4) == Some(&INACTIVE_INTERFERENCE)
    {
        width + 4
    } else {
        width
    };
    extension_cells(row, first).map(|(column, value)| serde_json::json!({
        "key":format!("unsupported-column-{column}"),"label":format!("未確認の追加データ（列 {column}）"),
        "support":Support::Unsupported,"column":column,"value":value,
    }))
}

impl crate::picture_book::PictureBook {
    pub(crate) fn extensions(&self) -> Vec<&serde_json::Value> {
        self.entries
            .iter()
            .filter(|entry| entry["id"].as_u64().is_some_and(|id| id >= 88))
            .collect()
    }
}

pub fn picture_book_extensions(
    database: &crate::store::Database,
) -> anyhow::Result<Vec<serde_json::Value>> {
    Ok(crate::picture_book::load(database)?
        .extensions()
        .into_iter()
        .cloned()
        .collect())
}

#[test]
fn neutral_group_is_not_a_trait_or_a_global_filter() {
    for width in [113, 119] {
        let mut row = vec![Some(0); width];
        row.extend(INACTIVE_INTERFERENCE);
        row.extend([Some(-1), None, Some(9)]);
        let cells = extension_abilities(&row, width).collect::<Vec<_>>();
        assert_eq!(cells.len(), 2);
        assert_eq!(cells[0]["column"], width + 4);
        assert_eq!(cells[0]["value"], -1);
        assert_eq!(cells[1]["column"], width + 6);
        assert_eq!(extension_cells(&row, width).next(), Some((width + 1, -1)));
        row[width + 3] = None;
        assert_eq!(
            extension_abilities(&row, width).next().unwrap()["column"],
            width + 1
        );
    }
}

#[test]
fn new_nonzero_ability_cells_keep_source_index_and_value() {
    let rows = [Some(7), Some(0), None, Some(-3), Some(42)];
    let effects: Vec<_> = extension_abilities(&rows, 1).collect();
    assert_eq!(effects.len(), 2);
    assert_eq!(effects[0]["support"], "unsupported");
    assert_eq!(effects[0]["column"], 3);
    assert_eq!(effects[0]["value"], -3);
}

#[test]
fn interference_recognizes_only_verified_jp_metadata() {
    let mut metadata = BTreeMap::new();
    for (v, code, region, expected) in [
        ("16.1.0", "1601000", "jp", true),
        ("16.1.1", "1601010", "jp", true),
        ("16.1.1", "1601000", "jp", false),
        ("16.1.1", "1601010", "en", false),
        ("16.1.2", "1601020", "jp", false),
        ("16.0.4", "1600040", "jp", false),
    ] {
        metadata.insert("version".into(), v.into());
        metadata.insert("version_code".into(), code.into());
        metadata.insert("region".into(), region.into());
        assert_eq!(jp_interference(&metadata), expected, "{v}/{code}/{region}");
    }
}

#[test]
fn interference_suffix_is_checked_per_actor_and_preserves_unknown_columns() {
    for (base, width, parse) in [
        (
            UNIT_WIDTH,
            unit_extension_start as fn(&[Option<i64>], bool) -> usize,
            unit_interference as fn(&[Option<i64>], bool) -> Option<[i32; 4]>,
        ),
        (ENEMY_WIDTH, enemy_extension_start, enemy_interference),
    ] {
        let mut row = vec![Some(0); base];
        row.extend(INACTIVE_INTERFERENCE);
        row.push(Some(7));
        assert_eq!(width(&row, false), base);
        assert_eq!(width(&row, true), base + 4);
        assert_eq!(parse(&row, true), None);
        assert_eq!(width(&row[..base + 3], true), base);

        for id in [-1, 0, 2, 3, 12, 31, 60, 83] {
            let bonus = if matches!(id, 12 | 83) { 0 } else { 25 };
            let values = [50, id, 25, bonus];
            row[base..base + 4].copy_from_slice(&values.map(|v| Some(i64::from(v))));
            assert_eq!(parse(&row, true), Some(values));
            assert_eq!(
                extension_cells(&row, width(&row, true)).collect::<Vec<_>>(),
                [(base + 4, 7)]
            );
            assert_eq!(parse(&row, false), None);
        }

        for values in [
            [101, 3, 25, 0],
            [0, 3, 25, 0],
            [50, 6, 25, 0],
            [50, 83, 25, 1],
            [50, 12, 25, 1],
            [50, 3, -1, 0],
            [50, 3, 25, 32768],
            [50, 3, 101, 0],
            [50, 3, 25, -1],
        ] {
            row[base..base + 4].copy_from_slice(&values.map(Some));
            assert_eq!(width(&row, true), base);
            assert!(parse(&row, true).is_none(), "{values:?}");
        }
        row[base + 3] = None;
        assert_eq!(width(&row, true), base);
    }
}

#[test]
fn interference_ability_preserves_rates_and_times_for_both_sides() {
    for (base, bonus, frames, extra, chance, after) in [
        (25, 25, 50, 0, 50, 50),
        (50, 50, 50, 0, 100, 50),
        (40, 25, 200, 15, 65, 215),
        (0, 25, 0, 15, 0, 0),
    ] {
        let ability = interference_ability([50, 3, bonus, extra], [base, frames]);
        assert_eq!(ability["before"], base);
        assert_eq!(ability["after"], chance);
        assert_eq!(ability["baseFrames"], frames);
        assert_eq!(ability["afterFrames"], after);
    }
    let all = interference_ability([50, -1, 25, 15], [40, 50]);
    assert_eq!(all["target"], "all");
    assert_eq!(all["chanceBonus"], 25);
    assert_eq!(all["durationBonus"], 15);
    assert_eq!(all["before"], serde_json::Value::Null);
}

impl Precision {
    pub fn checked() -> Self {
        Self {
            status: "exact",
            issues: BTreeSet::new(),
        }
    }

    pub fn note(&mut self, domain: &'static str, id: i64) {
        self.status = "partial";
        self.issues.insert(Issue { domain, id });
    }
}
