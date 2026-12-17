//! 図鑑の名称と切り出し。掲載情報を戦闘の挙動やキャラへの付与条件には使わない。
use crate::{store::Database, support::Support};
use serde_json::{Value, json};
use std::{collections::BTreeMap, path::Path};

pub(crate) struct Atlas {
    pub(crate) width: u32,
    pub(crate) height: u32,
    pub(crate) rects: Vec<Option<[u32; 4]>>,
    pub(crate) labels: Vec<String>,
}

#[derive(Default)]
pub(crate) struct PictureBook {
    pub(crate) entries: Vec<Value>,
    // 未収録の旧版と、収録されたが属性軸が壊れた版（空配列）を分ける。
    pub(crate) attributes: Option<Vec<[i32; 5]>>,
    pub(crate) atlas: Option<Atlas>,
}

// 取得・世代切替は既存インポータの責務。表示時にリモート原本を取りに行かない。
// 旧DBの索引のみの原本も、同じbuild/revision・サイズ・SHAで解決する。
pub(crate) fn load(database: &Database) -> anyhow::Result<PictureBook> {
    let meta = database.metadata()?;
    let (Some(build), Some(revision), Some(root)) = (
        meta.get("build_id"),
        meta.get("revision"),
        database
            .connection
            .path()
            .and_then(|p| Path::new(p).parent()?.parent()),
    ) else {
        return Ok(PictureBook::default());
    };
    if build.is_empty() || revision.len() != 40 || !revision.bytes().all(|b| b.is_ascii_hexdigit())
    {
        return Ok(PictureBook::default());
    }

    let read = |path: &str| -> Option<Vec<u8>> {
        let size: u32 = database
            .connection
            .query_row(
                "SELECT a.size FROM asset_reference a LEFT JOIN source_file s ON s.path=a.path
             WHERE a.path=? AND (s.path IS NULL OR (s.sha256=a.sha256 AND length(s.bytes)=a.size))",
                [path],
                |r| r.get(0),
            )
            .ok()?;
        let max_size = if path.ends_with(".png") {
            32 << 20
        } else {
            1 << 20
        };
        if size > max_size {
            return None;
        }
        let bytes = crate::source::local_asset_at(database, root, path, build, revision).ok()?;
        (size as usize == bytes.len()).then_some(bytes)
    };
    let text = |path| {
        read(path)
            .and_then(|v| String::from_utf8(v).ok())
            .unwrap_or_default()
    };
    let atlas =
        read("Image/img015.png").and_then(|png| atlas_from(&png, &text("ImageData/img015.imgcut")));
    // 日本語の両図鑑から他地域の名前は作らない。既存の同版画像だけは保持する。
    if meta.get("region").is_none_or(|region| region != "jp") {
        return Ok(PictureBook {
            atlas,
            ..PictureBook::default()
        });
    }
    let axis = text("Data/nyankoPictureBookData_Attribute.csv");
    let attributes = attribute_rows(&axis);
    let entries = entries(
        &text("Data/nyankoPictureBookData_EffectAbility.csv"),
        attributes.as_ref().map(Vec::len),
        &text("res/nyankoPictureBook2_ja.csv"),
        &text("res/EnemyPictureBook2_ja.csv"),
        atlas.as_ref(),
        crate::support::jp_interference(&meta),
    );
    Ok(PictureBook {
        entries,
        attributes: (!axis.is_empty()).then(|| attributes.unwrap_or_default()),
        atlas,
    })
}

fn rows(text: &str) -> std::str::Lines<'_> {
    // ＠と空行を除去すると、それ以降のすべての見出しがずれる。
    text.strip_prefix('\u{feff}').unwrap_or(text).lines()
}

fn integer(cell: &str) -> Option<i32> {
    let cell = cell.trim();
    if cell.starts_with('+') {
        return None;
    }
    cell.parse().ok()
}

