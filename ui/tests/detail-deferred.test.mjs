import assert from 'node:assert/strict';
import test from 'node:test';
import {deferActionPreview} from '../src/features/motion/deferred-action-preview.js';
import {loadStageDetailPage} from '../stage-detail-data.js';

const tick=()=>new Promise(resolve=>setImmediate(resolve));

test('解析は初回展開で読み、読込中の開閉と最新の形態を反映して一度だけ取り付ける',async()=>{
  const panel=Object.assign(new EventTarget(),{id:'preview',open:false,append(){}});
  globalThis.location={hash:''};
  globalThis.document={createElement:()=>({setAttribute(){},remove(){}})};
  let ready,loads=0,form=2,mounts=0;
  const calls=[];
  const module={createUnitActionPreview:(target,read,kind)=>{
    assert.equal(target,panel);
    assert.equal(kind,'enemy');
    calls.push(read());
    return {update(){calls.push(read());}};
  }};
  const preview=deferActionPreview(panel,()=>form,{
    kind:'enemy',load:()=>{loads++;return new Promise(resolve=>ready=resolve);},onMount:()=>mounts++,
  });
  const toggle=open=>{panel.open=open;panel.dispatchEvent(new Event('toggle'));};
  preview.update();
  assert.equal(loads,0);
  toggle(true);toggle(false);ready(module);await tick();
  assert.equal(mounts,0);
  toggle(true);toggle(false);toggle(true);
  form=1;preview.update();ready(module);await tick();
  assert.equal(loads,2);
  assert.equal(mounts,1);
  toggle(false);toggle(true);
  form=0;preview.update();
  assert.deepEqual(calls,[1,0]);
  assert.equal(loads,2);
  globalThis.location.hash='#anchor';
  const anchor=Object.assign(new EventTarget(),{id:'anchor',open:false,append(){}});
  deferActionPreview(anchor,()=>0,{load:async()=>({createUnitActionPreview:()=>({})}),onMount:()=>mounts++});
  await tick();
  assert.equal(anchor.open,true);
  assert.equal(mounts,2);
});

test('敵一覧が未完了でもマップ依存の索引・味方・出現パターンを先行取得する',async()=>{
  const source='variant.csv';
  const map={key:'N001',conditions:[{code:1}]};
  const detail={maps:[map],stages:[{id:'1001-0',index:0,map:map.key,variants:[{source}]}],
    navigation:{},rewards:{1:{unit:1}},buildId:'test',revision:'1'};
  const calls=[];
  let resolveEnemy;
  const enemies=new Promise(resolve=>resolveEnemy=resolve);
  globalThis.fetch=async path=>{
    calls.push(path);
    return {ok:true,json:()=>path==='/api/enemies'?enemies:
      path.startsWith('/api/stage-variant?')?{patternSource:source}:detail};
  };
  const page=loadStageDetailPage(new URLSearchParams({map:map.key,stage:0,pattern:source}),
    async()=>{calls.push('index');return detail;},async()=>{calls.push('units');return {units:[{id:1}]};});
  await tick();
  assert.deepEqual(calls,['/api/stages?map=N001','/api/enemies','index','units','/api/stage-variant?map=N001&stage=0&source=variant.csv']);
  resolveEnemy({schemaVersion:1,enemies:[{id:0}]});
  const result=await page;
  assert.equal(result.stages[0].patternSource,source);
  assert.equal(result.enemies.enemies[0].id,0);
  assert.equal(result.units.units[0].id,1);
});
