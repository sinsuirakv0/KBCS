import {escapeHtml,formatNumber,propertyIconHtml} from './src/features/units/view.js';

// C++のDetailEffectとDetailOpに対応する。演算結果は戦闘コアが返した値を表示する。
const effects=[
  ['レベル'],['お宝'],['にゃんコンボ'],['本能','talent-attack'],['追加の本能','talent-attack-plus'],['本能・本能玉','orb-label'],
  ['クリティカル','critical'],['攻撃力上昇','strengthen'],['撃破後の強化','orb-label'],['攻撃力ダウン','weaken'],['渾身の一撃','savage'],
  ['城破壊が得意','castle'],['めっぽう強い','strong'],['超ダメージ','massive'],['極ダメージ','extreme'],
  ['魔女キラー','witch-killer'],['使徒キラー','eva-killer'],['超生命体特効','colossus'],['超獣特効','behemoth'],['超賢者特効','sage'],['怪人特効'],
  ['攻撃力アップ本能玉','orb-label'],['メタル','metal-body'],['攻撃種別の耐性'],['ダメージ軽減本能玉','orb-label'],['砲の土台'],['砲の装飾'],
  ['打たれ強い','resistant'],['超打たれ強い','super-resistant'],['特性のにゃんコンボ'],['特性の本能玉','orb-label'],
  ['ダメージ無効'],['対象外・回避'],['毒撃'],['毒撃耐性','toxic-immune'],['毒撃の装飾軽減'],['ダメージの上限・下限'],
];
const decimal=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:4});
const integer=new Intl.NumberFormat('ja-JP');
const value=num=>'<strong>'+formatNumber(num)+'</strong>';
const operand=(numerator,denominator)=>numerator*10000%denominator===0?
  decimal.format(numerator/denominator):integer.format(numerator)+'/'+integer.format(denominator);

export function damageFormulaHtml(database,label,formula,{baseLabel=''}={}){
  if(!formula)return '';
  let previous=formula.base;
  const rows=[];
  for(const step of formula.steps){
    const {effect,operation,numerator,denominator,subject,result}=step;
    if(operation===0&&numerator===denominator)continue;
    const [name,key]=effects[effect]??['補正'];
    const icon=key&&database.propertyAtlas.icons[key]?propertyIconHtml(database,key,name,17,false):'';
    const rate=operand(numerator,denominator),amount=value(previous);
    const expression=[amount+' × '+rate,amount+' ＋ '+value(numerator),amount+' → '+value(result),
      amount+' × '+rate,amount+' ＋ ('+amount+' × '+rate+')','最大('+amount+', '+value(numerator)+')',
      amount+' ＋ ('+value(subject)+' × '+rate+')'][operation];
    rows.push('<li><span class="unit-formula-effect">'+icon+escapeHtml(name)+(operation===3?' <small>四捨五入</small>':'')+'</span> '+
      (operation===2?expression:expression+' ＝ '+value(result))+'</li>');
    previous=result;
  }
  return '<section class="unit-formula"><h4>'+escapeHtml(label)+'</h4>'+
    (baseLabel?'<p class="unit-formula-base"><span>'+escapeHtml(baseLabel)+'</span> '+value(formula.base)+'</p>':'')+
    (rows.length?'<ol>'+rows.join('')+'</ol>':'<p class="unit-formula-base">'+(baseLabel?'':value(formula.base)+' ')+'<span class="db-meta">補正なし</span></p>')+'</section>';
}
