import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {prepareBattleInfo} from '../battle-info.js';
import {createBattleHudTiles,drawBattleMoney,drawBattleRemaining,drawBattleSlotLabels,drawBattleSummonPulse,drawBattleUnitBox} from '../battle-hud.js';

const manifest=path=>JSON.parse(readFileSync(new URL('../images/'+path+'/manifest.json',import.meta.url)));
const atlas=manifest('native-battle');
const resources={atlas,images:new Map(Object.values(atlas.atlases).map(a=>[a.image,a.image])),config:{fixed_money:-1}};
function canvas(){
 const calls=[];
 return {calls,drawImage(...args){calls.push(['image',...args]);},fillRect(...args){calls.push(['rect',...args]);},
  fillText(...args){calls.push(['text',...args]);},save(){},restore(){}};
}
test('資金：上限の先頭を基準に、区切りを30pxへ拡大し所持金を2px右へ',()=>{
 for(const base of [0,68]){
  const calls=[];
  drawBattleMoney((...args)=>calls.push(args),(...args)=>{calls.push(args);return 781;},{money:15000},{wallet_max:1200000,money_base:base},960,10);
  assert.deepEqual(calls,[[12000,base,926,10],['img001_ja',base+11,926,10,30,42],['img001_ja',base+10,752,10,30,42],[150,base,753,10]]);
 }
});
test('総生産数の残り：幅と終了時スライドに追従し、残り20と10で色を変える',()=>{
 for(const [left,color] of [[-1,null],[60,null],[21,null],[20,240],[11,240],[10,0],[9,0],[0,0]]){
  const ctx=canvas(),tints=[];
  const runtime={rules:{totalLimit:left===-1?-1:60},deployment:{total:60-left}};
  drawBattleRemaining(ctx,resources,runtime,1422,7,(_image,cut,rgb)=>{tints.push(rgb);return cut;});
  if(left<0){assert.deepEqual(ctx.calls,[]);continue;}
  const p=ctx.calls.map(c=>c.length===4?c.slice(2):c.slice(6,8));
  const x=754-(left<10?26:47);
  assert.deepEqual(p,[[x,4],...(left<10?[]:[[x+21,4]]),[x-71,13],[754,11]]);
  assert.deepEqual(tints,color===null?[]:p.map(()=>[255,color,color===0?0:65]));
 }
});
test('裏段・段切替中はゲージ、金額、召喚OK、レア度、玉を出さない',()=>{
 const r={...resources,info:{rarityBadges:true,slotOrbs:[0,1].map(image=>({image,cuts:[{x:1,y:1,width:12,height:12}]}))}};
 for(const mode of [0,1,2])for(const rarity of [0,1,2,3,4,5])for(const wait of [0,1])for(const summon of [0,1]){
  const ctx=canvas(),sprites=[],numbers=[];
  const runtime={costs:[7500],rules:{slotRarity:[rarity]},hud:{gauges:[[165,606,wait,40,63]],summons:[[summon,summon,0,0,246]],orbIcons:[[[0,0]]]}};
  drawBattleSlotLabels(ctx,r,{modes:[mode],labels:[[159,544]]},runtime,0,false,false,(...a)=>sprites.push(a),(...a)=>numbers.push(a),()=>'ok');
  if(mode!==1){assert.deepEqual([...ctx.calls,...sprites,...numbers],[]);continue;}
  assert.deepEqual(sprites.at(-1),['img001_ja',135+rarity,208,539]);
  assert.equal(ctx.calls.filter(c=>c[0]==='image').length,2+summon);
  assert.equal(ctx.calls.filter(c=>c[0]==='rect').length,wait?3:0);
  assert.deepEqual(numbers,!wait&&!summon?[[75,35,253,606,-3]]:[]);
 }
});
test('資金固定の赤枠だけは価格を残し、ルール3のない面でレア度を出さない',()=>{
 const rt={costs:[13500],hud:{gauges:[[0,0,0]],summons:[[0,0]]}};
 for(const fixed_money of [-1,100]){
  const sprites=[],numbers=[];
  drawBattleSlotLabels(canvas(),{...resources,info:{},config:{fixed_money}},{modes:[1],labels:[[159,544]]},rt,0,true,false,(...a)=>sprites.push(a),(...a)=>numbers.push(a));
  assert.deepEqual(numbers,fixed_money<0?[]:[[135,35,253,606,-3]]);
  assert.deepEqual(sprites,fixed_money<0?[]:[['img001_ja',45,253,606,22,26]]);
 }
});
test('長押し・一時停止の両方で親の選択形態から子の第1形態の説明を解決',async t=>{
 const forms=[755,876,1200,null,9].map((unitId,index)=>({index,name:'親'+index,targets:[],attackType:'範囲',abilities:unitId==null?[]:[{key:'spirit',unitId}]}));
 const database={units:[{id:754,forms,talents:[]},
  {id:755,isSpirit:true,forms:[{index:0,description:'精霊A\n　\n　'}]},
  {id:876,isSpirit:true,forms:[{index:1,description:'別の説明'},{index:0,description:'精霊B\n説明2\n説明3\n説明4'}]},
  {id:9,isSpirit:false,forms:[{index:0,description:'通常キャラ'}]}]};
 const formation={slots:forms.map(({index:form})=>({unitId:754,form,level:30,orbs:[],talents:[]}))};
 const layouts=forms.map(()=>({count:0,sprites:[],orbs:[]}));
 t.mock.method(globalThis,'fetch',async path=>{
  if(path==='/images/native-combo/manifest.json')return Response.json(manifest('native-combo'));
  if(path==='/api/formation-equipment')return Response.json({items:[]});
  assert.equal(path,'/api/battle-info');return Response.json(layouts);
 });
 const info=await prepareBattleInfo(database,{map:{rules:[{id:3}]},formation},new AbortController().signal);
 assert.equal(info.rarityBadges,true);
 assert.deepEqual(info.spiritLines,[['精霊A'],['精霊B','説明2','説明3'],[],[],[]]);
 for(const [slot,lines] of info.spiritLines.entries())for(const [info_mode,hold_frames,h] of [[0,14,90],[0,15,162],[0,16,180],[0,0,162],[1,0,180]]){
  const ctx=canvas(),boxes=[];
  drawBattleUnitBox(ctx,{...resources,info,forms},formation,{info_box:[7,93,946,h]},{info_mode,hold_frames,info_slot:slot,holding:slot},961,(...args)=>boxes.push(args));
  assert.deepEqual(boxes,[['img002_ja',48,49,7,93,946,h+39*lines.length]]);
  assert.deepEqual(ctx.calls,info_mode||hold_frames>=16?[['text','親'+slot,480,106,920],...lines.map((line,i)=>['text',line,480,263+39*i,920])]:[]);
 }
});
test('砲・情報枠は等倍の1枚に合成し、移動・端末の倍率変更でも再利用する',()=>{
 const ctx=canvas(),tiles=[];
 const {nineSlice,cannon}=createBattleHudTiles(ctx,resources,()=>{
  const paint=canvas(),tile={getContext:()=>paint};tiles.push(paint);return tile;
 });
 const full={cannon_base:-1,cannon_label:9,cannon_bands:10};
 cannon(full,960);cannon(full,1422);
 nineSlice('img002_ja',48,49,7,93,946,219);nineSlice('img002_ja',48,49,238,93,946,219);
 assert.deepEqual(ctx.calls.map(([,s,x,y])=>[s.width,s.height,x,y]),[[194,130,814,510],[194,130,1276,510],[946,219,7,93],[946,219,238,93]]);
 assert.equal(tiles.length,2);
 const bands=tiles[0].calls.slice(0,10).map(c=>c.slice(-4)).reverse();
 assert.equal(bands[0][1],0);assert.equal(bands.at(-1)[1]+bands.at(-1)[3],130);
 for(let i=1;i<bands.length;++i)assert.equal(bands[i-1][1]+bands[i-1][3],bands[i][1]);
 assert.equal(tiles[1].calls.length,9);
 cannon({...full,cannon_bands:1,cannon_base:8,cannon_label:-1},960);
 assert.equal(tiles[2].calls.length,2);
});

