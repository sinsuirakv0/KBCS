//! KBC Web's published JP event data; independent of the simulator asset DB.
mod source;

use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
pub use source::Events;
use std::collections::{BTreeMap, BTreeSet};
use time::{Date, Month, OffsetDateTime, UtcOffset};

const JST: UtcOffset = match UtcOffset::from_hms(9, 0, 0) {
    Ok(offset) => offset,
    Err(_) => panic!("invalid JST offset"),
};
const WEEKDAYS: [&str; 7] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SCHEMA: u32 = 1;
const DETAIL_REVISION: u8 = 1;
const MAX_DETAIL_TEXT: usize = 800;
const FRESH: i64 = 15 * 60;
const FEEDS: [&str; 3] = ["gacha", "stage", "item"];
fn feed(kind: &str) -> &str {
    if kind == "mission" { "stage" } else { kind }
}
const MAX_ENTRIES: usize = 8_192;
const MAX_TEXT: usize = 200;

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq, Eq, PartialOrd, Ord)]
struct Span {
    start: i64,
    end: i64,
}

impl Span {
    fn view(&self) -> Value {
        json!({"startsAt": iso(self.start), "endsAt": iso(self.end)})
    }

    fn contains(&self, now: i64) -> bool {
        self.start <= now && now < self.end
    }

