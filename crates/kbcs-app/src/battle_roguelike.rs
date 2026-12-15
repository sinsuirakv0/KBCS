// JP16.1.0 009e5424 / 009e830c。戦闘開始時の取得済み補正だけを受け取る。
// 取得・抽選の代行はしない。別の版、通常ステージ、未確認の効果を暗黙に混ぜない。
use super::{integer, unit_hit_settings};
use anyhow::{Context, Result, ensure};
use kbcs_bridge::actor;
use kbcs_data::{source, store::Database, support::Precision};
use serde::Deserialize;
use serde_json::Value;
use std::collections::BTreeSet;

const MAPS: (&str, &str) = (
    "Data/RoguelikeMapSettings.json",
    "cbdd564d4f4a579e93f06b051e031b5878bf2947f6c3ffea9d9edc827b7f1dfc",
);
const BUFFS: (&str, &str) = (
    "Data/RoguelikeBonusBuff.json",
    "7b44d82f996c9388a3508daa8a3f8f137fa92c9d9fe52fcf0cde8a4de0b5262e",
);
const SKILLS: (&str, &str) = (
    "Data/RoguelikeBonusBuffSkill.json",
    "efc5dbeb8b0d955dc788a5728da706185198e67d0f1689a8881af92420ceefea",
);

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Acquired {
    id: u32,
    level: i32,
}

struct Grant {
    target: i64,
    rarity: i64,
    skill: usize,
    values: [i32; 4],
}

#[derive(Default)]
pub(super) struct Mode(Vec<Grant>);

#[derive(Default)]
pub(super) struct Applied {
    pub(super) damage: [i32; 8],
    pub(super) extra: [i32; 2],
    pub(super) rates: [i32; 2],
}

fn verified(db: &Database, (path, sha): (&str, &str)) -> Result<Value> {
    let (_, _, digest, bytes) = db.source(path)?;
    ensure!(
        digest == sha && source::hash(&bytes) == sha,
        "補正の原本が一致しません: {path}"
    );
    source::parse_json(&bytes)
}

fn parse(acquired: Vec<Acquired>, buffs: &Value, skills: &Value) -> Result<Mode> {
    let mut result = Mode::default();
    let mut ids = BTreeSet::new();
    for Acquired { id, level } in acquired {
        ensure!(ids.insert(id), "取得済み補正のIDが重複しています: {id}");
        let buff = &buffs["BonusBuffID"][id.to_string()];
        ensure!(buff["BuffType"] == 1, "戦闘補正に対応しないID: {id}");
        let source = &skills["BuffSkillID"][integer(&buff["BuffSkillID"])?.to_string()];
        let max_level = integer(&source["MaxLevel"])?;
        let skill = usize::try_from(integer(&source["AbilityID"])?)?;
        ensure!(
            matches!(skill, 1..=3 | 5..=9 | 11 | 13 | 14 | 16 | 17 | 27 | 31..=41 | 44..=47 | 50 | 54..=56 | 61 | 67 | 1001..=1013),
            "未確認の戦闘補正: {skill}"
        );
        ensure!(
            (1..=max_level.min(integer(&buff["Limit"])?)).contains(&level),
            "取得済み補正のレベルが範囲外です: {id}"
        );
        let mut values = [0; 4];
        // 値を持たないフラグ型もある。各組の下限＋切り捨て分を、該当する全行で合算。
        if let Some(params) = source["Parameters"].as_array() {
            let (pairs, tail) = params.as_chunks::<2>();
            ensure!(pairs.len() <= 4 && tail.is_empty(), "補正の引数が不正です");
            for (out, pair) in values.iter_mut().zip(pairs) {
                let (lo, hi) = (integer(&pair[0])?, integer(&pair[1])?);
                *out = lo
                    + if max_level > 1 {
                        (level - 1) * (hi - lo) / (max_level - 1)
                    } else {
                        0
                    };
            }
        }
        result.0.push(Grant {
            target: buff["TargetCharaID"].as_i64().unwrap_or(-1),
            rarity: buff["TargetRarity"]
                .as_i64()
                .context("対象レアリティがありません")?,
            skill,
            values,
        });
    }
    Ok(result)
}

