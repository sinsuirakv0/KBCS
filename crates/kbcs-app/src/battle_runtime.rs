use super::native;
use super::{ActorDrawRanges, Request, Session};
use anyhow::{Result, ensure};
use kbcs_bridge::battle::{Outcome, Rewards};
use serde_json::{Value, json};
use std::time::Instant;

/// パケット末尾の照合値。64bit値をJSON数値にせず、固定長の16進文字列で返す。
#[derive(Clone, Debug, PartialEq, Eq, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ReplayCheckpoint {
    pub version: u8,
    pub frame: i32,
    pub display_tick: i32,
    pub seed: u32,
    pub digest: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub scene_digest: Option<String>,
}

#[derive(serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ReplayTracePoint {
    kind: &'static str,
    frame: i32,
    display_tick: i32,
    seed: u32,
    digest: String,
}

#[derive(serde::Serialize)]
pub struct BattleFrame<'a> {
    #[serde(flatten)]
    pub battle: kbcs_bridge::battle_screen::Frame,
    pub scene: Option<crate::scene::Frame<'a>>,
    #[serde(rename = "coreMs")]
    pub core_ms: f64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub runtime: Option<Value>,
    #[serde(rename = "replayCheckpoint", skip_serializing_if = "Option::is_none")]
    pub replay_checkpoint: Option<ReplayCheckpoint>,
    #[serde(rename = "replayTrace", skip_serializing_if = "Option::is_none")]
    pub replay_trace: Option<Vec<ReplayTracePoint>>,
    #[serde(skip)]
    pub preview: Option<[usize; 2]>,
}

#[derive(Default, serde::Deserialize, serde::Serialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct Observation {
    pub inspection: Option<Vec<super::inspector::Query>>,
    pub focus_actor: Option<i32>,
}

#[derive(serde::Deserialize)]
#[serde(deny_unknown_fields)]
pub struct KeyInput {
    pub session: String,
    control: i32,
    cheats: u32,
    #[serde(default)]
    phase: i32,
    #[serde(default)]
    x: i32,
    #[serde(default)]
    y: i32,
}

#[derive(serde::Deserialize, serde::Serialize)]
#[serde(tag = "kind", rename_all = "camelCase", deny_unknown_fields)]
pub enum Settlement {
    Reward { outcome: Outcome, rewards: Rewards },
    Continue { attempt: u32 },
    God { attempt: u32, power: u8 },
}

#[derive(serde::Deserialize, serde::Serialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct SettlementReply {
    pub paid: Option<bool>,
    #[serde(default,skip_serializing_if="Option::is_none")]
    pub god: Option<u8>,
    pub balance: Option<i64>,
    pub error: Option<String>,
    pub receipt: Option<Value>,
}

pub fn popup_layouts(bytes: &[u8]) -> Result<Vec<kbcs_bridge::battle::PopupLayout>> {
    let inputs: Vec<kbcs_bridge::battle::PopupInput> = serde_json::from_slice(bytes)?;
    ensure!(inputs.len() <= 64, "通知配置が多すぎます");
    inputs
        .iter()
        .map(|input| {
            kbcs_bridge::battle::popup_layout(input).map_err(|c| anyhow::anyhow!("通知配置: {c}"))
        })
        .collect()
}

impl Session {
    #[cfg(target_os = "emscripten")]
    pub fn settlement_request(&self, attempt: u32) -> Result<Option<Settlement>> {
        let god = native(self.core.god_view())?;
        if god.pending!=0 {return Ok(Some(Settlement::God{attempt,power:god.choice as u8}));}
        let outcome = native(self.core.outcome())?;
        if outcome.mode == 0 || self.saved.is_some() {
            return Ok(None);
        }
        if self.data.continue_text.is_some() && outcome.mode == 2 {
            match native(self.core.ending())?.phase {
                0..=2 => return Ok(None),
                3 => {
                    return Ok((native(self.core.continue_view())?.pending != 0)
                        .then_some(Settlement::Continue { attempt }));
                }
                _ => {}
            }
        }
        let rewards = native(self.core.rewards())?;
        Ok((rewards.ready != 0).then_some(Settlement::Reward { outcome, rewards }))
    }

