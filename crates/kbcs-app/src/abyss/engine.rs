use anyhow::{Result, ensure};
use serde::{Deserialize, Serialize};
use std::sync::OnceLock;

pub const VERSION: &str = "16.0.4";
pub const MAP_ID: i64 = 33000;
pub const FLOORS: usize = 100;
pub const IDS: usize = 113;
pub const SEED_END: u64 = 1 << 32;
pub const RULE_CSV: &str = include_str!("rules-jp-16.0.4.csv");
const WILDCARD: u128 = u128::MAX;

#[derive(Clone, Copy)]
struct Rule {
    first: usize,
    last: usize,
    low: u8,
    high: u8,
}

pub struct Rules {
    rows: Vec<Rule>,
    domains: [u128; FLOORS],
}

fn bit(id: u8) -> u128 {
    1 << id
}

impl Rules {
    fn parse(csv: &[u8]) -> Result<Self> {
        let mut rows = Vec::new();
        let mut domains = [0; FLOORS];
        for (_, cells) in kbcs_data::model::numeric_rows(csv)? {
            let [
                Some(map),
                Some(first),
                Some(last),
                Some(low),
                Some(high),
                ..,
            ] = *cells.as_slice()
            else {
                anyhow::bail!("アビス抽選表の必須列がありません");
            };
            if map != MAP_ID {
                continue;
            }
            ensure!(
                first >= 0
                    && (first..FLOORS as i64).contains(&last)
                    && low >= 0
                    && (low..IDS as i64).contains(&high),
                "アビス抽選表の範囲が不正です"
            );
            let row = Rule {
                first: first as usize,
                last: last as usize,
                low: low as u8,
                high: high as u8,
            };
            let domain = (row.low..=row.high).fold(0, |value, id| value | bit(id));
            let floors = &mut domains[row.first..=row.last];
            ensure!(
                floors.iter().all(|&value| value == 0),
                "アビス抽選表の階層が重複しています"
            );
            floors.fill(domain);
            rows.push(row);
        }
        ensure!(
            !domains.contains(&0) && domains[FLOORS - 1] == bit(112),
            "アビス抽選表に固定100階がありません"
        );
        ensure!(
            distinct_assignment(&domains),
            "アビス抽選表に候補不足があります"
        );
        Ok(Self { rows, domains })
    }

    pub fn candidates(&self) -> Vec<Vec<u8>> {
        self.domains
            .iter()
            .map(|domain| mask_ids(*domain).collect())
            .collect()
    }
}

pub fn rules() -> &'static Rules {
    static RULES: OnceLock<Rules> = OnceLock::new();
    RULES.get_or_init(|| Rules::parse(RULE_CSV.as_bytes()).expect("同梱アビス抽選表"))
}

fn mask_ids(mut mask: u128) -> impl Iterator<Item = u8> {
    std::iter::from_fn(move || {
        if mask == 0 {
            return None;
        }
        let id = mask.trailing_zeros() as u8;
        mask &= mask - 1;
        Some(id)
    })
}

// 各階に異なる定義IDを割り当てられるか、候補の組み替えも含めて検査する。
fn distinct_assignment(domains: &[u128; FLOORS]) -> bool {
    fn assign(
        floor: usize,
        domains: &[u128; FLOORS],
        owners: &mut [Option<usize>; IDS],
        seen: &mut u128,
    ) -> bool {
        for id in mask_ids(domains[floor]) {
            if *seen & bit(id) != 0 {
                continue;
            }
            *seen |= bit(id);
            if owners[id as usize].is_none_or(|owner| assign(owner, domains, owners, seen)) {
                owners[id as usize] = Some(floor);
                return true;
            }
        }
        false
    }

    let mut owners = [None; IDS];
    (0..FLOORS).all(|floor| assign(floor, domains, &mut owners, &mut 0))
}

#[derive(Clone, Deserialize, Serialize, PartialEq, Eq)]
#[serde(deny_unknown_fields)]
pub struct Observation {
    pub floor: usize,
    pub ids: Vec<u8>,
}

#[derive(PartialEq, Eq)]
pub struct Observations {
    masks: [u128; FLOORS],
    last: usize,
    pub inferred: Option<u8>,
}

