import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {setImmediate as rendered} from 'node:timers/promises';
import {NativeWebGLRenderer} from '../src/features/motion/native-webgl-renderer.js';

const {cases}=JSON.parse(readFileSync(new URL('../../native/kbcs-core/tests/pose-vectors.json',import.meta.url),'utf8').replace(/^\uFEFF/,''));

// 実際のビューアを読み、姿勢API・DOM・GPUの境界だけを置き換える。
test('停止中の選択と全体表示は現在の向き・描画リストを使う',async t=>{
  const elements=new Map(),noop=()=>{};
  function element(id){
    if(!elements.has(id))elements.set(id,{
      clientWidth:720,clientHeight:640,value:'',checked:false,parentElement:{},classList:{toggle:noop},
      addEventListener(name,handler){this['on'+name]=handler;},
      setAttribute(name,value){this[name]=value;},getAttribute(name){return this[name];},
      getBoundingClientRect:()=>({x:0,y:0}),getContext:()=>({setTransform:noop,clearRect:noop}),
      replaceChildren:noop,focus:noop,setPointerCapture:noop,
    });
    return elements.get(id);
  }
  const el=name=>element('motion-'+name);
  let screen=[];
  t.mock.method(NativeWebGLRenderer.prototype,'beginFrame',()=>{screen=[];});
  t.mock.method(NativeWebGLRenderer.prototype,'drawPackets',(_image,packets)=>screen.push(...packets));
  const gl=new Proxy({getShaderParameter:()=>true,getProgramParameter:()=>true},{get:(target,key)=>target[key]??noop});
  el('canvas').getContext=()=>gl;
  const globals={
    devicePixelRatio:1,location:{search:'?id=42'},history:{replaceState:noop},
    document:{querySelector:()=>({dataset:{motionKind:'unit'}}),querySelectorAll:()=>[],getElementById:element},
    Image:class{naturalWidth=1024;naturalHeight=1024;async decode(){}},
    ResizeObserver:class{observe(){}},requestAnimationFrame:noop,
    async fetch(url,options){
      const data=options?JSON.parse(options.body):Object.fromEntries(new URL(url,'https://local.test').searchParams);
      const sample=cases.find(row=>row.stem===(Number(data.id)===42?'042_s':'000_f'));
      let value;
      if(url.startsWith('/api/motion-choices'))value={entries:[]};
      else if(url==='/api/motion-timeline')value={frames:[]};
      else if(url==='/api/motion-pose'){
        const pose=sample.vectors.find(row=>row.frame===0&&!row.loop&&row.facing===data.facing);
        value={frames:Object.fromEntries(data.frames.map(frame=>[frame,pose.packets]))};
      }else value={
        character:{name:sample.stem},files:Object.entries(sample.input).map(([path,text])=>({path,text,size:text.length})),
        body:{key:'body',stem:sample.stem,image:'body.png',model:'model',cut:'cut',animations:[{key:'02',path:'animation'}]},
      };
      return {ok:true,json:async()=>value};
    }
  };
  for(const [name,value] of Object.entries(globals)){
    const old=Object.getOwnPropertyDescriptor(globalThis,name);
    t.after(()=>old?Object.defineProperty(globalThis,name,old):delete globalThis[name]);
    Object.defineProperty(globalThis,name,{configurable:true,value});
  }
  await import('../src/features/motion/viewer.js');
  await rendered();
  assert.equal(screen.length,70);
  assert.ok(screen.some(packet=>packet.partIndex===58));
  const details=el('part-detail');
  const before=details.innerHTML;
  const point={button:0,pointerId:1,clientX:719,clientY:639};
  el('stage').onpointerdown(point);
  el('stage').onpointerup(point);
  assert.equal(details.innerHTML,before,'空白クリックで面積ゼロのパーツ58を選択しない');

  el('character').value='0';
  el('character').onchange();
  await rendered();
  el('flip').onclick();
  await el('fit').onclick();
  await rendered();
  const xs=screen.flatMap(packet=>packet.positions.filter((_,i)=>i%2===0));
  assert.ok(Math.abs((Math.max(...xs)+Math.min(...xs))/2-360)<1e-6,'反転した姿勢の中心を合わせる');
  assert.ok(Math.min(...xs)>=0&&Math.max(...xs)<=720);
  el('parts').onclick({target:{closest:()=>({dataset:{part:'2'}})}});
  await rendered();
  assert.match(details.innerHTML,/番号<\/th><td>2<\/td>/);
  const inside={...point,clientX:360,clientY:320};
  el('stage').onpointerdown(inside);el('stage').onpointerup(inside);
  await rendered();
  assert.match(details.innerHTML,/番号<\/th><td>1<\/td>/);
  assert.match(details.innerHTML,/描画中/);
  el('parts').onchange({target:{matches:()=>true,dataset:{partVisible:'1'},checked:false}});
  await rendered();
  assert.ok(!screen.some(packet=>packet.partIndex===1));
  assert.match(details.innerHTML,/非描画/);
});
