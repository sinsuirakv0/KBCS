//! 図鑑と詳細で妨害の基礎値・HP条件下の値を分離する。
use kbcs_bridge::battle::detail::interference_value;
use serde_json::{Value, json};

const KINDS: [(&str, &str, bool); 7] = [
    ("weaken", "攻撃力ダウン", true),
    ("stop", "停止", true),
    ("slow", "鈍足", true),
    ("knockback", "ふっとばし", false),
    ("warp", "ワープ", true),
    ("curse", "呪い", true),
    ("delay", "再生産遅延", false),
];

fn int(value: &Value) -> i32 {
    value
        .as_i64()
        .and_then(|v| i32::try_from(v).ok())
        .unwrap_or_default()
}

pub fn populate(boost: &mut Value, base: [[i32; 2]; 7]) {
    let target = boost["target"].as_str().unwrap_or_default();
    let (chance_pt, duration_f) = (int(&boost["chanceBonus"]), int(&boost["durationBonus"]));
    let effects: Vec<_> = KINDS
        .into_iter()
        .zip(base)
        .filter_map(|((key, label, timed), [chance, frames])| {
            if chance <= 0 || (target != "all" && target != key) {
                return None;
            }
            let mut effect = json!({"target":key,"targetLabel":label,
                "before":chance.clamp(0,100),
                "after":interference_value(chance,chance_pt).clamp(0,100)});
            if timed {
                effect["baseFrames"] = json!(frames);
                effect["afterFrames"] = json!(interference_value(frames, duration_f));
            }
            Some(effect)
        })
        .collect();
    // 旧表示クライアントの鈍足専用フィールドを維持。
    if let Some(slow) = effects
        .iter()
        .find(|effect| target == "slow" && effect["target"] == "slow")
    {
        for key in ["before", "after", "baseFrames", "afterFrames"] {
            boost[key] = slow[key].clone();
        }
    }
    boost["effects"] = json!(effects);
}

fn populate_abilities(abilities: &mut Value) {
    let Some(list) = abilities.as_array_mut() else {
        return;
    };
    let Some(index) = list
        .iter()
        .position(|v| v["key"] == "interference-up" && v["support"] != "unsupported")
    else {
        return;
    };
    let base = KINDS.map(|(key, _, _)| {
        list.iter()
            .find(|v| v["key"] == key && v["support"] != "unsupported")
            .map(|v| [int(&v["probability"]), int(&v["duration"])])
            .unwrap_or_default()
    });
    populate(&mut list[index], base);
}

pub fn populate_catalog(value: &mut Value) {
    if let Some(enemies) = value.get_mut("enemies").and_then(Value::as_array_mut) {
        for enemy in enemies {
            populate_abilities(&mut enemy["abilities"]);
        }
    }
    if let Some(units) = value.get_mut("units").and_then(Value::as_array_mut) {
        for unit in units {
            if let Some(forms) = unit["forms"].as_array_mut() {
                for form in forms {
                    populate_abilities(&mut form["abilities"]);
                }
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn catalog_only_extends_abilities_the_actor_has() {
        let mut catalog = json!({"enemies":[{"abilities":[
            {"key":"stop","probability":100,"duration":50},
            {"key":"slow","probability":25,"duration":1},
            {"key":"knockback","probability":20},
            {"key":"curse","probability":0,"duration":25},
            {"key":"interference-up","threshold":50,"target":"all","chanceBonus":90,"durationBonus":15}
        ]},{"abilities":[]}]});
        populate_catalog(&mut catalog);
        let effects = &catalog["enemies"][0]["abilities"][4]["effects"];
        assert_eq!(effects.as_array().unwrap().len(), 3);
        assert_eq!(effects[0]["afterFrames"], 65);
        assert_eq!(effects[1]["after"], 100);
        assert_eq!(effects[1]["afterFrames"], 16);
        assert_eq!(effects[2]["before"], 20);
        assert!(effects[2].get("afterFrames").is_none());
        assert_eq!(catalog["enemies"][0]["abilities"][0]["duration"], 50);
        assert_eq!(catalog["enemies"][1]["abilities"], json!([]));
    }

    #[test]
    fn native_add_preserves_zero_wrapping_and_target() {
        assert_eq!(interference_value(0, 15), 0);
        assert_eq!(interference_value(i32::MAX, 1), i32::MIN);
        let mut boost = kbcs_data::support::interference_ability([50, 3, 0, 15]);
        populate(&mut boost, [[25, 50]; 7]);
        assert_eq!(
            boost["effects"],
            json!([{
                "target":"slow","targetLabel":"鈍足","before":25,"after":25,
                "baseFrames":50,"afterFrames":65
            }])
        );
    }
}