fn png_size(bytes: &[u8]) -> Option<(u32, u32)> {
    let number = |i: usize| -> Option<u32> {
        Some(u32::from_be_bytes(bytes.get(i..i + 4)?.try_into().ok()?))
    };
    if !bytes.starts_with(b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR") {
        return None;
    }
    let (width, height) = (number(16)?, number(20)?);
    if !(1..=8192).contains(&width) || !(1..=8192).contains(&height) {
        return None;
    }

    let mut pos = 8;
    let mut data = false;
    while pos + 12 <= bytes.len() {
        let length = number(pos)? as usize;
        if length > bytes.len() - pos - 12 {
            return None;
        }
        let end = pos + 8 + length;
        let mut crc = flate2::Crc::new();
        crc.update(&bytes[pos + 4..end]);
        if crc.sum() != number(end)? {
            return None;
        }
        match &bytes[pos + 4..pos + 8] {
            b"IHDR" if pos != 8 => return None,
            b"IDAT" if length > 0 => data = true,
            b"IEND" => {
                return (length == 0 && data && end + 4 == bytes.len()).then_some((width, height));
            }
            _ => {}
        }
        pos = end + 4;
    }
    None
}

fn atlas_from(png: &[u8], imgcut: &str) -> Option<Atlas> {
    let (width, height) = png_size(png)?;
    let mut lines = rows(imgcut);
    if lines.next()? != "[imgcut]" || lines.next()? != "0" || lines.next()? != "img015.png" {
        return None;
    }
    let count = usize::try_from(integer(lines.next()?)?).ok()?;
    if !(1..=16384).contains(&count) || lines.clone().count() != count {
        return None;
    }
    let mut labels = Vec::with_capacity(count);
    let rects = lines
        .map(|row| {
            let mut cells = row.split(',');
            // コメントはレアリティ等の既存照合用。特性名には流用しない。
            labels.push(cells.clone().nth(4).unwrap_or("").to_owned());
            let mut n = || u32::try_from(integer(cells.next()?)?).ok();
            let rect @ [x, y, w, h] = [n()?, n()?, n()?, n()?];
            (w > 0 && h > 0 && x.checked_add(w)? <= width && y.checked_add(h)? <= height)
                .then_some(rect)
        })
        .collect();
    Some(Atlas {
        width,
        height,
        rects,
        labels,
    })
}

fn attribute_rows(attributes: &str) -> Option<Vec<[i32; 5]>> {
    let mut result = Vec::new();
    for (i, line) in rows(attributes).enumerate() {
        let cells = line
            .split(',')
            .take(6)
            .map(integer)
            .collect::<Option<Vec<_>>>()?;
        if i >= 256 || cells.len() != 5 || cells[0] != i as i32 {
            return None;
        }
        result.push(cells.try_into().ok()?);
    }
    (!result.is_empty()).then_some(result)
}

fn heading(line: &str) -> Option<&str> {
    let name = line
        .split(',')
        .next()?
        .trim()
        .strip_prefix('【')?
        .strip_suffix('】')?
        .trim();
    let unsafe_text = |ch: char| {
        ch.is_control()
            || matches!(ch, '【' | '】' | '<' | '>' | '\u{fffd}' | '\u{202a}'..='\u{202e}' | '\u{2066}'..='\u{2069}')
    };
    (!matches!(name, "" | "＠" | "@")
        && name.chars().count() <= 80
        && !name.chars().any(unsafe_text))
    .then_some(name)
}

fn titles(text: &str, offset: Option<usize>) -> Vec<Option<&str>> {
    let Some(offset) = offset else {
        return vec![];
    };
    let titles = rows(text).skip(offset).map(heading).collect::<Vec<_>>();
    // 属性軸が変わった場合は既知の見出しで新しい起点を照合する。
    if offset != 16
        && (titles.first() != Some(&Some("攻撃力ダウン"))
            || titles.get(3) != Some(&Some("動きを遅くする")))
    {
        return vec![];
    }
    titles
}

