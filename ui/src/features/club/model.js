import {viewport} from './viewport.js';

// 編集値は実際の会員情報やセーブとは無関係。数値は描画関数の入力に限定する。
export const medals = [[177,'プラチナ'],[176,'ゴールド'],[175,'シルバー'],[174,'ブロンズ']];
export const records = [
  ['certificationRank','認定ランク',0,null,12],
  ['memberNumber','会員番号',-1,null,12345],
  ['userRank','ユーザーランク',0,null,30000],
  ['medalCount','メダル数',0,null,127],
  ['playHours','プレイ時間（時）',0,null,2000],
  ['playMinutes','プレイ時間（分）',0,59,0],
  ['ownedCats','にゃんこ図鑑',0,null,600],
  ['enemyCats','敵キャラ図鑑',0,null,612],
];
export const goldFields = [
  ['goldDays','累積回数',0,null,2],
  ['stampDays','スタンプ数',0,20,1],
];
export const fields = [...records, ...goldFields, ...medals.map(([id,name])=>['abyss'+id,name,0,null,id===177?12:0])];
export const ratios = {
  '4:3':[1024,768], '3:2':[960,640], '16:10':[1024,640], '16:9':[1024,576],
  '18:9':[1152,576], '19.5:9':[1248,576], '20:9':[1280,576], '21:9':[1344,576],
};
export const layers = {character:'キャラアイコン',card:'カード背景',brown:'茶色背景'};
export const layerDefaults = () => ({x:0,y:0,scale:100,opacity:100});

const digits = n => String(n).padStart(2,'0');
const localText = d => [d.getFullYear(),digits(d.getMonth()+1),digits(d.getDate())].join('-')+'T'+digits(d.getHours())+':'+digits(d.getMinutes());

export function initialState(now = new Date()){
  const date = new Date(now);
  date.setHours(0,0,0,0);
  const tomorrow = new Date(date);
  tomorrow.setDate(tomorrow.getDate()+1);
  const start = new Date(date);
  start.setDate(start.getDate()-14);
  const extra = new Date(tomorrow);
  extra.setDate(extra.getDate()+30);
  return {
    ...Object.fromEntries(fields.map(([key,,,,value])=>[key,value])),
    mode:'normal',ratio:'20:9',scale:2,controls:true,cardOpacity:100,
    pixelWidth:2400,pixelHeight:1080,safeMode:'none',
    insetLeft:0,insetTop:0,insetRight:0,insetBottom:0,windowRatio:'',
    expiry:localText(tomorrow).slice(0,10), unlock:false, time:'00:00',
    nextPurchased:false, stampMatches:true, continueButton:false, purchaseButton:true,
    fromPeriods:false, clock:localText(now), start:localText(start), end:localText(tomorrow),
    secondStart:'', secondEnd:'', finalEnd:localText(extra), stampEnd:localText(tomorrow),
    eligible:true, portrait:'default', query:'', form:'all', layer:'character',
  };
}

// 端末のローカル日時を使用。存在しない日付・時刻を翌月／翌時刻へ繰り上げない。
function instant(text,key){
  const value = new Date(text);
  if(!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(text) || !Number.isFinite(+value) || localText(value)!==text){
    throw inputError(key,'有効な年月日と時刻を指定してください。');
  }
  return +value/1000;
}

function inputError(key,message){
  return Object.assign(new Error(message),{key});
}

export function readInteger(value,key,label,min,max){
  if(!/^-?\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value)) || value<min || value>max){
    throw inputError(key,label+'は'+min+'〜'+max+'の整数で入力してください。');
  }
  return Number(value);
}

// Record values are illustrations, not account data. Limit only input/render work.
// 32 decimal digits use at most 32 cached glyph draws; no canvas size depends on them.
const DISPLAY_DIGITS = 32;
export const counterKeys=new Set(fields.filter(([, , ,max])=>max===null).map(([key])=>key));
export function readCounter(value,key,label,min=0){
  const invalid=()=>inputError(key,label+'は0以上の整数（最大'+DISPLAY_DIGITS+'桁）で入力してください。');
  if(typeof value==='number'){
    if(!Number.isSafeInteger(value))throw invalid();
  }else if(typeof value!=='string')throw invalid();
  if(String(value).length>64)throw invalid();
  let text=String(value).trim().replace(/[０-９]/g,c=>String(c.charCodeAt(0)-0xff10))
    .replace(/，/g,',').replace(/^[－−]/,'-');
  if(min===-1&&text==='-1')return -1;
  if(!/^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(text))throw invalid();
  text=text.replace(/,/g,'').replace(/^0+(?=[0-9])/,'');
  if(text.length>DISPLAY_DIGITS)throw invalid();
  const n=Number(text);
  return Number.isSafeInteger(n)?n:text;
}

