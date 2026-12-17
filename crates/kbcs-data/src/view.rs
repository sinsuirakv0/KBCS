use crate::{
    model::{Form, Property},
    store::Database,
};
use anyhow::Result;
use serde_json::{Value, json};
use std::collections::BTreeMap;

fn ability(property: &Property) -> Value {
    let get = |column| {
        property
            .columns
            .iter()
            .position(|&c| c == column)
            .and_then(|index| property.values[index])
    };
    let key = if property.key == "wave" && get(94).is_some_and(|v| v != 0) {
        "mini-wave"
    } else if property.key == "surge" && get(108).is_some_and(|v| v != 0) {
        "mini-surge"
    } else {
        &property.key
    };
    let mut value = json!({"key":key,"label":match key{"wave"=>"波動","mini-wave"=>"小波動","surge"=>"烈波","mini-surge"=>"小烈波",_=>&property.label}});
    for (name, column) in match property.key.as_str() {
        "knockback" => vec![("probability", 24)],
        "stop" => vec![("probability", 25), ("duration", 26)],
        "slow" => vec![("probability", 27), ("duration", 28)],
        "critical" => vec![("probability", 31)],
        "weaken" => vec![("probability", 37), ("duration", 38), ("percent", 39)],
        "survive" => vec![("probability", 42)],
        "barrier" => vec![("probability", 70)],
        "savage" => vec![("probability", 82)],
        "dodge" => vec![("probability", 84), ("duration", 85)],
        "curse" => vec![("probability", 92), ("duration", 93)],
        "shield" => vec![("probability", 95)],
        "blast" => vec![("probability", 113)],
        "wave" => vec![("probability", 35), ("level", 36)],
        "surge" => vec![("probability", 86), ("level", 89)],
        "spirit" => vec![("unitId", 110)],
        "metal-killer" => vec![("percent", 112)],
        "behemoth" => vec![("probability", 106), ("duration", 107)],
        "alternate-respawn" => vec![("percent", 118)],
        _ => vec![],
    } {
        if let Some(number) = get(column) {
            value[name] = json!(number);
        }
    }
    if key.ends_with("-immune") {
        value["resistance"] = json!(100);
    }
    if key == "strengthen" {
        value["health"] = json!(get(40));
        value["power"] = json!(get(41).map(|v| v + 100));
    }
    if key == "savage" {
        value["power"] = json!(get(83).map(|v| v + 100));
    }
    let columns = match property.key.as_str() {
        "surge" => Some((87, 88)),
        "blast" => Some((114, 115)),
        _ => None,
    };
    if let Some((start, width)) = columns
        && let Some((start, width)) = get(start).zip(get(width))
    {
        value["range"] = json!([start as f64 / 4.0, (start + width) as f64 / 4.0]);
    }
    value
}

fn form_value(form: &Form, search: bool, known_interference: bool) -> Value {
    let pre = form
        .attacks
        .iter()
        .filter_map(|attack| attack.foreswing)
        .max();
    let targets: Vec<_> = form
        .properties
        .iter()
        .filter(|property| property.key.starts_with("target-") && property.key != "target-only")
        .map(|p| p.key.trim_start_matches("target-"))
        .collect();
    let width = crate::support::unit_extension_start(&form.raw, known_interference);
    let abilities: Vec<_> = form
        .properties
        .iter()
        .filter(|p| !p.key.starts_with("target-") || p.key == "target-only")
        .map(ability)
        .chain(
            crate::support::unit_interference(&form.raw, known_interference).map(|values| {
                crate::support::interference_ability(
                    values,
                    [27, 28].map(|i| {
                        form.raw[i]
                            .and_then(|v| i32::try_from(v).ok())
                            .unwrap_or_default()
                    }),
                )
            }),
        )
        .chain(crate::support::extension_abilities(&form.raw, width))
        .collect();
    let raw = |index| form.raw.get(index).copied().flatten();
    let mut value = json!({"name":form.name,"index":form.index,"code":(["f","c","s","u"][form.index]),"hp":form.hp,"knockbacks":form.knockbacks,"speed":form.speed,"attacks":form.attacks.iter().map(|a|a.damage).collect::<Vec<_>>(),"foreswings":form.attacks.iter().map(|a|a.foreswing).collect::<Vec<_>>(),"attackCycle":form.attack_cycle,"backswing":form.animation_length.zip(pre).map(|(length,pre)|(length-pre).max(0)),"range":form.range,"castleRange":if raw(45).is_some_and(|v|v!=0){raw(44)}else{Some(form.range)},"cost":form.cost,"respawn":form.respawn_raw*2,"attackInterval":form.interval_raw,"attackType":if form.area{"範囲"}else{"単体"},"targets":targets,"abilities":abilities,"icon":form.icon_path,"ranges":form.attacks.iter().filter_map(|a|a.range).filter(|[a,b]|a!=b).map(|[a,b]|[a.min(b),a.max(b)]).collect::<Vec<_>>(),"width":raw(9),"layers":[raw(14),raw(15)]});
    if !search {
        value["description"] = json!(form.description);
        value["abilityHits"] = json!(
            form.attacks
                .iter()
                .map(|a| a.ability_enabled)
                .collect::<Vec<_>>()
        );
        value["hitRanges"] = json!(
            form.attacks
                .iter()
                .map(|a| a
                    .range
                    .map(|[start, end]| [start.min(end), start.max(end)])
                    .filter(|[a, b]| a != b))
                .collect::<Vec<_>>()
        );
    }
    value
}

