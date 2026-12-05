mod engine;
#[cfg(target_arch = "x86_64")]
mod simd;

use anyhow::{Result, ensure};
use engine::{
    Engine, FLOORS, IDS, MAP_ID, Observation, Observations, RULE_CSV, SEED_END, VERSION, rules,
};
use kbcs_data::{source, stages, store::Database};
use serde::Deserialize;
use serde_json::{Value, json};
use std::{
    ops::Range,
    sync::{
        Arc, Mutex,
        atomic::{AtomicBool, AtomicU64, Ordering::Relaxed},
    },
    thread,
    time::{Duration, Instant},
};

const CHUNK: u64 = 65_536;
const SEED_PAGE_SIZE: usize = 20;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Request {
    observations: Vec<Observation>,
    #[serde(default)]
    start: u64,
    #[serde(default = "seed_end")]
    end: u64,
}

fn seed_end() -> u64 {
    SEED_END
}

pub fn configuration() -> Value {
    json!({
        "version": VERSION, "region": "jp", "mapId": MAP_ID,
        "csvBlob": "cf5630e75139a0db7bf197a104b4110f23817a39",
        "rulesHash": source::hash(RULE_CSV.replace("\r\n", "\n").as_bytes()),
        "candidates": rules().candidates(),
    })
}

pub fn catalog(database: &Database) -> Result<Value> {
    stages::labyrinth_catalog(database, "jp", MAP_ID)
}

pub fn route(seed: &str) -> Result<Value> {
    ensure!(
        seed.bytes().all(|digit| digit.is_ascii_digit()),
        "シードは10進数で入力してください"
    );
    let seed: u32 = seed
        .parse()
        .map_err(|_| anyhow::anyhow!("シードは0〜4294967295で入力してください"))?;
    let stages = Engine::default().generate(seed);
    Ok(json!({"seed": seed, "stages": stages.as_slice()}))
}

#[derive(Default)]
pub struct Searches(Mutex<Option<Arc<Job>>>);