fn applies(maps: &Value, map: i32, crown: i32) -> bool {
    maps["EventID"]["0"]["Data"]
        .as_array()
        .into_iter()
        .flatten()
        .any(|row| {
            row["MapID"]
                .as_array()
                .is_some_and(|a| a.iter().any(|v| v == map))
                && row["Level"]
                    .as_array()
                    .is_some_and(|a| a.iter().any(|v| v == crown - 1))
        })
}

pub(super) fn resolve(
    db: &Database,
    jp_1610: bool,
    map: i32,
    crown: i32,
    input: Option<&Value>,
    precision: &mut Precision,
) -> Result<Option<Mode>> {
    let acquired: Vec<Acquired> = input
        .cloned()
        .map(serde_json::from_value)
        .transpose()?
        .unwrap_or_default();
    if !jp_1610 || !(39001..=39004).contains(&map) || !(1..=3).contains(&crown) {
        ensure!(
            acquired.is_empty(),
            "この版・マップ・冠には取得済み補正を設定できません"
        );
        return Ok(None);
    }
    // 認定試験の全機能ではないため exact にしない。原本がない旧DBには推測で適用しない。
    precision.note("roguelike", i64::from(map));
    if kbcs_data::compatibility::source_matches(db, MAPS.0, MAPS.1)? != Some(true) {
        ensure!(
            acquired.is_empty(),
            "取得済み補正の対象マップを確認できません"
        );
        return Ok(None);
    }
    ensure!(
        applies(&verified(db, MAPS)?, map, crown),
        "補正の対象面が一致しません"
    );
    if acquired.is_empty() {
        return Ok(Some(Mode::default()));
    }
    Ok(Some(parse(
        acquired,
        &verified(db, BUFFS)?,
        &verified(db, SKILLS)?,
    )?))
}

impl Mode {
    pub(super) fn apply(
        &self,
        unit: u32,
        rarity: i64,
        definition: &mut actor::Definition,
    ) -> Applied {
        let mut effects = Applied::default();
        for g in &self.0 {
            if g.target != -1 && g.target != i64::from(unit) || g.rarity != -1 && g.rarity != rarity
            {
                continue;
            }
            match g.skill {
                1001..=1008 => effects.damage[g.skill - 1001] += g.values[0],
                // 00a5642c: 通常生産成功時の追加数と間隔。固定の追加生産ルールが優先。
                1009 => effects.extra.copy_from_slice(&g.values[..2]),
                // 00b04974 / 00b04d8c: 個別とレアリティの対象が重なる場合は先に合算。
                1012 | 1013 => effects.rates[g.skill - 1012] += g.values[0],
                // 00b07554 / 00b075ec: 既存の極ダメージ・超打たれ強いの生成経路を再利用。
                1010 => definition.cells[81] = 1,
                1011 => definition.cells[80] = 1,
                id => {
                    // 2 = 取得効果。通常の本能（1）を第1形態に誤適用しない。
                    definition.talent_active[id] = 2;
                    for (v, n) in definition.talents[id].iter_mut().zip(g.values) {
                        *v += n;
                    }
                }
            }
        }
        effects
    }
}

