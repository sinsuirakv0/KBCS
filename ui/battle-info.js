import {readBattleJson} from './battle-support.js';
import {applyUnitTalents} from './talent-effects.js';
import {parseImgCut} from './src/features/motion/motion-engine.js';

// 戦闘情報は属性ビットの順ではなく図鑑の小アイコン77～86の順（85=悪魔、86=無属性）。
const targets=['red','floating','black','metal','angel','alien','zombie','relic','aku','white'];
// JP 16.1.0 006c9244: ステータス系本能は通常能力とは別に、適用中の本能だけで表示する。
const statTalentRows=new Set([38,39,40,41,43,44,70,85,86]);
export function unitInfoInput(unit,member,manifest){
 const original=unit?.forms.find(form=>form.index===member?.form),level=(member?.level||0)+(member?.plus||0);
 const improved=original?applyUnitTalents(unit,original,member.talents,level,true):null,form=improved?.form;
 const visible=form?.abilities.filter(ability=>ability.support!=='unsupported')??[];
 const keys=new Set(visible.map(ability=>ability.key));
 for(const ability of visible)if(ability.key.endsWith('-immune')&&ability.resistance<100){keys.delete(ability.key);if(ability.resistance>0)keys.add(ability.key.replace(/-immune$/,'-resist'));}
 if(form)keys.add(form.attackType==='範囲'?'area':'single');
 const applied=(unit?.talents||[]).filter(talent=>improved?.applied.includes(talent.index));
 const added=new Set(applied.flatMap(talent=>[...talent.targets,...(talent.effect.kind==='target'?[talent.effect.key]:[])]));
 const talents=manifest.abilities.map(row=>{
  const talent=applied.find(t=>t.id===row[3]);
  return talent?member.talents[talent.index]===talent.maxLevel?2:1:0;
 });
 const abilities=manifest.abilityKeys.map((list,i)=>Number(list.some(key=>keys.has(key))||
  (statTalentRows.has(manifest.abilities[i][0])&&talents[i]!==0)));
 return {center:0,y:159,form:form?.index||0,attributes:targets.map(key=>Number(form?.targets.includes(key)||false)),
  abilities,talents,new_attributes:targets.map(key=>Number(added.has(key))),orbs:form?.index>=2?member.orbs.filter(id=>id!=null).length:0};
}
// JP 16.1.0 006d0180 の能力列に図鑑89を挿入。旧ABIの88フラグには別の能力を代入しない。
// 既存の能力とその本能印は同じ幅だけ動かし、属性・効果列の配置は変更しない。
function insertInterference(layout,manifest,input,rect){
 const sprites=layout.sprites.slice(0,layout.count);
 const label=sprites.findIndex(([cut])=>cut===252);
 const row=manifest.abilities.filter((entry,i)=>entry[2]===1&&input.abilities[i]);
 if(label<0||!row.length||!sprites[label+1])return;
 const [,left,top]=sprites[label+1];
 // JP 16.1.0の並び順16（攻撃力アップの次）。1枠42px、6枠目から中央揃えの補正+21px。
 const at=left+row.filter(entry=>entry[1]<16).length*42;
 const adjust=row.length>=5?21:0;
 const full=label>0;
 sprites[label][1]-=21;
 for(const sprite of sprites.slice(label+1)){
  if(sprite[0]===290||sprite[0]===291)sprite[1]+=full?adjust:0;
  else sprite[1]+=adjust-(sprite[1]<at?42:0);
 }
 if(full)for(const point of layout.orbs.slice(0,layout.orb_count))point[0]+=adjust;
 layout.interference={rect,x:at-42+adjust,y:top};
}

async function prepareInterference(database,snapshot,manifest,units,inputs,layouts,signal,preloaded){
 if(!Array.isArray(database.pictureBookExtensions))return;
 const atlas=database.propertyAtlas,entry=database.pictureBookExtensions.find(row=>row?.id===89);
 if(entry?.support!=='supported'||entry.abilityId!==16||!atlas?.path||
    database.buildId!==snapshot.buildId||database.gameVersion!==snapshot.version)return;
 const rect=atlas.icons?.['interference-up'];
 if(!Array.isArray(rect)||rect.length!==4||!rect.every(Number.isSafeInteger))return;
 const [x,y,width,height]=rect;
 if(x<0||y<0||width!==40||height!==40||x+width>atlas.width||y+height>atlas.height||
    x!==entry.icon?.x||y!==entry.icon.y||width!==entry.icon.width||height!==entry.icon.height)return;
 const slots=[];
 for(const [slot,member] of snapshot.formation.slots.entries()){
  const form=member&&units.get(member.unitId)?.forms.find(f=>f.index===member.form);
  if(form?.abilities.some(a=>a.key==='interference-up'&&a.support!=='unsupported'))slots.push(slot);
 }
 if(!slots.length)return;
 // 同梱の戦闘画像にはこの絵がない。DB側で版を固定した画像だけを切り出す。
 const query=new URLSearchParams(atlas.path.split('?')[1]);
 if(!database.buildId||!database.revision||query.get('localBuild')!==database.buildId||
    query.get('localRevision')!==database.revision)return;
 const image=preloaded??new Image();
 if(!preloaded){
  image.src=database.imageBase+atlas.path;
  try{await image.decode();}catch{signal.throwIfAborted();return;}
  signal.throwIfAborted();
 }
 if(image.naturalWidth!==atlas.width||image.naturalHeight!==atlas.height)return;
 for(const slot of slots)insertInterference(layouts[slot],manifest,inputs[slot],rect);
 return image;
}

