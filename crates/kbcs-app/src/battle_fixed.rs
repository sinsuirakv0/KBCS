use super::{catalog, integer};
use anyhow::{Context, Result, ensure};
use kbcs_data::{
    formations::{Cannon, Document, Member},
    store::Database,
};
use serde_json::{Value, json};
use std::collections::BTreeMap;

const FACILITIES: [&str; 10] = [
    "cannonAttack",
    "cannonRange",
    "cannonCharge",
    "worker",
    "wallet",
    "castle",
    "research",
    "accounting",
    "study",
    "energy",
];

fn number(value: &Value) -> Result<i32> {
    value
        .as_str()
        .map(str::parse)
        .transpose()?
        .map_or_else(|| integer(value), Ok)
}

fn treasure_chapters(raw: &Value) -> Result<[Option<i32>; 10]> {
    let all_none = raw["defaultData"]["none"] == true;
    let mut chapters = [if all_none { Some(0) } else { None }; 10];
    let data = raw["data"].as_object().context("固定お宝データなし")?;
    for (key, row) in data {
        let chapter = key.parse::<usize>()?;
        ensure!(chapter < 10 && chapter != 3, "固定お宝の章が不正です");
        let counts = row["count"].as_array().context("固定お宝の個数なし")?;
        ensure!(counts.len() == 3, "固定お宝は銅・銀・金の3品質です");
        let values = counts.iter().map(number).collect::<Result<Vec<_>>>()?;
        ensure!(
            values.iter().all(|n| (0..=48).contains(n)),
            "固定お宝の個数が範囲外です"
        );
        chapters[chapter] = Some(
            [100, 66, 33]
                .into_iter()
                .zip(values.iter().rev())
                .find(|(_, count)| **count == 48)
                .map_or(0, |(percent, _)| percent),
        );
    }
    Ok(chapters)
}

fn apply_raw(mut doc: Document, raw: &Value, settings: &Value) -> Result<Document> {
    // JP 009059c4：CSVのLevelは冠の照合用。slot.dataは文字列キー順の先頭。
    let (_, choice) = raw["slot"]["data"]
        .as_object()
        .and_then(|slots| slots.iter().min_by_key(|(k, _)| *k))
        .context("固定編成の枠なし")?;
    let kind = number(&choice["cannon"])?;
    ensure!(kind == 0, "この固定編成の城砲構成は未対応です");
    let level = u8::try_from(number(&raw["cannon"]["data"]["0"]["level"])?)?;
    ensure!((1..=30).contains(&level), "固定砲Lvが不正です");
    // 005b2438 / 00664cc4：自城開発はcannon.data[0]。確認済み10面は通常砲のみ。
    doc.cannon = Cannon {
        id: 0,
        level,
        development_level: level,
    };
    doc.name = "公式固定編成".into();
    doc.slot_name = "検定".into();
    let members = choice["chara"].as_array().context("固定編成のキャラなし")?;
    ensure!(
        !members.is_empty() && members.len() <= 10,
        "固定編成のキャラ数が不正です"
    );
    doc.slots = std::array::from_fn(|_| None);
    for (i, entry) in members.iter().enumerate() {
        let unit_id = u32::try_from(number(entry)?)?;
        let unit = &raw["chara"]["data"][unit_id.to_string()];
        let form = u8::try_from(
            number(&unit["evolution"])?
                .checked_sub(1)
                .context("固定編成の形態が不正です")?,
        )?;
        let level = u16::try_from(number(&unit["level"])?)?;
        let plus = u16::try_from(number(&unit["plus"])?)?;
        ensure!(form < 4 && level > 0, "固定編成の形態・キャラLvが不正です");
        doc.slots[i] = Some(Member {
            unit_id,
            form,
            level,
            plus,
            talents: BTreeMap::new(),
            orbs: Vec::new(),
        });
    }
    ensure!(
        doc.profile.is_object()
            && doc.profile["facilities"].is_object()
            && doc.profile["treasures"].is_object(),
        "編成のお宝・施設設定が不正です"
    );
    doc.profile["cannon"] = json!({"base":{"id":0,"level":0},"decoration":{"id":0,"level":0}});
    for (i, key) in FACILITIES.iter().enumerate() {
        let row = &raw["ability"]["data"][i.to_string()];
        let level = number(&row["level"])?;
        let plus = number(&row["plus"])?;
        ensure!(
            (1..=30).contains(&level) && (0..=29).contains(&plus) && level + plus <= 30,
            "固定施設のLvが不正です"
        );
        doc.profile["facilities"][*key] = json!({"level":level,"plus":plus});
    }
    let chapters = treasure_chapters(&raw["treasure"])?;
    for item in settings["treasures"].as_array().context("お宝定義なし")? {
        let id = item["id"].as_str().context("お宝IDなし")?;
        if matches!(integer(&item["effectType"])?, 7 | 8) {
            continue; // 0085f800で計算した取得率を0085fa44は上書きしない。
        }
        let campaign = usize::try_from(integer(&item["campaign"])?)?;
        let offset = *[0usize, 4, 7].get(campaign).context("お宝の編なし")?;
        let chapter = usize::try_from(integer(&item["chapter"])? - 1)?;
        if let Some(percent) = chapters.get(offset + chapter).copied().flatten() {
            doc.profile["treasures"][id] = json!(percent);
        }
    }
    Ok(doc)
}