pub fn catalog(database: &Database, region: &str) -> Result<Value> {
    catalog_view(database, region, false)
}

// unitbuyの共有アイコン解決はimport::buildだけで行う。検索用の戦闘数値は転送しない。
pub fn profile_icons(database: &Database, region: &str) -> Result<Value> {
    let meta = database.metadata()?;
    let mut query = database.connection.prepare(
        "SELECT f.unit_id,f.form_index,f.name,f.icon_path,u.aliases
         FROM form f JOIN unit u ON u.region=f.region AND u.id=f.unit_id
         WHERE f.region=? AND f.icon_path IS NOT NULL ORDER BY f.unit_id,f.form_index",
    )?;
    let icons = query
        .query_map([region], |r| {
            Ok(json!({
                "id":r.get::<_,u32>(0)?, "form":r.get::<_,u32>(1)?,
                "name":r.get::<_,String>(2)?, "icon":r.get::<_,String>(3)?,
                "aliases":r.get::<_,String>(4)?
            }))
        })?
        .collect::<rusqlite::Result<Vec<_>>>()?;
    Ok(json!({
        "buildId":meta.get("build_id"), "revision":meta.get("revision"),
        "version":meta.get("version"), "icons":icons
    }))
}

pub fn search_index(database: &Database, region: &str) -> Result<Value> {
    catalog_view(database, region, true)
}