// 007147cc: ダメージ用の土台・装飾だけをLv1にする。妨害時間の装飾は別経路。
pub(super) fn damage_parts(
    settings: &Value,
    constants: &Value,
    profile: &Value,
    hit: &mut actor::HitContext,
) -> Result<()> {
    let mut selection = profile.clone();
    for part in ["base", "decoration"] {
        selection["cannon"][part]["level"] = Value::from(1);
    }
    let mut damage = actor::HitContext::default();
    unit_hit_settings(settings, constants, &selection, &mut damage)?;
    hit.base_reductions = damage.base_reductions;
    hit.decoration_reductions = damage.decoration_reductions;
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn definition() -> actor::Definition {
        actor::Definition::from_raw(&[0; 119], true).unwrap()
    }

    #[test]
    fn map_and_zero_based_level_are_both_required() {
        let maps = json!({"EventID":{"0":{"Data":[{"MapID":[39001],"Level":[0,2]}]}}});
        assert!(applies(&maps, 39001, 1));
        assert!(applies(&maps, 39001, 3));
        assert!(!applies(&maps, 39001, 2));
        assert!(!applies(&maps, 39000, 1));
        assert!(!applies(&maps, 39001, 4));
    }

    #[test]
    fn only_earned_levels_apply_after_unit_and_rarity_filters() {
        let buffs = json!({"BonusBuffID":{
            "91":{"BuffType":1,"BuffSkillID":46,"TargetRarity":-1,"Limit":5},
            "66":{"BuffType":1,"BuffSkillID":34,"TargetRarity":-1,"TargetCharaID":830,"Limit":1},
            "1":{"BuffType":1,"BuffSkillID":0,"TargetRarity":2,"Limit":5},
            "15":{"BuffType":1,"BuffSkillID":42,"TargetRarity":-1,"Limit":1}
        }});
        let skills = json!({"BuffSkillID":{
            "46":{"AbilityID":1001,"MaxLevel":5,"Parameters":[15,75]},
            "34":{"AbilityID":1008,"MaxLevel":1,"Parameters":[100,100]},
            "0":{"AbilityID":32,"MaxLevel":5,"Parameters":[40,200]},
            "42":{"AbilityID":7777,"MaxLevel":1}
        }});
        let get = |rows: &[(u32, i32)]| {
            parse(
                rows.iter()
                    .map(|&(id, level)| Acquired { id, level })
                    .collect(),
                &buffs,
                &skills,
            )
        };
        let mut ally = definition();
        assert_eq!(get(&[]).unwrap().apply(830, 2, &mut ally).damage, [0; 8]);
        let mode = get(&[(91, 3), (66, 1), (1, 4)]).unwrap();
        assert_eq!(
            mode.apply(830, 2, &mut ally).damage,
            [45, 0, 0, 0, 0, 0, 0, 100]
        );
        assert_eq!(ally.talents[32][0], 160);
        let mut other = definition();
        assert_eq!(
            mode.apply(831, 3, &mut other).damage,
            [45, 0, 0, 0, 0, 0, 0, 0]
        );
        assert_eq!(other.talent_active[32], 0);
        for invalid in [(91, 0), (91, 6), (66, 2), (1, -1), (15, 1), (777, 1)] {
            assert!(get(&[invalid]).is_err());
        }
        assert!(get(&[(91, 1), (91, 1)]).is_err());
    }

    #[test]
    fn damage_level_override_does_not_change_duration_decoration() {
        let settings = super::super::catalog().unwrap();
        let constants = super::super::inputs().unwrap();
        for (decoration, index) in [(2, 0), (4, 1), (6, 2), (1, 0)] {
            let profile = json!({"cannon":{"base":{"id":4,"level":20},"decoration":{"id":decoration,"level":20}}});
            let mut hit = actor::HitContext::default();
            unit_hit_settings(&settings, &constants, &profile, &mut hit).unwrap();
            assert_eq!(hit.base_reductions[0], 1500);
            let duration = hit.effects.base_reductions;
            damage_parts(&settings, &constants, &profile, &mut hit).unwrap();
            assert_eq!(hit.base_reductions[0], 75);
            assert_eq!(
                hit.decoration_reductions[index],
                if decoration == 1 { 0 } else { 75 }
            );
            assert_eq!(hit.effects.base_reductions, duration);
            assert_eq!(profile["cannon"]["base"]["level"], 20);
        }
    }

    #[test]
    #[ignore = "任意のJP16.1.0導入済みDBを KBCS_ROGUELIKE_DB に指定する"]
    fn verified_jp_1610_input_whitelist() {
        let path = std::env::var_os("KBCS_ROGUELIKE_DB").unwrap();
        let db = Database::open_path(std::path::Path::new(&path)).unwrap();
        assert!(verified(&db, (MAPS.0, BUFFS.1)).is_err());
        // 全定義のうち戦闘補正(BuffType=1)だけを数え、未確認の行が黙って有効にならないこと。
        let buffs = verified(&db, BUFFS).unwrap();
        let skills = verified(&db, SKILLS).unwrap();
        let (mut rows, mut levels) = (0, 0);
        for (id, row) in buffs["BonusBuffID"].as_object().unwrap() {
            if row["BuffType"] != 1 {
                continue;
            }
            rows += 1;
            for level in 1..=integer(&row["Limit"]).unwrap() {
                let item = Acquired {
                    id: id.parse().unwrap(),
                    level,
                };
                assert!(
                    parse(vec![item], &buffs, &skills).is_ok(),
                    "id={id}, level={level}"
                );
                levels += 1;
            }
        }
        assert_eq!((rows, levels), (391, 508));
        // 実データで個別・レアリティ別・同一対象に対する別効果の切り分けを検査。
        for level in 1..=5 {
            let grants = [
                (7, level),
                (12, level),
                (18, 1),
                (54, 1),
                (103, level.min(3)),
                (17, 1),
                (48, 1),
                (150, 1),
                (263, 1),
                (396, 1),
                (51, 1),
                (84, 1),
            ];
            let mode = parse(
                grants
                    .into_iter()
                    .map(|(id, level)| Acquired { id, level })
                    .collect(),
                &buffs,
                &skills,
            )
            .unwrap();
            assert_eq!(
                mode.apply(41, 2, &mut definition()).rates,
                [15 * level + 60, 0]
            );
            assert_eq!(
                mode.apply(105, 4, &mut definition()).rates,
                [0, 15 * level + 60]
            );
            assert_eq!(mode.apply(93, 3, &mut definition()).extra, [0, 0]);
            let mut focus = definition();
            assert_eq!(mode.apply(25, 3, &mut focus).extra, [level.min(3), 60]);
            assert_eq!(focus.talent_active[16], 2);
            assert_eq!(focus.talent_active[9], 0);
            for (id, skill, values) in [
                (38, 9, [50, 30, 1200, 2000]),
                (260, 9, [50, 30, 1200, 2000]),
                (668, 9, [50, 30, 1200, 2000]),
                (884, 27, [10, 0, 0, 0]),
                (76, 61, [80, 0, 0, 0]),
                (760, 61, [68, 0, 0, 0]),
            ] {
                let mut focus = definition();
                mode.apply(id, 3, &mut focus);
                assert_eq!(focus.talent_active[skill], 2);
                assert_eq!(focus.talents[skill], values);
            }
        }
        let ids = [
            91, 92, 93, 94, 95, 96, 97, 66, 220, 237, 260, 261, 1, 20, 299, 72, 19, 105, 26, 189,
        ];
        let input = Value::Array(
            ids.into_iter()
                .map(|id| json!({"id":id,"level":1}))
                .collect(),
        );
        for map in 39001..=39004 {
            for crown in 1..=3 {
                let mut p = Precision::checked();
                let mode = resolve(&db, true, map, crown, Some(&input), &mut p)
                    .unwrap()
                    .unwrap();
                assert_eq!(p.status, "partial");
                let mut target = definition();
                assert_eq!(
                    mode.apply(24, 2, &mut target).damage,
                    [15, 50, 15, 20, 20, 20, 20, 0]
                );
                assert_eq!((target.cells[80], target.cells[81]), (1, 1));
                assert_eq!(target.talents[32][0], 40);
                for id in [830, 137, 271] {
                    assert_eq!(mode.apply(id, 4, &mut definition()).damage[7], 100);
                }
                for (id, effect) in [(325, 33), (86, 34), (47, 35), (50, 37), (58, 38), (376, 39)] {
                    let mut focus = definition();
                    mode.apply(id, 3, &mut focus);
                    assert_eq!(focus.talent_active[effect], 2);
                    assert_eq!(target.talent_active[effect], 0);
                }
                let mut stacked = definition();
                mode.apply(48, 2, &mut stacked);
                assert_eq!(stacked.talents[32][0], 340);
                let none = resolve(&db, true, map, crown, None, &mut p)
                    .unwrap()
                    .unwrap();
                assert_eq!(none.apply(24, 2, &mut definition()).damage, [0; 8]);
            }
        }
        for (jp, map, crown) in [
            (false, 39001, 1),
            (true, 39000, 1),
            (true, 39005, 1),
            (true, 39001, 0),
            (true, 39001, 4),
        ] {
            let mut p = Precision::checked();
            assert!(
                resolve(&db, jp, map, crown, None, &mut p)
                    .unwrap()
                    .is_none()
            );
            assert!(resolve(&db, jp, map, crown, Some(&input), &mut p).is_err());
            assert_eq!(p.status, "exact");
        }
    }
}
