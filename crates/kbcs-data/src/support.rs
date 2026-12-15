use serde::Serialize;
use std::collections::{BTreeMap, BTreeSet};

// 旧版や未確認の版に新しい列の意味を仮定しない。列番号は原本の0起算。
pub fn jp_1610(metadata: &BTreeMap<String, String>) -> bool {
    metadata.get("region").is_some_and(|v| v == "jp")
        && metadata.get("version_code").is_some_and(|v| v == "1601000")
        && metadata.get("version").is_some_and(|v| v == "16.1.0")
}

const INACTIVE_INTERFERENCE: [Option<i64>; 4] = [Some(0), Some(-1), Some(0), Some(0)];

pub fn enemy_extension_start<'a>(
    current: bool,
    mut rows: impl Iterator<Item = &'a [Option<i64>]>,
) -> usize {
    // 敵は全件が無効値の公開版だけを認識。実値・欠損を検出したら旧来の診断に戻す。
    if current && rows.all(|row| row.get(113..117) == Some(&INACTIVE_INTERFERENCE)) {
        117
    } else {
        113
    }
}

pub fn unit_extension_start(row: &[Option<i64>], current: bool) -> usize {
    if current
        && (row.get(119..123) == Some(&INACTIVE_INTERFERENCE)
            || unit_interference(row, current).is_some())
    {
        123
    } else {
        119
    }
}

// 16.1.0で観測した鈍足強化だけを実装済みとする。未配信の対象・時間補正などは
// 従来どおり列単位で表示し、元の確率や時間を上書きしない。
pub fn unit_interference(row: &[Option<i64>], current: bool) -> Option<[i32; 4]> {
    let [Some(50), Some(3), Some(bonus @ (25 | 50)), Some(0)] = row.get(119..123)? else {
        return None;
    };
    (current && row[27] == Some(*bonus) && row[28] == Some(50))
        .then_some([50, 3, *bonus as i32, 0])
}

pub fn interference_ability(values: [i32; 4], before: i32) -> serde_json::Value {
    serde_json::json!({
        "key":"interference-up", "label":"妨害効果アップ", "threshold":values[0],
        "target":"slow", "before":before, "baseFrames":50,
        "after":if before == 0 { 0 } else { before + values[2] }
    })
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
    // 診断や戦闘側は版・全行を含む厳密な条件を維持する。
    // 表示では、別の行に新しい値があってもこの行の既知の無効組を列挙しない。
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
fn jp1610_inactive_selector_requires_the_complete_known_suffix() {
    let mut enemy = vec![Some(0); 113];
    enemy.extend(INACTIVE_INTERFERENCE);
    enemy.push(Some(19));
    let mut other = enemy.clone();
    let width = |current, second: &[Option<i64>]| {
        enemy_extension_start(current, [enemy.as_slice(), second].into_iter())
    };
    assert_eq!(width(false, &other), 113);
    assert_eq!(width(true, &other[..116]), 113);
    assert_eq!(width(true, &other), 117);
    let cells: Vec<_> = extension_cells(&enemy, width(true, &other)).collect();
    assert_eq!(cells, [(117, 19)]);
    other[116] = Some(1);
    let mixed = width(true, &other);
    assert_eq!(mixed, 113);
    // 1体だけ既定外でも戦闘診断は安全側に戻すが、別個体の無効値を特性として見せない。
    assert_eq!(extension_cells(&enemy, mixed).next(), Some((114, -1)));
    let shown = |row: &[Option<i64>]| {
        extension_abilities(row, mixed)
            .map(|entry| entry["column"].as_u64().unwrap())
            .collect::<Vec<_>>()
    };
    assert_eq!(shown(&enemy), [117]);
    assert_eq!(shown(&other), [114, 116, 117]);
    other[116] = None;
    assert_eq!(width(true, &other), 113);
    let mut unit = vec![Some(0); 119];
    unit.extend(INACTIVE_INTERFERENCE);
    unit.push(Some(-7));
    assert_eq!(unit_extension_start(&unit, false), 119);
    assert_eq!(unit_extension_start(&unit[..122], true), 119);
    assert_eq!(unit_extension_start(&unit, true), 123);
    assert_eq!(extension_cells(&unit, 123).next(), Some((123, -7)));
    unit[119] = Some(1);
    assert_eq!(unit_extension_start(&unit, true), 119);
}

#[test]
fn jp1610_interference_preserves_values_and_unknowns() {
    for base in [25, 50] {
        let mut row = vec![Some(0); 119];
        row[27] = Some(base);
        row[28] = Some(50);
        row.extend([50, 3, base, 0, 7].map(Some));
        assert_eq!(unit_extension_start(&row, false), 119);
        assert_eq!(unit_extension_start(&row[..122], true), 119);
        let values = unit_interference(&row, true).unwrap();
        let ability = interference_ability(values, base as i32);
        assert_eq!(ability["before"], base);
        assert_eq!(ability["after"], 2 * base);
        assert_eq!(interference_ability(values, 0)["after"], 0);
        let width = unit_extension_start(&row, true);
        assert_eq!(extension_cells(&row, width).collect::<Vec<_>>(), [(123, 7)]);
        for i in [27, 28, 119, 120, 121, 122] {
            let mut unknown = row.clone();
            unknown[i] = Some(99);
            assert_eq!(unit_extension_start(&unknown, true), 119);
            unknown[i] = None;
            assert_eq!(unit_extension_start(&unknown, true), 119);
        }
    }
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
