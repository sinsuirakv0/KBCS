import {battleFont} from './native-font.js';
import {drawBattleInfo,drawBattleSlotOrbs} from './battle-info.js';

// 16.1.0 JP 005f73d0 / 0046d4c0。所持金の右端は上限先頭 -28、区切りは -29。
// 元の区切りは29px幅だが、転送先は30×42。上限と1px重ねる。
export function drawBattleMoney(sprite,number,state,view,rightEdge,y){
 const base=view.money_base,right=rightEdge-34;
 const start=number(view.wallet_max/100,base,right,y);
 sprite('img001_ja',base+11,right,y,30,42);
 sprite('img001_ja',base+10,start-29,y,30,42);
 number(state.money/100,base,start-28,y);
}

// 0070e04c..0070e19c: 総生産制限（ルール7）。現在出ている数ではなく生産累計。
export function drawBattleRemaining(context,resources,runtime,screenWidth,slide,tinted){
 const limit=runtime.rules.totalLimit;
 if(!(limit>=0))return;
 const count=Math.max(0,limit-runtime.deployment.total);
 const atlas=resources.atlas.atlases.img001_ja,image=resources.images.get(atlas.image);
 const color=count<=10?[255,0,0]:count<=20?[255,240,65]:null;
 function draw(index,x,y){
  const cut=atlas.rects[index];
  if(color)context.drawImage(tinted(image,cut,color,'remaining-'+index+'-'+color[1]),x,y-slide);
  else context.drawImage(image,...cut,x,y-slide,cut[2],cut[3]);
 }
 const right=Math.trunc((screenWidth-960)/2)+497+atlas.rects[141][2];
 const digits=Array.from(String(count),c=>141+Number(c));
 const start=right-digits.reduce((sum,i)=>sum+atlas.rects[i][2]-5,5);
 let x=start;
 for(const i of digits){draw(i,x,11);x+=atlas.rects[i][2]-5;}
 draw(151,start-3-atlas.rects[151][2],20);
 draw(152,right,18);
}

// 0070e9bc..0070ede0 / 0070f52c..0070f7d0。枠の開閉中も本体にだけ高さ補正が掛かる。
export function drawBattleUnitBox(context,resources,formation,view,state,screenWidth,nineSlice,sprite,tinted){
 if(!view.info_box[2])return;
 const slot=state.info_mode?state.info_slot:state.holding,center=Math.trunc(screenWidth/2);
 const form=resources.forms[slot],lines=resources.info.spiritLines[slot]??[];
 const [x,y,w,h]=view.info_box;
 nineSlice('img002_ja',48,49,x,y,w,h+lines.length*39);
 if(!state.info_mode&&state.hold_frames<16)return;
 context.save();
 context.fillStyle='#fff';context.textAlign='center';context.textBaseline='top';
 context.font=battleFont(30);
 context.fillText(form?.name||'',center,106,920);
 for(const [i,line] of lines.entries())context.fillText(line,center,263+i*39,920);
 context.restore();
 drawBattleInfo(context,resources,formation.slots[slot],slot,center,sprite,tinted);
}

// 砲の充填帯・9分割枠は論理ピクセルでつなぎ、端末の縮尺は合成後に一度だけ適用。
// 戦闘ごとのキャッシュで別のDBの画像を再利用しない。座標・端末倍率はキーに含めない。
export function createBattleHudTiles(context,resources,makeCanvas=()=>document.createElement('canvas')){
 const surfaces=new Map();
 function tile(key,width,height,paint,x,y){
  let surface=surfaces.get(key);
  if(!surface){
   surface=makeCanvas();surface.width=width;surface.height=height;
   paint(surface.getContext('2d'));
   surfaces.set(key,surface);
  }
  context.drawImage(surface,x,y);
 }
 function nineSlice(name,index,centerIndex,x,y,width,height,borderScale=1){
  tile(name+':'+index+':'+centerIndex+':'+width+':'+height+':'+borderScale,width,height,ctx=>{
   const atlas=resources.atlas.atlases[name],border=atlas.rects[index],center=atlas.rects[centerIndex],image=resources.images.get(atlas.image);
   const left=center[0]-border[0],top=center[1]-border[1],right=border[2]-left-center[2],bottom=border[3]-top-center[3];
   const sx=[border[0],center[0],center[0]+center[2]],sy=[border[1],center[1],center[1]+center[3]],sw=[left,center[2],right],sh=[top,center[3],bottom];
   // EX選択枠だけは008be0ecの1.5倍。切出しサイズは変えず、描画先の縁だけ拡げる。
   const [l,t,r,b]=[left,top,right,bottom].map(value=>Math.trunc(value*borderScale));
   const dx=[0,l,width-r],dy=[0,t,height-b],dw=[l,width-l-r,r],dh=[t,height-t-b,b];
   for(let row=0;row<3;++row)for(let col=0;col<3;++col)ctx.drawImage(image,sx[col],sy[row],sw[col],sh[row],dx[col],dy[row],dw[col],dh[row]);
  },x,y);
 }
 function cannon(view,rightEdge){
  const {cannon_base:base,cannon_bands:bands,cannon_label:label}=view;
  tile('cannon:'+base+':'+bands+':'+label,194,130,ctx=>{
   const atlas=resources.atlas.atlases.img002_ja,image=resources.images.get(atlas.image);
   function draw(index,x,y){const cut=atlas.rects[index];ctx.drawImage(image,...cut,x,y,cut[2],cut[3]);}
   if(base>=0)draw(base,0,0);
   for(let i=0;i<bands;++i)draw(11+i,0,i===9?0:118-i*12);
   if(label>=0)draw(label,17,71);
  },rightEdge-146,510);
 }
 return {nineSlice,cannon};
}

