import assert from 'node:assert/strict';
import {test} from 'node:test';
import {eventDay,eventDayGroups,eventDetailTiming,eventListMoment,eventFromPrevious,eventJst,eventRuleLines,eventSourceIncomplete,eventVersion,eventViewParams,permittedEventLink,readEventView,readSchedule,selectEventPage} from '../src/features/events/model.js';

const date='2026-12-15T02:00:00Z',end='2026-12-17T02:00:00Z';
const entry=(id,state='active',extra={})=>({
  id,kind:'stage',title:'イベント '+id,startsAt:date,endsAt:end,state,occurrence:null,rules:[],related:[],
  ...extra,
});
const payload=(entries,status='ready',extra={})=>({
  schemaVersion:1,region:'jp',status,fetchedAt:date,evaluatedAt:date,sourceUpdatedAt:date,entries,...extra,
});
test('JSTの開始時刻、日付またぎ、版条件と原本の指定なしを区別する',()=>{
  const iso='2026-12-15T16:45:00Z';
  const schedule=readSchedule(payload([entry('case-one','active',{endsAt:iso,sourceId:36029,minVersion:160003,maxVersion:999999,
    occurrence:{startsAt:'2026-12-15T02:00:00Z',endsAt:'2026-12-15T03:00:00Z'},
  })]));
  const [event]=schedule.entries;
  assert.equal(eventJst(event.start),'2026/12/15 11:00');
  assert.equal(eventJst(event.end),'2026/12/16 01:45');
  assert.equal(eventJst(event.occurrence.end),'2026/12/15 12:00');
  assert.equal(event.sourceId,36029);
  assert.equal(eventVersion(event.minVersion),'16.0.3');
  assert.equal(eventVersion(event.maxVersion,true),'原本の指定なし');
  assert.equal(eventVersion(null),'未確認');
});
test('サーバーの開催枠と判定を使い、期間内から開催中と推定しない',()=>{
  const entries=[entry('one','active'),entry('two','inactive'),entry('three','scheduled'),entry('four','ended'),entry('five','unknown')];
  const schedule=readSchedule(payload(entries));
  const current=selectEventPage(schedule.entries,readEventView('?phase=active'));
  assert.equal(current.total,1);
  assert.deepEqual(current.counts,{all:5,active:1,scheduled:1,pending:2,ended:1});
  const pending=selectEventPage(schedule.entries,readEventView('?phase=pending'));
  assert.deepEqual(pending.items.map(event=>event.id),['two','five']);
});
test('年なしの日付・日・曜日・24時のルールを保持し、未知の申告を補わない',()=>{
  const rules=[{
    dateRanges:[{startDate:'01-01',startTime:'00:00',endDate:'02-01',endTime:'11:00'}],
    monthDays:[25,31],weekdays:['Sun','Wed'],timeRanges:[{start:'11:00',end:'24:00'}],
  }];
  const [{rules:[a]}]=readSchedule(payload([entry('valid','inactive',{rules})])).entries;
  assert.deepEqual(eventRuleLines(a),[
    ['月日範囲','01/01 00:00 ～ 02/01 11:00'],['毎月の日付','25日、31日'],['曜日','日曜、水曜'],['時間帯','11:00 ～ 24:00'],
  ]);
  const [{rules:[b]}]=readSchedule(payload([entry('unsafe','unknown',{rules:[{...rules[0],weekdays:['<script>']}]})])).entries;
  assert.deepEqual(eventRuleLines(b),[['周期・実施条件','未確認']]);
});
test('ページの手前で全文の検索と条件を適用し、詳細URLに一覧状態を保持する',()=>{
  const entries=Array.from({length:105},(_,i)=>entry('sample-'+i,'active',{title:'イベント１０ '+i,kind:'gacha'}));
  const view=readEventView('?kind=gacha&phase=active&page=3&q=イベント10&event=sample-104');
  const filtered=selectEventPage(readSchedule(payload(entries)).entries,view);
  assert.equal(filtered.first,101);assert.equal(filtered.last,105);
  assert.equal(filtered.items.at(-1).id,'sample-104');
  assert.deepEqual(readEventView(eventViewParams(view)),view);
  assert.equal(readEventView('?event=%2Fignore&phase=bad&page=0').event,'');
});
test('未取得・前回データと取得済み0件は別。壊れたID、重複、存在しない日付を除外する',()=>{
  const invalid=entry('bad/time'),dupe=entry('good'),invalidDate=entry('wrong','ended',{startsAt:'2026-02-30T00:00:00Z'});
  const before=readSchedule(payload([invalid,dupe,dupe,invalidDate],'stale',{reason:'source_unavailable'}));
  assert.equal(before.rejected,3);assert.equal(before.entries.length,1);assert.equal(before.reason,'source_unavailable');
  const empty=readSchedule(payload([]));
  const unready=readSchedule(payload([dupe],'unavailable',{fetchedAt:null,evaluatedAt:null,refreshing:true,reason:'no_snapshot'}));
  assert.equal(empty.status,'ready');assert.equal(empty.entries.length,0);
  assert.equal(unready.status,'unavailable');assert.equal(unready.entries.length,0);assert.equal(unready.refreshing,true);
  assert.throws(()=>readSchedule(payload([],'ready',{region:'en'})),/データ形式/);
});

