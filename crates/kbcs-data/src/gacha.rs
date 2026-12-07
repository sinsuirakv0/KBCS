use crate::{inventory, model, source, store::Database};
use anyhow::{Context, Result};
use serde_json::{Value, json};
use std::{
    collections::{HashMap, HashSet},
    path::Path,
};

pub fn catalog(database: &Database, root: &Path) -> Result<Value> {
    let metadata = database.metadata()?;
    let read = |path: &str| source::asset(database, root, path);
    let names: Value = serde_json::from_str(include_str!("../resources/gacha-names.json"))?;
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
    // イベントでは候補種別・候補ID単位のレアリティ設定が先に適用される。
    let mut overrides = HashMap::new();
    if let Ok(bytes) = read("Data/EventGatya_Setting.csv") {
        for (_, row) in model::numeric_rows(&bytes)? {
            let Some(set) = row.first().copied().flatten() else {
                continue;
            };
            for group in row[1..].chunks_exact(3) {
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
                        2 => {
                            let item = candidate as usize;
                            let definition = items.get(item);
                            let icon = definition
                                .map(|definition| inventory::item_icon(item, definition))
                                .filter(|path| images.contains(path));
                            let name = item_names
                                .get(item)
                                .and_then(|row| row.first())
                                .filter(|name| !name.trim().is_empty())
                                .map(|name| model::plain_text(name));
                            json!({"id":candidate,"rarity":definition.and_then(|row|row.first()),"name":name,"icon":icon})
                        }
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
            sets.push(json!({"id":id,"kind":kind,"series":series,"seriesName":series_name,"title":title,"banner":banner,"entries":entries}));
        }
    }
    Ok(
        json!({"schemaVersion":1,"buildId":metadata.get("build_id"),"gameVersion":metadata.get("version"),"sets":sets}),
    )
}
