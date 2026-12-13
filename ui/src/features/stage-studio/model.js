// 公式DBとは独立した作成用の値。時間はすべて表示用のフレーム数で保持する。
export const rowLimit=128;
const maxInt=2147483647;
const number=(label,min=0,max=maxInt)=>({label,min,max});
export const stageFields={
  name:{label:'ステージ名',text:true},
  castleHealth:number('城体力',1),
  width:number('ステージ幅',1),
  maxEnemies:number('敵出現上限',1,50),
  spawnMin:number('敵生産間隔・最短（F）'),
  spawnMax:number('敵生産間隔・最長（F）'),
};
export const ruleFields={
  deployLimit:number('味方出撃上限',0,50),
  costMin:number('最低コスト'),
  costMax:number('最高コスト'),
  noContinue:{label:'コンティニュー不可',check:true},
  bossGuard:{label:'ボス生存中は城を保護',check:true},
};
export const spawnFields={
  name:{label:'敵名',text:true},
  count:number('出現数'),
  first:number('初登場（F）'),
  intervalMin:number('再出現・最短（F）'),
  intervalMax:number('再出現・最長（F）'),
  castle:number('敵城体力（%以下）',0,100),
  health:number('体力倍率（%）'),
  attack:number('攻撃倍率（%）'),
  boss:{...number('ボス指定',0,2),choices:['通常','ボス 1','ボス 2']},
};

export function newSpawn(index=0){
  return {name:'敵'+(index+1),source:'manual',id:'',count:1,first:0,intervalMin:30,intervalMax:60,
    castle:100,health:100,attack:100,boss:0};
}
export function newStage(){
  return {name:'新しいステージ',castleHealth:100000,width:4800,maxEnemies:20,spawnMin:30,spawnMax:60,
    deployLimit:0,costMin:0,costMax:0,noContinue:false,bossGuard:false,spawns:[newSpawn()]};
}

function invalid(message,field,row){
  throw Object.assign(Error((row==null?'':'敵の'+(row+1)+'行目：')+message),{field,row});
}
function fieldsOf(input,fields,extra,row){
  if(!input||typeof input!=='object'||Array.isArray(input))invalid('設定の形式が正しくありません。',null,row);
  if(Object.keys(input).some(key=>!Object.hasOwn(fields,key)&&!extra.includes(key))){
    invalid('未対応の項目があるため読み込めません。',null,row);
  }
  const result={};
  for(const [key,field] of Object.entries(fields)){
    const value=input[key];
    if(field.text){
      if(typeof value!=='string'||!value.trim()||value.length>120||/[\x00-\x1f\x7f]/u.test(value)){
        invalid(field.label+'は改行を含まない1〜120文字で入力してください。',key,row);
      }
      result[key]=value.trim();
    }else if(field.check){
      if(typeof value!=='boolean')invalid(field.label+'の設定が正しくありません。',key,row);
      result[key]=value;
    }else{
      if(!Number.isInteger(value)||value<field.min||value>field.max){
        invalid(field.label+'は'+field.min+'〜'+field.max+'の整数で入力してください。',key,row);
      }
      result[key]=value;
    }
  }
  return result;
}

// 敵の参照はIDと名前の控え。端末間の移動後も、別の敵へ自動置換しない。
function validateSpawn(input,row){
  const data=fieldsOf(input,spawnFields,['source','id'],row);
  const {id,source}=input;
  if(typeof id!=='string'||!((source==='manual'&&id==='')||
    (source==='catalog'&&/^(0|[1-9]\d{0,9})$/.test(id)&&Number(id)<=maxInt)||
    (source==='character'&&/^[a-zA-Z0-9_-]{1,80}$/.test(id)))){
    invalid('敵の参照先が正しくありません。',null,row);
  }
  if(data.intervalMin>data.intervalMax)invalid('再出現の最長を最短以上にしてください。','intervalMax',row);
  return {...data,id,source};
}
export function validateStage(input){
  const stage=fieldsOf(input,{...stageFields,...ruleFields},['spawns']);
  if(stage.spawnMin>stage.spawnMax)invalid('敵生産間隔の最長を最短以上にしてください。','spawnMax');
  if(stage.costMax&&stage.costMin>stage.costMax)invalid('最高コストを最低コスト以上、または0にしてください。','costMax');
  if(!Array.isArray(input.spawns)||input.spawns.length>rowLimit)invalid('出現表は'+rowLimit+'行までです。');
  stage.spawns=Array.from(input.spawns,validateSpawn);
  return stage;
}

// 順序と重複を保ち、操作後に編集する行番号を返す。空の表は -1。
export function editRows(rows,index,action){
  if(action==='add'||action==='duplicate'){
    if(rows.length>=rowLimit)throw Error('出現表は'+rowLimit+'行までです。');
    if(action==='add'){rows.push(newSpawn(rows.length));return rows.length-1;}
  }
  if(!rows[index])throw Error('編集する行を選択してください。');
  if(action==='duplicate'){rows.splice(index+1,0,{...rows[index]});return index+1;}
  if(action==='remove'){rows.splice(index,1);return Math.min(index,rows.length-1);}
  const target=index+(action==='up'?-1:action==='down'?1:0);
  if(!rows[target])return index;
  [rows[index],rows[target]]=[rows[target],rows[index]];
  return target;
}