fn catalog_view(database: &Database, region: &str, search: bool) -> Result<Value> {
    let metadata = database.metadata()?;
    let known_interference = crate::support::jp_interference(&metadata);
    let equipment = if search {
        BTreeMap::new()
    } else {
        crate::equipment::capacities(database)?
    };
    let mut units = Vec::new();
    let mut growth = Vec::new();
    let mut curve_indices = BTreeMap::new();
    let mut abilities = BTreeMap::new();
    let combos = if search {
        Vec::new()
    } else {
        crate::combos::read(&database.connection, region)?
    };
    let mut unlock_stages = if search {
        BTreeMap::new()
    } else {
        crate::progression::unlock_stages(database, region)?
    };
    let mut talent_source = None;
    let mut unit_metadata = database.connection.prepare_cached("SELECT aliases,kind FROM unit WHERE region=? AND id=?")?;
    for summary in database.search(region, "", false)? {
        let mut forms = Vec::new();
        let mut original = None;
        for index in 0..summary.forms {
            let form = database.form(region, summary.id, index)?;
            // 原本には未使用の形態行もある。通常キャラは画像・攻撃モーションが実在する形態だけを公開する。
            // 精霊には専用アイコンがない原本がある。
            if (form.icon_path.is_none() && !form.is_spirit) || form.animation_length.is_none() {
                continue;
            }
            let value = form_value(&form, search, known_interference);
            for ability in value["abilities"].as_array().into_iter().flatten() {
                abilities.insert(
                    ability["key"].as_str().unwrap_or_default().to_owned(),
                    json!({"key":ability["key"],"label":ability["label"]}),
                );
            }
            if original.is_none() {
                original = Some(form);
            }
            forms.push(value);
        }
        let Some(original) = original else {
            continue;
        };
        let next_curve = growth.len();
        let curve = if search {
            *curve_indices
                .entry(original.growth.clone())
                .or_insert(next_curve)
        } else {
            next_curve
        };
        if curve == next_curve {
            growth.push(
                (0..=200)
                    .map(|level| {
                        if level == 0 {
                            Some(0)
                        } else {
                            original.growth_percent(level)
                        }
                    })
                    .collect::<Vec<_>>(),
            );
        }
        let (aliases, kind): (String, String) = unit_metadata.query_row(
            rusqlite::params![region, summary.id],
            |row| Ok((row.get(0)?, row.get(1)?)),
        )?;
        let talents = crate::talents::read_with_source(&database.connection, region, summary.id, &mut talent_source)?;
        for talent in &talents {
            if let Some(label) = &talent.effect.label {
                abilities
                    .entry(talent.effect.key.clone())
                    .or_insert_with(|| json!({"key":talent.effect.key,"label":label}));
            }
        }
        let mut unit = json!({"id":summary.id,"aliases":[aliases],"rarity":summary.rarity,"maxLevel":original.max_level,"plusLevel":original.plus_level,"growth":curve,"forms":forms,"talents":talents,"isSpirit":original.is_spirit,"kind":if original.is_spirit{"spirit"}else{&kind}});
        if !search {
            let mut progression = crate::progression::read(&database.connection, region, summary.id)?;
            for value in &mut progression {
                if let Some(stages) = unlock_stages.remove(&(summary.id, value.form)) {
                    value.unlock_stages = stages;
                }
            }
            unit["acquisition"] = progression
                .iter()
                .find(|value| value.form == 0)
                .map(|value| json!({"description":value.description,"stages":value.stages}))
                .unwrap_or_else(|| json!({"description":"","stages":[]}));
            unit["evolution"] = json!(
                progression
                    .into_iter()
                    .filter(|value| value.form > 0)
                    .collect::<Vec<_>>()
            );
            unit["combos"] = json!(
                combos
                    .iter()
                    .filter(|combo| {
                        combo
                            .members
                            .iter()
                            .any(|member| member.id == summary.id as i64)
                    })
                    .map(|combo| combo.id)
                    .collect::<Vec<_>>()
            );
            unit["orbSlots"] = json!(equipment.get(&summary.id).copied().unwrap_or(0));
        }
        units.push(unit);
    }
    let mut summoners: BTreeMap<u32, Vec<(u32, usize, String)>> = BTreeMap::new();
    for unit in &units {
        for form in unit["forms"].as_array().into_iter().flatten() {
            for ability in form["abilities"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|a| a["key"] == "spirit")
            {
                if let (Some(child), Some(parent), Some(index), Some(name)) = (
                    ability["unitId"].as_u64(),
                    unit["id"].as_u64(),
                    form["index"].as_u64(),
                    form["name"].as_str(),
                ) {
                    summoners.entry(child as u32).or_default().push((
                        parent as u32,
                        index as usize,
                        name.into(),
                    ));
                }
            }
        }
    }
    for unit in &mut units {
        if unit["isSpirit"] == true
            && let Some(parents) = unit["id"]
                .as_u64()
                .and_then(|id| summoners.get(&(id as u32)))
        {
            let names = parents
                .iter()
                .map(|(_, index, name)| format!("{name}・第{}形態", index + 1))
                .collect::<Vec<_>>()
                .join(" / ");
            unit["forms"][0]["name"] = json!(format!("精霊（{names}）"));
            if let Some(aliases) = unit["aliases"].as_array_mut() {
                aliases.extend(parents.iter().map(|(_, _, name)| json!(name)));
            }
        }
    }
    let book = crate::picture_book::load(database)?;
    let atlas = property_atlas(&book, &BTreeMap::new())?;
    let targets: Vec<_> = [
        ("red", "赤い敵"),
        ("floating", "浮いてる敵"),
        ("black", "黒い敵"),
        ("metal", "メタル"),
        ("white", "無属性"),
        ("angel", "天使"),
        ("alien", "エイリアン"),
        ("zombie", "ゾンビ"),
        ("relic", "古代種"),
        ("aku", "悪魔"),
    ]
    .iter()
    .map(|(key, label)| json!({"key":key,"label":label}))
    .collect();
    let mut value = json!({"schemaVersion":9,"region":region,"gameVersion":metadata.get("version"),"calculationVersion":crate::compatibility::calculation_version(database)?,"revision":metadata.get("revision"),"datasetId":metadata.get("dataset_id"),"buildId":metadata.get("build_id"),"imageBase":"/api/asset/","propertyAtlas":atlas,"targets":targets,"abilities":abilities.into_values().collect::<Vec<_>>(),"growth":growth,"units":units,"native":{"talents":true}});
    if !search {
        value["combos"] = json!(combos);
        value["comboEffects"] = json!(crate::combos::effects(&database.connection, region)?);
        value["pictureBookExtensions"] = json!(book.extensions());
    }
    Ok(value)
}

