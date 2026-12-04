const damageKind=kind=>kind<2?1:kind<4?2:3;

// 波動の区間には同じ波の重複がある。烈波は周期単位、爆波は区画単位で1回だけ加える。
export function buildDistanceDamage(geometry,damage,frames){
  const byRate=new Map(damage.map(([kind,rate,attacks])=>[kind+':'+rate,attacks]));
  const pulses=new Map();
  for(const row of frames)for(const {kind,left,right,hit,pulse,rate} of row.bands){
    const key=[kind,hit,pulse,rate].join(':');
    if(!pulses.has(key))pulses.set(key,{kind,hit,rate,spans:new Map()});
    pulses.get(key).spans.set(left,Math.max(right,pulses.get(key).spans.get(left)??left));
  }
  const edges=new Map();
  function add(left,right,index,amount){
    if(!amount||left>=right)return;
    for(const [at,delta] of [[left,amount],[right,-amount]]){
      if(!edges.has(at))edges.set(at,Array(6).fill(0));
      edges.get(at)[index]+=delta;
    }
  }
  geometry.ranges.slice(0,geometry.hitCount).forEach(([left,right],hit)=>
    add(left,right+1,0,byRate.get('0:100')?.[hit]));
  for(const {kind,hit,rate,spans} of pulses.values()){
    const value=byRate.get(damageKind(kind)+':'+rate)?.[hit];
    let active;
    for(const [left,right] of [...spans].sort(([a],[b])=>a-b)){
      if(active&&left<=active[1])active[1]=Math.max(active[1],right);
      else{
        if(active)add(...active,kind+1,value);
        active=[left,right];
      }
    }
    if(active)add(...active,kind+1,value);
  }
  const sections=[],running=Array(6).fill(0);
  let previous=0;
  for(const [at,deltas] of [...edges].sort(([a],[b])=>a-b)){
    const total=running.reduce((sum,value)=>sum+value,0);
    if(total)sections.push({left:previous,right:at,parts:[...running],total});
    deltas.forEach((value,index)=>{running[index]+=value;});
    previous=at;
  }
  return sections;
}