    #[cfg(target_os = "emscripten")]
    pub fn apply_settlement(&mut self, reply: SettlementReply) -> Result<()> {
        if let Some(power)=reply.god {
            let state=native(self.core.god_view())?;
            ensure!(state.pending!=0&&state.choice==i32::from(power),"神様の決済応答が不正です");
            native(self.core.god_payment(reply.paid.ok_or_else(||anyhow::anyhow!("神様の決済結果なし"))?))?;
            self.set_god_balance(reply.balance)?;
            self.god_error=reply.error;
        } else if let Some(paid) = reply.paid {
            native(self.core.continue_payment(paid))?;
            self.continue_balance = reply.balance;
            self.continue_error = reply.error.or_else(|| {
                self.data
                    .continue_text
                    .as_ref()
                    .filter(|_| !paid)
                    .map(|(_, error)| error.clone())
            });
        } else {
            if let Some(notifications) = reply
                .receipt
                .as_ref()
                .and_then(|saved| saved["notifications"].as_array())
                .filter(|list| !list.is_empty())
            {
                native(self.core.notifications(notifications.len() as i32))?;
            }
            self.saved = reply.receipt;
            self.receipt_error = reply.error;
        }
        Ok(())
    }

    #[cfg(target_os = "emscripten")]
    pub fn set_continue_balance(&mut self, balance: Option<i64>) {
        self.continue_balance = balance;
    }
}

pub fn encode_mobile(mut frame: BattleFrame<'_>, started: Instant) -> Result<Vec<u8>> {
    let commands = frame
        .scene
        .as_mut()
        .map(|scene| {
            scene.textures = &[];
            std::mem::take(&mut scene.commands)
        })
        .unwrap_or_default();
    crate::battle_wire::encode_compact(
        &frame,
        &commands,
        started,
        crate::battle_wire::FrameCompression::Raw,
    )
}
impl Session {
    /// 通常プレイには観測の計算や転送を追加しない。granularは診断用で既定で無効。
    pub fn set_replay_observation(&mut self, enabled: bool, granular: bool) -> Result<()> {
        ensure!(enabled || !granular, "リプレイ観測設定が不正です");
        native(self.core.replay_trace_mode(enabled && granular))?;
        self.replay_observation = enabled;
        self.scene.set_replay_observation(enabled);
        Ok(())
    }

    pub fn replay_checkpoint(&self) -> Result<ReplayCheckpoint> {
        let mut checkpoint = self.replay_core_checkpoint()?;
        checkpoint.scene_digest = self.scene.replay_checkpoint()?.map(|value| format!("{value:016x}"));
        Ok(checkpoint)
    }

    fn replay_core_checkpoint(&self) -> Result<ReplayCheckpoint> {
        let raw = native(self.core.replay_checkpoint())?;
        // 画面側の次パケットに影響する状態。アカウント名や時間計測値を含めない。
        let mut digest = raw.digest;
        for byte in [u8::from(self.combo_skipped), u8::from(self.ending_camera_applied)]
            .into_iter()
            .chain(self.continues_on_camera.to_le_bytes())
        {
            digest = (digest ^ u64::from(byte)).wrapping_mul(1099511628211);
        }
        Ok(ReplayCheckpoint {
            version: 1,
            frame: raw.frame,
            display_tick: raw.display_tick,
            seed: raw.seed,
            digest: format!("{digest:016x}"),
            scene_digest: None,
        })
    }

    pub fn input(&mut self, request: KeyInput) -> Result<Value> {
        let session = self;
        ensure!(
            request.control == 2
                || request.control == 4
                || request.control == 11
                || (400..=407).contains(&request.control)
                || request.control >= 1000,
            "戦闘キー操作が不正です"
        );
        session
            .core
            .cheats(request.cheats)
            .map_err(|code| anyhow::anyhow!("チート設定: {code}"))?;
        // 描画RPC待ちのキーをUIへ貯めない。論理F・シーン計算を進めず入力だけを処理する。
        let frame = session
            .core
            .advance(&kbcs_bridge::battle_screen::Input {
                control: request.control,
                phase: request.phase,
                x: request.x,
                y: request.y,
                ..Default::default()
            })
            .map_err(|code| anyhow::anyhow!("戦闘キー操作: {code}"))?;
        let sounds = session
            .core
            .sounds()
            .map_err(|code| anyhow::anyhow!("戦闘音源: {code}"))?;
        let mut reply = json!({"state":frame.state,"layout":frame.layout,"sounds":sounds});
        if session.replay_observation {
            reply["replayCheckpoint"] = serde_json::to_value(session.replay_checkpoint()?)?;
        }
        Ok(reply)
    }

