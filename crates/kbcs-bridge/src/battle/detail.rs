use super::{Profile, actor};
use serde::ser::SerializeStruct;
use serde::{Deserialize, Serialize};

#[repr(C)]
pub struct Conditions {
    pub produced: i32,
    pub production_kind: i32,
    pub production_period: i32,
    pub kill_threshold: i32,
}

#[repr(C)]
#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Stats {
    pub hp: i32,
    pub attacks: [i32; 3],
    pub knockbacks: i32,
    pub speed: i32,
    pub range: i32,
    pub cycle: i32,
    pub animation: i32,
    pub foreswings: [i32; 3],
    pub ability_hits: [i32; 3],
    pub hit_count: i32,
    pub cost: i32,
    pub recharge: i32,
    pub targets: i32,
    #[serde(skip)]
    pub abilities: [[i32; 4]; 30],
}

#[repr(C)]
#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Hit {
    pub traits: i32,
    pub special: i32,
    pub castle: i32,
    pub cursed: i32,
    pub strengthen: i32,
    pub critical: i32,
    pub savage: i32,
    pub weaken: i32,
    pub kills: i32,
    pub enemy_hp: i32,
    pub incoming: i32,
    pub incoming_type: i32,
    pub incoming_critical: i32,
    pub poison: i32,
}

#[repr(C)]
#[derive(Default, Serialize)]
pub struct Damage {
    pub normal: [i32; 3],
    pub selected: [i32; 3],
    pub metal: [i32; 3],
    pub received: i32,
    pub expected: [f64; 3],
}

#[repr(C)]
#[derive(Clone, Copy, Default, Serialize)]
struct FormulaStep {
    result: i64,
    numerator: i64,
    denominator: i64,
    subject: i64,
    effect: i32,
    operation: i32,
}

#[repr(C)]
struct Formula {
    base: i64,
    count: i32,
    steps: [FormulaStep; 40],
}

impl Default for Formula {
    fn default() -> Self {
        Self {
            base: 0,
            count: 0,
            steps: [FormulaStep::default(); 40],
        }
    }
}

impl Serialize for Formula {
    fn serialize<S: serde::Serializer>(&self, serializer: S) -> Result<S::Ok, S::Error> {
        let mut result = serializer.serialize_struct("Formula", 2)?;
        result.serialize_field("base", &self.base)?;
        result.serialize_field("steps", &self.steps[..self.count as usize])?;
        result.end()
    }
}

#[repr(C)]
#[derive(Default, Serialize)]
pub struct Breakdown {
    stats: [Formula; 4],
    outgoing: [Formula; 3],
    incoming: Formula,
    poison: Formula,
    metal: [Formula; 3],
}

pub fn explain(
    profile: &Profile,
    environment: &actor::Environment,
    conditions: &Conditions,
    hit: &actor::HitContext,
    input: &Hit,
) -> Result<(Damage, Box<Breakdown>), u32> {
    let mut damage = Damage::default();
    let mut trace = Box::<Breakdown>::default();
    let code = unsafe {
        kbcs_core_unit_detail_explain(
            profile,
            environment,
            conditions,
            hit,
            input,
            &mut damage,
            trace.as_mut(),
        )
    };
    if code == 0 {
        Ok((damage, trace))
    } else {
        Err(code)
    }
}

pub fn stats(
    profile: &Profile,
    environment: &actor::Environment,
    conditions: &Conditions,
    timing: bool,
) -> Result<Stats, u32> {
    let mut out = Stats::default();
    let code = unsafe {
        kbcs_core_unit_detail_stats(
            profile,
            environment,
            conditions,
            i32::from(timing),
            &mut out,
        )
    };
    if code == 0 { Ok(out) } else { Err(code) }
}

pub fn table_stats(
    profile: &Profile,
    environment: &actor::Environment,
    conditions: &Conditions,
    animation: i32,
) -> Result<(Stats, i32), u32> {
    let mut stats = Stats::default();
    let mut wait = 0;
    let code = unsafe {
        kbcs_core_unit_detail_table_stats(
            profile,
            environment,
            conditions,
            animation,
            &mut wait,
            &mut stats,
        )
    };
    if code == 0 {
        Ok((stats, wait))
    } else {
        Err(code)
    }
}

pub fn damage(
    profile: &Profile,
    environment: &actor::Environment,
    conditions: &Conditions,
    hit_context: &actor::HitContext,
    input: &Hit,
) -> Result<Damage, u32> {
    let mut out = Damage::default();
    let code = unsafe {
        kbcs_core_unit_detail_damage(
            profile,
            environment,
            conditions,
            hit_context,
            input,
            &mut out,
        )
    };
    if code == 0 { Ok(out) } else { Err(code) }
}

unsafe extern "C" {
    fn kbcs_core_unit_detail_stats(
        profile: *const Profile,
        environment: *const actor::Environment,
        conditions: *const Conditions,
        timing: i32,
        out: *mut Stats,
    ) -> u32;
    fn kbcs_core_unit_detail_table_stats(
        profile: *const Profile,
        environment: *const actor::Environment,
        conditions: *const Conditions,
        animation: i32,
        wait: *mut i32,
        out: *mut Stats,
    ) -> u32;
    fn kbcs_core_unit_detail_damage(
        profile: *const Profile,
        environment: *const actor::Environment,
        conditions: *const Conditions,
        context: *const actor::HitContext,
        input: *const Hit,
        out: *mut Damage,
    ) -> u32;
    fn kbcs_core_unit_detail_explain(
        profile: *const Profile,
        environment: *const actor::Environment,
        conditions: *const Conditions,
        context: *const actor::HitContext,
        input: *const Hit,
        out: *mut Damage,
        trace: *mut Breakdown,
    ) -> u32;
}
