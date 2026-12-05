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
  ['二次攻撃の威力'],
];
const decimal=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:4});
const integer=new Intl.NumberFormat('ja-JP');
const value=num=>'<strong>'+formatNumber(num)+'</strong>';
const operand=(numerator,denominator)=>numerator*10000%denominator===0?
  decimal.format(numerator/denominator):integer.format(numerator)+'/'+integer.format(denominator);

function effectHtml(database,step,suffix,orbIcon){
  const [label,key]=effects[step.effect]??['補正'];
  const icon=key&&(database.propertyAtlas.icons[key]||database.propertyImages?.[key])?propertyIconHtml(database,key,label,17,false):'';
  return '<span class="unit-formula-effect" title="'+escapeHtml(label)+'">'+(orbIcon?.(step)||icon||escapeHtml(label))+suffix+'</span>';
}

const rateText=step=>operand(step.numerator,step.denominator);
const factor=(database,step,orbIcon)=>effectHtml(database,step,'('+rateText(step)+'倍)',orbIcon);
const scaled=step=>step.numerator!==step.denominator;

export function damageFactorsHtml(database,steps,orbIcon){
  const factors=new Set();
  for(const step of steps){
    let html='';
    if(step.operation===0&&scaled(step))html=factor(database,step,orbIcon);
    if(step.operation===2&&step.effect===22)html=effectHtml(database,step,'(1ダメージ)');
    if(step.operation===6)html=effectHtml(database,step,'(＋'+formatNumber(Math.trunc(step.subject*step.numerator/step.denominator))+')',orbIcon);
    if(html)factors.add(html);
  }
  return [...factors].join('');
}

export function damageFormulaHtml(database,label,formula,orbIcon){
  let previous=formula.base;
  const rows=[];
  for(const step of formula.steps){
    const {operation,numerator,denominator,subject,result}=step;
    if(operation===0&&numerator===denominator)continue;
    const multiplier=factor(database,step,orbIcon),amount=value(previous);
    const expression=['trunc('+amount+' × '+multiplier+')',amount+' ＋ '+effectHtml(database,step,'('+formatNumber(numerator)+')'),
      effectHtml(database,step,'')+' '+amount+' → '+value(result),'round('+amount+' × '+multiplier+')',
      amount+' ＋ trunc('+amount+' × '+multiplier+')','max('+amount+', '+value(numerator)+')',
      amount+' ＋ trunc('+value(subject)+' × '+multiplier+')'][operation];
    rows.push('<li><span>'+(operation===2?expression:expression+' ＝ '+value(result))+'</span></li>');
    previous=result;
  }
  return '<section class="unit-formula"><h4>'+escapeHtml(label)+'</h4>'+
    (rows.length?'<ol>'+rows.join('')+'</ol>':'<p>'+value(formula.base)+'</p>')+'</section>';
}

export function defenseFormulaHtml(database,hp,steps,effectiveHp,orbIcon){
  if(effectiveHp==null)return '';
  const expression=steps.length?'round('+value(hp)+steps.map(step=>' ÷ '+factor(database,step,orbIcon)).join('')+') ＝ '+value(effectiveHp):value(hp);
  return '<section class="unit-formula"><h4>体力</h4><p>'+expression+'</p></section>';
}