impl Searches {
    pub fn handle(&self, method: &str, body: &[u8], seed_page: usize) -> Result<Value> {
        let mut current = self.0.lock().unwrap();
        match method {
            "GET" => (),
            "DELETE" => {
                if let Some(job) = &*current {
                    job.cancel.store(true, Relaxed);
                }
            }
            "POST" => {
                ensure!(body.len() <= 65_536, "観測の入力が大きすぎます");
                let mut request: Request = serde_json::from_slice(body)?;
                request.observations.sort_unstable_by_key(|row| row.floor);
                let range = request.start..request.end;
                ensure!(
                    range.start < range.end && range.end <= SEED_END,
                    "32bitシード範囲が不正です"
                );
                let input =
                    Observations::new(request.observations.clone(), range.end - range.start)?;
                let mut work = Work::Range;
                if let Some(previous) = &*current {
                    let state = previous.state.lock().unwrap();
                    ensure!(state.phase != Phase::Running, "アビス探索を実行中です");
                    if previous.range == range {
                        if previous.input == input && previous.observations == request.observations
                        {
                            let phase = state.phase;
                            drop(state);
                            match phase {
                                Phase::Complete => return Ok(previous.snapshot(seed_page)),
                                Phase::Paused => {
                                    previous.launch()?;
                                    return Ok(previous.snapshot(seed_page));
                                }
                                _ => (),
                            }
                        } else if state.phase == Phase::Complete && input.narrows(&previous.input) {
                            work = Work::Candidates(state.seeds.clone());
                        }
                    }
                }
                let job = Arc::new(Job {
                    range,
                    observations: request.observations,
                    input,
                    work,
                    cancel: AtomicBool::new(false),
                    state: Mutex::new(Progress::default()),
                });
                job.launch()?;
                *current = Some(job);
            }
            _ => anyhow::bail!("アビス探索の操作が不正です"),
        }
        Ok(current
            .as_ref()
            .map_or(Value::Null, |job| job.snapshot(seed_page)))
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum Phase {
    Running,
    Paused,
    Complete,
    Failed,
}

enum Work {
    Range,
    Candidates(Vec<u32>),
}

struct Progress {
    phase: Phase,
    checked: u64,
    seeds: Vec<u32>,
    counts: Box<[[u64; IDS]; FLOORS]>,
    elapsed: Duration,
}

impl Default for Progress {
    fn default() -> Self {
        Self {
            phase: Phase::Paused,
            checked: 0,
            seeds: Vec::new(),
            counts: Box::new([[0; IDS]; FLOORS]),
            elapsed: Duration::ZERO,
        }
    }
}

struct Job {
    range: Range<u64>,
    observations: Vec<Observation>,
    input: Observations,
    work: Work,
    cancel: AtomicBool,
    state: Mutex<Progress>,
}

impl Job {
    fn total(&self) -> u64 {
        match &self.work {
            Work::Range => self.range.end - self.range.start,
            Work::Candidates(seeds) => seeds.len() as u64,
        }
    }

    fn launch(self: &Arc<Self>) -> Result<()> {
        let mut state = self.state.lock().unwrap();
        let checked = state.checked;
        if checked == self.total() {
            state.phase = Phase::Complete;
            return Ok(());
        }
        self.cancel.store(false, Relaxed);
        let job = Arc::clone(self);
        thread::Builder::new()
            .name("kbcs-abyss".into())
            .spawn(move || {
                let result = std::panic::catch_unwind(|| job.run(checked));
                let mut state = job
                    .state
                    .lock()
                    .unwrap_or_else(|poisoned| poisoned.into_inner());
                state.seeds.sort_unstable();
                state.phase = if result.is_err() {
                    Phase::Failed
                } else if state.checked == job.total() {
                    Phase::Complete
                } else {
                    Phase::Paused
                };
            })?;
        state.phase = Phase::Running;
        Ok(())
    }

    fn run(&self, checked: u64) {
        let total = self.total();
        let worker_count = thread::available_parallelism()
            .map_or(1, |count| count.get().saturating_sub(1).clamp(1, 4));
        let next = AtomicU64::new(checked);
        let started = Instant::now();
        thread::scope(|scope| {
            for _ in 0..worker_count.min((total - checked).div_ceil(CHUNK) as usize) {
                scope.spawn(|| {
                    let mut engine = Engine::default();
                    while !self.cancel.load(Relaxed) {
                        let start = next.fetch_add(CHUNK, Relaxed);
                        let end = (start + CHUNK).min(total);
                        if start >= end {
                            break;
                        }
                        let mut matched = Vec::new();
                        let mut check = |seed| {
                            if engine.matches(seed, &self.input) {
                                matched.push((seed, engine.generate(seed)));
                            }
                        };
                        match &self.work {
                            Work::Range => scan(
                                self.range.start + start..self.range.start + end,
                                &self.input,
                                &mut check,
                            ),
                            Work::Candidates(seeds) => seeds[start as usize..end as usize]
                                .iter()
                                .copied()
                                .for_each(check),
                        }
                        let mut state = self.state.lock().unwrap();
                        state.checked += end - start;
                        for (seed, route) in matched {
                            state.seeds.push(seed);
                            for (floor, id) in route.into_iter().enumerate() {
                                state.counts[floor][id as usize] += 1;
                            }
                        }
                    }
                });
            }
        });
        // 停止済みの区間には穴がない。確保した区間を全員が終えてから再開位置を返す。
        self.state.lock().unwrap().elapsed += started.elapsed();
    }

    fn snapshot(&self, seed_page: usize) -> Value {
        let state = self
            .state
            .lock()
            .unwrap_or_else(|poisoned| poisoned.into_inner());
        let settled = matches!(state.phase, Phase::Paused | Phase::Complete);
        let full = state.phase == Phase::Complete && self.range == (0..SEED_END);
        let mut recommendation = None;
        let mut best = u128::MAX;
        let predictions: Vec<_> = if settled && !state.seeds.is_empty() {
            state
                .counts
                .iter()
                .enumerate()
                .map(|(index, counts)| {
                    let choices: Vec<_> = counts
                        .iter()
                        .enumerate()
                        .filter(|&(_, &count)| count != 0)
                        .map(|(id, &count)| (id, count))
                        .collect();
                    let floor = index + 1;
                    if full
                        && choices.len() > 1
                        && !self
                            .observations
                            .iter()
                            .any(|observed| observed.floor == floor)
                    {
                        let score = choices
                            .iter()
                            .map(|&(_, count)| u128::from(count).pow(2))
                            .sum();
                        if score < best {
                            best = score;
                            recommendation = Some(floor);
                        }
                    }
                    choices
                })
                .collect()
        } else {
            Vec::new()
        };
        let page_count = state.seeds.len().div_ceil(SEED_PAGE_SIZE);
        let page = seed_page.min(page_count.saturating_sub(1));
        let start = page * SEED_PAGE_SIZE;
        let seeds = &state.seeds[start..(start + SEED_PAGE_SIZE).min(state.seeds.len())];
        json!({
            "phase": match state.phase { Phase::Running => "running", Phase::Paused => "paused", Phase::Complete => "complete", Phase::Failed => "failed" },
            "stopping": state.phase == Phase::Running && self.cancel.load(Relaxed),
            "start": self.range.start, "end": self.range.end,
            "observations": self.observations, "inferredNinth": self.input.inferred,
            "checked": state.checked, "total": self.total(), "full": full,
            "refining": matches!(self.work, Work::Candidates(_)), "elapsedMs": state.elapsed.as_millis(),
            "matches": state.seeds.len(), "seeds": seeds, "seedPage": page, "seedPages": page_count,
            "latestSeed": if state.phase == Phase::Running { state.seeds.last() } else { None },
            "predictions": predictions, "recommendedFloor": recommendation,
        })
    }
}

fn scan(range: Range<u64>, input: &Observations, mut check: impl FnMut(u32)) {
    #[cfg(target_arch = "x86_64")]
    let mut range = range;
    #[cfg(target_arch = "x86_64")]
    if input.filters_prefix() && std::is_x86_feature_detected!("avx2") {
        while range.end - range.start >= simd::LANES {
            let base = range.start as u32;
            // 機能検出済みで、終端を越えない完全なシードの組だけを渡す。
            let mut mask = unsafe { simd::prefix_mask(base, input) };
            while mask != 0 {
                check(base + mask.trailing_zeros());
                mask &= mask - 1;
            }
            range.start += simd::LANES;
        }
    }
    #[cfg(not(target_arch = "x86_64"))]
    let _ = input;
    range.for_each(|seed| check(seed as u32));
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn scan_matches_scalar_at_both_seed_boundaries() {
        let mut engine = Engine::default();
        for range in [0..1027, SEED_END - 1024..SEED_END] {
            let route = engine.generate(if range.start == 0 { 0 } else { u32::MAX });
            let observations = route[..8]
                .iter()
                .enumerate()
                .map(|(floor, id)| json!({"floor":floor + 1,"ids":[id]}))
                .collect::<Vec<_>>();
            let input = Observations::new(
                serde_json::from_value(json!(observations)).unwrap(),
                range.end - range.start,
            )
            .unwrap();
            let scalar: Vec<_> = range
                .clone()
                .map(|seed| seed as u32)
                .filter(|&seed| engine.matches(seed, &input))
                .collect();
            let mut optimized = Vec::new();
            scan(range, &input, |seed| {
                if engine.matches(seed, &input) {
                    optimized.push(seed);
                }
            });
            assert!(!scalar.is_empty());
            assert_eq!(optimized, scalar);
        }
    }
}
