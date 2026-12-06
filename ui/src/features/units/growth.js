import {createLevelControl} from '../../shared/browser/level-control.js';
import {escapeHtml,formatNumber} from './view.js';

const compact=new Intl.NumberFormat('ja-JP',{notation:'compact',maximumFractionDigits:1});
export function createUnitGrowth(readCurrent,{
  prefix='unit-growth',axis='Lv',note='表と同じお宝・にゃんコンボ・本能・本能玉で、各Lvの出撃時の体力と攻撃力を計算します。',
}={}) {
  const element=id=>document.getElementById(prefix+'-'+id);
  const label=value=>axis==='Lv'?'Lv'+value:value+'%';
  const previousLabel=axis==='Lv'?'前Lv':'前の倍率';
  const levelControl=createLevelControl(element('level'),'グラフの確認'+(axis==='Lv'?'Lv':'倍率'));
  let rows=[],key='',sourceLevel=0,current;
  function draw() {
    if(!rows.length)return;
    levelControl.sync();
    const index=Math.max(1,Math.min(rows.length,Number(element('level').value)||1))-1;
    const row=rows[index],previous=rows[index-1],first=rows[0],last=rows.at(-1),selected=row.level;
    const width=Math.max(225,element('chart').clientWidth),height=230,left=52,right=12,top=12,bottom=30;
    const plotWidth=width-left-right,plotHeight=height-top-bottom;
    const maximum=Math.max(1,...rows.flatMap(row=>[row.hp,row.attack]));
    const base=10**Math.floor(Math.log10(Math.max(1,maximum/4))),step=[1,2,5,10].find(value=>value*base>=maximum/4)*base;
    const upper=Math.ceil(maximum/step)*step;
    const x=level=>left+(level-first.level)/Math.max(1,last.level-first.level)*plotWidth,y=value=>top+(1-value/upper)*plotHeight;
    const xStep=Math.max(10,Math.ceil(last.level/Math.max(2,Math.floor(plotWidth/65))/10)*10);
    const levels=[...new Set([first.level,...Array.from({length:Math.floor(last.level/xStep)},(_,index)=>(index+1)*xStep),last.level])];
    const grid=Array.from({length:Math.round(upper/step)+1},(_,index)=>index*step).map(value=>'<line class="unit-radar-grid" x1="'+left+'" y1="'+y(value)+'" x2="'+(width-right)+'" y2="'+y(value)+'"/><text x="'+(left-6)+'" y="'+y(value)+'" text-anchor="end" dominant-baseline="middle">'+compact.format(value)+'</text>').join('');
    const ticks=levels.map(level=>'<text x="'+x(level)+'" y="'+(height-12)+'" text-anchor="middle">'+level+'</text>').join('');
    const selectedX=x(selected),series=['hp','attack'];
    const lines=series.map((name,index)=>'<polyline class="unit-growth-series series-'+index+'" points="'+rows.map(row=>x(row.level)+','+y(row[name])).join(' ')+'"/>').join('');
    const points=series.map((name,index)=>({index,y:y(row[name]),value:formatNumber(row[name])})).sort((a,b)=>a.y-b.y);
    const boxHeight=20,gap=4;
    const boxWidth=Math.max(49,...points.map(point=>point.value.length*8+12));
    const boxX=selectedX+boxWidth+12<=width-right?selectedX+10:selectedX-boxWidth-10;
    const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
    const firstY=clamp(points[0].y-boxHeight-6,top,height-bottom-2*boxHeight-gap);
    const secondY=clamp(points[1].y+6,firstY+boxHeight+gap,height-bottom-boxHeight);
    const dots=series.map((name,index)=>'<circle class="unit-growth-dot series-'+index+'" cx="'+selectedX+'" cy="'+y(row[name])+'" r="'+(index?4.5:6)+'"/>').join('');
    const labels=points.map((point,index)=>'<g class="unit-growth-value series-'+point.index+'" transform="translate('+boxX+','+(index?secondY:firstY)+')">'+
      '<rect width="'+boxWidth+'" height="'+boxHeight+'" rx="3"/><text x="'+(boxWidth/2)+'" y="'+(boxHeight/2)+'" text-anchor="middle" dominant-baseline="central">'+point.value+'</text></g>').join('');
    const cursor='<line class="unit-growth-selected" x1="'+selectedX+'" x2="'+selectedX+'" y1="'+top+'" y2="'+(height-bottom)+'"/>';
    const marker=current.level!=null?'<line class="unit-growth-current" x1="'+x(current.level)+'" x2="'+x(current.level)+'" y1="'+top+'" y2="'+(height-bottom)+'"/>':'';
    element('chart').innerHTML='<svg viewBox="0 0 '+width+' '+height+'" role="img" aria-label="'+escapeHtml(current.form.name)+'の'+(axis==='Lv'?'Lv':'倍率')+'別体力・攻撃力"><title>'+escapeHtml(current.form.name)+'の成長</title>'+grid+cursor+marker+lines+dots+labels+ticks+'<text x="'+(width-right)+'" y="'+(height-12)+'" text-anchor="end" dy="12">'+axis+'</text></svg>';
    element('point').textContent=label(selected)+'　体力 '+formatNumber(row.hp)+(previous?'（'+previousLabel+' +'+formatNumber(row.hp-previous.hp)+'）':'')+' / 攻撃力 '+formatNumber(row.attack)+(previous?'（'+previousLabel+' +'+formatNumber(row.attack-previous.attack)+'）':'');
    const checkpoints=axis==='Lv'?[1,10,20,30,40,50,60,80,100,120,140,160,180,200]:levels;
    const shown=new Set([first.level,...checkpoints,current.level,selected,last.level]);
    element('values').innerHTML='<table class="db-table"><thead><tr><th scope="col">'+(axis==='Lv'?'Lv':'倍率')+
      '</th><th scope="col">体力</th><th scope="col">'+previousLabel+'から</th><th scope="col">攻撃力</th><th scope="col">'+previousLabel+
      'から</th></tr></thead><tbody>'+rows.map((row,index)=>{
        if(!shown.has(row.level))return '';
        const before=rows[index-1];
        const difference=key=>before?'+'+formatNumber(row[key]-before[key]):'—';
        return '<tr'+(row.level===selected?' class="is-selected"':'')+'><th scope="row">'+(axis==='Lv'?row.level:label(row.level))+
          '</th><td>'+formatNumber(row.hp)+'</td><td>'+difference('hp')+'</td><td>'+formatNumber(row.attack)+'</td><td>'+difference('attack')+'</td></tr>';
      }).join('')+'</tbody></table>';
  }
  function moveToCurrent(){
    const index=rows.findIndex(row=>row.level===current.level);
    if(index>=0)element('level').value=index+1;
  }
  let revision=0;
  async function update() {
    if(!element('panel').open)return;
    const source=readCurrent();
    if(!source)return;
    const version=++revision,next=source.key+':'+source.form.code;
    if(key!==next){
      try{
        const loaded=await source.buildRows();
        if(version!==revision)return;
        rows=loaded;key=next;
      }catch(error){
        if(version===revision)element('note').textContent=error.message;
        return;
      }
    }
    current=source;
    element('level').max=rows.length;
    if(sourceLevel!==current.level||element('name').dataset.form!==current.form.code)moveToCurrent();
    element('current').disabled=current.level==null;
    sourceLevel=current.level;element('name').dataset.form=current.form.code;
    element('name').textContent=current.form.name+' / '+label(rows[0].level)+'〜'+label(rows.at(-1).level)+(current.level==null?'':' / 表の'+label(current.level));
    element('note').textContent=note;
    draw();
  }
  element('panel').addEventListener('toggle',update);
  element('level').addEventListener('input',draw);
  element('current').addEventListener('click',()=>{if(current)moveToCurrent();draw();});
  let lastWidth=0;
  new ResizeObserver(entries=>{const width=entries[0].contentRect.width;if(width!==lastWidth){lastWidth=width;if(rows.length&&element('panel').open)draw();}}).observe(element('chart'));
  update();return {update};
}