// 005f8250。通常の召喚OKと異なり、枠への加算は裏段でも行う。
export function drawBattleSummonPulse(context,view,hud,index){
 const age=hud.slotEffects?.[index]?.[0];
 if(!(age>=0&&age<35&&age%7<3)||!hud.summons[index][1])return;
 context.save();context.globalCompositeOperation='lighter';context.fillStyle='rgb(40,40,40)';
 context.fillRect(...view.slots[index]);context.restore();
}

// invoke_equipment: 全10F中、6F以降は透明。拡大時の軸・幅・高さは別々に整数化。
function drawInvocation(context,resources,slot,frame){
 if(!(frame>=0&&frame<6))return;
 const atlas=resources.atlas.atlases.img002_ja,cut=atlas.rects[54];
 if(!cut)return;
 const [x,y,w,h]=slot,t=frame/6;
 const scale=Math.trunc(1000+200*Math.sqrt(1-(1-t)**2))/1000;
 const alpha=Math.trunc(700*(1-Math.sqrt(t)));
 context.save();context.globalCompositeOperation='lighter';context.globalAlpha=Math.trunc(alpha*255/1000)/255;
 context.drawImage(resources.images.get(atlas.image),...cut,
  x+Math.trunc(w/2)-Math.trunc(64*scale),y+Math.trunc(h/2)-Math.trunc(51*scale),
  Math.trunc(cut[2]*scale),Math.trunc(cut[3]*scale));
 context.restore();
}

// 005f7894 / 005f7df4: 裏段・切替中はアイコンまで。2段表示なら上下とも表扱い。
export function drawBattleSlotLabels(context,resources,view,runtime,index,restricted,disabled,sprite,number,tinted,infoMode=false){
 if(view.modes[index]!==1)return;
 const [x,y]=view.labels[index],summon=runtime.hud.summons[index];
 if(summon[0]&&summon[1]){
  const atlas=resources.atlas.atlases.img002_ja,cut=atlas.rects[53];
  const ok=tinted(resources.images.get(atlas.image),cut,[summon[4],summon[4],summon[4]],'summon-'+summon[4]);
  context.drawImage(ok,x+Math.trunc((110-cut[2])/2),y+Math.trunc((85-cut[3])/2));
 }
 const gauge=runtime.hud.gauges[index];
 if(gauge[2]){
  const [gx,gy,,cyan,red]=gauge;context.fillStyle='#000';context.fillRect(gx,gy,97,14);
  if(red){context.fillStyle='#f00';context.fillRect(gx+2,gy+2,red,10);}
  context.fillStyle='#0ff';context.fillRect(gx+2,gy+2,cyan,10);
 }else if(!summon[0]&&(!restricted||resources.config.fixed_money>=0)){
  number(Math.trunc(runtime.costs[index]/100),disabled?46:35,x+94,y+62,-3);
  sprite('img001_ja',disabled?56:45,x+94,y+62,22,26);
 }
 // ルール3があるときは、上限が0（対象外）のレア度にもバッジを付ける。
 if(resources.info.rarityBadges){
  const rarity=runtime.rules.slotRarity[index],width=resources.atlas.atlases.img001_ja.rects[135][2];
  sprite('img001_ja',135+rarity,x+115-width,y-5);
 }
 if(!infoMode)drawInvocation(context,resources,view.slots?.[index],runtime.hud.slotEffects?.[index]?.[1]);
 drawBattleSlotOrbs(context,resources.info,runtime.hud.orbIcons?.[index],x,y);
}
