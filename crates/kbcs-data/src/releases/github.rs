//! 匿名のGitHub APIには統合データと本体で同じ利用枠がある。配布ファイルとは分ける。
use super::{Release, agent, parse_json};
use anyhow::{Context, Result, bail};
use std::{
    sync::Mutex,
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};
use ureq::{
    Body,
    http::{HeaderMap, Response},
};

#[derive(Default)]
struct Window {
    until: Option<Instant>,
    fallback: u64,
}

static API: Mutex<Window> = Mutex::new(Window {
    until: None,
    fallback: 0,
});

/// GitHub APIの再確認が可能になる時刻（Unix秒）。進捗取得では通信完了を待たない。
pub fn github_retry_at() -> Option<u64> {
    let until = API.try_lock().ok()?.until?;
    let wait = until.checked_duration_since(Instant::now())?;
    let at = SystemTime::now()
        .checked_add(wait)?
        .duration_since(UNIX_EPOCH)
        .ok()?;
    Some(at.as_secs() + u64::from(at.subsec_nanos() != 0))
}

fn header<'a>(headers: &'a HeaderMap, name: &str) -> Option<&'a str> {
    Some(headers.get(name)?.to_str().ok()?.trim())
}

fn server_time(headers: &HeaderMap) -> SystemTime {
    header(headers, "date")
        .and_then(|date| httpdate::parse_http_date(date).ok())
        .unwrap_or_else(SystemTime::now)
}

fn retry_after(headers: &HeaderMap) -> Option<u64> {
    let value = header(headers, "retry-after")?;
    value
        .parse()
        .ok()
        .or_else(|| {
            let at = httpdate::parse_http_date(value).ok()?;
            Some(at.duration_since(server_time(headers)).ok()?.as_secs())
        })
        .filter(|n| *n > 0)
}

fn exhausted_until_reset(headers: &HeaderMap) -> Option<u64> {
    let reset: u64 = header(headers, "x-ratelimit-reset")?.parse().ok()?;
    let now = server_time(headers)
        .duration_since(UNIX_EPOCH)
        .ok()?
        .as_secs();
    reset.checked_sub(now).filter(|n| *n > 0)
}

// 二次制限では残数が正の場合がある。応答本文やIPアドレスを画面・ログへ転記しない。
fn rate_limited(body: &mut Body) -> bool {
    let Ok(bytes) = body.with_config().limit(8192).read_to_vec() else {
        return false;
    };
    let Ok(value) = serde_json::from_slice::<serde_json::Value>(&bytes) else {
        return false;
    };
    value["message"].as_str().is_some_and(|message| {
        let message = message.to_ascii_lowercase();
        message.contains("secondary rate limit") || message.contains("rate limit exceeded")
    })
}

impl Window {
    fn query(
        &mut self,
        get: impl FnOnce() -> Result<Response<Body>, ureq::Error>,
    ) -> Result<Vec<Release>> {
        if self.until.is_some_and(|until| until > Instant::now()) {
            bail!("前回の応答に従い、GitHub APIへの再送を見送りました");
        }
        let mut response = get()?;
        let code = response.status().as_u16();
        let headers = response.headers();
        let empty = header(headers, "x-ratelimit-remaining") == Some("0");
        // 通常の403にもresetは付く。残数0の場合だけ枠のリセットまで待つ。
        let reset = if empty {
            exhausted_until_reset(headers)
        } else {
            None
        };
        let retry = retry_after(headers);
        let limited = code == 429 || (code == 403 && (empty || rate_limited(response.body_mut())));
        if limited || empty || (!response.status().is_success() && retry.is_some()) {
            self.fallback = (self.fallback * 2).clamp(60, 900);
            let seconds = retry.max(reset).unwrap_or(self.fallback).min(86400);
            self.until = Some(Instant::now() + Duration::from_secs(seconds));
        } else {
            *self = Self::default();
        }
        if limited {
            bail!(
                "GitHub APIの利用回数が制限されています（HTTP {code}）。待機後に「更新を確認」を押してください"
            );
        }
        if code == 403 {
            bail!(
                "GitHub APIへのアクセスが拒否されました（HTTP 403）。接続環境や配布元の公開状況を確認してください"
            );
        }
        if !response.status().is_success() {
            bail!("GitHub APIから配布情報を取得できませんでした（HTTP {code}）");
        }
        let bytes = response
            .body_mut()
            .with_config()
            .limit(8 * 1024 * 1024)
            .read_to_vec()?;
        parse_json(&bytes)
    }
}

pub(super) fn list(repository: &str) -> Result<Vec<Release>> {
    // 確認と手動取得が重なっても、先行する応答の待機指定を確認してから次を送る。
    let url = format!("https://api.github.com/repos/{repository}/releases?per_page=100");
    API.lock()
        .unwrap()
        .query(|| {
            agent(Duration::from_secs(30))
                .get(&url)
                .header("User-Agent", "KBCS")
                .header("Accept", "application/vnd.github+json")
                .config()
                .max_redirects(0)
                .http_status_as_error(false)
                .build()
                .call()
        })
        .context("GitHubのリリース一覧")
}

// manifestとZIPは配布先へ転送される。配布先の拒否や待機指定をAPIの制限と混同しない。
pub(super) fn asset(agent: &ureq::Agent, url: &str) -> Result<Response<Body>> {
    let response = agent
        .get(url)
        .header("User-Agent", "KBCS")
        .config()
        .http_status_as_error(false)
        .build()
        .call()?;
    check_asset(response)
}