    pub fn frame<'a>(
        &'a mut self,
        request: &mut Request,
        observation: Option<&Observation>,
        started: Instant,
        settle: impl FnOnce(&mut Self) -> Result<()>,
    ) -> Result<BattleFrame<'a>> {
        let session = self;
        ensure!(
            request.scene.key() == session.data.key,
            "戦闘中のステージ変更はできません"
        );
        session
            .core
            .cheats(request.cheats)
            .map_err(|code| anyhow::anyhow!("チート設定: {code}"))?;
        session
            .core
            .viewport(request.scene.viewport_width)
            .map_err(|code| anyhow::anyhow!("画面幅: {code}"))?;
        session.ending_camera(&mut request.scene)?;
        let camera = session.layout(&request.scene)?;
        session
            .core
            .camera(&camera)
            .map_err(|code| anyhow::anyhow!("戦闘カメラ: {code}"))?;
        let battle = session.core.advance(&request.input).map_err(|code| {
            anyhow::anyhow!(
                "戦闘更新: {code} / frame,phase,side,slot={:?}",
                session.core.diagnostic()
            )
        })?;
        let core_ms = started.elapsed().as_secs_f64() * 1000.;
        settle(session)?;
        let mut runtime = session.stats(request.compact && !request.debug)?;
        if let Some(query) = request
            .inspection
            .as_ref()
            .or_else(|| observation.and_then(|view| view.inspection.as_ref()))
        {
            runtime["inspection"] = session.inspection(query)?;
        }
        if request.debug {
            let (actors, _) = session
                .core
                .actors()
                .map_err(|code| anyhow::anyhow!("個体読取: {code}"))?;
            runtime["words"] = json!(
                actors
                    .iter()
                    .map(|side| side
                        .iter()
                        .map(|actor| actor.words.as_slice())
                        .collect::<Vec<_>>())
                    .collect::<Vec<_>>()
            );
        }
        if request.debug {
            runtime["visuals"] = serde_json::to_value(
                session
                    .core
                    .visuals()
                    .map_err(|code| anyhow::anyhow!("効果読取: {code}"))?,
            )?;
        }
        if request.debug {
            let extra: Vec<_> = session.core.active_actors().map_err(|code| anyhow::anyhow!("追加個体読取: {code}"))?.into_iter().filter(|value| value.slot >= 51).map(|value| json!({"side":value.side,"slot":value.slot,"words":value.actor.words.as_slice()})).collect();
            if !extra.is_empty() {
                runtime["extraWords"] = json!(extra);
            }
        }
        request.scene.frame = battle.state.frame;
        session.combo_skipped |= request.skip_combos;
        session.ending_camera(&mut request.scene)?;
        // 描画がSceneを借用する前に、同じ配置でHUDを作る。
        let hud_layout = session.layout(&request.scene)?;
        let (hud, hud_json) = session.hud(&hud_layout)?;
        runtime["hud"] = hud_json;
        // 006d6d04は倍速分の論理更新に入る前にコンボの時計を1回だけ進める。
        let combo_frame = battle.state.hud_frame;
        runtime["comboIntro"] = session.combo_intro(combo_frame, request.scene.viewport_width)?;
        let mut ranges = ActorDrawRanges::default();
        if let Some(id) = request
            .focus_actor
            .or_else(|| observation.and_then(|view| view.focus_actor))
            && let Some((actor, value)) = session.focused_actor(id)?
        {
            if actor.retired_frame < 0 {
                ranges.focus = Some((actor.side as usize, actor.slot as usize));
            }
            runtime["focusedActor"] = value;
        }
        let show_health = runtime["result"]["mode"] == 0 || runtime["ending"]["phase"] == 0;
        let mut replay_checkpoint = session.replay_observation
            .then(|| session.replay_core_checkpoint())
            .transpose()?;
        let replay_trace = if session.replay_observation {
            let trace = native(session.core.replay_trace())?;
            (!trace.is_empty()).then(|| trace.iter().map(|point| ReplayTracePoint {
                kind: if point.kind == 1 { "logical" } else { "display" },
                frame: point.frame,
                display_tick: point.display_tick,
                seed: point.seed,
                digest: format!("{:016x}", point.digest),
            }).collect())
        } else {
            None
        };
        let frame = session.draw(
            &request.scene,
            combo_frame,
            show_health.then_some(&hud),
            &mut ranges,
            request.motion_draw_mode(),
        )?;
        if let Some(checkpoint) = &mut replay_checkpoint {
            checkpoint.scene_digest = frame.replay_scene_digest.map(|value| format!("{value:016x}"));
        }
        Ok(BattleFrame {
            battle,
            scene: Some(frame),
            runtime: Some(runtime),
            replay_checkpoint,
            replay_trace,
            core_ms,
            preview: ranges.preview,
        })
    }
}
