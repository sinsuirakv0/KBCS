use serde::Serialize;

// 従来の文字列通知はそのまま利用できる。メッセージがない通知では表示文を変更しない。
pub trait Reporter {
    fn report(&self, message: Option<String>, progress: Option<Progress>);

    fn message(&self, message: String) {
        self.report(Some(message), None);
    }
}

impl<F: Fn(String)> Reporter for F {
    fn report(&self, message: Option<String>, _: Option<Progress>) {
        if let Some(message) = message {
            self(message);
        }
    }
}

#[derive(Clone, Debug, Serialize)]
pub struct Progress {
    phase: &'static str,
    completed: u64,
    total: u64,
    unit: &'static str,
    #[serde(skip_serializing_if = "Option::is_none")]
    name: Option<String>,
}

pub(crate) enum Phase<'a> {
    Download(&'a str),
    Extract(&'a str),
    Source,
    Unit,
}

// 1試行・1工程で閉じる。途中の ? や再試行でも、次の工程へ数値を持ち越さない。
pub(crate) struct Meter<'a, R: Reporter> {
    reporter: &'a R,
    progress: Progress,
}

impl<'a, R: Reporter> Meter<'a, R> {
    pub(crate) fn start(reporter: &'a R, phase: Phase<'_>, total: u64) -> Self {
        let (phase, unit, name) = match phase {
            Phase::Download(name) => ("download", "bytes", Some(name.to_owned())),
            Phase::Extract(name) => ("extract", "files", Some(name.to_owned())),
            Phase::Source => ("source", "files", None),
            Phase::Unit => ("unit", "units", None),
        };
        let meter = Self {
            reporter,
            progress: Progress {
                phase,
                completed: 0,
                total,
                unit,
                name,
            },
        };
        meter.record(0, None);
        meter
    }

    pub(crate) fn record(&self, completed: u64, message: Option<String>) {
        // JavaScriptの安全な整数範囲外や未確定の総数を丸めて表示しない。
        let total = self.progress.total;
        let measured = (total > 0 && total < (1 << 53) && completed <= total).then(|| Progress {
            completed,
            ..self.progress.clone()
        });
        self.reporter.report(message, measured);
    }
}

impl<R: Reporter> Drop for Meter<'_, R> {
    fn drop(&mut self) {
        self.reporter.report(None, None);
    }
}
