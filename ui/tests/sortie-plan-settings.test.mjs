import test from 'node:test';
import assert from 'node:assert/strict';
import {readSortiePreferences} from '../sortie-view.js';
import {setBattleCheats,readBattleCheats} from '../battle-cheats.js';
import {mountPlanSetup} from '../battle-plan.js';
import {makeBattlePlan} from '../battle-plan-format.js';

test('出撃準備：保存値の型・範囲が不正な場合に補助を勝手に有効化しない',()=>{
  const read=cheats=>readSortiePreferences({getItem:()=>JSON.stringify({cheats})},{}).cheats;
  for(const value of [-1,32,1.2,'7',true,null,undefined])assert.equal(read(value),0);
  for(const value of [0,1,13,31])assert.equal(read(value),value);
});

test('出撃確認：履歴ではなく自分の補助を使い、照合中・適用後の変更を検出する',async t=>{
  const original=globalThis.document;
  t.after(()=>{if(original===undefined)delete globalThis.document;else globalThis.document=original;});
  // 外部ファイルや実際のDBを使わず、空の生産命令を持つ練習プランで確認する。
  const boxes=['資金','上限'].map((name,i)=>({dataset:{cheat:String(1<<i)},closest:()=>({textContent:name})}));
  const panel=Object.assign(new EventTarget(),{hasChildNodes:()=>true,
    querySelectorAll:selector=>selector.endsWith(':checked')?boxes.filter(box=>box.checked):boxes});
  setBattleCheats(panel,1);
  const snapshot=()=>({schemaVersion:1,version:'test',buildId:'test',stage:{map:'A',name:'テスト',index:0},
    map:{key:'A'},crown:1,formationId:1,formationRevision:1,speed:1,seed:23,cheats:readBattleCheats(panel),
    formation:{schemaVersion:1,format:'kbcs-formation',name:'テスト',slots:Array(10).fill(null)}});
  const plan=makeBattlePlan(snapshot(),{initialSeed:7,events:[],truncated:false,planned:0,processed:0,rejected:0,cheats:2});
  const rows=new Map(),summary={insertRow(){let heading;return {append(value){heading=value;},
    insertCell(){return {set textContent(value){rows.set(heading.textContent,value);}};}};}};
  globalThis.document={createElement:()=>({})};
  const nodes={file:{files:[new File([JSON.stringify(plan)],'test.json')]},status:{classList:{toggle(){}}},
    preview:{replaceChildren(){},querySelectorAll:()=>[summary,{parentElement:{}}],querySelector:()=>({parentElement:{}})}};
  const root={querySelector:selector=>nodes[selector.split('"')[1]]??={}};
  const setup=mountPlanSetup(root,{getSnapshot:snapshot,cheatOptions:panel});
  assert.match(root.innerHTML,/data-plan="mode">通常出撃</);
  await nodes.file.onchange();
  assert.equal(nodes.mode.textContent,'未確認');
  assert.equal(rows.get('記録中の補助'),'上限');
  assert.equal(rows.get('今回の補助'),'資金');
  assert.throws(()=>setup.apply(snapshot()),/確認/);
  const pending=nodes.confirm.onclick();
  setBattleCheats(panel,0);panel.dispatchEvent(new Event('change'));
  await pending;
  assert.equal(rows.get('今回の補助'),'すべてオフ');
  assert.throws(()=>setup.apply(snapshot()),/確認/);
  await nodes.confirm.onclick();
  assert.equal(nodes.mode.textContent,'テスト出撃');
  assert.throws(()=>setup.apply(snapshot(),{phone:true}),/スマホ/);
  assert.equal(setup.apply(snapshot()).seed,7);
  assert.equal(setup.apply(snapshot()).cheats,0);
  assert.deepEqual(setup.apply(snapshot()).battleOrders,[]);
  setBattleCheats(panel,1);
  assert.throws(()=>setup.apply(snapshot()),/補助/);
  await nodes.confirm.onclick();
  setBattleCheats(panel,3);panel.dispatchEvent(new Event('change'));
  assert.equal(nodes.mode.textContent,'未確認');
  assert.throws(()=>setup.apply(snapshot()),/確認/);
  const mobile={};
  const phone=mountPlanSetup(mobile,{isPhone:true});
  assert.equal(mobile.hidden,true);
  assert.deepEqual(phone.apply(snapshot()),snapshot());
});