test('関連先は通常HTTP・macOSの専用スキームとも既存画面に限定する',()=>{
  const route='/pages/stage-detail/?map=SR029&stage=all';
  for(const base of ['http://127.0.0.1:8049/pages/events/','http://kbcs.localhost/pages/events/','kbcs://localhost/pages/events/']){
    assert.equal(permittedEventLink(route,base),route);
    assert.equal(permittedEventLink('/pages/gacha/?kind=R&id=1043',base),'/pages/gacha/?kind=R&id=1043');
    assert.equal(permittedEventLink('/pages/settings/',base),null);
    assert.equal(permittedEventLink('https://example.org/pages/gacha/',base),null);
    assert.equal(permittedEventLink('//example.org/pages/gacha/',base),null);
  }
});

test('取得時刻と種別ごとの配信元更新時刻を取り違えない',()=>{
  const schedule=readSchedule(payload([], 'ready',{sourceUpdatedAt:{stage:'2026-12-15T00:00:00Z',gacha:null},labelsComplete:false}));
  assert.equal(eventJst(schedule.fetchedAt),'2026/12/15 11:00');
  assert.equal(eventJst(schedule.sourceUpdatedAt.stage),'2026/12/15 09:00');
  assert.equal(schedule.sourceUpdatedAt.gacha,null);
  assert.equal(schedule.labelsComplete,false);
});

test('未知の関連参照・種別の異常で既知イベントを失わない',()=>{
  const malformed=entry('bad-kind','active',{kind:{toString:null}});
  const known=entry('known','active',{related:[{kind:'unknown',id:{toString:null}}]});
  const schedule=readSchedule(payload([malformed,known]));
  assert.equal(schedule.rejected,1);
  assert.equal(selectEventPage(schedule.entries,readEventView('?q=イベント')).total,1);
});

test('一部の取得失敗と前回値を種別ごとに区別する。ミッションの配信元はステージと同じ',()=>{
  const before=readSchedule(payload([
    entry('latest','active',{kind:'gacha',sourceStatus:'ready'}),
    entry('previous','active',{kind:'item',sourceStatus:'stale'}),
  ],'stale',{categories:{
    gacha:{status:'ready',fetchedAt:date,updatedAt:date},stage:{status:'unavailable'},item:{status:'stale',fetchedAt:date},
    unexpected:{status:'ready'},mission:{status:'ready'},
  }}));
  assert.deepEqual(Object.keys(before.categories),['gacha','stage','item']);
  assert.equal(eventJst(before.categories.gacha.fetchedAt),'2026/12/15 11:00');
  assert.equal(eventSourceIncomplete(before,'gacha'),false);
  assert.equal(eventSourceIncomplete(before,'item'),false);
  assert.equal(eventSourceIncomplete(before,'stage'),true);
  assert.equal(eventSourceIncomplete(before,'mission'),true);
  assert.equal(eventSourceIncomplete(before,''),true);
  const latest=before.entries.find(event=>event.id==='latest'),prior=before.entries.find(event=>event.id==='previous');
  assert.equal(eventFromPrevious(before,latest),false);
  assert.equal(eventFromPrevious(before,prior),true);
  assert.equal(eventFromPrevious({...before,retained:true},latest),true);
});

