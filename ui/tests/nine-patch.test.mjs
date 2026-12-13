import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {panelSurface} from '../nine-patch.js';
import {prepareFormationPanels,createFormationView} from '../formation-view.js';

function mockCanvas(t){
  const {document,Image}=globalThis;
  t.after(()=>{
    if(document)globalThis.document=document;else delete globalThis.document;
    if(Image)globalThis.Image=Image;else delete globalThis.Image;
  });
  const made=[];
  globalThis.document={createElement(tag){
    assert.equal(tag,'canvas');
    const calls=[];
    const canvas={calls,getContext:()=>({drawImage:(image,...args)=>calls.push(args)}),
      toDataURL:()=>('data:image/png;base64,'+made.length)};
    made.push(canvas);
    return canvas;
  }};
  globalThis.Image=class{async decode(){this.naturalWidth=1024;this.naturalHeight=512;}};
  return made;
}

test('九分割面は小数にならず、各画素を重複なく一度だけ担当する。素材・切片の取り違えも防ぐ',t=>{
  const made=mockCanvas(t);
  const image={},outer={x:12,y:1,width:64,height:65},inner={x:41,y:33,width:4,height:4};
  const panel=panelSurface(image,outer,inner,780,484);
  assert.deepEqual([panel.width,panel.height,panel.calls.length],[780,484,9]);
  assert.deepEqual(panel.calls[4],[41,33,4,4,29,32,720,423]);
  const pixels=new Uint8Array(panel.width*panel.height);
  for(const piece of panel.calls){
    assert(piece.every(Number.isInteger));
    const [,,,,x,y,w,h]=piece;
    for(let v=y;v<y+h;v++)for(let u=x;u<x+w;u++)pixels[v*panel.width+u]++;
  }
  assert(pixels.every(n=>n===1));
  assert.equal(panelSurface(image,{...outer},{...inner},780,484),panel);
  assert.notEqual(panelSurface(image,outer,{...inner,x:42},780,484),panel);
  assert.notEqual(panelSurface(image,outer,inner,781,484),panel);
  assert.notEqual(panelSurface({},outer,inner,780,484),panel);
  assert.equal(made.length,4);
});

test('編成名・砲・選択枠は透過面を初期化時だけ生成し、通常/出撃準備/ドラッグで再利用する',async t=>{
  const made=mockCanvas(t);
  const manifest=JSON.parse(readFileSync(new URL('../images/native-formation/manifest.json',import.meta.url),'utf8'));
  assert.equal(await prepareFormationPanels(manifest),manifest);
  await prepareFormationPanels(manifest);
  const member={unitId:1,form:0,level:1,talents:{},orbs:[]};
  const unit={id:1,forms:[{index:0,name:'テスト',icon:'test.png'}],talents:[]};
  const paint=createFormationView({imageBase:'/api/asset/',units:[unit]},manifest);
  const doc={slots:[member,...Array(9).fill(null)],slotName:'名前',cannon:{id:0}};
  for(const preview of [false,true]){
    const result=paint(doc,{selected:0,preview});
    for(const id of [1,2,3])assert(result.includes('data:image/png;base64,'+id+'"'));
    for(let i=0;i<60;i++)paint(doc,{selected:0,preview,floating:{slot:0,x:i,y:1,growth:4,alpha:64}});
  }
  assert.deepEqual(made.map(c=>[c.width,c.height,c.calls.length]),[[110,85,9],[271,27,9],[147,27,9]]);
});