// 0070e9bc / 0070f52c: 親の選択形態で召喚先が変わる。子は常に第1形態。
function spiritDescription(units,member){
 if(!member)return [];
 const parent=units.get(member.unitId)?.forms.find(form=>form.index===member.form);
 const target=parent?.abilities.find(ability=>ability.key==='spirit')?.unitId;
 const spirit=Number.isSafeInteger(target)&&target>=0?units.get(target):null;
 if(!spirit?.isSpirit)return [];
 const text=spirit.forms.find(form=>form.index===0)?.description;
 return typeof text==='string'?text.split(/\r?\n/).map(line=>line.trim()).filter(Boolean).slice(0,3):[];
}

export async function prepareBattleInfo(database,snapshot,signal,propertyImage){
 const [manifest,equipment]=await Promise.all([readBattleJson('/images/native-combo/manifest.json',{signal}),readBattleJson('/api/formation-equipment',{signal})]),units=new Map(database.units.map(unit=>[unit.id,unit]));
 const orbs=new Map(equipment.items.filter(item=>item.support!=='unsupported').map(item=>[item.id,item.equipment])),images=new Map();
 const inputs=snapshot.formation.slots.map(member=>unitInfoInput(member&&units.get(member.unitId),member&&{...member,orbs:member.orbs.filter(id=>orbs.has(id))},manifest));
 const layouts=await readBattleJson('/api/battle-info',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(inputs),signal});
 const interferenceImage=await prepareInterference(database,snapshot,manifest,units,inputs,layouts,signal,propertyImage);
 const slotOrbs=[];
 if(inputs.some(input=>input.orbs)){
  const loadImage=async url=>{const image=new Image();image.src=url;await image.decode();signal.throwIfAborted();return image;};
  await Promise.all([
   ...['equipment_attribute','equipment_effect','equipment_grade','equipment_shadow'].map(async stem=>{
    images.set(stem,await loadImage(manifest.atlases[stem].url));
   }),
   ...['equipment_attribute_s','equipment_effect_s'].map(async (stem,index)=>{
    const [image,cuts]=await Promise.all([
     loadImage('/api/asset/Image/'+stem+'.png'),
     fetch('/api/asset/ImageData/'+stem+'.imgcut',{signal}).then(response=>{
      if(!response.ok)throw Error('本能玉の切り抜き定義を取得できません：'+stem);
      return response.text();
     }),
    ]);
    slotOrbs[index]={image,cuts:parseImgCut(cuts).cuts};
   }),
  ]);
 }
 const spiritLines=snapshot.formation.slots.map(member=>spiritDescription(units,member));
 const rarityBadges=snapshot.map?.rules?.some(rule=>rule.id===3)??false;
 return {manifest,layouts,orbs,images,slotOrbs,interferenceImage,spiritLines,rarityBadges};
}
// 006a4e9cは両入口で共通。本能玉は原本の4部品・倍率・影の色/透明度を使う。
export function drawBattleInfo(context,resources,member,slot,center,sprite,tinted){
 const info=resources.info,layout=info.layouts[slot];
 for(const [cut,x,y,color]of layout.sprites.slice(0,layout.count)){
  if(color===255)sprite('img015',cut,x+center,y);
  else{const atlas=resources.atlas.atlases.img015,rect=atlas.rects[cut];context.drawImage(tinted(resources.images.get(atlas.image),rect,[color,color,color],'info-'+cut+'-'+color),x+center,y);}
 }
 if(layout.interference){
  const {rect,x,y}=layout.interference;
  context.drawImage(info.interferenceImage,...rect,x+center,y,40,40);
 }
 const orbs=member?.form>=2?member.orbs.flatMap(id=>info.orbs.has(id)?[info.orbs.get(id)]:[]):[];
 for(const [i,orb] of orbs.entries()){const [x,y]=layout.orbs[i],attribute=orb.attribute??12,scale=Math.fround(.5764706134796143);
  for(const [stem,cut,tint,alpha]of [['equipment_attribute',attribute,null,255],['equipment_effect',orb.content,null,255],['equipment_shadow',orb.content,info.manifest.orbColors[attribute],75],['equipment_grade',orb.gradeID,null,255]]){
   const rect=info.manifest.atlases[stem].rects[cut];if(!rect)throw Error('本能玉の画像部品がありません：'+stem+' '+cut);const image=info.images.get(stem),width=rect[2]*scale,height=rect[3]*scale;
   context.save();context.globalAlpha=alpha/255;if(tint)context.drawImage(tinted(image,rect,tint,'info-orb-'+attribute+'-'+cut),x+center+23-width/2,y+23-height/2,width,height);else context.drawImage(image,...rect,x+center+23-width/2,y+23-height/2,width,height);context.restore();
  }
 }
}

// 005d0a68: 玉の属性と効果を通常の枠座標から別々に描く。
export function drawBattleSlotOrbs(context,info,icons,x,y){
 if(!icons?.length)return;
 for(const [index,[attribute,effect]] of icons.entries()){
  const left=x+index*27;
  for(const [part,cut,offset] of [[0,attribute,-5],[1,effect,-2]]){
   const atlas=info.slotOrbs[part],rect=atlas?.cuts[cut];
   if(rect)context.drawImage(atlas.image,rect.x,rect.y,rect.width,rect.height,left+offset,y+offset,rect.width,rect.height);
  }
 }
}