export function screenSettings(state){
  const custom=state.ratio==='custom';
  if(!custom&&!Object.hasOwn(ratios,state.ratio))throw inputError('ratio','画面比率が不正です。');
  const [w,h]=custom ? [
    readInteger(state.pixelWidth,'pixelWidth','端末の横幅',320,8192),
    readInteger(state.pixelHeight,'pixelHeight','端末の高さ',320,4096),
  ] : ratios[state.ratio];
  if(w<h || w>3*h)throw inputError('pixelWidth','横長の画面（1:1〜3:1）を指定してください。');
  const screen={pixelWidth:w,pixelHeight:h,insetLeft:0,insetTop:0,insetRight:0,insetBottom:0,windowRatio:h/640};
  if(state.safeMode==='example'){
    screen.insetLeft=Math.round(h/15);
    screen.insetBottom=Math.round(h/36);
  }else if(state.safeMode==='manual'){
    for(const [key,label] of [['insetLeft','左'],['insetRight','右'],['insetTop','上'],['insetBottom','下']]){
      screen[key]=readInteger(state[key],key,label+'の余白',0,Math.trunc(h/4));
    }
    if(state.windowRatio!==''){
      screen.windowRatio=Number(state.windowRatio);
      if(!Number.isFinite(screen.windowRatio)||screen.windowRatio<=0||screen.windowRatio>16){
        throw inputError('windowRatio','端末の倍率は0より大きく16以下で入力してください。');
      }
    }
  }else if(state.safeMode!=='none')throw inputError('safeMode','安全領域の設定が不正です。');
  const geometry=viewport(screen);
  if(geometry.contentWidth<780)throw inputError('safeMode','カードを表示できません。余白または端末倍率を小さくしてください。');
  return {...screen,...geometry};
}

export function canvasSize(screen,scale=1){
  if(![1,2,3,4].includes(scale))throw inputError('scale','出力倍率を選択してください。');
  const width=screen.pixelWidth*scale, height=screen.pixelHeight*scale;
  if(width>8192 || height>8192 || width*height>20000000){
    throw inputError('scale','出力は縦横8,192px・2,000万画素までです。倍率や端末サイズを下げてください。');
  }
  return {width,height};
}

// 元の30F/秒と分への切り捨ては維持し、架空カード入力では時数を丸めない。
export function playTime(frames){
  const minutes=BigInt(readCounter(frames,'frames','フレーム'))/1800n;
  return {playHours:readCounter(String(minutes/60n),'playHours','プレイ時間'),playMinutes:Number(minutes%60n)};
}

// 008d4c04 / 008d3d10。画面に渡す条件だけを独立させる。終端はどちらも含まない。
export function resolvePeriods(state){
  const now = instant(state.clock,'clock');
  const start = instant(state.start,'start'), end = instant(state.end,'end');
  if(start>=end)throw inputError('end','第1期間の終了は開始より後にしてください。');
  const active = start<=now && now<end;
  const finalEnd = instant(state.finalEnd,'finalEnd');
  let selected = active ? end : finalEnd;
  if(state.secondStart || state.secondEnd){
    const start2 = instant(state.secondStart,'secondStart'), end2 = instant(state.secondEnd,'secondEnd');
    if(start2>=end2)throw inputError('secondEnd','第2期間の終了は開始より後にしてください。');
    if(!active && start2<=now && now<end2)selected=end2;
  }
  const nextPurchased = active && end<finalEnd;
  const renew = state.eligible && !nextPurchased && Math.trunc(selected-now)<259200;
  return {expires:new Date(selected*1000),nextPurchased,renew,stampMatches:!!state.stampEnd && instant(state.stampEnd,'stampEnd')===selected};
}

export function resolveCard(state){
  if(!['normal','gold'].includes(state.mode))throw Error('会員表示の種類が不正です。');
  const gold = state.mode==='gold';
  const values = {};
  for(const [key,label,min,max] of fields){
    if(!gold && goldFields.some(([name])=>name===key))continue;
    values[key]=max===null?readCounter(state[key],key,label,min):readInteger(state[key],key,label,min,max);
  }
  const record = {...values,gold, controls:!!state.controls,
    cardOpacity:readInteger(state.cardOpacity,'cardOpacity','元のカード',0,100),
    screen:screenSettings(state),scale:Number(state.scale),memberVisible:values.memberNumber>0,
    showCount:gold&&values.goldDays!==1,
    activeMedals:medals.map(([id])=>id).filter(id=>values['abyss'+id]>0)};
  canvasSize(record.screen,record.scale);
  if(!gold)return {...record,purchase:!!state.purchaseButton};
  if(state.fromPeriods)return {...record,...resolvePeriods(state)};
  if(!state.expiry)throw inputError('expiry','期限の日付を指定してください。');
  const text = state.expiry+'T'+(state.unlock?state.time:'00:00');
  const expires = new Date(instant(text,state.unlock?'time':'expiry')*1000);
  return {...record,expires,nextPurchased:!!state.nextPurchased,stampMatches:!!state.stampMatches,
    renew:!state.nextPurchased&&!!state.continueButton};
}

export function displayExpiry(date){
  return date ? (date.getMonth()+1)+'月'+date.getDate()+'日 '+digits(date.getHours())+':'+digits(date.getMinutes()) : '';
}

// 画像そのものは端末外にもストレージにも書き出さない。前回の編集値だけ同じタブで復元する。
export function restoreState(raw,now){
  const state=initialState(now);
  try{
    const saved=JSON.parse(raw);
    for(const key of Object.keys(state)){
      const value=saved?.[key];
      if(counterKeys.has(key)){
        if(typeof value==='number'||typeof value==='string')state[key]=readCounter(value,key,key,key==='memberNumber'?-1:0);
      }else if(typeof value===typeof state[key] && String(value).length<=200)state[key]=value;
    }
    if(!Object.hasOwn(layers,state.layer))state.layer='character';
    if(!['0','1','2','3','all'].includes(state.form))state.form='all';
    if(!/^\d{1,8}:[0-3]$/.test(state.portrait))state.portrait='default';
    resolveCard(state);
    return state;
  }catch{return initialState(now);}
}
