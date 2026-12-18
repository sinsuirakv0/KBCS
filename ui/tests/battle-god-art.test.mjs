import assert from 'node:assert/strict';
import test from 'node:test';
import {godMenuArt,godMenuLayout,godOpeningPose,paintGodMenu,prepareGodMenuArt} from '../battle-god-art.js';

test('0072264c: 開幕85表示更新の暗幕と石板の高さ',()=>{
 const samples=Array.from({length:86},(_,age)=>godOpeningPose(85-age,age));
 assert.ok(samples.slice(0,60).every(value=>!value.panel&&value.alpha===0));
 assert.deepEqual(samples.slice(60,69).map(x=>x.alpha),[0,20,40,60,80,100,120,140,160]);
 assert.deepEqual(samples.slice(69).map(x=>x.offset),[-600,-420,-294,-205,-143,-100,-70,-49,-34,-23,-16,-11,-7,-4,-2,-1,0]);
 assert.ok(samples.slice(69).every(value=>value.panel&&value.alpha===178));
 assert.deepEqual([85,86,100,115,130].map(age=>godOpeningPose(0,age).bob),[0,1,10,0,-10]);
});

test('00725124: 960基準幅と選択時の入力矩形',()=>{
 const list=godMenuLayout(960,-1);
 assert.deepEqual(list.icons,[[246,345,96,96],[426,345,96,96],[606,345,96,96],[786,345,96,96]]);
 assert.deepEqual(list.back,[4,541,95,95]);
 const selected=godMenuLayout(1423,2);
 assert.deepEqual(selected.icons[2],[837,345,96,96]);
 assert.deepEqual(selected.back,[1034,157,95,95]);
 assert.deepEqual(selected.buy,[653,321,381,72]);
});

test('開幕暗幕、神さま・石板の切り出しと選択描画は状態を変更しない',()=>{
 const calls=[];
 const trace={
  save(){},restore(){},fillRect(...rect){calls.push(['rect',this.fillStyle,...rect]);},
  drawImage(...args){calls.push(args);},fillText(...args){calls.push(['text',...args]);},
 };
 const images=new Map(Object.values(godMenuArt).map(path=>[path,path]));
 const number=(value,base,x,y)=>{calls.push(['number',value,base,x,y]);return x-String(value).length*30;};
 const god={layout:{opening:16,choice:-1,costs:[20,10,5,90],supported:15},balance:100,captionLines:['呼んだ？','ボク、神さまだけど。']};
 const initial=structuredClone(god);
 paintGodMenu(trace,images,number,god,1423,69);
 assert.deepEqual(calls.slice(1,3),[
  [godMenuArt.portrait,0,0,274,254,260,-584,548,508],
  [godMenuArt.slab,1,1,254,126,403,-317,768,256],
 ]);
 assert.ok(!calls.some(([asset])=>asset===godMenuArt.labels));
 assert.deepEqual(god,initial);
 calls.length=0;
 god.layout.opening=0;god.layout.choice=1;god.names=['怒り','くしゃみ','いやし','ラッシュ'];god.explanations=['一','二','三','四'];
 paintGodMenu(trace,images,number,god,1423,85);
 assert.ok(calls.some(call=>JSON.stringify(call)===JSON.stringify([godMenuArt.confirm,1,51,254,48,653,321,381,72])));
 assert.ok(calls.some(call=>call[0]==='text'&&call[1]==='くしゃみ'));
});


test('未照合素材のときは画像を採用せず従来のダイアログへ戻す',async()=>{
 const previous=globalThis.fetch;
 const images=new Map();let requests=0;
 globalThis.fetch=async (path,request)=>{
  assert.equal(path,'/api/asset-hashes');assert.equal(request.method,'POST');
  const assets=JSON.parse(request.body);assert.equal(assets.length,12);
  ++requests;return Response.json(Object.fromEntries(assets.map(key=>[key,'wrong hash'])));
 };
 try{
  assert.equal(await prepareGodMenuArt(images,new AbortController().signal,''),false);
  assert.equal(requests,1);assert.equal(images.size,0);
 }finally{globalThis.fetch=previous;}
});