test('召喚枠の発光は初めの35表示Fだけ。裏段でも7Fごとの先頭3F、使用済みは除外',()=>{
 const view={slots:[[159,544,110,85]],modes:[2]};
 for(let age=-1;age<80;++age)for(const eligible of [0,1]){
  const ctx=canvas();
  drawBattleSummonPulse(ctx,view,{summons:[[1,eligible,0,0,255]],slotEffects:[[age,-1]]},0);
  const flash=eligible&&[0,1,2,7,8,9,14,15,16,21,22,23,28,29,30].includes(age);
  assert.deepEqual(ctx.calls,flash?[['rect',159,544,110,85]]:[]);
  if(flash)assert.equal(ctx.globalCompositeOperation,'lighter');
 }
});
test('再生産時の発動光：0〜5Fの位置・拡大・アルファ、停止中の確認画面では描かない',()=>{
 const info={...resources,info:{}};
 const vectors=[[-9,-9,130,105,178],[-16,-14,144,116,105],[-18,-16,149,120,75],[-20,-17,152,123,52],[-21,-18,154,124,32],[-21,-19,155,125,15]];
 for(let f=-1;f<=9;++f)for(const mode of [1,2])for(const check of [0,1]){
  const ctx=canvas(),hud={gauges:[[0,0,0]],summons:[[0,0]],slotEffects:[[-1,f]]};
  drawBattleSlotLabels(ctx,info,{slots:[[0,0,110,85]],labels:[[0,0]],modes:[mode]},{hud,costs:[7500]},0,false,false,()=>{},()=>{},null,check);
  if(mode===2||check||!vectors[f]){assert.equal(ctx.calls.length,0);continue;}
  assert.equal(ctx.calls.length,1);
  assert.deepEqual([...ctx.calls[0].slice(-4),Math.round(ctx.globalAlpha*255)],vectors[f]);
  assert.equal(ctx.globalCompositeOperation,'lighter');
 }
});
