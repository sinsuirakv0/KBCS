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
#[derive(Clone, Copy, Default, PartialEq, Serialize)]
pub struct FormulaStep {
    result: i64,
    numerator: i64,
    denominator: i64,
    subject: i64,
    effect: i32,
    operation: i32,
}

#[repr(C)]
pub struct Formula {
    base: i64,
    count: i32,
    steps: [FormulaStep; 40],
}

impl Formula {
    fn steps(&self) -> &[FormulaStep] {
        &self.steps[..self.count as usize]
    }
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
        result.serialize_field("steps", self.steps())?;
        result.end()
    }
}

#[repr(C)]
#[derive(Default, Serialize)]
pub struct Breakdown {
    pub stats: [Formula; 4],
    outgoing: [Formula; 3],
    incoming: Formula,
    poison: Formula,
    metal: [Formula; 3],
}

impl Breakdown {
    pub fn outgoing(&self) -> &[Formula; 3] {
        &self.outgoing
    }

    pub fn defense_rates(&self) -> Vec<FormulaStep> {
        // 敵の攻撃力に依存しない軽減係数だけを体力の換算に使う。
        self.incoming
            .steps()
            .iter()
            .filter_map(|step| {
                ((step.operation == 0 && step.numerator != step.denominator)
                    || (step.effect == 31 && step.result == 0))
                    .then_some(FormulaStep {
                        result: 0,
                        operation: 0,
                        ..*step
                    })
            })
            .collect()
    }
}