impl Observations {
    pub fn new(input: Vec<Observation>, seed_count: u64) -> Result<Self> {
        ensure!(
            seed_count != SEED_END || input.len() >= 8,
            "全域探索には8層以上の観測結果が必要です"
        );
        let mut domains = rules().domains;
        let mut entered = [false; FLOORS];
        for Observation { floor, ids } in input {
            ensure!(
                (1..=FLOORS).contains(&floor),
                "階層は1〜100で指定してください"
            );
            let index = floor - 1;
            ensure!(!entered[index], "{floor}階が重複しています");
            entered[index] = true;
            let [id] = ids.as_slice() else {
                anyhow::bail!("{floor}階の候補を1件選んでください");
            };
            ensure!(
                (*id as usize) < IDS && domains[index] & bit(*id) != 0,
                "ID {id} は{floor}階の候補にありません"
            );
            domains[index] = bit(*id);
        }
        ensure!(
            distinct_assignment(&domains),
            "観測が互いに矛盾しています。同じ定義IDは複数の階に出現しません"
        );
        let inferred = if !entered[8] && domains[..8].iter().all(|mask| mask.count_ones() == 1) {
            let used = domains[..8].iter().fold(0, |used, mask| used | mask);
            domains[8] &= !used;
            mask_ids(domains[8]).next()
        } else {
            None
        };
        let mut masks = [WILDCARD; FLOORS];
        let mut information = 0.0;
        for (floor, (selected, available)) in domains.into_iter().zip(rules().domains).enumerate() {
            if selected != available {
                masks[floor] = selected;
                information +=
                    (f64::from(available.count_ones()) / f64::from(selected.count_ones())).log2();
            }
        }
        let last = rules()
            .rows
            .iter()
            .rev()
            .flat_map(|row| (row.first..=row.last).rev())
            .find(|&floor| masks[floor] != WILDCARD)
            .ok_or_else(|| anyhow::anyhow!("候補を絞れる階層を1つ以上入力してください"))?;
        ensure!(
            seed_count == SEED_END || seed_count <= 1_048_576 || information >= 18.0,
            "指定範囲の探索には、観測を追加してください"
        );
        Ok(Self {
            masks,
            last,
            inferred,
        })
    }

    pub fn narrows(&self, previous: &Self) -> bool {
        self.masks
            .iter()
            .zip(previous.masks)
            .all(|(current, previous)| current & previous == *current)
    }

    #[cfg(target_arch = "x86_64")]
    pub fn filters_prefix(&self) -> bool {
        self.masks[..9].iter().any(|&mask| mask != WILDCARD)
    }

    pub fn accepts(&self, floor: usize, id: u8) -> bool {
        self.masks[floor] & bit(id) != 0
    }
}

pub struct Engine {
    words: [u32; 624],
    position: usize,
    initialized: usize,
}

impl Default for Engine {
    fn default() -> Self {
        Self {
            words: [0; 624],
            position: 0,
            initialized: 0,
        }
    }
}

impl Engine {
    fn reset(&mut self, seed: u32) {
        self.words[0] = seed;
        self.position = 0;
        self.initialized = 0;
    }

    fn next(&mut self) -> u32 {
        // 初回は397語目まで、以降は必要な初期状態だけを追加する。
        let target = (self.position + 397).min(623);
        while self.initialized < target {
            let previous = self.words[self.initialized];
            self.initialized += 1;
            self.words[self.initialized] = (previous ^ (previous >> 30))
                .wrapping_mul(0x6c078965)
                .wrapping_add(self.initialized as u32);
        }
        let next = (self.position + 1) % 624;
        let joined = (self.words[self.position] & 0x80000000) | (self.words[next] & 0x7fffffff);
        let mut value = self.words[(self.position + 397) % 624]
            ^ (joined >> 1)
            ^ (0u32.wrapping_sub(joined & 1) & 0x9908b0df);
        self.words[self.position] = value;
        self.position = next;
        value ^= value >> 11;
        value ^= (value << 7) & 0x9d2c5680;
        value ^= (value << 15) & 0xefc60000;
        value ^ (value >> 18)
    }

    fn walk(
        &mut self,
        rules: &Rules,
        seed: u32,
        last: usize,
        mut visit: impl FnMut(usize, u8) -> bool,
    ) -> bool {
        self.reset(seed);
        let mut used = 0;
        let mut cards = [0; IDS];
        for row in &rules.rows {
            let mut count = 0;
            for id in row.low..=row.high {
                if used & bit(id) == 0 {
                    cards[count] = id;
                    count += 1;
                }
            }
            // 採用枠の後ろも交換し、次の行に進む乱数位置を保持する。
            for index in 0..count {
                let offset = bounded(count - index, || Some(self.next())).unwrap();
                cards.swap(index, index + offset);
                let floor = row.first + index;
                if floor <= row.last {
                    let id = cards[index];
                    if !visit(floor, id) {
                        return false;
                    }
                    if floor == last {
                        return true;
                    }
                    used |= bit(id);
                }
            }
        }
        true
    }