fn icon_at(atlas: Option<&Atlas>, id: i32, cut: Option<i32>) -> Option<(usize, Value)> {
    let index = usize::try_from(cut?).ok()?;
    // 76 の 999 は参照不能。将来アトラスが拡大しても他の絵を割り当てない。
    if id == 76 && index == 999 {
        return None;
    }
    let [x, y, w, h] = atlas?.rects.get(index).copied().flatten()?;
    Some((index, json!({"x":x,"y":y,"width":w,"height":h})))
}

fn entries(
    effects: &str,
    offset: Option<usize>,
    labels: &str,
    enemy_labels: &str,
    atlas: Option<&Atlas>,
    current: bool,
) -> Vec<Value> {
    let allies = titles(labels, offset);
    let enemies = titles(enemy_labels, offset);
    let mut by_id = BTreeMap::new();
    let mut talents = BTreeMap::new();
    for line in rows(effects) {
        let raw = line.split(',').take(65).map(integer).collect::<Vec<_>>();
        let Some(&Some(id @ 0..=16383)) = raw.first() else {
            continue;
        };
        if let Some(&Some(talent @ 1..)) = raw.get(3) {
            *talents.entry(talent).or_insert(0usize) += 1;
        }
        // 列1は版間で変動する。列0が重複したら、先勝ち・後勝ちにせずそのIDを隔離。
        by_id
            .entry(id)
            .and_modify(|value| *value = None)
            .or_insert((raw.len() <= 64).then_some(raw));
    }
    by_id
        .into_iter()
        .filter_map(|(id, raw)| {
            let raw = raw?;
            let cell = |index: usize| raw.get(index).copied().flatten();
            // 旧行と新行をまたいで重複する本能番号を、単一キャラの根拠にはしない。
            let talent_id =
                cell(3).filter(|&n| n == 0 || (raw.len() >= 7 && talents.get(&n) == Some(&1)));
            let (icon_cut, icon) = icon_at(atlas, id, cell(5)).unzip();
            let (filter_cut, filter_icon) = icon_at(atlas, id, cell(4)).unzip();
            // 並び順や画像の欠損は既存実装の確認状態を変えない。未知の行や版を有効化しない。
            let known = raw.len() == 7
                && match (id, cell(2), cell(3), cell(6)) {
                    (88, Some(0), Some(talent), Some(4)) => {
                        i64::from(talent) == crate::talents::COMBO_UNLOCK
                    }
                    (89, Some(1), Some(0), Some(1)) => current,
                    _ => false,
                };
            let support = if id < 88 {
                None
            } else if known {
                Some(Support::Supported)
            } else {
                Some(Support::Unsupported)
            };
            Some(json!({
                "id":id, "raw":raw, "abilityId":cell(1), "talentId":talent_id, "support":support,
                "label":allies.get(id as usize), "enemyLabel":enemies.get(id as usize),
                "iconCut":icon_cut, "filterCut":filter_cut, "icon":icon, "filterIcon":filter_icon,
            }))
        })
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    // 透明な3x2の合成素材。ゲーム原本の複製はテストに含めない。
    const PNG: &[u8] = &[
        137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 3, 0, 0, 0, 2, 8, 6,
        0, 0, 0, 157, 116, 102, 26, 0, 0, 0, 11, 73, 68, 65, 84, 120, 156, 99, 96, 192, 5, 0, 0,
        26, 0, 1, 188, 60, 224, 65, 0, 0, 0, 0, 73, 69, 78, 68, 174, 66, 96, 130,
    ];
    const CUT: &str = "\u{feff}[imgcut]\r\n0\r\nimg015.png\r\n3\r\n0,0,2,2,旧注釈\r\n2,0,2,2,範囲外\r\n2,1,1,1,右下\r\n";

    fn axis() -> String {
        (0..16).map(|i| format!("{i},0,0,0,0\n")).collect()
    }

    #[test]
    fn invalid_pair_does_not_shift_other_cuts() {
        let atlas = atlas_from(PNG, CUT).unwrap();
        assert_eq!((atlas.width, atlas.height), (3, 2));
        assert_eq!(atlas.rects, [Some([0, 0, 2, 2]), None, Some([2, 1, 1, 1])]);
        assert_eq!(atlas.labels[2], "右下");
        for bad in ["-1", "0.5", "2147483648", "", "0"] {
            let cut = CUT.replace("2,1,1,1,", &format!("2,1,{bad},1,"));
            assert!(atlas_from(PNG, &cut).unwrap().rects[2].is_none());
        }
        assert!(atlas_from(PNG, &CUT.replace("img015", "other")).is_none());
        assert!(atlas_from(PNG, &CUT.replace("3\r\n", "4\r\n")).is_none());
        assert!(atlas_from(&PNG[..PNG.len() - 1], CUT).is_none());
        let mut bad = PNG.to_vec();
        bad[19] = 9;
        assert!(atlas_from(&bad, CUT).is_none());
    }

    #[test]
    fn stable_ids_preserve_sides_placeholders_and_unknowns() {
        let atlas = atlas_from(PNG, CUT);
        let mut allies = vec!["＠"; 107];
        allies[16 + 90] = "【新しい特性】,仕様は未確認";
        let mut enemies = vec![""; 107];
        enemies[16 + 76] = "【ダメージ無効】,＠";
        enemies[16 + 90] = "【敵の名称】,＠";
        let source =
            "90,16,1,0,1,2,1\n89,16,1,0,417,418,1\n88,-1,0,73,416,415,4\n76,53,1,0,-1,999,-1";
        let read = |text: &str, attrs: &str, current| {
            entries(
                text,
                attribute_rows(attrs).map(|rows| rows.len()),
                &allies.join("\n"),
                &enemies.join("\n"),
                atlas.as_ref(),
                current,
            )
        };
        let data = read(source, &axis(), true);
        assert_eq!(data.len(), 4);
        assert!(
            data[0]["label"].is_null() && data[0]["icon"].is_null() && data[0]["support"].is_null()
        );
        assert_eq!(data[0]["enemyLabel"], "ダメージ無効");
        assert!(data[1]["label"].is_null() && data[1]["enemyLabel"].is_null());
        assert_eq!(data[1]["support"], "supported");
        assert_eq!(data[2]["support"], "supported");
        assert_eq!(read(source, &axis(), false)[2]["support"], "unsupported");
        let moved = read("89,,1,0,,,1\n88,47,0,73,0,2,4", &axis(), true);
        assert!(moved.iter().all(|e| e["support"] == "supported"));
        assert_eq!(
            read("89,16,1,73,417,418,1", &axis(), true)[0]["support"],
            "unsupported"
        );
        let new = &data[3];
        assert_eq!(new["support"], "unsupported");
        assert_eq!(new["iconCut"], 2);
        assert_eq!(new["label"], "新しい特性");
        assert_eq!(new["enemyLabel"], "敵の名称");
        assert!(new["filterIcon"].is_null());
        assert!(read(source, "1,0,0,0,0", false)[3]["label"].is_null());
        assert_eq!(
            read(&source.replace("90,16", "90,99"), &axis(), false)[3]["label"],
            new["label"]
        );
        let ambiguous = read(
            "3,3,0,3,166,198,0\n90,99,1,3,1,2,1\n91,98,1,974,1,2,1",
            &axis(),
            false,
        );
        assert!(ambiguous[0]["talentId"].is_null() && ambiguous[1]["talentId"].is_null());
        assert_eq!(ambiguous[1]["raw"][3], 3);
        assert_eq!(ambiguous[2]["talentId"], 974);
        let broken = "90,11,1,0,0,0,1\n90,invalid\n-1,0\n91.5,0\n92,0,0,0,0,0x2,0";
        let isolated = read(broken, &axis(), false);
        assert_eq!(isolated.len(), 1);
        assert_eq!(isolated[0]["id"], 92);
        assert!(isolated[0]["icon"].is_null());
        assert_eq!(isolated[0]["filterCut"], 0);
    }
}