    fn intersection(&self, other: &Self) -> Option<Self> {
        let span = Self {
            start: self.start.max(other.start),
            end: self.end.min(other.end),
        };
        (span.start < span.end).then_some(span)
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Clock {
    start: u16,
    end: u16,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Edge {
    month: u8,
    day: u8,
    minute: u16,
}
impl Edge {
    fn view(&self) -> (String, String) {
        (
            format!("{:02}-{:02}", self.month, self.day),
            clock(self.minute),
        )
    }

    fn at_year(&self, year: i32) -> Option<i64> {
        Some(at(date(year, self.month, self.day).ok()?, self.minute))
    }

    fn ordinal(&self) -> (u8, u8, u16) {
        (self.month, self.day, self.minute)
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Annual {
    start: Edge,
    end: Edge,
}
impl Annual {
    fn view(&self) -> Value {
        let (start_date, start_time) = self.start.view();
        let (end_date, end_time) = self.end.view();
        json!({"startDate":start_date,"startTime":start_time,"endDate":end_date,"endTime":end_time})
    }

    fn at_year(&self, year: i32) -> Option<Span> {
        let end_year = year + i32::from(self.end.ordinal() <= self.start.ordinal());
        let span = Span {
            start: self.start.at_year(year)?,
            end: self.end.at_year(end_year)?,
        };
        (span.start < span.end).then_some(span)
    }
}

#[derive(Clone, Debug, Serialize, Deserialize, Default)]
struct Rule {
    annual: Vec<Annual>,
    month_days: Vec<u8>,
    weekdays: Vec<u8>,
    clocks: Vec<Clock>,
}
impl Rule {
    fn view(&self) -> Value {
        json!({
            "dateRanges":self.annual.iter().map(Annual::view).collect::<Vec<_>>(),
            "monthDays":self.month_days,
            "weekdays":self.weekdays.iter().map(|i| WEEKDAYS[usize::from(*i)]).collect::<Vec<_>>(),
            "timeRanges":self.clocks.iter().map(|range| json!({"start":clock(range.start),"end":clock(range.end)})).collect::<Vec<_>>()
        })
    }

    fn next(&self, not_before: i64, outer: &Span) -> Option<Span> {
        let first = not_before.max(outer.start);
        if first >= outer.end {
            return None;
        }
        let first_day = OffsetDateTime::from_unix_timestamp(first)
            .ok()?
            .to_offset(JST)
            .date();
        let windows = if self.annual.is_empty() {
            zero_or_one(outer.clone())
        } else {
            // Input years are 2000..=2099; eight further years cover even leap-day rules.
            self.annual
                .iter()
                .flat_map(|range| {
                    ((first_day.year() - 1)..=(first_day.year() + 8))
                        .filter_map(|year| range.at_year(year))
                })
                .filter_map(|span| span.intersection(outer))
                .filter(|span| span.end > first)
                .collect()
        };
        windows
            .iter()
            .filter_map(|window| self.next_in_window(first, window))
            .min()
    }

    fn next_in_window(&self, not_before: i64, window: &Span) -> Option<Span> {
        if self.month_days.is_empty() && self.weekdays.is_empty() && self.clocks.is_empty() {
            return (window.start >= not_before).then(|| window.clone());
        }
        let first = not_before.max(window.start);
        let mut day = OffsetDateTime::from_unix_timestamp(first)
            .ok()?
            .to_offset(JST)
            .date();
        // 64 days cover the largest interval between two valid monthly dates,
        // e.g. Jan 31 to Mar 31; the parser rejects mixed date families.
        for _ in 0..64 {
            let midnight = at(day, 0);
            if midnight >= window.end {
                break;
            }
            if (self.month_days.is_empty() || self.month_days.contains(&day.day()))
                && (self.weekdays.is_empty()
                    || self
                        .weekdays
                        .contains(&day.weekday().number_days_from_monday()))
            {
                let best = if self.clocks.is_empty() {
                    Span {
                        start: midnight,
                        end: at(day, 1440),
                    }
                    .intersection(window)
                    .filter(|s| s.start >= not_before)
                } else {
                    self.clocks
                        .iter()
                        .filter_map(|slot| {
                            Span {
                                start: at(day, slot.start),
                                end: at(day, slot.end),
                            }
                            .intersection(window)
                            .filter(|s| s.start >= not_before)
                        })
                        .min()
                };
                if best.is_some() {
                    return best;
                }
            }
            day = day.next_day()?;
        }
        None
    }

    fn occurrence(&self, now: i64, today: Date, outer: &Span) -> Option<Span> {
        let windows = if self.annual.is_empty() {
            zero_or_one(outer.clone())
        } else {
            self.annual
                .iter()
                .flat_map(|range| {
                    [today.year() - 1, today.year()]
                        .into_iter()
                        .filter_map(|year| range.at_year(year))
                })
                .filter_map(|range| range.intersection(outer))
                .filter(|span| span.contains(now))
                .collect()
        };
        if self.month_days.is_empty() && self.weekdays.is_empty() && self.clocks.is_empty() {
            return windows.into_iter().find(|span| span.contains(now));
        }
        if !(self.month_days.is_empty() || self.month_days.contains(&today.day()))
            || !(self.weekdays.is_empty()
                || self
                    .weekdays
                    .contains(&today.weekday().number_days_from_monday()))
        {
            return None;
        }
        let day = if self.clocks.is_empty() {
            zero_or_one(Span {
                start: at(today, 0),
                end: at(today, 1440),
            })
        } else {
            self.clocks
                .iter()
                .map(|slot| Span {
                    start: at(today, slot.start),
                    end: at(today, slot.end),
                })
                .collect()
        };
        windows
            .iter()
            .flat_map(|window| day.iter().filter_map(move |slot| slot.intersection(window)))
            .find(|span| span.contains(now))
    }
}
fn zero_or_one<T>(item: T) -> Vec<T> {
    vec![item]
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Related {
    kind: String,
    id: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    source_id: Option<i32>,
    #[serde(skip_serializing_if = "Option::is_none")]
    gacha_type: Option<u8>,
    #[serde(skip_serializing_if = "Option::is_none")]
    code: Option<String>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct GachaRates {
    normal: u16,
    rare: u16,
    #[serde(rename = "superRare")]
    super_rare: u16,
    #[serde(rename = "uberRare")]
    uber_rare: u16,
    #[serde(rename = "legendRare")]
    legend_rare: u16,
    featured: u16,
}
impl GachaRates {
    fn valid(&self) -> bool {
        self.featured <= 10000
            && [
                self.normal,
                self.rare,
                self.super_rare,
                self.uber_rare,
                self.legend_rare,
            ]
            .map(u32::from)
            .iter()
            .sum::<u32>()
                == 10000
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(
    tag = "kind",
    rename_all = "camelCase",
    rename_all_fields = "camelCase"
)]
enum Detail {
    Gacha {
        rates: Option<GachaRates>,
        guaranteed: Option<bool>,
        feature: Option<String>,
        message: Option<String>,
    },
    Item {
        gift_id: i32,
        gift_name: Option<String>,
        quantity: Option<u32>,
        repeat: Option<String>,
        message: Option<String>,
        description: Option<String>,
    },
    Mission {
        description: Option<String>,
        message: Option<String>,
    },
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Entry {
    id: String,
    kind: String,
    title: String,
    source_id: i32,
    min_version: u32,
    max_version: u32,
    span: Span,
    rules: Vec<Rule>,
    timing_known: bool,
    related: Vec<Related>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    detail: Option<Detail>,
}

impl Entry {
    fn view(&self, now: i64, today: Date) -> Value {
        let (state, occurrence) = if now >= self.span.end {
            ("ended", None)
        } else if now < self.span.start {
            ("scheduled", None)
        } else if !self.timing_known {
            ("unknown", None)
        } else if self.rules.is_empty() {
            ("active", Some(self.span.clone()))
        } else if let Some(occurrence) = self
            .rules
            .iter()
            .filter_map(|rule| rule.occurrence(now, today, &self.span))
            .min()
        {
            ("active", Some(occurrence))
        } else {
            ("inactive", None)
        };
        let since = occurrence.as_ref().map_or(now, |slot| slot.end);
        let next = if !self.timing_known || since >= self.span.end {
            None
        } else if self.rules.is_empty() {
            (self.span.start >= since).then(|| self.span.clone())
        } else {
            self.rules
                .iter()
                .filter_map(|rule| rule.next(since, &self.span))
                .min()
        };
        json!({"id":self.id,"kind":self.kind,"title":self.title,
            "sourceId":self.source_id,"minVersion":self.min_version,"maxVersion":self.max_version,
            "startsAt":iso(self.span.start),"endsAt":iso(self.span.end),"state":state,
            "occurrence":occurrence.map(|slot| slot.view()),
            "nextOccurrenceStatus":if next.is_some() {"scheduled"} else if self.timing_known {"none"} else {"unknown"},
            "nextOccurrence":next.map(|slot| slot.view()),"detail":self.detail,
            "rules":self.rules.iter().map(Rule::view).collect::<Vec<_>>(),"related":self.related})
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct FeedState {
    revision: String,
    fetched_at: i64,
    updated_at: i64,
    labels_complete: bool,
    #[serde(default)]
    detail_revision: u8,
    failed: bool,
}
impl FeedState {
    fn includes_details(&self) -> bool {
        self.detail_revision == DETAIL_REVISION
    }

    fn status(&self, now: i64, failed: bool) -> &'static str {
        if failed || self.failed || self.fetched_at > now || now - self.fetched_at >= FRESH {
            "stale"
        } else {
            "ready"
        }
    }
}

fn category_view(state: Option<&FeedState>, now: i64, failed: bool) -> Value {
    if let Some(state) = state {
        json!({"status":state.status(now,failed),"fetchedAt":iso(state.fetched_at),
            "updatedAt":iso(state.updated_at),"sourceRevision":state.revision,"labelsComplete":state.labels_complete})
    } else {
        json!({"status":"unavailable","fetchedAt":null,"updatedAt":null,"sourceRevision":null,"labelsComplete":false})
    }
}

#[derive(Clone, Debug, Serialize, Deserialize)]
struct Snapshot {
    schema: u32,
    region: String,
    revision: String,
    fetched_at: i64,
    updated_at: BTreeMap<String, i64>,
    labels_complete: bool,
    #[serde(default)]
    categories: BTreeMap<String, FeedState>,
    entries: Vec<Entry>,
}
impl Snapshot {
    fn validate(&self) -> Result<()> {
        ensure!(
            self.schema == SCHEMA && self.region == "jp" && revision_ok(&self.revision),
            "イベントデータの地域または版が不正です"
        );
        ensure!(
            OffsetDateTime::from_unix_timestamp(self.fetched_at).is_ok()
                && !self.categories.is_empty()
                && self.categories.len() <= FEEDS.len()
                && self
                    .categories
                    .iter()
                    .all(|(key, category)| FEEDS.contains(&key.as_str())
                        && self.updated_at.get(key) == Some(&category.updated_at)
                        && revision_ok(&category.revision)
                        && OffsetDateTime::from_unix_timestamp(category.updated_at).is_ok()
                        && OffsetDateTime::from_unix_timestamp(category.fetched_at).is_ok()),
            "イベントデータの取得時刻が不正です"
        );
        ensure!(
            !self.entries.is_empty() && self.entries.len() <= MAX_ENTRIES,
            "イベント件数が不正です"
        );
        for entry in &self.entries {
            ensure!(
                entry.id.len() <= 48
                    && entry
                        .id
                        .bytes()
                        .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'-')
                    && matches!(entry.kind.as_str(), "gacha" | "stage" | "mission" | "item")
                    && self.categories.contains_key(feed(&entry.kind))
                    && !entry.title.is_empty()
                    && entry.title.chars().count() <= MAX_TEXT
                    && entry.min_version <= entry.max_version
                    && entry.max_version <= 999_999
                    && entry.span.start < entry.span.end
                    && OffsetDateTime::from_unix_timestamp(entry.span.start).is_ok()
                    && OffsetDateTime::from_unix_timestamp(entry.span.end).is_ok()
                    && entry.rules.len() <= 64
                    && entry.related.len() <= 4,
                "イベント項目が不正です"
            );
            for rule in &entry.rules {
                ensure!(
                    rule.month_days.iter().all(|n| (1..=31).contains(n))
                        && rule.weekdays.iter().all(|w| *w < 7)
                        && rule.clocks.iter().all(|c| c.start < c.end && c.end <= 1440)
                        && rule.annual.iter().all(|a| [&a.start, &a.end]
                            .iter()
                            .all(|e| e.minute <= 1440 && date(2000, e.month, e.day).is_ok())),
                    "イベント繰り返しが不正です"
                );
            }
        }
        Ok(())
    }

    fn view(&self, now: i64, _status: &str, refreshing: bool, reason: Option<&str>) -> Value {
        let failed = reason == Some("source_unavailable");
        let today = OffsetDateTime::from_unix_timestamp(now)
            .expect("host clock")
            .to_offset(JST)
            .date();
        let categories = BTreeMap::from_iter(
            FEEDS
                .into_iter()
                .map(|kind| (kind, category_view(self.categories.get(kind), now, failed))),
        );
        let ready = categories.values().all(|state| state["status"] == "ready");
        let partial = self.categories.len() != FEEDS.len()
            || self.categories.values().any(|category| category.failed);
        let revision = (self.categories.len() == FEEDS.len()
            && self
                .categories
                .values()
                .all(|meta| meta.revision == self.revision))
        .then_some(&self.revision);
        let reason = reason.or({
            if partial {
                Some("partial_source_unavailable")
            } else if !ready {
                Some("expired")
            } else {
                None
            }
        });
        json!({"schemaVersion":SCHEMA,"region":self.region,"status":if ready{"ready"}else{"stale"},"refreshing":refreshing,"reason":reason,
            "evaluatedAt":iso(now),"fetchedAt":iso(self.fetched_at),"sourceRevision":revision,
            "labelsComplete":self.labels_complete,"categories":categories,
            "sourceUpdatedAt":self.updated_at.iter().map(|(key,value)|(key,iso(*value))).collect::<BTreeMap<_,_>>(),
            "entries":self.entries.iter().map(|event| {
                let mut view=event.view(now,today);
                view["sourceStatus"]=categories[feed(&event.kind)]["status"].clone();
                view
            }).collect::<Vec<_>>()})
    }
}

fn revision_ok(value: &str) -> bool {
    value.len() == 40
        && value
            .bytes()
            .all(|c| c.is_ascii_digit() || (b'a'..=b'f').contains(&c))
}
fn date(year: i32, month: u8, day: u8) -> Result<Date> {
    Ok(Date::from_calendar_date(
        year,
        Month::try_from(month)?,
        day,
    )?)
}
fn at(day: Date, minute: u16) -> i64 {
    day.midnight().assume_offset(JST).unix_timestamp() + i64::from(minute) * 60
}
fn clock(minute: u16) -> String {
    format!("{:02}:{:02}", minute / 60, minute % 60)
}
fn iso(seconds: i64) -> String {
    let x = OffsetDateTime::from_unix_timestamp(seconds).expect("validated event time");
    format!(
        "{:04}-{:02}-{:02}T{:02}:{:02}:{:02}Z",
        x.year(),
        u8::from(x.month()),
        x.day(),
        x.hour(),
        x.minute(),
        x.second()
    )
}
fn number(value: &str, max_len: usize) -> Result<u32> {
    ensure!(
        !value.is_empty() && value.len() <= max_len && value.bytes().all(|c| c.is_ascii_digit()),
        "数字が不正です"
    );
    Ok(value.parse()?)
}
fn minute(value: &str) -> Result<u16> {
    let n = number(value, 4)?;
    ensure!(n == 2400 || n < 2400 && n % 100 < 60, "時刻が不正です");
    Ok((n / 100 * 60 + n % 100) as u16)
}
fn annual_edge(value: &str) -> Result<Edge> {
    let mut parts = value.split_ascii_whitespace();
    let md = number(parts.next().context("月日がありません")?, 4)?;
    let minute = minute(parts.next().unwrap_or("0"))?;
    ensure!(parts.next().is_none(), "日時が不正です");
    let (m, d) = ((md / 100) as u8, (md % 100) as u8);
    date(2000, m, d)?;
    Ok(Edge {
        month: m,
        day: d,
        minute,
    })
}
fn timestamp(day: &str, time: &str) -> Result<i64> {
    ensure!(day.len() == 8, "日付が不正です");
    let raw = number(day, 8)?;
    let year = (raw / 10_000) as i32;
    ensure!((2000..=2099).contains(&year), "イベント年が不正です");
    Ok(at(
        date(year, ((raw / 100) % 100) as u8, (raw % 100) as u8)?,
        minute(time)?,
    ))
}
fn human_timestamp(value: &str) -> Result<i64> {
    let mut parts = value.split_ascii_whitespace();
    let mut ds = parts.next().context("更新日なし")?.split('/');
    let year = 2000 + number(ds.next().context("年なし")?, 2)? as i32;
    let month = number(ds.next().context("月なし")?, 2)? as u8;
    let day = number(ds.next().context("日なし")?, 2)? as u8;
    let mut ts = parts.next().context("更新時刻なし")?.split(':');
    let hour = number(ts.next().context("時なし")?, 2)?;
    let min = number(ts.next().context("分なし")?, 2)?;
    let sec = number(ts.next().context("秒なし")?, 2)?;
    ensure!(
        ds.next().is_none()
            && ts.next().is_none()
            && parts.next().is_none()
            && hour < 24
            && min < 60
            && sec < 60,
        "更新時刻が不正です"
    );
    Ok(at(date(year, month, day)?, (hour * 60 + min) as u16) + i64::from(sec))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Published<T> {
    updated_at: String,
    data: Vec<T>,
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Header {
    start_date: String,
    start_time: String,
    end_date: String,
    end_time: String,
    min_version: String,
    max_version: String,
}
impl Header {
    fn span(&self) -> Result<Span> {
        let span = Span {
            start: timestamp(&self.start_date, &self.start_time)?,
            end: timestamp(&self.end_date, &self.end_time)?,
        };
        ensure!(span.start < span.end, "イベント期間が不正です");
        Ok(span)
    }
}
#[derive(Deserialize)]
struct RawAnnual {
    start: String,
    end: String,
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct RawRule {
    date_ranges: Vec<RawAnnual>,
    month_days: Vec<u8>,
    weekdays: Vec<String>,
    time_ranges: Vec<[String; 2]>,
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Sale {
    header: Header,
    time_blocks: Vec<RawRule>,
    stage_ids: Vec<i32>,
    raw: String,
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Gift {
    event_id: i32,
    gift_type: i32,
    title: String,
    #[serde(default)]
    gift_amount: Option<Value>,
    #[serde(default)]
    repeat_flag: Option<Value>,
    #[serde(default)]
    message: Option<Value>,
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Item {
    header: Header,
    time_blocks: Vec<RawRule>,
    gift: Gift,
    raw: String,
}
#[derive(Deserialize)]
struct Gacha {
    id: i32,
    #[serde(default)]
    rates: Option<Value>,
    #[serde(default)]
    guaranteed: Option<Value>,
    #[serde(default)]
    flags: Option<Value>,
    #[serde(default)]
    message: Option<Value>,
}
#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct GachaHeader {
    #[serde(flatten)]
    fields: Header,
    gacha_type: u8,
}
#[derive(Deserialize)]
struct PublishedGacha {
    header: GachaHeader,
    gachas: Vec<Gacha>,
    raw: String,
}

fn rule(raw: &RawRule) -> Result<Rule> {
    ensure!(
        raw.date_ranges.len() <= 64
            && raw.month_days.len() <= 31
            && raw.weekdays.len() <= 7
            && raw.time_ranges.len() <= 64
            && raw.month_days.iter().all(|d| (1..=31).contains(d)),
        "イベント周期が不正です"
    );
    let has_date = usize::from(!raw.date_ranges.is_empty())
        + usize::from(!raw.month_days.is_empty())
        + usize::from(!raw.weekdays.is_empty());
    ensure!(has_date <= 1, "未対応のイベント日条件が重複しています");
    Ok(Rule {
        annual: raw
            .date_ranges
            .iter()
            .map(|r| {
                Ok(Annual {
                    start: annual_edge(&r.start)?,
                    end: annual_edge(&r.end)?,
                })
            })
            .collect::<Result<_>>()?,
        month_days: raw.month_days.clone(),
        weekdays: raw
            .weekdays
            .iter()
            .map(|w| {
                WEEKDAYS
                    .iter()
                    .position(|d| *d == w)
                    .map(|v| v as u8)
                    .context("曜日が不正です")
            })
            .collect::<Result<_>>()?,
        clocks: raw
            .time_ranges
            .iter()
            .map(|[a, b]| {
                let (start, end) = (minute(a)?, minute(b)?);
                ensure!(start < end, "未対応のイベント時間帯");
                Ok(Clock { start, end })
            })
            .collect::<Result<_>>()?,
    })
}

fn rules(raw: &[RawRule], published: &str) -> (Vec<Rule>, bool) {
    // 公開版のJSONで意味が分かっている条件のみ。未解釈フラグを開催中にしない。
    let raw_settings: Vec<_> = published.split('\t').skip(6).take(2).collect();
    let known = raw_settings.first() == Some(&"0")
        && raw_settings.get(1).and_then(|s| s.parse::<usize>().ok()) == Some(raw.len());
    match raw.iter().map(rule).collect::<Result<Vec<_>>>() {
        Ok(rules) => (rules, known),
        Err(_) => (Vec::new(), false),
    }
}

struct Names {
    complete: bool,
    maps: Vec<(i32, i32, String)>,
    sale: BTreeMap<i32, String>,
    missions: BTreeMap<i32, String>,
    mission_details: BTreeMap<i32, Detail>,
    rare: BTreeMap<i32, String>,
    normal: BTreeMap<i32, String>,
    ticket: BTreeMap<i32, String>,
    items: BTreeMap<i32, String>,
    item_descriptions: BTreeMap<i32, String>,
}
impl Names {
    fn from_files(files: &BTreeMap<&str, Vec<u8>>, category: &str) -> Result<Self> {
        let get = |name| {
            files
                .get(name)
                .with_context(|| format!("イベント設定がありません: {name}"))
        };
        let mut maps = Vec::new();
        if category == "stage" {
            let mut types = csv::Reader::from_reader(get("stage_type.csv")?.as_slice());
            ensure!(
                types.headers()?.iter().eq(["from", "to", "type"]),
                "イベントステージ対応表が不正です"
            );
            for row in types.records() {
                let row = row?;
                let start = number(&row[0], 6)? as i32;
                let end = number(&row[1], 6)? as i32;
                let prefix = row.get(2).context("マップ種別なし")?;
                ensure!(
                    end >= start
                        && end - start <= 999
                        && (1..=3).contains(&prefix.len())
                        && prefix.bytes().all(|c| c.is_ascii_uppercase())
                        && maps.iter().all(|(a, b, _)| start > *b || end < *a),
                    "イベントステージ種別が不正です"
                );
                maps.push((start, end, prefix.into()));
            }
            ensure!(
                !maps.is_empty() && maps.len() <= 100,
                "イベントステージ対応表が不正です"
            );
        }
        let optional = |name| {
            files
                .get(name)
                .and_then(|bytes| load_names(bytes).ok())
                .unwrap_or_default()
        };
        let (sale, missions, rare, normal, ticket, items) = (
            optional("sale_name.csv"),
            optional("Mission_Name.csv"),
            optional("gatya_name.csv"),
            optional("gatya_n_name.csv"),
            optional("gatya_e_name.csv"),
            optional("item_name.csv"),
        );
        let complete = match category {
            "gacha" => [&rare, &normal, &ticket].iter().all(|map| !map.is_empty()),
            "stage" => !sale.is_empty() && !missions.is_empty(),
            "item" => !items.is_empty(),
            _ => false,
        };
        let descriptions = |filename, mode| {
            files
                .get(filename)
                .and_then(|bytes| load_descriptions(bytes, mode).ok())
                .unwrap_or_default()
        };
        let mission_details = descriptions("Mission_Name.csv", true)
            .into_iter()
            .map(|(id, (description, message))| {
                (
                    id,
                    Detail::Mission {
                        description,
                        message,
                    },
                )
            })
            .collect();
        let item_descriptions = descriptions("item_name.csv", false)
            .into_iter()
            .filter_map(|(id, (description, _))| description.map(|v| (id, v)))
            .collect();
        Ok(Self {
            complete,
            maps,
            sale,
            missions,
            mission_details,
            rare,
            normal,
            ticket,
            items,
            item_descriptions,
        })
    }
    fn map_link(&self, id: i32) -> Option<Related> {
        let (start, _, prefix) = self
            .maps
            .iter()
            .find(|(start, end, _)| (*start..=*end).contains(&id))?;
        Some(Related {
            kind: "map".into(),
            id: format!("{prefix}{:03}", id - start),
            source_id: Some(id),
            gacha_type: None,
            code: None,
        })
    }
    fn sale(&self, id: i32) -> (&'static str, String, Option<Related>, Option<Detail>) {
        if matches!(id,8000..=9999|15000..=15999|17000..=17999) {
            let target = if (15000..=15999).contains(&id) {
                id - 15000
            } else {
                id
            };
            return (
                "mission",
                mission_text(&name(&self.missions, target, format!("ミッション {id}"))),
                None,
                self.mission_details.get(&target).cloned(),
            );
        }
        (
            "stage",
            name(&self.sale, id, format!("ステージイベント {id}")),
            self.map_link(id),
            None,
        )
    }
    fn gacha(&self, kind: u8, id: i32) -> (String, Option<Related>) {
        let matched = match kind {
            0 => Some(("N", &self.normal)),
            1 => Some(("R", &self.rare)),
            4 => Some(("E", &self.ticket)),
            _ => None,
        };
        match matched {
            Some((code, names)) => (
                name(names, id, format!("ガチャ {code}{id}")),
                Some(Related {
                    kind: "gacha".into(),
                    id: id.to_string(),
                    source_id: Some(id),
                    gacha_type: Some(kind),
                    code: Some(format!("{code}{id}")),
                }),
            ),
            None => (format!("ガチャ {id}（種別 {kind}）"), None),
        }
    }
}
fn name(names: &BTreeMap<i32, String>, id: i32, fallback: String) -> String {
    names
        .get(&id)
        .filter(|text| !text.is_empty())
        .cloned()
        .unwrap_or(fallback)
}
fn plain(input: &str) -> String {
    // Only display text, never upstream HTML or arbitrary links.
    let line = input.split("<br").next().unwrap_or("").trim();
    let mut inside = false;
    line.chars()
        .filter(|&c| {
            if c == '<' {
                inside = true;
                return false;
            }
            if c == '>' && inside {
                inside = false;
                return false;
            }
            !inside && !c.is_control()
        })
        .take(MAX_TEXT)
        .collect()
}
fn mission_text(text: &str) -> String {
    text.replace("（進行度%d/%d）", "")
        .replace("(進行度%d/%d)", "")
        .replace("%d", "［必要数不明］")
}

fn detail_text(input: &str) -> Option<String> {
    let mut output = String::new();
    let mut rest = input;
    let mut count = 0;
    while !rest.is_empty() && count < MAX_DETAIL_TEXT {
        if let Some(tag) = rest.strip_prefix('<')
            && let Some((body, tail)) = tag.split_once('>')
        {
            if body.eq_ignore_ascii_case("br")
                || body.eq_ignore_ascii_case("br/")
                || body.eq_ignore_ascii_case("br /")
            {
                output.push('\n');
                count += 1;
            }
            rest = tail;
            continue;
        }
        let next = rest.chars().next()?;
        rest = &rest[next.len_utf8()..];
        if !next.is_control() || next == '\n' {
            output.push(next);
            count += 1;
        }
    }
    let text = output.trim();
    (!text.is_empty() && text != "0").then(|| text.to_owned())
}

type Descriptions = BTreeMap<i32, (Option<String>, Option<String>)>;
fn load_descriptions(data: &[u8], mission: bool) -> Result<Descriptions> {
    let mut output = BTreeMap::new();
    let mut rows = csv::ReaderBuilder::new()
        .has_headers(false)
        .flexible(true)
        .from_reader(data.strip_prefix(b"\xef\xbb\xbf").unwrap_or(data));
    for row in rows.records() {
        let row = row?;
        let Some(id) = row.get(0).and_then(|v| v.trim().parse::<i32>().ok()) else {
            continue;
        };
        let (description, message) = if mission {
            let Some(content) = row.get(1) else {
                continue;
            };
            let (body, popup) = content
                .split_once([',', '，'])
                .map_or((content, None), |(a, b)| (a, Some(b)));
            let instructions = body
                .split_once("<br>")
                .and_then(|(_, body)| detail_text(body))
                .map(|body| mission_text(&body));
            (
                instructions,
                popup
                    .or_else(|| row.get(2))
                    .and_then(detail_text)
                    .map(|body| mission_text(&body)),
            )
        } else {
            (row.get(2).and_then(detail_text), None)
        };
        if description.is_some() || message.is_some() {
            output.entry(id).or_insert((description, message));
        }
    }
    Ok(output)
}

fn gacha_detail(unit: &Gacha) -> Detail {
    // These documented labels are exactly the available Web KBC feature mapping.
    let feature = match unit.flags.as_ref().and_then(Value::as_u64) {
        Some(4) => Some("ステップアップ"),
        Some(20600) => Some("＋福引＆かけら"),
        Some(16384) => Some("＋かけら"),
        Some(4216) => Some("＋福引"),
        _ => None,
    };
    Detail::Gacha {
        rates: unit
            .rates
            .as_ref()
            .and_then(|rates| serde_json::from_value::<GachaRates>(rates.clone()).ok())
            .filter(GachaRates::valid),
        guaranteed: unit.guaranteed.as_ref().and_then(Value::as_bool),
        feature: feature.map(str::to_owned),
        message: unit
            .message
            .as_ref()
            .and_then(Value::as_str)
            .and_then(detail_text),
    }
}

fn item_detail(gift: &Gift, names: &Names) -> Detail {
    let repeat = match gift.repeat_flag.as_ref().and_then(Value::as_i64) {
        Some(0) => Some("once"),
        Some(1) => Some("repeat"),
        _ => None,
    };
    // Compound packs and announcement entries do not use this value as item count.
    let quantity = gift
        .gift_amount
        .as_ref()
        .filter(|_| (0..300).contains(&gift.gift_type))
        .and_then(Value::as_u64)
        .filter(|v| (1..=1_000_000_000).contains(v))
        .map(|v| v as u32);
    Detail::Item {
        gift_id: gift.gift_type,
        gift_name: names
            .items
            .get(&gift.gift_type)
            .filter(|v| !v.is_empty())
            .cloned(),
        quantity,
        repeat: repeat.map(str::to_owned),
        message: gift
            .message
            .as_ref()
            .and_then(Value::as_str)
            .and_then(detail_text),
        description: names.item_descriptions.get(&gift.gift_type).cloned(),
    }
}

fn load_names(data: &[u8]) -> Result<BTreeMap<i32, String>> {
    let mut output = BTreeMap::new();
    let mut rows = csv::ReaderBuilder::new()
        .has_headers(false)
        .flexible(true)
        .from_reader(data.strip_prefix(b"\xef\xbb\xbf").unwrap_or(data));
    for row in rows.records() {
        let row = row?;
        let Some(id) = row.get(0).and_then(|v| v.trim().parse::<i32>().ok()) else {
            continue;
        };
        if let Some(text) = row.get(1) {
            output.entry(id).or_insert_with(|| plain(text));
        }
    }
    ensure!(
        !output.is_empty() && output.len() <= 20_000,
        "イベント表示名の件数が不正です"
    );
    Ok(output)
}
struct EntryInput<'a> {
    header: &'a Header,
    rules: &'a [RawRule],
    published: &'a str,
    kind: &'a str,
    source_id: i32,
    title: String,
    related: Option<Related>,
    detail: Option<Detail>,
}
fn make_entry(input: EntryInput<'_>) -> Result<Entry> {
    let EntryInput {
        header,
        rules: raw,
        published,
        kind,
        source_id,
        title,
        related,
        detail,
    } = input;
    let (rules, timing_known) = rules(raw, published);
    // Keep entries stable across row reordering while distinguishing overlaps.
    let identity = crate::source::hash(format!("{kind}:{source_id}:{published}").as_bytes());
    Ok(Entry {
        id: format!("{kind}-{}", &identity[..24]),
        kind: kind.into(),
        title,
        source_id,
        min_version: number(&header.min_version, 6)?,
        max_version: number(&header.max_version, 6)?,
        span: header.span()?,
        rules,
        timing_known,
        related: related.into_iter().collect(),
        detail,
    })
}

fn load_feed(
    files: &BTreeMap<&str, Vec<u8>>,
    category: &str,
    revision: &str,
    now: i64,
) -> Result<(FeedState, Vec<Entry>)> {
    let get = |key| {
        files
            .get(key)
            .with_context(|| format!("イベントデータ不足: {key}"))
    };
    let names = Names::from_files(files, category)?;
    let mut entries = Vec::new();
    let updated_at = match category {
        "gacha" => {
            let gacha: Published<PublishedGacha> = serde_json::from_slice(get("gatya.json")?)?;
            let updated = human_timestamp(&gacha.updated_at)?;
            ensure!(
                (1..=4096).contains(&gacha.data.len()),
                "イベントデータの件数が不正です"
            );
            for row in gacha.data {
                ensure!(row.gachas.len() <= 64, "ガチャの配列上限");
                let gacha_type = row.header.gacha_type;
                for unit in row.gachas {
                    if unit.id < 0 {
                        continue;
                    }
                    let (title, related) = names.gacha(gacha_type, unit.id);
                    entries.push(make_entry(EntryInput {
                        header: &row.header.fields,
                        rules: &[],
                        published: &row.raw,
                        kind: "gacha",
                        source_id: unit.id,
                        title,
                        related,
                        detail: Some(gacha_detail(&unit)),
                    })?);
                }
            }

            updated
        }
        "stage" => {
            let sale: Published<Sale> = serde_json::from_slice(get("sale.json")?)?;
            let updated = human_timestamp(&sale.updated_at)?;
            ensure!(
                (1..=4096).contains(&sale.data.len()),
                "イベントデータの件数が不正です"
            );
            for row in sale.data {
                ensure!(
                    row.stage_ids.len() <= 256 && row.time_blocks.len() <= 64,
                    "ステージ開催データの配列上限"
                );
                for source_id in row.stage_ids {
                    let (kind, title, related, detail) = names.sale(source_id);
                    entries.push(make_entry(EntryInput {
                        header: &row.header,
                        rules: &row.time_blocks,
                        published: &row.raw,
                        kind,
                        source_id,
                        title,
                        related,
                        detail,
                    })?);
                    ensure!(entries.len() <= MAX_ENTRIES, "イベント展開上限");
                }
            }

            updated
        }
        "item" => {
            let item: Published<Item> = serde_json::from_slice(get("item.json")?)?;
            let updated = human_timestamp(&item.updated_at)?;
            ensure!(
                (1..=4096).contains(&item.data.len()),
                "イベントデータの件数が不正です"
            );
            for row in item.data {
                ensure!(row.time_blocks.len() <= 64, "配布データの配列上限");
                let title = plain(&row.gift.title);
                let title = if title.is_empty() {
                    name(
                        &names.items,
                        row.gift.gift_type,
                        format!("配布 {}", row.gift.event_id),
                    )
                } else {
                    title
                };
                entries.push(make_entry(EntryInput {
                    header: &row.header,
                    rules: &row.time_blocks,
                    published: &row.raw,
                    kind: "item",
                    source_id: row.gift.event_id,
                    title,
                    related: None,
                    detail: Some(item_detail(&row.gift, &names)),
                })?);
            }

            updated
        }
        _ => anyhow::bail!("イベント分類が不正です"),
    };
    let mut seen = BTreeSet::new();
    entries.retain(|event| seen.insert(event.id.clone()));
    ensure!(
        !entries.is_empty() && entries.len() <= MAX_ENTRIES,
        "イベント展開件数が不正です"
    );
    Ok((
        FeedState {
            revision: revision.into(),
            fetched_at: now,
            updated_at,
            labels_complete: names.complete,
            detail_revision: DETAIL_REVISION,
            failed: false,
        },
        entries,
    ))
}

fn merge_feeds(
    files: &BTreeMap<&str, Vec<u8>>,
    revision: String,
    checked_at: i64,
    previous: Option<&Snapshot>,
) -> Result<Snapshot> {
    let mut categories: BTreeMap<String, FeedState> = BTreeMap::new();
    let mut entries = Vec::new();
    let mut failures = Vec::new();
    for kind in FEEDS {
        let old = previous.and_then(|p| p.categories.get(kind));
        let keep = || {
            previous
                .into_iter()
                .flat_map(|p| p.entries.iter())
                .filter(|e| feed(&e.kind) == kind)
                .cloned()
        };
        let current = if let Some(old) =
            old.filter(|o| o.revision == revision && o.labels_complete && o.includes_details())
        {
            let mut state = old.clone();
            state.fetched_at = checked_at;
            state.failed = false;
            Ok((state, keep().collect()))
        } else {
            load_feed(files, kind, &revision, checked_at).and_then(|(state, entries)| {
                ensure!(
                    old.is_none_or(|o| state.updated_at >= o.updated_at),
                    "原本更新時刻が古くなっています"
                );
                Ok((state, entries))
            })
        };
        match current {
            Ok((state, new)) => {
                categories.insert(kind.into(), state);
                entries.extend(new);
            }
            Err(error) => {
                failures.push(format!("{kind}: {error:#}"));
                if let Some(old) = old {
                    let mut state = old.clone();
                    state.failed = true;
                    categories.insert(kind.into(), state);
                    entries.extend(keep());
                }
            }
        }
    }
    ensure!(
        failures.len() < FEEDS.len(),
        "イベントの全分類を取得できませんでした: {}",
        failures.join("; ")
    );
    let fetched_at = categories
        .values()
        .map(|meta| meta.fetched_at)
        .max()
        .context("イベント取得時刻がありません")?;
    let updated_at = categories
        .iter()
        .map(|(key, meta)| (key.clone(), meta.updated_at))
        .collect();
    let labels_complete =
        categories.len() == FEEDS.len() && categories.values().all(|meta| meta.labels_complete);
    let result = Snapshot {
        schema: SCHEMA,
        region: "jp".into(),
        revision,
        fetched_at,
        updated_at,
        labels_complete,
        categories,
        entries,
    };
    result.validate()?;
    Ok(result)
}
#[cfg(test)]
fn normalize(
    files: &BTreeMap<&str, Vec<u8>>,
    revision: String,
    fetched_at: i64,
) -> Result<Snapshot> {
    merge_feeds(files, revision, fetched_at, None)
}

#[cfg(test)]
mod tests {
    use super::*;

    pub(super) fn fixtures() -> BTreeMap<&'static str, Vec<u8>> {
        let header = json!({
            "startDate":"20261214","startTime":"1100","endDate":"20261217","endTime":"1100",
            "minVersion":"160003","maxVersion":"999999"
        });
        let raw = "20261214\t1100\t20261217\t1100\t160003\t999999\t0\t0";
        let rule = json!({"dateRanges":[],"monthDays":[],"weekdays":["Tue"],"timeRanges":[["2100","2200"]]});
        let gacha = |id: i32, gacha_type| {
            let mut h = header.clone();
            h["gachaType"] = json!(gacha_type);
            json!({"header":h,"gachas":[{"id":id}],"raw":format!("{raw}\t{gacha_type}\t1\t{id}")})
        };
        let wrapper = |items: Vec<Value>| {
            serde_json::to_vec(&json!({"updatedAt":"26/12/14 15:47:11","data":items})).unwrap()
        };
        BTreeMap::from([
            (
                "gatya.json",
                wrapper(vec![gacha(1043, 1), gacha(23, 2), gacha(1043, 4)]),
            ),
            (
                "sale.json",
                wrapper(vec![
                    json!({"header":header,"timeBlocks":[rule],"stageIds":[36029,15000,50000],
                    "raw":"20261214\t1100\t20261217\t1100\t160003\t999999\t0\t1"}),
                    json!({"header":header,"timeBlocks":[],"stageIds":[39004],"raw":raw}),
                ]),
            ),
            (
                "item.json",
                wrapper(vec![json!({"header":header,"timeBlocks":[],
                "gift":{"eventId":928,"giftType":202,"title":"<b>テスト</b><br>説明","url":"https://example.invalid"},
                "raw":raw})]),
            ),
            (
                "stage_type.csv",
                b"from,to,type\n36000,36999,SR\n39000,39999,PR\n".to_vec(),
            ),
            (
                "sale_name.csv",
                "36029,試練ステージ\n39004,ストーリー\n50000,キャンペーン"
                    .as_bytes()
                    .to_vec(),
            ),
            ("Mission_Name.csv", "0,クエスト<br>説明".as_bytes().to_vec()),
            (
                "gatya_name.csv",
                "1043,ガチャ\n23,別ガチャ".as_bytes().to_vec(),
            ),
            ("gatya_n_name.csv", b"0,Normal".to_vec()),
            ("gatya_e_name.csv", b"1043,Ticket".to_vec()),
            ("item_name.csv", b"202,Gift".to_vec()),
        ])
    }

    #[test]
    fn schedule_boundaries_use_jst_not_host_clock() {
        assert_eq!(
            iso(timestamp("20261217", "1100").unwrap()),
            "2026-12-17T02:00:00Z"
        );
        assert_eq!(
            timestamp("20261216", "2400").unwrap(),
            timestamp("20261217", "0").unwrap()
        );
        assert!(timestamp("20260229", "1100").is_err());
        assert!(timestamp("20261217", "2460").is_err());
        assert!(timestamp("20261301", "1100").is_err());
        let v = timestamp("20261215", "2123").unwrap();
        let snapshot = normalize(&fixtures(), "a".repeat(40), v).unwrap();
        let target = |instant: i64| {
            let event = snapshot
                .entries
                .iter()
                .find(|e| e.source_id == 36029)
                .unwrap();
            let date = OffsetDateTime::from_unix_timestamp(instant)
                .unwrap()
                .to_offset(JST)
                .date();
            event.view(instant, date)
        };
        let active = target(v);
        assert_eq!(active["state"], "active");
        assert_eq!(
            active["occurrence"],
            json!({"startsAt":"2026-12-15T12:00:00Z","endsAt":"2026-12-15T13:00:00Z"})
        );
        assert_eq!(
            active["related"],
            json!([{"kind":"map","id":"SR029","sourceId":36029}])
        );
        assert_eq!(
            target(timestamp("20261215", "2059").unwrap())["state"],
            "inactive"
        );
        assert_eq!(
            target(timestamp("20261215", "2200").unwrap())["state"],
            "inactive"
        );
        assert_eq!(
            target(timestamp("20261216", "2123").unwrap())["state"],
            "inactive"
        );
        assert_eq!(
            target(timestamp("20261217", "1100").unwrap())["state"],
            "ended"
        );
    }

    #[test]
    fn overlay_next_slots_are_real_and_content_is_typed() {
        let mut files = fixtures();
        let mut gacha: Value = serde_json::from_slice(&files["gatya.json"]).unwrap();
        gacha["data"][0]["gachas"][0] = json!({"id":1043,"rates":{"normal":0,"rare":6970,
            "superRare":2500,"uberRare":500,"legendRare":30,"featured":0},
            "guaranteed":true,"flags":16384,"message":"案内<br>2行目"});
        gacha["data"][1]["gachas"][0]["rates"] = json!({"rare":10001});
        files.insert("gatya.json", serde_json::to_vec(&gacha).unwrap());
        let mut item: Value = serde_json::from_slice(&files["item.json"]).unwrap();
        item["data"][0]["gift"]["giftAmount"] = json!(1);
        item["data"][0]["gift"]["repeatFlag"] = json!(4);
        item["data"][0]["gift"]["message"] = json!("説明<br>次の行");
        files.insert("item.json", serde_json::to_vec(&item).unwrap());
        files.insert(
            "item_name.csv",
            "202,Gift,１枚<br>価格：160円".as_bytes().to_vec(),
        );
        files.insert(
            "Mission_Name.csv",
            "0,クエスト%d回<br>説明%d回（進行度%d/%d）,告知"
                .as_bytes()
                .to_vec(),
        );
        let now = timestamp("20261215", "2059").unwrap();
        let snapshot = normalize(&files, "a".repeat(40), now).unwrap();
        let at_time = |instant| {
            snapshot.view(instant, "ready", false, None)["entries"]
                .as_array()
                .unwrap()
                .clone()
        };
        let upcoming = at_time(now);
        let stage = upcoming.iter().find(|e| e["sourceId"] == 36029).unwrap();
        assert_eq!(stage["nextOccurrenceStatus"], "scheduled");
        assert_eq!(
            stage["nextOccurrence"],
            json!({"startsAt":"2026-12-15T12:00:00Z","endsAt":"2026-12-15T13:00:00Z"})
        );
        let active = at_time(timestamp("20261215", "2100").unwrap());
        let stage = active.iter().find(|e| e["sourceId"] == 36029).unwrap();
        assert_eq!(stage["state"], "active");
        assert_eq!(stage["nextOccurrenceStatus"], "none");
        let detail = &upcoming
            .iter()
            .find(|e| e["related"][0]["code"] == "R1043")
            .unwrap()["detail"];
        assert_eq!(detail["rates"]["legendRare"], 30);
        assert_eq!(detail["guaranteed"], true);
        assert_eq!(detail["feature"], "＋かけら");
        assert_eq!(detail["message"], "案内\n2行目");
        assert!(
            upcoming.iter().find(|e| e["sourceId"] == 23).unwrap()["detail"]["rates"].is_null()
        );
        let detail = &upcoming.iter().find(|e| e["kind"] == "item").unwrap()["detail"];
        assert_eq!(detail["giftName"], "Gift");
        assert_eq!(detail["quantity"], 1);
        assert_eq!(detail["description"], "１枚\n価格：160円");
        assert!(detail["repeat"].is_null());
        assert_eq!(detail["message"], "説明\n次の行");
        let mission = upcoming.iter().find(|e| e["sourceId"] == 15000).unwrap();
        assert_eq!(mission["title"], "クエスト［必要数不明］回");
        assert_eq!(mission["detail"]["description"], "説明［必要数不明］回");
        assert_eq!(mission["detail"]["message"], "告知");
        assert!(
            !serde_json::to_string(&upcoming)
                .unwrap()
                .contains("example.invalid")
        );
    }

    #[test]
    fn ongoing_legacy_cache_upgrades_in_place_without_losing_last_good() {
        let now = timestamp("20261215", "2059").unwrap();
        let revision = "a".repeat(40);
        let mut old = normalize(&fixtures(), revision.clone(), now).unwrap();
        for category in old.categories.values_mut() {
            category.detail_revision = 0;
        }
        for v in &mut old.entries {
            v.detail = None;
        }
        // With no source available the loader returns error and Events retains
        // the on-disk last good snapshot. Partial success may persist safe changes.
        assert!(merge_feeds(&BTreeMap::new(), revision.clone(), now + 1, Some(&old)).is_err());
        assert!(old.entries.iter().all(|v| v.detail.is_none()));
        let mut partial_files = fixtures();
        partial_files.remove("item.json");
        let offline = merge_feeds(&partial_files, revision.clone(), now + 1, Some(&old)).unwrap();
        assert_eq!(offline.entries.len(), old.entries.len());
        assert!(offline.categories["item"].failed);
        assert!(!offline.categories["item"].includes_details());
        assert!(
            offline
                .entries
                .iter()
                .filter(|v| v.kind == "item")
                .all(|v| v.detail.is_none())
        );
        let refreshed = merge_feeds(&fixtures(), revision, now + 2, Some(&offline)).unwrap();
        assert_eq!(refreshed.entries.len(), old.entries.len());
        assert!(
            refreshed
                .categories
                .values()
                .all(FeedState::includes_details)
        );
        assert!(refreshed.entries.iter().any(|v| v.detail.is_some()));
    }

    #[test]
    fn next_slot_jumps_months_and_years_without_inventing_dates() {
        let this = timestamp("20260131", "1100").unwrap();
        let window = Span {
            start: timestamp("20260101", "0").unwrap(),
            end: timestamp("20310101", "0").unwrap(),
        };
        let monthly = Rule {
            month_days: vec![31],
            ..Rule::default()
        };
        assert_eq!(
            monthly.next(this, &window).unwrap().start,
            timestamp("20260331", "0").unwrap()
        );
        let annual = Rule {
            annual: vec![Annual {
                start: Edge {
                    month: 2,
                    day: 29,
                    minute: 0,
                },
                end: Edge {
                    month: 3,
                    day: 1,
                    minute: 0,
                },
            }],
            ..Rule::default()
        };
        assert_eq!(
            annual.next(this, &window).unwrap().start,
            timestamp("20280229", "0").unwrap()
        );
    }

    #[test]
    fn annual_and_clip_boundaries_cover_new_year() {
        let rule = rule(&RawRule {
            date_ranges: vec![RawAnnual {
                start: "1215 1100".into(),
                end: "116 1100".into(),
            }],
            month_days: vec![],
            weekdays: vec![],
            time_ranges: vec![],
        })
        .unwrap();
        let now = timestamp("20270105", "1100").unwrap();
        let outer = Span {
            start: timestamp("20261216", "0").unwrap(),
            end: timestamp("20270107", "0").unwrap(),
        };
        let january = date(2027, 1, 5).unwrap();
        assert_eq!(rule.occurrence(now, january, &outer), Some(outer.clone()));
        assert_eq!(
            rule.occurrence(outer.end, date(2027, 1, 7).unwrap(), &outer),
            None
        );
        let slot = rule.view();
        assert_eq!(slot["dateRanges"][0]["startDate"], "12-15");
        assert_eq!(slot["dateRanges"][0]["endDate"], "01-16");
        assert!(
            rule.occurrence(
                timestamp("20270101", "1100").unwrap(),
                date(2027, 1, 1).unwrap(),
                &Span {
                    start: timestamp("20261230", "1100").unwrap(),
                    end: timestamp("20270108", "1100").unwrap()
                }
            )
            .is_some()
        );
    }

    #[test]
    fn gacha_ids_require_the_published_type_and_missions_do_not_link_as_stages() {
        let instant = timestamp("20261215", "2123").unwrap();
        let snapshot = normalize(&fixtures(), "a".repeat(40), instant).unwrap();
        let gacha = snapshot
            .entries
            .iter()
            .filter(|e| e.kind == "gacha")
            .collect::<Vec<_>>();
        assert_eq!(gacha.len(), 3);
        assert_eq!(gacha[0].related[0].code.as_deref(), Some("R1043"));
        assert!(gacha[1].related.is_empty());
        assert_eq!(gacha[2].related[0].code.as_deref(), Some("E1043"));
        let mission = snapshot
            .entries
            .iter()
            .find(|e| e.source_id == 15000)
            .unwrap();
        assert_eq!(mission.kind, "mission");
        assert_eq!(mission.title, "クエスト");
        assert!(mission.related.is_empty());
        assert!(
            snapshot
                .entries
                .iter()
                .find(|e| e.source_id == 50000)
                .unwrap()
                .related
                .is_empty()
        );
        let item = snapshot.entries.iter().find(|e| e.kind == "item").unwrap();
        assert_eq!(item.title, "テスト");
        assert!(
            !snapshot
                .view(instant, "ready", false, None)
                .to_string()
                .contains("example.invalid")
        );
    }

    #[test]
    fn malformed_timing_cannot_become_active() {
        let mut input = fixtures();
        let mut sale: Value = serde_json::from_slice(&input["sale.json"]).unwrap();
        sale["data"][0]["timeBlocks"][0]["monthDays"] = json!([15]);
        input.insert("sale.json", serde_json::to_vec(&sale).unwrap());
        let now = timestamp("20261215", "2123").unwrap();
        let data = normalize(&input, "b".repeat(40), now)
            .unwrap()
            .view(now, "ready", false, None);
        let target = data["entries"]
            .as_array()
            .unwrap()
            .iter()
            .find(|e| e["sourceId"] == 36029)
            .unwrap();
        assert_eq!(target["state"], "unknown");
        assert!(target["occurrence"].is_null());
        let mut empty = fixtures();
        empty.insert(
            "sale.json",
            br#"{"updatedAt":"26/12/14 15:47:11","data":[]}"#.to_vec(),
        );
        let partial = normalize(&empty, "b".repeat(40), now)
            .unwrap()
            .view(now, "ready", false, None);
        assert_eq!(partial["categories"]["stage"]["status"], "unavailable");
        assert_eq!(partial["categories"]["gacha"]["status"], "ready");
    }

    #[test]
    fn feeds_keep_their_own_verification_age_and_last_good_rows() {
        let instant = timestamp("20261215", "2123").unwrap();
        let a = "a".repeat(40);
        let b = "b".repeat(40);
        let mut files = fixtures();
        let mut gacha: Value = serde_json::from_slice(&files["gatya.json"]).unwrap();
        gacha["updatedAt"] = json!("26/12/08 16:19:26");
        gacha["data"][0]["header"]["startDate"] = json!("20180101");
        gacha["data"][0]["header"]["startTime"] = json!("0");
        gacha["data"][0]["header"]["endDate"] = json!("20300101");
        files.insert("gatya.json", serde_json::to_vec(&gacha).unwrap());
        let previous = normalize(&files, a.clone(), instant - 1800).unwrap();
        let same = merge_feeds(&BTreeMap::new(), a, instant, Some(&previous)).unwrap();
        let view = same.view(instant, "ready", false, None);
        assert_eq!(view["categories"]["gacha"]["status"], "ready");
        assert_ne!(
            view["categories"]["gacha"]["updatedAt"],
            view["categories"]["gacha"]["fetchedAt"]
        );
        assert_eq!(view["sourceUpdatedAt"]["gacha"], "2026-12-08T07:19:26Z");
        assert!(view["entries"].as_array().unwrap().iter().any(|e| {
            e["startsAt"]
                .as_str()
                .unwrap_or("")
                .starts_with("2017-12-31")
                && e["kind"] == "gacha"
                && e["state"] == "active"
                && e["sourceStatus"] == "ready"
        }));
        files.remove("gatya.json");
        let from_cold = merge_feeds(&files, b.clone(), instant, None).unwrap();
        let cold = from_cold.view(instant, "ready", false, None);
        assert_eq!(cold["categories"]["gacha"]["status"], "unavailable");
        assert_eq!(cold["categories"]["stage"]["status"], "ready");
        let partially_updated = merge_feeds(&files, b, instant, Some(&previous)).unwrap();
        let next = partially_updated.view(instant, "ready", false, None);
        assert_eq!(next["status"], "stale");
        assert!(next["sourceRevision"].is_null());
        assert_eq!(next["categories"]["gacha"]["status"], "stale");
        assert_eq!(next["categories"]["stage"]["status"], "ready");
        assert_eq!(next["categories"]["item"]["status"], "ready");
        assert_eq!(
            next["categories"]["gacha"]["fetchedAt"],
            iso(instant - 1800)
        );
        assert_eq!(
            next["entries"]
                .as_array()
                .unwrap()
                .iter()
                .find(|e| e["kind"] == "gacha")
                .unwrap()["sourceStatus"],
            "stale"
        );
        assert!(
            next["entries"]
                .as_array()
                .unwrap()
                .iter()
                .any(|e| e["kind"] == "mission" && e["sourceStatus"] == "ready")
        );
    }

    #[test]
    #[ignore = "requires pinned published JP fixtures; no HTTP in test"]
    fn published_jp_assets_are_readable_and_seed_preview() {
        let root = std::env::var("KBCS_EVENT_FIXTURES").expect("fixture directory");
        let sha = std::env::var("KBCS_EVENT_REVISION").expect("verified commit");
        let files = source::fixture_files(std::path::Path::new(&root)).unwrap();
        let playback_time = timestamp("20261215", "2123").unwrap();
        let data_now = OffsetDateTime::now_utc().unix_timestamp();
        let snapshot = normalize(&files, sha, data_now).unwrap();
        let view = snapshot.view(playback_time, "ready", false, None);
        let entries = view["entries"].as_array().unwrap();
        let active = |id: &str| {
            entries.iter().find(|row| {
                row["state"] == "active"
                    && row["related"]
                        .as_array()
                        .unwrap()
                        .iter()
                        .any(|target| target["code"] == id || target["id"] == id)
            })
        };
        assert!(active("R1043").is_some() && active("SR029").is_some());
        assert!(
            entries.iter().any(|e| e["kind"] == "mission")
                && entries.iter().any(|e| e["kind"] == "item")
        );
        if let Some(root) = std::env::var_os("KBCS_EVENT_PREVIEW") {
            source::persist(
                &std::path::Path::new(&root).join("event-schedule/jp-v1.json"),
                &snapshot,
            )
            .unwrap();
        }
        if let Some(root) = std::env::var_os("KBCS_EVENT_PREVIEW_PARTIAL") {
            let mut absent = files.clone();
            absent.remove("gatya.json");
            let partial = merge_feeds(&absent, "b".repeat(40), data_now, Some(&snapshot)).unwrap();
            source::persist(
                &std::path::Path::new(&root).join("event-schedule/jp-v1.json"),
                &partial,
            )
            .unwrap();
        }
        let state_count = |val: &str| entries.iter().filter(|e| e["state"] == val).count();
        println!(
            "Public rows: {} normalized entries; {} active, {} inactive, {} scheduled, {} ended, {} unknown",
            entries.len(),
            state_count("active"),
            state_count("inactive"),
            state_count("scheduled"),
            state_count("ended"),
            state_count("unknown")
        );
    }
}
