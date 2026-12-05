const damageKind=kind=>kind<2?1:kind<4?2:3;
const randomStates=0xffffffff;

// 非ゼロの全乱数状態を剰余で振り分け、指定の抽選値区間に入る確率を返す。
function drawProbability(bound,start,end){
  const count=Math.floor(randomStates/bound),remainder=randomStates%bound;
  return ((end-start)*count+Math.min(end,remainder+1)-Math.min(start,remainder+1)-Number(!start))/randomStates;
}

function mergedRanges(ranges){
  const merged=[];
  for(const [left,right] of [...ranges].sort(([a],[b])=>a-b)){
    const last=merged.at(-1);
    if(last&&left<=last[1])last[1]=Math.max(last[1],right);
    else merged.push([left,right]);
  }
  return merged;
}

function contactProbability(raw,left,right,{positions,step,chance}){
  const start=Math.max(0,step>0?raw-right+1:left-raw);
  const end=Math.min(positions,step>0?raw-left+1:right-raw);
  return end>start?chance*drawProbability(positions,start,end):0;
}

export function buildDistanceDamage(geometry,damage,bands,enabled){
  const byRate=new Map(damage.map(([kind,rate,attacks])=>[kind+':'+rate,attacks]));
  const effects=new Map();
  for(const {band:{kind,left,right,hit,rate},positions,step,chance,repeats} of bands){
    if(!(enabled&(1<<kind))||left>=right)continue;
    const key=kind+':'+hit;
    if(!effects.has(key))effects.set(key,{
      kind,hit,positions,step,chance:drawProbability(100,0,Math.min(100,chance)),ranges:[],
    });
    const amount=(byRate.get(damageKind(kind)+':'+rate)?.[hit]??0)*repeats;
    effects.get(key).ranges.push({left,right,amount});
  }
  const contributions=geometry.ranges.slice(0,geometry.hitCount).map(([left,right],hit)=>({
    left,right:right+1,kind:-1,amount:byRate.get('0:100')?.[hit]??0,positions:1,step:1,chance:1,
  }));
  for(const effect of effects.values()){
    const contacts=mergedRanges(effect.ranges.map(({left,right})=>[left,right]));
    // 波動の重なりは一度だけ命中する。爆波は区画ごと、烈波は同じ位置で周期ごとに加算する。
    const ranges=effect.kind<2?contacts.map(([left,right])=>({left,right,amount:effect.ranges[0].amount})):effect.ranges;
    contributions.push(...ranges.map(range=>({...effect,...range})));
    effect.contacts=contacts;
    delete effect.ranges;
  }
  function partsAt(raw){
    const parts=Array(6).fill(0);
    for(const band of contributions){
      parts[band.kind+1]+=band.amount*contactProbability(raw,band.left,band.right,band);
    }
    return parts;
  }

  // 判定帯の端と、そこに抽選値の端を足した位置で傾きが変わる。
  const edges=new Set();
  for(const {left,right,positions,step,amount} of contributions){
    if(!amount)continue;
    const remainder=randomStates%positions;
    for(const draw of [0,1,remainder,remainder+1,positions-1]){
      if(draw<positions){
        edges.add(left+draw*step);
        edges.add(right+draw*step);
      }
    }
  }
  const points=[...edges].sort((a,b)=>a-b),sections=[];
  const kinds=Array(6).fill(false);
  let peak=0;
  const total=parts=>parts.reduce((sum,value)=>sum+value,0);
  for(let i=1;i<points.length;i++){
    const left=points[i-1],right=points[i],start=partsAt(left),end=partsAt(right-1);
    const max=Math.max(total(start),total(end));
    if(!max)continue;
    peak=Math.max(peak,max);
    start.forEach((part,index)=>{kinds[index]||=!!(part||end[index]);});
    sections.push({left,right,start,end});
  }
  return {
    sections,kinds,peak,expected:[...effects.values()].some(effect=>effect.chance<1||effect.positions>1),
    at(raw){
      const parts=partsAt(raw);
      const contact=[...effects.values()].flatMap(effect=>{
        const probability=effect.contacts.reduce((sum,[left,right])=>sum+contactProbability(raw,left,right,effect),0);
        return probability?[{kind:effect.kind,hit:effect.hit,probability}]:[];
      });
      return {parts,total:total(parts),contact};
    },
  };
}
