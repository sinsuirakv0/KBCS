#[cfg(target_os = "emscripten")]
mod battle;
#[cfg(target_os = "emscripten")]
mod battle_wire;
#[cfg(target_os = "emscripten")]
mod scene;

fn main() {}

#[cfg(target_os = "emscripten")]
mod exports {
    use crate::battle::{
        Prepared, Request, Session,
        runtime::{Observation, Settlement, SettlementReply, encode_mobile},
    };
    use anyhow::{Context, Result, ensure};
    use serde::Deserialize;
    use serde_json::{Value, json};
    use std::{cell::RefCell, time::Instant};

    #[derive(Default)]
    struct Runtime {
        input: Vec<u8>,
        output: Vec<u8>,
        session: Option<Session>,
        attempt: u32,
        replay_mode: Option<ReplayMode>,
        pending_settlement: Option<Value>,
    }
    thread_local! {
        static RUNTIME: RefCell<Runtime> = RefCell::new(Runtime::default());
    }

    #[unsafe(no_mangle)]
    pub extern "C" fn kbcs_phone_input(length: u32) -> *mut u8 {
        RUNTIME.with_borrow_mut(|state| {
            state.input.resize(length as usize, 0);
            state.input.as_mut_ptr()
        })
    }

    #[unsafe(no_mangle)]
    pub extern "C" fn kbcs_phone_output() -> *const u8 {
        RUNTIME.with_borrow(|state| state.output.as_ptr())
    }

    #[unsafe(no_mangle)]
    pub extern "C" fn kbcs_phone_length() -> u32 {
        RUNTIME.with_borrow(|state| state.output.len() as u32)
    }

    #[unsafe(no_mangle)]
    pub extern "C" fn kbcs_phone_call(operation: u32) -> u32 {
        RUNTIME.with_borrow_mut(|state| match state.call(operation) {
            Ok(output) => {
                state.output = output;
                0
            }
            Err(error) => {
                state.output = format!("{error:#}").into_bytes();
                1
            }
        })
    }

    #[derive(Deserialize)]
    #[serde(rename_all = "camelCase")]
    struct Start {
        prepared: Prepared,
        continue_balance: Option<i64>,
        metadata: serde_json::Value,
    }

    #[derive(Deserialize)]
    struct Update {
        request: Request,
        observation: Option<Observation>,
    }

    #[derive(Clone, Copy, Deserialize)]
    #[serde(rename_all = "lowercase")]
    enum ReplayMode {
        Record,
        Play,
    }

    #[derive(Deserialize)]
    #[serde(deny_unknown_fields)]
    struct ReplaySettlement {
        request: Settlement,
        reply: SettlementReply,
    }

    impl Runtime {
        fn call(&mut self, operation: u32) -> Result<Vec<u8>> {
            let started = Instant::now();
            if operation == 0 {
                let mut start: Start = serde_json::from_slice(&self.input)?;
                let replay_mode: Option<ReplayMode> =
                    serde_json::from_value(start.metadata["replayMode"].clone())?;
                let mut session = start.prepared.start()?;
                session.set_continue_balance(start.continue_balance);
                session.set_god_balance(start.continue_balance)?;
                if replay_mode.is_some() {
                    session.set_replay_observation(true, false)?;
                    start.metadata["replayCheckpoint"] =
                        serde_json::to_value(session.replay_checkpoint()?)?;
                }
                self.session = Some(session);
                self.attempt = 1;
                self.replay_mode = replay_mode;
                self.pending_settlement = None;
                self.input = Vec::new();
                return Ok(serde_json::to_vec(&start.metadata)?);
            }
            let session = self
                .session
                .as_mut()
                .context("スマホの戦闘がまだ始まっていません")?;
            match operation {
                1 => {
                    let mut update: Update = serde_json::from_slice(&self.input)?;
                    let attempt = self.attempt;
                    let mut settlement = None;
                    let mut frame = session.frame(
                        &mut update.request,
                        update.observation.as_ref(),
                        started,
                        |session| {
                            settlement = session.settlement_request(attempt)?;
                            Ok(())
                        },
                    )?;
                    let runtime = frame.runtime.as_mut().unwrap();
                    if let Some([start, end]) = frame.preview {
                        runtime["focusedDrawRange"] = serde_json::json!([start, end]);
                    }
                    if let Some(settlement) = settlement {
                        let settlement = serde_json::to_value(settlement)?;
                        if self.replay_mode.is_some() {
                            self.pending_settlement = Some(settlement.clone());
                        }
                        runtime["settlement"] = settlement;
                    } else if self.replay_mode.is_some() {
                        self.pending_settlement = None;
                    }
                    encode_mobile(frame, started)
                }
                2 => Ok(serde_json::to_vec(
                    &session.input(serde_json::from_slice(&self.input)?)?,
                )?),
                3 => {
                    ensure!(
                        self.replay_mode.is_none(),
                        "操作記録中の決済には決済要求の照合が必要です"
                    );
                    let reply: SettlementReply = serde_json::from_slice(&self.input)?;
                    if reply.paid.is_some() {
                        self.attempt += 1;
                    }
                    session.apply_settlement(reply)?;
                    Ok(Vec::new())
                }
                4 => Ok(serde_json::to_vec(&crate::battle::runtime::popup_layouts(
                    &self.input,
                )?)?),
                6 => {
                    ensure!(
                        self.replay_mode.is_some(),
                        "操作記録外の決済入力は受け付けません"
                    );
                    let value: ReplaySettlement = serde_json::from_slice(&self.input)?;
                    let expected = serde_json::to_value(&value.request)?;
                    ensure!(
                        self.pending_settlement.as_ref() == Some(&expected),
                        "スマホの再生時の決済要求が記録と一致しません"
                    );
                    match &value.request {
                        Settlement::God {power,..} => ensure!(
                            value.reply.god==Some(*power)&&value.reply.paid.is_some()&&value.reply.receipt.is_none(),
                            "再生時の神様の応答が不正です"
                        ),
                        Settlement::Continue { .. } => ensure!(
                            value.reply.paid.is_some() && value.reply.receipt.is_none(),
                            "再生時のコンテニュー応答が不正です"
                        ),
                        Settlement::Reward { .. } => {
                            ensure!(value.reply.paid.is_none(), "再生時の報酬応答が不正です")
                        }
                    }
                    let is_continue = value.reply.paid.is_some();
                    session.apply_settlement(value.reply)?;
                    if is_continue {
                        self.attempt = self
                            .attempt
                            .checked_add(1)
                            .context("コンテニュー回数超過")?;
                    }
                    self.pending_settlement = None;
                    Ok(serde_json::to_vec(&json!({
                        "replayCheckpoint": session.replay_checkpoint()?
                    }))?)
                }
                _ => anyhow::bail!("スマホの戦闘操作が不正です"),
            }
        }
    }
}