pub(super) fn resolve(
    db: &Database,
    stage: &Value,
    crown: i32,
    doc: Document,
    settings: &Value,
) -> Result<Document> {
    ensure!(
        kbcs_data::support::jp_1610(&db.metadata()?),
        "この版の固定編成は未確認です"
    );
    ensure!(
        doc.region == "jp" && doc.game_version == "16.1.0",
        "編成ファイルの地域・版が一致しません"
    );
    let f = &stage["formation"];
    ensure!(
        crown > 0 && f["selected"] == crown - 1,
        "この面・冠に固定編成がありません"
    );
    let name = f["presetFile"].as_str().context("公式固定編成の原本なし")?;
    ensure!(
        name.len() < 64
            && name.starts_with("Certification")
            && name.ends_with(".preset")
            && name.bytes().all(|c| c.is_ascii_alphanumeric() || c == b'.'),
        "固定編成の原本名が不正です"
    );
    let (_, _, sha, bytes) = db.source(&format!("Data/{name}"))?;
    ensure!(
        kbcs_data::source::hash(&bytes) == sha,
        "固定編成の原本SHAが一致しません"
    );
    apply_raw(doc, &kbcs_data::source::parse_json(&bytes)?, settings)
}

pub(crate) fn preview(db: &Database, region: &str, request: &Value) -> Result<Value> {
    let meta = db.metadata()?;
    ensure!(
        request["buildId"].as_str() == meta.get("build_id").map(String::as_str),
        "固定編成とDBの版が一致しません"
    );
    let key = request["map"].as_str().context("マップIDなし")?;
    let index = integer(&request["stage"])?;
    let crown = integer(&request["crown"])?;
    let data = kbcs_data::stages::catalog_map(db, region, Some(key))?;
    let stage = data["stages"]
        .as_array()
        .and_then(|stages| stages.iter().find(|s| s["index"] == index))
        .context("固定編成の面が見つかりません")?;
    let document: Document = serde_json::from_value(request["document"].clone())?;
    let result = resolve(db, stage, crown, document, &catalog()?)?;
    result.validate_with_equipment(region, &kbcs_data::equipment::Catalog::read(db)?)?;
    Ok(json!({"formation":result}))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn fixed_slot_selection_and_profile_precedence() -> Result<()> {
        let document: Document = serde_json::from_value(json!({
            "format":"kbcs-formation","schemaVersion":1,"region":"jp","gameVersion":"16.1.0",
            "name":"free","slotName":"free","cannon":{"id":3,"level":30,"developmentLevel":30},
            "slots":[{"unitId":827,"form":2,"level":30,"plus":15,"talents":{"5":10},"orbs":[3304]},null,null,null,null,null,null,null,null,null],
            "profile":{"schemaVersion":1,"facilities":{},"treasures":{"hp":100,"alien1":0,"alien2":0,"rng":25,"drop":75},
                "cannon":{"base":{"id":1,"level":25},"decoration":{"id":3,"level":25}}}
        }))?;
        let mut raw = json!({
            "slot":{"data":{"2":{"cannon":"8","chara":["8"]},"10":{"cannon":"0","chara":["2"]}}},
            "chara":{"data":{"2":{"evolution":"2","level":"22","plus":"3"}}},
            "cannon":{"data":{"0":{"level":"10"}}},
            "ability":{"data":{}},"treasure":{"defaultData":{"none":false},
                "data":{"0":{"count":["0","48","0"]},"4":{"count":["48","0","0"]}}}
        });
        for i in 0..10 {
            raw["ability"]["data"][i.to_string()] = json!({"level":"5","plus":"1"});
        }
        let settings = json!({"treasures":[
            {"id":"hp","campaign":0,"chapter":1,"effectType":0},
            {"id":"alien1","campaign":1,"chapter":1,"effectType":20},
            {"id":"alien2","campaign":1,"chapter":2,"effectType":20},
            {"id":"rng","campaign":0,"chapter":1,"effectType":7},
            {"id":"drop","campaign":0,"chapter":1,"effectType":8}
        ]});
        let ret = apply_raw(document, &raw, &settings)?;
        let m = ret.slots[0].as_ref().unwrap();
        assert_eq!((m.unit_id, m.form, m.level, m.plus), (2, 1, 22, 3));
        assert!(m.orbs.is_empty() && m.talents.is_empty());
        assert_eq!(
            (
                ret.cannon.id,
                ret.cannon.level,
                ret.cannon.development_level
            ),
            (0, 10, 10)
        );
        assert_eq!(
            ret.profile["facilities"]["castle"],
            json!({"level":5,"plus":1})
        );
        assert_eq!(
            ret.profile["cannon"],
            json!({"base":{"id":0,"level":0},"decoration":{"id":0,"level":0}})
        );
        assert_eq!(
            ret.profile["treasures"],
            json!({"hp":66,"alien1":33,"alien2":0,"rng":25,"drop":75})
        );
        assert_eq!(
            serde_json::to_value(&ret)?,
            serde_json::to_value(apply_raw(ret.clone(), &raw, &settings)?)?
        );
        Ok(())
    }

    #[test]
    fn missing_and_empty_treasure_chapters() -> Result<()> {
        let v = json!({"defaultData":{"none":false},"data":{"0":{"count":[48,48,48]},"8":{"count":[47,0,0]}}});
        let a = treasure_chapters(&v)?;
        assert_eq!((a[0], a[8], a[9]), (Some(100), Some(0), None));
        let v = json!({"defaultData":{"none":true},"data":{}});
        assert_eq!(treasure_chapters(&v)?, [Some(0); 10]);
        assert!(treasure_chapters(&json!({"data":{"3":{"count":[48,0,0]}}})).is_err());
        Ok(())
    }
}