fn check_asset(response: Response<Body>) -> Result<Response<Body>> {
    let status = response.status();
    let code = status.as_u16();
    if status.is_success() {
        return Ok(response);
    }
    if let Some(seconds) = retry_after(response.headers()) {
        bail!(
            "配布先から待機が指定されました（HTTP {code}）。{seconds}秒以上待ってから再試行してください"
        );
    }
    match code {
        403 => bail!(
            "配布先へのアクセスが拒否されました（HTTP 403）。接続環境や配布ファイルの公開状況を確認してください"
        ),
        429 => bail!(
            "配布先がアクセス回数を制限しています（HTTP 429）。1分以上待ってから再試行してください"
        ),
        _ => Err(ureq::Error::StatusCode(code).into()),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn response(code: u16, fields: &[(&str, &str)], body: &str) -> Response<Body> {
        let mut response = Response::builder()
            .status(code)
            .header("Date", "Sun, 06 Nov 1994 08:49:37 GMT");
        for &(key, value) in fields {
            response = response.header(key, value);
        }
        response
            .body(Body::builder().data(body.as_bytes()))
            .unwrap()
    }

    #[test]
    fn shared_quota_uses_later_deadline_and_recovers() {
        let mut window = Window::default();
        let start = Instant::now();
        let error = window
            .query(|| {
                Ok(response(
                    403,
                    &[
                        ("X-RateLimit-Remaining", "0"),
                        ("X-RateLimit-Reset", "784112077"),
                        ("Retry-After", "30"),
                    ],
                    "",
                ))
            })
            .unwrap_err()
            .to_string();
        assert!(error.contains("制限") && error.contains("HTTP 403"));
        let wait = Duration::from_secs(300);
        assert!((start + wait..=Instant::now() + wait).contains(&window.until.unwrap()));
        assert!(
            window
                .query(|| panic!("待機中の本体確認で再送した"))
                .is_err()
        );
        window.until = Some(Instant::now());
        assert!(
            window
                .query(|| Ok(response(200, &[], "[]")))
                .unwrap()
                .is_empty()
        );
        assert!(window.until.is_none());
        assert_eq!(window.fallback, 0);
    }

    #[test]
    fn only_last_success_consumes_the_remaining_request() {
        let mut window = Window::default();
        for left in ["2", "1", "0"] {
            window
                .query(|| {
                    Ok(response(
                        200,
                        &[
                            ("X-RateLimit-Remaining", left),
                            ("X-RateLimit-Reset", "784112077"),
                        ],
                        "[]",
                    ))
                })
                .unwrap();
        }
        assert!(window.query(|| panic!("残数0で再送した")).is_err());
    }

    #[test]
    fn ordinary_forbidden_is_not_rate_exhaustion() {
        let mut window = Window::default();
        let error = window
            .query(|| {
                Ok(response(
                    403,
                    &[
                        ("X-RateLimit-Remaining", "55"),
                        ("X-RateLimit-Reset", "784112077"),
                    ],
                    r#"{"message":"not public"}"#,
                ))
            })
            .unwrap_err()
            .to_string();
        assert!(error.contains("拒否") && !error.contains("制限") && !error.contains("not public"));
        assert!(window.until.is_none());
        let error = window
            .query(|| Ok(response(403, &[("Retry-After", "15")], "")))
            .unwrap_err()
            .to_string();
        assert!(error.contains("拒否") && !error.contains("制限"));
        assert!(window.until.is_some());
    }

    #[test]
    fn secondary_limit_handles_http_date_and_invalid_headers() {
        let mut window = Window::default();
        let start = Instant::now();
        let error = window
            .query(|| {
                Ok(response(
                    403,
                    &[
                        ("Retry-After", "Sun, 06 Nov 1994 08:51:37 GMT"),
                        ("X-RateLimit-Remaining", "30"),
                        ("X-RateLimit-Reset", "784112077"),
                    ],
                    r#"{"message":"You have exceeded a secondary rate limit. 192.0.2.5"}"#,
                ))
            })
            .unwrap_err()
            .to_string();
        assert!(error.contains("制限") && !error.contains("192.0.2.5"));
        let wait = Duration::from_secs(120);
        assert!((start + wait..=Instant::now() + wait).contains(&window.until.unwrap()));
        let mut window = Window::default();
        for delay in [60, 120] {
            window.until = None;
            let start = Instant::now();
            assert!(
                window
                    .query(|| Ok(response(429, &[("Retry-After", "??")], "")))
                    .unwrap_err()
                    .to_string()
                    .contains("HTTP 429")
            );
            assert!(window.until.unwrap() >= start + Duration::from_secs(delay));
        }
    }

    #[test]
    fn asset_rejection_is_distinct_and_not_an_immediate_retry() {
        for code in [403, 429] {
            let error = check_asset(response(code, &[], "")).unwrap_err();
            assert!(error.to_string().contains("配布先"));
            assert!(error.to_string().contains(&format!("HTTP {code}")));
            assert!(!error.is::<ureq::Error>());
        }
        let error = check_asset(response(503, &[("Retry-After", "720")], "")).unwrap_err();
        assert!(error.to_string().contains("720秒"));
        let error = check_asset(response(503, &[], "")).unwrap_err();
        assert!(super::super::retryable(error.downcast_ref().unwrap()));
    }
}
