import {battleFont} from './native-font.js';
import {prepareBattleImages,readBattleJson} from './battle-support.js';

// JP16.1.0 ARM64 00a57298の素材スロット: 神さま0x530、石板0x450、台詞・購入文字0x460、
// 奇跡0x470、戻る・価格0x430、購入ボタン0x4a0。JPの原本imgcutを使用する。
export const godMenuArt = Object.freeze({
 portrait:'Number/000_g.png', slab:'Image/img040.png', labels:'Image/img041_ja.png',
 icons:'Image/img042.png', menu:'Image/img006_ja.png', confirm:'Image/img101.png',
});
// 両JP版でPNGと切り出し定義の組が一致した12原本だけを使用する。
const originalHashes=Object.freeze({
 'Number/000_g.png':'ed1bfc88089e5b1ecd5d3c52deca32829a2f1543474561d93e0c3b92619b9a22',
 'Image/img040.png':'296b2601bd794c44a2b10e1e2e61ba1eed63ac7f5f13dd3e1ededed14c4a0b37',
 'Image/img041_ja.png':'18537397ad8e88fc8f7a62bb586d1d6cd93163da3f41c77efc6a55d75bcc43b9',
 'Image/img042.png':'cc9268d61d911cca1669811f0184c63b80ff005b0705fd758544c06402b60bec',
 'Image/img006_ja.png':'65363b81fcd3aaafb4e249de48e605315a3a127c0f79b9433c0128836ee06a2b',
 'Image/img101.png':'208777566a969cd1afe3c850a17b76f42fea89cdbc4583728c4ca53d004f8eef',
 'ImageData/000_g.imgcut':'2b092ff85d312b933b7311855431c2c55a2f1b6b2dcf3edd26f1c36136aee1a4',
 'ImageData/img040.imgcut':'aa7a37919bd07de750eab5a84fd18ec6ee8c7b283f11fac99c7993d9eecbc9fe',
 'ImageData/img041_ja.imgcut':'7f7f8510d716588bb6a3eff986be6ae919b14a50db34721fdecc76f5aebc8766',
 'ImageData/img042.imgcut':'38be1761d48fe8ecea3c61f7cd4e92b8611f3afff00768ef02c6359128a87c12',
 'ImageData/img006_ja.imgcut':'31eee2ea4e12005bf82deb2b350dac496a7692e09a58f6f5e6e38c35b8b362f2',
 'ImageData/img101.imgcut':'8cf6edf748aeddece5f125e616d6af19f34e5396545c501ff59391f65ab28d51',
});

export async function prepareGodMenuArt(images,signal,version){
 const paths=Object.keys(originalHashes);
 const hashes=await readBattleJson('/api/asset-hashes',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(paths),signal});
 if(!paths.every(path=>hashes[path]===originalHashes[path]))return false;
 await prepareBattleImages(Object.values(godMenuArt),images,signal,undefined,version);
 return true;
}
const cuts=Object.freeze({
 portrait:[0,0,274,254],slab:[1,1,254,126],
 caption:[1,58,250,40],purchase:[1,1,254,55],close:[257,1,95,95],
 backMark:[427,172,84,60],cancelMark:[341,172,84,60],can:[163,160,55,42],
 confirm:[1,51,254,48],
});
const blink=Math.PI/30;
const lift=[-600];
while(lift.at(-1)!==0)lift.push(Math.trunc(lift.at(-1)*.7));

// 0072264c: phase 0 60 ticks, phase 1 nine ticks, phase 2 16 ticks.
export function godOpeningPose(opening,age){
 const elapsed=85-Math.max(0,Math.min(85,opening));
 if(elapsed<60)return {panel:false,alpha:0,offset:0,bob:0};
 if(elapsed<69)return {panel:false,alpha:(elapsed-60)*20,offset:0,bob:0};
 if(elapsed<85)return {panel:true,alpha:178,offset:lift[elapsed-69],bob:0};
 return {panel:true,alpha:178,offset:0,bob:Math.trunc(Math.fround(Math.sin(Math.max(0,age-85)*blink))*10)};
}

export function godMenuLayout(width,choice){
 const left=Math.trunc((width-960)/2);
 return {left,icons:Array.from({length:4},(_,i)=>[left+246+i*180,345,96,96]),
  back:choice>=0?[left+803,157,95,95]:[4,541,95,95],buy:[left+422,321,381,72]};
}

// HUDと同じ高さ640の描画座標だけを使う。戦闘入力は発行しない。
export function paintGodMenu(context,images,number,god,width,age){
 const {layout}=god,m=godMenuLayout(width,layout.choice),{left}=m;
 const {alpha,offset,bob,panel}=godOpeningPose(layout.opening,age);
 const art=(name,cut,x,y,w,h)=>context.drawImage(images.get(godMenuArt[name]),...cut,x,y,w,h);
 const sprite=(index,x,y)=>art('icons',[1+64*index,1,62,62],x,y,96,96);
 function price(value,right,y){
  const start=number(value,0,right,y,0);
  art('menu',cuts.can,start-55,y,55,42);
 }
 const text=(value,x,y,max=690)=>{
  if(value)context.fillText(value,left+x,y,max);
 };
 context.save();
 try{
  context.fillStyle='rgba(0,0,0,'+alpha/255+')';
  context.fillRect(0,0,width,640);
  if(!panel)return;
  art('portrait',cuts.portrait,left+29,offset+bob+16,548,508);
  art('slab',cuts.slab,left+172,offset+283,768,256);
  for(const [i,[x,y]] of m.icons.entries()){
   sprite(i,x,y+offset);price(layout.costs[i],left+342+i*180,463+offset);
  }
  if(layout.opening>0)return;
  context.globalAlpha=165/255;
  art('labels',cuts.caption,left+212,33,700,112);
  context.globalAlpha=1;
  context.fillStyle='#fff';context.font=battleFont(30);context.textAlign='center';context.textBaseline='top';
  const caption=god.captionLines??[god.caption];
  text(caption[0],579,55);
  text(caption[1],579,91);
  const [backX,backY]=m.back;
  if(layout.choice<0){
   art('menu',cuts.close,backX,backY,95,95);
   art('menu',cuts.backMark,backX+4,backY+17,84,60);
  }else{
   art('slab',cuts.slab,left+113,197,768,384);
   art('menu',cuts.close,backX,backY,95,95);
   art('menu',cuts.cancelMark,backX+5,backY+17,84,60);
   sprite(layout.choice,left+220,284);
   const [x,y,w,h]=m.buy;
   art('confirm',cuts.confirm,x,y,w,h);
   if(layout.pending||!(layout.supported&(1<<layout.choice))||god.balance==null||god.balance<layout.costs[layout.choice]){
    context.fillStyle='rgba(0,0,0,.5)';context.fillRect(x+8,y+8,w-16,h-16);
    context.fillStyle='#fff';
   }
   art('labels',cuts.purchase,left+485,329,254,55);
   price(layout.costs[layout.choice],left+268,389);
   text(god.names[layout.choice],500,230);
   const explanation=god.explanationLines?.[layout.choice]??[god.explanations[layout.choice]];
   text(explanation[0],499,468);
   text(explanation[1],499,504);
   if(god.error||layout.error)text(god.error||'ネコカンが足りません。',499,540);
  }
  if(god.balance!=null)number(god.balance,0,width-6,592,0);
 }finally{context.restore();}
}