    pub fn generate(&mut self, seed: u32) -> [u8; FLOORS] {
        self.generate_with(rules(), seed)
    }

    fn generate_with(&mut self, rules: &Rules, seed: u32) -> [u8; FLOORS] {
        let mut route = [0; FLOORS];
        self.walk(rules, seed, rules.rows.last().unwrap().last, |floor, id| {
            route[floor] = id;
            true
        });
        route
    }

    pub fn matches(&mut self, seed: u32, input: &Observations) -> bool {
        self.walk(rules(), seed, input.last, |floor, id| {
            input.accepts(floor, id)
        })
    }
}

pub fn bounded(width: usize, mut next: impl FnMut() -> Option<u32>) -> Option<usize> {
    if width == 1 {
        return Some(0);
    }
    let mask = (1 << ((width - 1).ilog2() + 1)) - 1;
    loop {
        let candidate = next()? as usize & mask;
        if candidate < width {
            return Some(candidate);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reference_vectors() {
        let mut engine = Engine::default();
        engine.reset(5489);
        assert_eq!(
            [engine.next(), engine.next(), engine.next()],
            [3499211612, 581869302, 3890346734]
        );
        let mut raw = [15, 5].into_iter();
        assert_eq!(bounded(1, || panic!("乱数消費なし")), Some(0));
        assert_eq!(bounded(9, || raw.next()), Some(5));
        assert_eq!(raw.next(), None);
        // 解析報告の100階ベクトルでボス行の未採用部分を含む乱数消費も照合する。
        assert_eq!(
            engine.generate(0x12345678),
            [
                3, 0, 6, 1, 7, 5, 4, 2, 8, 92, 12, 17, 26, 13, 23, 24, 19, 21, 10, 97, 11, 15, 18,
                9, 16, 22, 20, 25, 14, 95, 53, 31, 49, 45, 50, 51, 46, 44, 41, 101, 39, 42, 35, 32,
                33, 47, 38, 28, 36, 102, 52, 30, 27, 40, 48, 43, 34, 29, 37, 99, 57, 68, 78, 62,
                59, 56, 74, 55, 83, 110, 64, 77, 82, 70, 80, 60, 58, 67, 84, 108, 89, 72, 65, 87,
                76, 88, 85, 71, 81, 111, 66, 69, 79, 63, 54, 86, 75, 61, 106, 112,
            ]
        );
        for (seed, first) in [(0, 5), (u32::MAX, 3)] {
            let route = engine.generate(seed);
            assert_eq!((route[0], route[99]), (first, 112));
            assert_eq!(
                route
                    .iter()
                    .fold(0, |used, &id| used | bit(id))
                    .count_ones(),
                100
            );
        }
        let mut rows: Vec<_> = RULE_CSV.lines().collect();
        rows.swap(1, 2);
        let reordered = Rules::parse(rows.join("\n").as_bytes()).unwrap();
        assert_ne!(
            engine.generate_with(&reordered, 0x12345678),
            engine.generate(0x12345678)
        );
    }

    #[test]
    fn observation_gaps_and_conflicts() {
        let obs = |floor, ids| Observation { floor, ids };
        let mut engine = Engine::default();
        let input = Observations::new(vec![obs(1, vec![3]), obs(15, vec![23])], 100).unwrap();
        assert!(engine.matches(0x12345678, &input));
        assert!(!engine.matches(0, &input));
        assert!(Observations::new(vec![obs(1, vec![3]), obs(2, vec![3])], 100).is_err());
        assert!(Observations::new(vec![obs(100, vec![111])], 100).is_err());
        assert!(Observations::new(vec![obs(1, vec![3, 5])], 100).is_err());
        let route = engine.generate(0x12345678);
        let seven = (0..7).map(|i| obs(i + 1, vec![route[i]])).collect();
        assert!(Observations::new(seven, SEED_END).is_err());
        let input = Observations::new(
            (0..8).map(|i| obs(i + 1, vec![route[i]])).collect(),
            SEED_END,
        )
        .unwrap();
        assert_eq!(input.inferred, Some(8));
    }
}