pub(crate) fn property_atlas(
    book: &crate::picture_book::PictureBook,
    extra: &BTreeMap<String, usize>,
) -> Result<Value> {
    let Some(atlas) = book.atlas.as_ref() else {
        // 画像・切り出し表は任意。名前と数値の表示は残す。
        return Ok(json!({"path":"","width":0,"height":0,"icons":{}}));
    };
    let mut icons: BTreeMap<String, usize> =
        serde_json::from_str(include_str!("../resources/property-icons.json"))?;
    icons.extend(extra.clone());
    // 旧版に索引が無い場合は従来の対応を保持。現行の索引があれば、同じ
    // 安定IDに対する切り出し番号の変更・廃止を優先する。敵の種族は別表。
    let keys: BTreeMap<u64, String> =
        serde_json::from_str(include_str!("../resources/picture-book-keys.json"))?;
    if !book.entries.is_empty() {
        let rows: BTreeMap<_, _> = book
            .entries
            .iter()
            .filter_map(|row| Some((row["id"].as_u64()?, row)))
            .collect();
        for (id, key) in keys {
            // 味方の特効と敵の種族は同名キーでも異なる。
            if !icons.contains_key(&key)
                || (extra.contains_key(&key)
                    && matches!(key.as_str(), "colossus" | "behemoth" | "sage"))
            {
                continue;
            }
            // 重複・廃止・範囲外では、別の絵になり得る旧番号を使わない。
            if let Some(cut) = rows
                .get(&id)
                .and_then(|row| match id {
                    // 対象属性の小アイコン欄は -1。属性軸とは悪魔・無属性の順も異なる。
                    47..=55 | 66 if row["raw"][2] == 2 => row["filterCut"].as_u64(),
                    47..=55 | 66 => None,
                    _ => row["iconCut"].as_u64(),
                })
                .and_then(|cut| usize::try_from(cut).ok())
            {
                icons.insert(key, cut);
            } else {
                icons.remove(&key);
            }
        }
    }
    if let Some(attributes) = &book.attributes {
        // 種族の図鑑IDは特効とは別。魔女・使徒の画像は味方の対象属性でも使う。
        for (id, key) in [
            (10, "colossus"),
            (11, "behemoth"),
            (12, "sage"),
            (13, "witch"),
            (14, "eva"),
            (15, "villain"),
        ] {
            if !extra.contains_key(key) && !matches!(key, "witch" | "eva") {
                continue;
            }
            if let Some([_, _, cut, -1, -1]) = attributes.get(id)
                && let Ok(cut) = usize::try_from(*cut)
            {
                icons.insert(key.into(), cut);
            } else {
                icons.remove(key);
            }
        }
    }
    let mut rectangles = BTreeMap::new();
    for (key, cut) in icons {
        if let Some(Some(rect)) = atlas.rects.get(cut) {
            rectangles.insert(key, *rect);
        }
    }
    for (index, name) in ["基本", "EX", "レア", "激レア", "超激レア", "伝説レア"]
        .iter()
        .enumerate()
    {
        let expected = crate::model::normalize_query(&format!("キャラ詳細画面 {name} 文字"));
        if let Some(i) = atlas.labels.iter().position(|label| {
            crate::model::normalize_query(label)
                .split_whitespace()
                .collect::<Vec<_>>()
                .join(" ")
                == expected
        }) && let Some(Some(rect)) = atlas.rects.get(i)
        {
            rectangles.insert(format!("rarity-{index}"), *rect);
        }
    }
    Ok(
        json!({"path":"Image/img015.png","width":atlas.width,"height":atlas.height,"icons":rectangles}),
    )
}

