import assert from 'node:assert/strict';
import test from 'node:test';
import {deferActionPreview,deferDetailSource} from '../src/features/motion/deferred-action-preview.js';
import {createUnitActionPreview} from '../src/features/motion/unit-action-preview.js';
import {loadStageDetailPage,loadStageRouteCatalog} from '../stage-detail-data.js';

const tick=()=>new Promise(resolve=>setImmediate(resolve));

test('出典は開閉を連打しても一回だけ読み、失敗後は再試行できる',async t=>{
  const panel=Object.assign(new EventTarget(),{id:'enemy-source-panel',open:false});
  const body={dataset:{},setAttribute(key,value){this[key]=value;},removeAttribute(key){delete this[key];}},metadata={};
  const toggle=open=>{panel.open=open;panel.dispatchEvent(new Event('toggle'));};
  const calls=[];
  let complete;
  globalThis.location={hash:''};
  t.mock.method(globalThis,'fetch',path=>{calls.push(path);return new Promise(resolve=>complete=resolve);});
  deferDetailSource(panel,body,metadata,'/api/source?kind=enemy&id=1');
  assert.equal(calls.length,0);
  toggle(true);toggle(false);toggle(true);
  assert.deepEqual(calls,['/api/source?kind=enemy&id=1']);
  assert.equal(body['aria-busy'],'true');
  complete(Response.json({error:'取得失敗'},{status:500}));await tick();
  assert.match(body.textContent,/再試行/);
  assert.equal(body['aria-busy'],undefined);
  toggle(false);toggle(true);
  complete(Response.json({metadata:{version:'1'},original:'test',sha256:'hash',text:'<b>text</b>'}));await tick();
  toggle(false);toggle(true);
  assert.equal(body.textContent,'<b>text</b>');
  assert.equal(metadata.textContent,'1 / test / SHA-256 hash');
  assert.equal(calls.length,2);
});

test('解析条件の切替から再計算開始までに届いた旧応答は表示しない',async t=>{
  const controls=new Map();
  const control=()=>Object.assign(new EventTarget(),{append(){},replaceChildren(){},setAttribute(){},dataset:{}});
  const button=control();button.dataset.actionMode='loop';
  const layers=['background','sense','ranges','hit','secondary','damage','hurt'].map(actionLayer=>
    Object.assign(control(),{dataset:{actionLayer},checked:false}));
  const panel=Object.assign(control(),{open:true,insertAdjacentHTML(){},
    querySelectorAll:key=>key==='[data-action-layer]'?layers:key==='[data-action-mode]'?[button]:[],
    querySelector(key){if(!controls.has(key))controls.set(key,control());return controls.get(key);},
  });
  const globals={document:{createElement:control},Image:class{async decode(){}},ResizeObserver:class{observe(){}},
    requestAnimationFrame:()=>1,cancelAnimationFrame(){}};
  for(const [name,value] of Object.entries(globals)){
    const previous=globalThis[name];
    globalThis[name]=value;
    t.after(()=>{if(previous===undefined)delete globalThis[name];else globalThis[name]=previous;});
  }
  t.mock.method(globalThis,'fetch',async (path,options)=>{
    if(path==='/api/stages')return Response.json({schemaVersion:2,maps:[{}],stages:[{}]});
    if(path==='/api/motion-pose'){
      const {frames}=JSON.parse(options.body);
      return new Response(new Int32Array([0x31504d4b,frames.length,...frames.flatMap(frame=>[frame,0])]));
    }
    return Response.json({body:{key:'body',image:'test',model:'m',cut:'c',animations:[]},files:[
      {path:'m',text:'[mamodel]\n0\n1\n-1,0,0,0,0,0,0,0,100,100,0,255,0'},
      {path:'c',text:'[imgcut]\n0\ntest\n0'},
    ]});
  });
  let key=0,fail;
  const read=()=>({key,id:1,form:{name:String(key),index:0},abilities:[],
    attack:()=>key===1?new Promise((_,reject)=>fail=reject):
      {geometry:{ranges:[],hitCount:0},damage:[],distributionBands:[],position:{}}});
  const preview=createUnitActionPreview(panel,read);
  const status=panel.querySelector('[data-action-status]');
  await tick();
  assert.equal(status.hidden,true,status.textContent);
  key=1;preview.update();button.dispatchEvent(new Event('click'));
  key=2;preview.update();fail(Error('旧条件'));await tick();
  assert.match(status.textContent,/更新中|更新して/);
  button.dispatchEvent(new Event('click'));await tick();
  assert.equal(status.hidden,true);
  assert.equal(panel.querySelector('[data-action-name]').textContent,'2');
  panel.open=false;panel.dispatchEvent(new Event('toggle'));
});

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
  resolveEnemy({schemaVersion:1,enemies:[{id:0}],buildId:'test',revision:'1'});
  const result=await page;
  assert.equal(result.stages[0].patternSource,source);
  assert.equal(result.enemies.enemies[0].id,0);
  assert.equal(result.units.units[0].id,1);
  const stale={...detail,revision:'2'};
  await assert.rejects(loadStageRouteCatalog(new URLSearchParams('id=1001-0'),async()=>stale),/DBが更新/);
  await assert.rejects(loadStageDetailPage(new URLSearchParams({map:map.key}),async()=>detail,
    async()=>({units:[],buildId:'other',revision:'1'})),/DBが更新/);
  globalThis.fetch=async()=>({ok:true,json:async()=>stale});
  await assert.rejects(loadStageDetailPage(new URLSearchParams({map:map.key}),async()=>stale,
    async()=>({units:[]})),/DBが更新/);
});
