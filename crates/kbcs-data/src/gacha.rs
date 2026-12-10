use crate::{inventory, model, source, store::Database};
use anyhow::{Context, Result};
use serde::Deserialize;
use serde_json::{Value, json};
use std::{
    collections::{HashMap, HashSet},
    path::Path,
};

#[derive(Deserialize)]
struct FeaturedSet {
    #[serde(rename = "minCount")]
    interval: u32,
    data: Vec<FeaturedEntry>,
}

#[derive(Deserialize)]
struct FeaturedEntry {
    #[serde(rename = "type")]
    kind: u8,
    id: i64,
    #[serde(rename = "value")]
    limit: u32,
}

fn category<'a>(categories: &'a Value, kind: &str, id: i64, series: Option<i64>) -> &'a str {
    let includes = |list: &Value, value| {
        list.as_array()
            .is_some_and(|values| values.iter().any(|entry| entry.as_i64() == Some(value)))
    };
    if includes(&categories["overseas"][kind], id) {
        return "overseas";
    }
    categories[kind]
        .as_object()
        .and_then(|groups| {
            groups
                .iter()
                .find(|(_, ids)| series.is_some_and(|id| includes(ids, id)))
        })
        .map_or("selection", |(name, _)| name)
}

pub fn catalog(database: &Database, root: &Path) -> Result<Value> {
    let metadata = database.metadata()?;
    let read = |path: &str| source::asset(database, root, path);
    let names: Value = serde_json::from_str(include_str!("../resources/gacha-names.json"))?;
    let categories: Value =
        serde_json::from_str(include_str!("../resources/gacha-categories.json"))?;
    let featured: HashMap<String, FeaturedSet> =
        if let Ok(bytes) = read("Data/EventGatyaMedamaItem.json") {
            #[derive(Deserialize)]
            struct FeaturedFile {
                #[serde(rename = "GatyaID")]
                sets: HashMap<String, FeaturedSet>,
            }
            serde_json::from_slice::<FeaturedFile>(
                bytes.strip_prefix(b"\xef\xbb\xbf").unwrap_or(&bytes),
            )?
            .sets
        } else {
            HashMap::new()
        };
    let units: HashMap<_, _> = model::numeric_rows(&database.source("Data/unitbuy.csv")?.3)?
        .into_iter()
        .filter_map(|(_, row)| {
            Some((
                row.first().copied().flatten()?,
                row.get(17).copied().flatten()?,
            ))
        })
        .collect();
    let items = inventory::definitions(database)?;
    let item_names = model::csv_rows(&database.source("res/GatyaitemName.csv")?.3)?;
    let mut images = database.connection.prepare(
        "SELECT path FROM asset_reference WHERE path GLOB 'Image/gatya*.png' UNION SELECT path FROM source_file WHERE path GLOB 'Image/gatya*.png'",
    )?;
    let images: HashSet<String> = images
        .query_map([], |row| row.get(0))?
        .collect::<rusqlite::Result<_>>()?;
    let item_entry = |id: i64| {
        let item = id as usize;
        let definition = items.get(item);
        let icon = definition
            .map(|definition| inventory::item_icon(item, definition))
            .filter(|path| images.contains(path));
        let name = item_names
            .get(item)
            .and_then(|row| row.first())
            .filter(|name| !name.trim().is_empty())
            .map(|name| model::plain_text(name));
        json!({"id":id,"rarity":definition.and_then(|row|row.first()),"name":name,"icon":icon})
    };
    // イベントでは候補種別・候補ID単位のレアリティ設定が先に適用される。
    let mut overrides = HashMap::new();
    if let Ok(bytes) = read("Data/EventGatya_Setting.csv") {
        for (_, row) in model::numeric_rows(&bytes)? {
            let Some(set) = row.first().copied().flatten() else {
                continue;
            };
            for group in row[1..].as_chunks::<3>().0 {
                if let [Some(kind), Some(id), Some(rarity)] = group {
                    overrides.insert((set, *kind, *id), *rarity);
                }
            }
        }
    }
    let mut sets = Vec::new();
    for (kind, label) in [
        ("N", "ノーマルガチャ"),
        ("R", "レアガチャ"),
        ("E", "イベントガチャ"),
    ] {
        let options = read(&format!("Data/GatyaData_Option_Set{kind}.tsv"))?;
        let pools: Vec<_> = (1..=3)
            .map(|pool| model::numeric_rows(&read(&format!("Data/GatyaDataSet{kind}{pool}.csv"))?))
            .collect::<Result<_>>()?;
        for line in std::str::from_utf8(&options)?
            .lines()
            .skip(1)
            .filter(|line| !line.trim().is_empty())
        {
            let cells: Vec<_> = line
                .split('\t')
                .map(|cell| cell.trim().parse::<i64>().ok())
                .collect();
            let id = cells.first().copied().flatten().context("ガチャIDなし")?;
            if id < 0 {
                continue;
            }
            let series = cells.get(5).copied().flatten().filter(|&id| id >= 0);
            let banner_id = cells
                .get(9)
                .copied()
                .flatten()
                .filter(|&id| id >= 0)
                .unwrap_or(id);
            let path = match kind {
                "N" => series.map(|series| format!("Image/gatya_n_btn{series:02}.png")),
                "E" => Some(format!("Image/gatya_e_bnr{banner_id:02}.png")),
                _ => Some(format!("Image/gatya_bnr{banner_id:03}.png")),
            };
            let banner = path.filter(|path| images.contains(path));
            let mut entries = Vec::new();
            for (pool, rows) in pools.iter().enumerate() {
                let Some((_, candidates)) = rows.get(id as usize) else {
                    continue;
                };
                for (slot, candidate) in candidates
                    .iter()
                    .copied()
                    .take_while(|&value| value != Some(-1))
                    .enumerate()
                {
                    let Some(candidate) = candidate.filter(|&value| value >= 0) else {
                        continue;
                    };
                    let mut entry = match pool {
                        0 => {
                            json!({"id":candidate,"unit":candidate,"rarity":units.get(&candidate)})
                        }
                        2 => item_entry(candidate),
                        _ => json!({"id":candidate}),
                    };
                    if kind == "E"
                        && let Some(rarity) = overrides.get(&(id, pool as i64, candidate))
                    {
                        entry["rarity"] = json!(rarity);
                    }
                    entry["pool"] = json!(pool + 1);
                    entry["slot"] = json!(slot + 1);
                    entries.push(entry);
                }
            }
            if entries.is_empty() {
                continue;
            }
            let series_name =
                series.and_then(|serie| names[kind]["series"][serie.to_string()].as_str());
            let fallback = format!("{label} {id}");
            let title = names[kind]["sets"][id.to_string()]
                .as_str()
                .or(series_name)
                .unwrap_or(&fallback);
            let mut set = json!({"id":id,"kind":kind,"series":series,"seriesName":series_name,"title":title,"banner":banner,
                "category":category(&categories, kind, id, series),"entries":entries});
            if kind == "E" {
                // 0は周期確定の既定間隔。配信側で周期確定が有効な場合に使う。
                let interval = cells
                    .get(10)
                    .copied()
                    .flatten()
                    .filter(|&value| value > 0)
                    .unwrap_or(10);
                set["guaranteeInterval"] = json!(interval);
                if let Some(config) = featured.get(&id.to_string()) {
                    let entries: Vec<_> = config
                        .data
                        .iter()
                        .filter(|entry| entry.limit > 0)
                        .map(|entry| {
                            let mut value = match entry.kind {
                                0 => json!({"id":entry.id,"unit":entry.id}),
                                2 => item_entry(entry.id),
                                _ => json!({"id":entry.id}),
                            };
                            value["pool"] = json!(u16::from(entry.kind) + 1);
                            // 取得上限は付与個数と別の値。
                            value["limit"] = json!(entry.limit);
                            value
                        })
                        .collect();
                    set["featured"] = json!({"interval":config.interval,"entries":entries});
                }
            }
            sets.push(set);
        }
    }
    Ok(
        json!({"schemaVersion":1,"buildId":metadata.get("build_id"),"gameVersion":metadata.get("version"),"sets":sets}),
    )
}