#[test]
fn atlas_tracks_stable_ids_without_reusing_invalid_cuts() -> Result<()> {
    use crate::picture_book::{Atlas, PictureBook};
    let empty = property_atlas(&PictureBook::default(), &BTreeMap::new())?;
    assert_eq!(empty["icons"], json!({}));
    let mut book = PictureBook {
        entries: vec![],
        attributes: None,
        atlas: Some(Atlas {
            width: 500,
            height: 32,
            rects: (0..=419).map(|x| Some([x, 0, 1, 1])).collect(),
            labels: Vec::new(),
        }),
    };
    let old = property_atlas(&book, &BTreeMap::new())?;
    assert_eq!(old["icons"]["slow"], json!([198, 0, 1, 1]));
    assert_eq!(old["icons"]["curse-immune"][0], 116);
    assert_eq!(old["icons"]["curse-resist"][0], 109);
    book.entries = vec![
        json!({"id":3,"abilityId":87,"iconCut":419}),
        json!({"id":2,"iconCut":null}),
        json!({"id":30,"iconCut":116}),
        json!({"id":42,"iconCut":109}),
        json!({"id":47,"raw":[47,76,2],"filterCut":401,"iconCut":null}),
        json!({"id":48,"raw":[48,77,1],"filterCut":402}),
        json!({"id":55,"raw":[55,84,2],"filterCut":403}),
        json!({"id":66,"raw":[66,85,2],"filterCut":404}),
        json!({"id":84,"iconCut":391}),
        json!({"id":67,"iconCut":297}),
        json!({"id":90,"iconCut":207}),
    ];
    let unit = property_atlas(&book, &BTreeMap::new())?;
    let enemy = property_atlas(&book, &BTreeMap::from([("colossus".into(), 324)]))?;
    assert_eq!(unit["icons"]["slow"], json!([419, 0, 1, 1]));
    assert!(unit["icons"]["stop"].is_null());
    assert!(unit["icons"]["knockback"].is_null());
    assert_eq!(unit["icons"]["curse-immune"][0], 116);
    assert_eq!(unit["icons"]["curse-resist"][0], 109);
    assert_eq!(unit["icons"]["delay-immune"][0], 391);
    assert_eq!(unit["icons"]["colossus"][0], 297);
    assert_eq!(enemy["icons"]["colossus"][0], 324);
    assert_eq!(unit["icons"]["red"][0], 401);
    assert!(unit["icons"]["floating"].is_null());
    assert!(unit["icons"]["metal"].is_null());
    assert_eq!(enemy["icons"]["white"][0], 403);
    assert_eq!(enemy["icons"]["aku"][0], 404);
    let mut axis = vec![[0, 0, 0, 0, 0]; 16];
    axis[10] = [10, 0, 405, -1, -1];
    axis[11] = [11, 1, 420, -1, -1];
    axis[13] = [13, 3, 407, -1, -1];
    book.attributes = Some(axis);
    let enemy = property_atlas(
        &book,
        &BTreeMap::from([("colossus".into(), 324), ("behemoth".into(), 325)]),
    )?;
    assert_eq!(enemy["icons"]["colossus"][0], 405);
    assert!(enemy["icons"]["behemoth"].is_null());
    let unit = property_atlas(&book, &BTreeMap::new())?;
    assert_eq!(unit["icons"]["colossus"][0], 297);
    assert_eq!(unit["icons"]["witch"][0], 407);
    assert!(unit["icons"]["eva"].is_null());
    Ok(())
}