test('オーバーレイの終了と次枠は検証済みの個別枠を使用。旧APIと範囲外の値を推測しない',()=>{
  const current={startsAt:date,endsAt:'2026-12-15T03:00:00Z'};
  const future={startsAt:'2026-12-16T12:00:00Z',endsAt:'2026-12-16T13:00:00Z'};
  const forms=[
    entry('valid','active',{occurrence:current,nextOccurrence:future,nextOccurrenceStatus:'scheduled'}),
    entry('same','active',{occurrence:current,nextOccurrence:current,nextOccurrenceStatus:'scheduled'}),
    entry('too-long','scheduled',{nextOccurrence:{...future,endsAt:'2026-12-17T03:00:00Z'}}),
    entry('legacy','scheduled'),
    entry('explicit-none','inactive',{nextOccurrenceStatus:'none'}),
    entry('ended','ended'),
  ];
  const list=readSchedule(payload(forms)).entries;
  const find=id=>list.find(event=>event.id===id);
  assert.deepEqual(eventDetailTiming(find('valid')),[
    ['この開催枠の終了',Date.parse(current.endsAt)],['次の開催開始',Date.parse(future.startsAt)],
  ]);
  assert.equal(eventDetailTiming(find('valid'),true)[0][0],'前回データ：この開催枠の終了');
  for(const id of ['same','too-long','legacy'])assert.equal(find(id).nextOccurrence,null);
  assert.equal(find('legacy').nextOccurrenceStatus,'unknown');
  assert.equal(eventDetailTiming(find('explicit-none'))[0][2],'この配信期間内にはありません');
  assert.deepEqual(eventDetailTiming(find('ended')),[['開催終了',Date.parse(end)]]);
});

test('追加の配信値は明示された型を使用し、壊れた数量・割合・方式を表示できる数値にしない',()=>{
  const rows=readSchedule(payload([
    entry('g','active',{kind:'gacha',detail:{kind:'gacha',rates:{rare:6970,legendRare:0,superRare:-1,featured:10001},guaranteed:false,feature:'＋かけら',message:'説明\r\n<em>文字列</em>'}}),
    entry('i','active',{kind:'item',detail:{kind:'item',giftId:828,giftName:'レアチケット',quantity:0,repeat:'daily'}}),
    entry('good','active',{kind:'item',detail:{giftId:202,quantity:1,repeat:'repeat'}}),
    entry('wrong','active',{kind:'mission',detail:{kind:'item',description:'違う種別'}}),
  ])).entries;
  const item=rows.find(e=>e.id==='i').detail,gacha=rows.find(e=>e.id==='g').detail;
  assert.equal(item.quantity,null);assert.equal(item.repeat,null);assert.equal(item.giftId,828);
  assert.equal(rows.find(e=>e.id==='good').detail.quantity,1);
  assert.equal(rows.find(e=>e.id==='wrong').detail,null);
  assert.equal(gacha.rates.rare,6970);assert.equal(gacha.rates.legendRare,0);
  assert.equal(gacha.rates.superRare,null);assert.equal(gacha.rates.featured,null);
  assert.equal(gacha.guaranteed,false);assert.equal(gacha.feature,'＋かけら');
  assert.equal(gacha.message,'説明\n<em>文字列</em>');
});

test('日付別カードは日本時間の実枠を使い、配信期間・前回値・未確認を開催時刻と混同しない',()=>{
  const current={startsAt:date,endsAt:'2026-12-15T03:00:00Z'};
  const upcoming={startsAt:'2026-12-15T15:30:00Z',endsAt:'2026-12-15T16:00:00Z'};
  const list=readSchedule(payload([
    entry('now','active',{occurrence:current}),
    entry('inactive','inactive',{nextOccurrence:upcoming,nextOccurrenceStatus:'scheduled'}),
    entry('legacy','inactive'),
    entry('old','active',{occurrence:current,sourceStatus:'stale'}),
  ]));
  const grouped=eventDayGroups(list.entries,list),byId=id=>list.entries.find(e=>e.id===id);
  assert.equal(grouped.length,4);
  assert.equal(eventDay(grouped[0].stamp),'12/15(火)');
  assert.equal(eventDay(Date.parse('2029-12-31T15:00:00Z'),list.evaluatedAt),'2030/1/1(火)');
  assert.equal(eventDay(eventListMoment(byId('inactive')).stamp),'12/16(水)');
  assert.equal(eventListMoment(byId('inactive')).to,Date.parse(upcoming.endsAt));
  assert.equal(eventListMoment(byId('legacy')).stamp,null);
  assert(grouped.some(g=>g.label==='前回データ：開催枠の終了'));
  assert(grouped.some(g=>g.label==='開催枠未確認'));
});
