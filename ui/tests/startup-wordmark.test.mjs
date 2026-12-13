import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {createStartupWordmark,decodeStartupWordmark} from '../startup-wordmark.js';

const hash=data=>createHash('sha256').update(data).digest('hex');
test('起動原画の8層を展開し、背景に重ねた全画素が元のRGBAと一致する',async()=>{
  const source=readFileSync(new URL('../images/brand/loading-center.png',import.meta.url));
  assert.equal(hash(source),'1d06ed155a03a4e07db7bb1179a0c277f1f19efae77e887c7808e573be1fa222');
  const layers=await decodeStartupWordmark();
  assert.deepEqual(layers.map(l=>l.name),['cat','K','B','C','S','sub','cpp','rust']);
  const image=Buffer.alloc(1920*1200*4,Buffer.from([11,28,63,255]));
  for(const {x,y,w,h,rgba} of layers){
    assert.equal(rgba.length,w*h*4);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const k=(j*w+i)*4;
      if(!rgba[k+3])continue;
      assert.equal(rgba[k+3],255);
      image.set(rgba.subarray(k,k+4),((y+j)*1920+x+i)*4);
    }
  }
  assert.equal(hash(image),'df5cddb31bd59e09f826a6d0abcec8c4361f112e3def097cd0ebf625794fcb4f');
});

test('起動07は非表示中に進めず、再開後に完成面を1回表示してから終わる',async t=>{
  // 実際のフレーム時刻だけを進め、8面の描画と解放を検査する。色の照合は上のテストで行う。
  const pending=new Map(),surfaces=[],draws=[];
  let serial=0;
  const document=new EventTarget();
  document.hidden=true;
  document.createElement=tag=>{
    const node={append(){},setAttribute(){},remove(){},classList:new Set()};
    node.classList.remove=node.classList.delete;
    node.getContext=()=>({canvas:node,putImageData(){},fillRect(){},drawImage(src){
      if(node.width===1920)draws.push(src.width);
    }});
    if(tag==='canvas')surfaces.push(node);
    return node;
  };
  const globals={document,ImageData:class{},requestAnimationFrame:fn=>{pending.set(++serial,fn);return serial;},
    cancelAnimationFrame:id=>pending.delete(id)};
  for(const [name,value] of Object.entries(globals)){
    const original=Object.getOwnPropertyDescriptor(globalThis,name);
    t.after(()=>{if(original)Object.defineProperty(globalThis,name,original);else delete globalThis[name];});
    globalThis[name]=value;
  }
  function show(visible){document.hidden=!visible;document.dispatchEvent(new Event('visibilitychange'));}
  function tick(time){
    draws.length=0;
    for(const [id,call] of [...pending]){pending.delete(id);call(time);}
  }
  const logo=createStartupWordmark(document.createElement('div'));
  await logo.frame(0);
  const playing=logo.play();
  assert.equal(logo.play(.7),playing);
  await Promise.resolve();
  assert.equal(pending.size,0);
  show(true);tick(5000);
  assert.equal(logo.progress,0);
  for(let i=1;i<=6;i++)tick(5000+100*i);
  assert.deepEqual([...new Set(draws)],[885,222,199,223,211,646,61,76]);
  assert.equal(logo.progress,600/1080);
  show(false);tick(80000);show(true);tick(90000);
  assert.equal(logo.progress,600/1080);
  for(let i=1;i<=5;i++)tick(90000+100*i);
  assert.equal(logo.progress,1);
  assert.equal(pending.size,1);
  tick(90516);await playing;
  assert.equal(pending.size,0);
  assert.equal(surfaces.filter(c=>c.width&&c.height).length,3);
  logo.destroy();logo.destroy();
  assert.ok(surfaces.every(c=>!c.width&&!c.height));
});
