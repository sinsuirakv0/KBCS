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
    if current && row.get(119..123) == Some(&INACTIVE_INTERFERENCE) {
        123
    } else {
        119
    }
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
    extension_cells(row, width).map(|(column, value)| serde_json::json!({
        "key":format!("unsupported-column-{column}"),"label":format!("未実装の特性（列 {column}）"),
        "support":Support::Unsupported,"column":column,"value":value,
    }))
}

pub fn picture_book_extensions(
    database: &crate::store::Database,
) -> anyhow::Result<Vec<serde_json::Value>> {
    use crate::model::{numeric_rows, required};
    const PATH: &str = "Data/nyankoPictureBookData_EffectAbility.csv";
    if !database.connection.query_row(
        "SELECT EXISTS(SELECT 1 FROM asset_reference WHERE path=?1 UNION ALL SELECT 1 FROM source_file WHERE path=?1)",
        [PATH], |row| row.get::<_, bool>(0),
    )? { return Ok(Vec::new()); }
    let mut extensions = Vec::new();
    for (_, row) in numeric_rows(&database.source(PATH)?.3)? {
        let id = required(&row, 0)?;
        let ability = required(&row, 1)?;
        let talent = required(&row, 3)?;
        required(&row, 6)?;
        if id < 88 {
            continue;
        }
        let support = if ability == -1 && talent == crate::talents::COMBO_UNLOCK {
            Support::Supported
        } else {
            Support::Unsupported
        };
        extensions.push(serde_json::json!({"id":id,"abilityId":ability,"talentId":talent,"support":support,"raw":row}));
    }
    Ok(extensions)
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
    assert_eq!(width(true, &other), 113);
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