pub fn estimate(
    profile: &Profile,
    environment: &actor::Environment,
    conditions: &Conditions,
    context: &actor::HitContext,
    [traits, special]: [i32; 2],
    [attack_kind, attack_rate]: [i32; 2],
    incoming_type: i32,
) -> Result<(Damage, Box<Breakdown>), u32> {
    let input = Hit {
        traits,
        special,
        castle: 0,
        cursed: 0,
        strengthen: 0,
        critical: 0,
        savage: 0,
        weaken: 100,
        kills: 0,
        enemy_hp: 100_000,
        incoming: 100_000,
        incoming_type,
        incoming_critical: 0,
        poison: 20,
    };
    let mut damage = Damage::default();
    let mut trace = Box::<Breakdown>::default();
    let code = unsafe {
        kbcs_core_unit_detail_estimate_variant(
            profile,
            environment,
            conditions,
            context,
            &input,
            attack_kind,
            attack_rate,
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

/// Base status values in the same order/getters used by the battle engine.
pub fn interference_base(
    profile: &Profile,
    environment: &actor::Environment,
    conditions: &Conditions,
) -> Result<[[i32; 2]; 7], u32> {
    let mut rows = [[0; 2]; 7];
    let code = unsafe { kbcs_core_detail_interference_base(profile, environment, conditions, &mut rows) };
    if code == 0 { Ok(rows) } else { Err(code) }
}

/// The native battle's per-field add, including the zero base rule.
pub fn interference_value(base: i32, bonus: i32) -> i32 {
    unsafe { kbcs_core_detail_interference_value(base, bonus) }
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

#[repr(C)]
#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ActionGeometry {
    pub range: i32,
    pub castle_range: i32,
    pub hit_count: i32,
    pub ranges: [[i32; 2]; 3],
    pub move_per_frame: i32,
}

#[repr(C)]
#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ActionPosition {
    pub hurt_range: [i32; 2],
    pub origin_y: i32,
}

#[repr(C)]
#[derive(Clone, Copy, Serialize)]
pub struct ActionBand {
    pub kind: i32,
    pub left: i32,
    pub right: i32,
    pub hit: i32,
    pub pulse: i32,
    pub rate: i32,
}

#[repr(C)]
#[derive(Clone, Copy, Serialize)]
pub struct ActionDistributionBand {
    pub band: ActionBand,
    pub positions: i32,
    pub step: i32,
    pub chance: i32,
    pub repeats: i32,
}

#[derive(Serialize)]
pub struct ActionFrame {
    pub clip: i32,
    pub pose: i32,
    pub hit: i32,
    pub effects: Vec<super::Visual>,
    pub bands: Vec<ActionBand>,
}

type ActionSink = unsafe extern "C" fn(
    *mut std::ffi::c_void,
    i32,
    i32,
    i32,
    *const super::Visual,
    i32,
    *const ActionBand,
    i32,
);
type DistributionSink = unsafe extern "C" fn(*mut std::ffi::c_void, *const ActionDistributionBand);

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ActionResult {
    pub geometry: ActionGeometry,
    pub position: ActionPosition,
    pub frames: Vec<ActionFrame>,
    pub distribution_bands: Vec<ActionDistributionBand>,
}

// C++の呼び出しに渡す入力と出力方式を明示するため、この入口だけ引数数の制限を緩和する。
#[allow(clippy::too_many_arguments)]
pub fn action(
    profile: &Profile,
    environment: &actor::Environment,
    conditions: &Conditions,
    waves: &actor::WaveRules,
    areas: &actor::AreaRules,
    seed: u32,
    effects: u32,
    geometry_only: bool,
) -> Result<ActionResult, u32> {
    // 一時的なC++側の描画配列はコールバックの呼び出し中にコピーする。
    unsafe extern "C" fn append(
        user: *mut std::ffi::c_void,
        clip: i32,
        pose: i32,
        hit: i32,
        visuals: *const super::Visual,
        count: i32,
        bands: *const ActionBand,
        band_count: i32,
    ) {
        let effects = if count > 0 {
            unsafe { std::slice::from_raw_parts(visuals, count as usize) }.to_vec()
        } else {
            Vec::new()
        };
        let bands = if band_count > 0 {
            unsafe { std::slice::from_raw_parts(bands, band_count as usize) }.to_vec()
        } else {
            Vec::new()
        };
        let result = unsafe { &mut *user.cast::<ActionResult>() };
        result.frames.push(ActionFrame {
            clip,
            pose,
            hit,
            effects,
            bands,
        });
    }
    unsafe extern "C" fn append_distribution(
        user: *mut std::ffi::c_void,
        band: *const ActionDistributionBand,
    ) {
        let result = unsafe { &mut *user.cast::<ActionResult>() };
        result.distribution_bands.push(unsafe { *band });
    }
    let mut result = ActionResult::default();
    let user = (&raw mut result).cast();
    let status = unsafe {
        kbcs_core_unit_detail_action_distribution(
            profile,
            environment,
            conditions,
            waves,
            areas,
            seed,
            effects,
            &raw mut result.geometry,
            &raw mut result.position,
            (!geometry_only).then_some(append),
            geometry_only.then_some(append_distribution),
            user,
        )
    };
    if status == 0 {
        Ok(result)
    } else {
        Err(status)
    }
}

pub fn enemy_damage(
    profile: &Profile,
    environment: &actor::Environment,
    hit: &actor::HitContext,
    flags: i32,
    [kind, rate]: [i32; 2],
) -> Result<[i32; 3], u32> {
    let mut damage = [0; 3];
    let status = unsafe { kbcs_core_enemy_detail_damage(profile, environment, hit, flags, kind, rate, &mut damage) };
    if status == 0 { Ok(damage) } else { Err(status) }
}

unsafe extern "C" {
    fn kbcs_core_enemy_detail_damage(
        profile: *const Profile,
        environment: *const actor::Environment,
        hit: *const actor::HitContext,
        flags: i32,
        kind: i32,
        rate: i32,
        out: *mut [i32; 3],
    ) -> u32;
    fn kbcs_core_unit_detail_action_distribution(
        profile: *const Profile,
        environment: *const actor::Environment,
        conditions: *const Conditions,
        waves: *const actor::WaveRules,
        areas: *const actor::AreaRules,
        seed: u32,
        effects: u32,
        geometry: *mut ActionGeometry,
        position: *mut ActionPosition,
        sink: Option<ActionSink>,
        distribution_sink: Option<DistributionSink>,
        user: *mut std::ffi::c_void,
    ) -> u32;

    fn kbcs_core_detail_interference_value(base: i32, bonus: i32) -> i32;
    fn kbcs_core_detail_interference_base(
        profile: *const Profile,
        environment: *const actor::Environment,
        conditions: *const Conditions,
        output: *mut [[i32; 2]; 7],
    ) -> u32;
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
    fn kbcs_core_unit_detail_estimate_variant(
        profile: *const Profile,
        environment: *const actor::Environment,
        conditions: *const Conditions,
        context: *const actor::HitContext,
        input: *const Hit,
        attack_kind: i32,
        attack_rate: i32,
        out: *mut Damage,
        trace: *mut Breakdown,
    ) -> u32;
}
