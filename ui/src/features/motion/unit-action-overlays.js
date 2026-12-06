import {loadStageDatabase} from '../../shared/game/stages.js';
import {loadStageScene,prepareStagePaint} from '../stages/native-media.js';

// 戦闘内部10刻みを描画1、4刻みを図鑑の距離1として扱う。
const pixelsPerDistance=.4,stageCenter=10000,twoRowPlayfieldHeight=449;
const originColor='#f1f6ff',receive='#83e3ef',castle='#fbce79',hurtColor='#f3a6e7';
const hitColors=['#7bbcff','#ff9e71','#d4a3fa'];
const effectColors=['#64d9fb','#9cc6ff','#fa83e7','#c5a4ff','#ffb04b'];
const effectNames=['波動','小波動','烈波','小烈波','爆波'];
const laterEffectColors=[
  ['#55ead5','#b1ec86'],['#6aa1fa','#95acdc'],['#ff8fad','#efa9de'],
  ['#a696ff','#e5bafa'],['#ffdb71','#fa7b65'],
];
const totalColor='#f4f8ff';
const hitDashes=[[],[7,4],[2,5]];
const fmt=new Intl.NumberFormat('ja',{maximumFractionDigits:2});
const guideLabelOffset=13;
const axisDrop=6,guideFootroom=axisDrop+guideLabelOffset+20;
const afterglowFrames=5;
const hitColor=[1,.27,.31];

function damageSeriesStyle({kind,hit},hitCount){
  const strike='第'+(hit+1)+'撃';
  return {
    name:kind<0?(hitCount>1?strike:'通常攻撃'):(hitCount>1?strike+'の':'')+effectNames[kind],
    color:kind<0?hitColors[hit]:hit===0?effectColors[kind]:laterEffectColors[kind][hit-1],
    dash:hitDashes[hit],
  };
}

function damagePaths(sections,x,y,baseline,values){
  const line=new Path2D(),area=new Path2D();
  let edge;
  const end=()=>{
    area.lineTo(x(edge),baseline);
    area.closePath();
    edge=undefined;
  };
  for(const section of sections){
    const [start,finish]=values(section),{left,right}=section;
    if(edge!==undefined&&(left!==edge||(!start&&!finish)))end();
    if(!start&&!finish)continue;
    if(edge===undefined){
      area.moveTo(x(left),baseline);
      line.moveTo(x(left),y(start));
    }
    area.lineTo(x(left),y(start));area.lineTo(x(right),y(finish));
    line.lineTo(x(left),y(start));line.lineTo(x(right),y(finish));
    edge=right;
  }
  if(edge!==undefined)end();
  return {line,area};
}

export function actionProjection(width,height,camera,groundY,stageY){
  const {zoom,center}=camera;
  // 二段編成の上段スロットまでを使い、距離ラベルの分だけ下端を空ける。
  const foot=Math.min(groundY*height/twoRowPlayfieldHeight+8,height-guideFootroom);
  return {
    x:value=>width/2+(value-center)*zoom,
    y:value=>foot+value*zoom,
    width,height,zoom,stageY,
    fromX:value=>center+(value-width/2)/zoom,
  };
}

export function createUnitActionOverlays(panel,schedule,forward){
  const distance=value=>fmt.format((forward*value/4)||0);
  const sheet=panel.querySelector('[data-action-overlay]');
  const menu=panel.querySelector('[data-action-stage]'),guideLegend=panel.querySelector('[data-action-guide-legend]');
  const damageLegend=panel.querySelector('[data-action-damage-legend]'),damageTitle=panel.querySelector('[data-action-damage-title]');
  const coordinates=panel.querySelector('[data-action-coordinates]'),board=panel.querySelector('[data-action-distance]');
  const chart=panel.querySelector('[data-action-chart]'),chartCaption=panel.querySelector('[data-action-damage-caption]');
  const plot=panel.querySelector('[data-action-distance-plot]');
  const tip=panel.querySelector('[data-action-damage-tip]');
  const labels=Array.from({length:3},()=>document.createElement('span'));
  for(const label of labels)label.className='unit-action-distance-value';
  coordinates.append(...labels);
  const rangeLabels=[];
  let chartKey,chartData,hover,tipPaint,tipWidth=0,tipRaw,tipDistribution;
  let legendDistribution,guideLegendKey,damageStyles=[];
  const backgroundStatus=panel.querySelector('[data-action-background-status]');
  const inputs=new Map([...panel.querySelectorAll('[data-action-layer]')].map(input=>[input.dataset.actionLayer,input]));
  const show=key=>inputs.get(key).checked;
  const backgrounds=new Map();
  let scene,backgroundVersion=0,catalog,sceneKey;

  function background(){
    menu.disabled=!show('background');
    backgroundStatus.textContent='';
    const version=++backgroundVersion;
    if(!show('background'))return;
    const id=Number(menu.value);
    if(!backgrounds.has(id)){
      if(backgrounds.size>=4)backgrounds.delete(backgrounds.keys().next().value);
      backgrounds.set(id,loadStageScene({background:id,width:50000,castle:null,castleSet:3,enemyCastle:null},{
        center:stageCenter,zoom:.09,focus:4,viewportWidth:1920,battleRows:2,
        showEnemy:false,showPlayer:false,showEffects:false,
      }).then(async result=>({layout:result.layout,draw:await prepareStagePaint(result)}))
        .catch(error=>{backgrounds.delete(id);throw error;}));
    }
    scene=null;
    backgrounds.get(id).then(result=>{
      if(version!==backgroundVersion)return;
      scene=result;
      schedule();
    }).catch(error=>{if(version===backgroundVersion)backgroundStatus.textContent=error.message;});
  }

  function open(){
    if(!catalog){
      catalog=loadStageDatabase().then(({stages})=>{
        const names=new Map();
        for(const stage of stages){
          if(!stage.missing&&Number.isInteger(stage.background)&&!names.has(stage.background))names.set(stage.background,stage.name);
        }
        const chosen=menu.value;
        menu.replaceChildren(...[...names].sort(([a],[b])=>a-b).map(([id,name])=>new Option('背景 '+id+' · '+name,id)));
        if(names.has(Number(chosen)))menu.value=chosen;
      }).catch(()=>{catalog=null;});
    }
    if(!scene&&show('background'))background();
  }

  function paintBackground(renderer,view){
    if(!show('background')||!scene)return;
    const {width,x,y,stageY}=view,layout=scene.layout;
    // 背景も個体と同じ描画先へ先に出す。加算・乗算は背景色を受けて合成する。
    const center=view.fromX(width/2),phase=((center%960)+960)%960;
    scene.draw(renderer,(value,axis)=>axis?
      y((value-layout.y_origin)/layout.zoom+layout.y_origin-layout.y_offset-stageY):
      x((value-layout.viewport_width/2)/layout.zoom+layout.center-stageCenter+center-phase));
  }

  function rulerStep(zoom){
    const interval=78/(pixelsPerDistance*zoom),power=10**Math.floor(Math.log10(interval));
    return [1,2,5,10].find(n=>n*power>=interval)*power;
  }

  function segments(geometry,rows,frame){
    const hits=new Map(),effects=new Map(),lanes=[];
    const showHit=show('hit'),showEffects=show('secondary'),base=show('ranges');
    // 実際の発生フレームから逆算するので、コマ送りでも再生中と同じ余韻になる。
    for(let age=0;(showHit||showEffects)&&age<=afterglowFrames&&frame>=age;age++){
      const row=rows[frame-age];
      if(!row)continue;
      const strength=(1-age/(afterglowFrames+1))**2;
      if(showHit&&row.hit&&!hits.has(row.hit))hits.set(row.hit,strength);
      if(showEffects)for(const {kind,left,right,hit,pulse} of row.bands){
        if(!effects.has(kind))effects.set(kind,new Map());
        const bands=effects.get(kind),key=[hit,left,right].join(':');
        const phase=kind===4?(pulse>2?pulse-2:pulse):0;
        if(!bands.has(key))bands.set(key,{left,right,strength,stagger:5*hit+4*phase});
      }
    }
    if(geometry)geometry.ranges.slice(0,geometry.hitCount).forEach(([left,right],index)=>{
      const strength=hits.get(index+1)??0;
      if(base||strength){
        const name=geometry.hitCount===1?'攻撃範囲':'第'+(index+1)+'撃';
        lanes.push({color:hitColors[index],name,base,lift:8*index,bands:[{left,right,strength}]});
      }
    });
    const hitCount=geometry?.hitCount??1;
    for(const [kind,bands] of [...effects].sort(([a],[b])=>a-b)){
      lanes.push({color:effectColors[kind],name:effectNames[kind],base:false,lift:8*(hitCount+kind),bands:[...bands.values()]});
    }
    return lanes;
  }

  function positionGuides(geometry){
    const guides=[];
    if(show('origin'))guides.push({name:'原点',color:originColor,raw:0});
    if(show('sense')&&geometry){
      guides.push({name:'感知',color:receive,raw:forward*geometry.range});
      if(geometry.castleRange!==geometry.range)guides.push({name:'城感知',color:castle,raw:forward*geometry.castleRange});
    }
    return guides;
  }

  function label(element,text,x,y,color){
    element.hidden=!text;
    if(!text)return;
    if(element.textContent!==text)element.textContent=text;
    element.style.left=Math.round(x)+'px';
    element.style.top=Math.round(y)+'px';
    element.style.color=color;
  }

  function paintScene(view,pixelSize,pose,guides,sections,hurtRange,leaders){
    sizeCanvas(sheet,pixelSize);
    const ctx=sheet.getContext('2d'),{width,height,x,y}=view;
    const origin=x(pose.x),axisY=y(pose.y)+axisDrop;
    const key=[width,height,...pixelSize,origin.toFixed(2),axisY.toFixed(2),view.zoom,
      ...guides.map(({name,raw})=>name+raw),JSON.stringify(sections),hurtRange,...leaders.flat()].join(':');
    if(key===sceneKey)return;
    sceneKey=key;
    ctx.setTransform(pixelSize[0]/width,0,0,pixelSize[1]/height,0,0);
    ctx.clearRect(0,0,width,height);
    for(const label of labels)label.hidden=true;
    if(axisY<0||axisY>height)return;

    const stroke=(color,weight)=>{
      ctx.strokeStyle='#091322';ctx.lineWidth=4;ctx.stroke();
      ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.stroke();
    };
    ctx.setLineDash([]);
    const place=raw=>x(pose.x+raw/10);
    ctx.beginPath();
    for(const [left,right] of sections){
      ctx.moveTo(place(left),axisY);ctx.lineTo(place(right),axisY);
    }
    stroke('#c7d9ed',1.5);

    // 近い距離は数値の幅だけずらし、色の付いた実線で本来の位置からつなぐ。
    ctx.font='700 12px "KBCS Roboto", system-ui, sans-serif';
    const visible=guides.map((guide,index)=>{
      const text=distance(guide.raw);
      return {...guide,at:place(guide.raw),text,half:ctx.measureText(text).width/2+6,element:labels[index]};
    }).filter(guide=>guide.at>=0&&guide.at<=width).sort((a,b)=>a.at-b.at);
    let edge=3;
    for(const guide of visible){
      guide.center=Math.max(guide.at,edge+guide.half);
      edge=guide.center+guide.half+3;
    }
    edge=width-3;
    for(let index=visible.length-1;index>=0;index--){
      const guide=visible[index];
      guide.center=Math.min(guide.center,edge-guide.half);
      edge=guide.center-guide.half-3;
    }
    for(const {at,center,color,element,text,name} of visible){
      ctx.setLineDash([5,4]);
      ctx.beginPath();ctx.moveTo(at,axisY);ctx.lineTo(at,axisY-56);
      stroke(color,2);
      ctx.setLineDash([]);
      ctx.beginPath();ctx.moveTo(at,axisY);ctx.lineTo(at,axisY+7);ctx.lineTo(center,axisY+12);
      stroke(color,2.5);
      element.title=name+' '+text;
      label(element,text,center,axisY+guideLabelOffset,color);
    }
    if(hurtRange){
      const [left,right]=hurtRange.map(place),hurtY=axisY-8;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(left,hurtY-4);ctx.lineTo(left,hurtY);
      ctx.lineTo(right,hurtY);ctx.lineTo(right,hurtY-4);
      stroke(hurtColor,2.5);
    }
    for(const [labelX,labelBottom,boxX,boxTop,color] of leaders){
      ctx.beginPath();
      ctx.moveTo(labelX,labelBottom);
      ctx.lineTo(labelX,labelBottom+4);
      ctx.lineTo(boxX,boxTop-5);
      ctx.lineTo(boxX,boxTop);
      stroke(color,1.5);
    }
  }

  function paintBands(renderer,view,pose,lanes){
    const {x,width,y}=view,foot=y(pose.y);
    const leaders=[];
    for(const {color,name,bands,base,lift} of lanes){
      const rgb=[1,3,5].map(start=>parseInt(color.slice(start,start+2),16)/255);
      let anchor=null,anchorY=0,visibleWidth=0;
      for(const {left,right,strength,stagger=0} of bands){
        const bottom=foot+5-lift-stagger,top=bottom-25;
        const a=x(pose.x+left/10),b=Math.max(a+2,x(pose.x+right/10));
        if(b<0||a>width)continue;
        const visibleLeft=Math.max(0,a),visibleRight=Math.min(width,b);
        if(visibleRight-visibleLeft>=visibleWidth){
          visibleWidth=visibleRight-visibleLeft;
          anchor=(visibleLeft+visibleRight)/2;
          anchorY=top;
        }
        const tint=rgb.map((value,index)=>value+(hitColor[index]-value)*strength);
        const opacity=base ? .46+.28*strength : .74*strength;
        renderer.drawColorGeometry([a,top,a,bottom,b,bottom,b,top],[...tint,opacity],renderer.gl.TRIANGLE_FAN);
        // 枠の外寸を保ちながら、内側に暗い縁と色線を重ねる。
        const outline=(outer,inner,color)=>{
          const innerX=Math.min(inner,(b-a)/2),outerX=Math.min(outer,innerX/2);
          renderer.drawColorGeometry([
            a+outerX,top+outer,a+innerX,top+inner,
            a+outerX,bottom-outer,a+innerX,bottom-inner,
            b-outerX,bottom-outer,b-innerX,bottom-inner,
            b-outerX,top+outer,b-innerX,top+inner,
            a+outerX,top+outer,a+innerX,top+inner,
          ],color,renderer.gl.TRIANGLE_STRIP);
        };
        const edgeOpacity=base?1:strength;
        outline(0,3,[.035,.075,.13,edgeOpacity]);
        outline(1,3,[...tint,edgeOpacity]);
      }
      if(anchor===null)continue;
      const row=leaders.length;
      const element=rangeLabels[row]??=coordinates.appendChild(document.createElement('span'));
      const inset=Math.min(36,width/2);
      const labelX=Math.max(inset,Math.min(width-inset,anchor)),labelY=9+row*23;
      label(element,name,labelX,labelY,color);
      leaders.push([Math.round(labelX),labelY+21,Math.round(anchor),Math.round(anchorY),color]);
    }
    for(const element of rangeLabels.slice(leaders.length))element.hidden=true;
    return leaders;
  }

  function showTip(){
    tipPaint=0;
    if(hover===undefined||!chartData?.enabled||board.hidden){tip.hidden=true;return;}
    const {width,origin,zoom,distribution,styles}=chartData;
    const raw=Math.round((hover-origin)*10/zoom);
    if(tipRaw!==raw||tipDistribution!==distribution){
      tipRaw=raw;
      tipDistribution=distribution;
      const {parts,contact,total}=distribution.at(raw);
      const detail=parts.flatMap((value,index)=>{
        if(!value)return [];
        const probability=contact[index];
        const chance=probability?'（命中 '+(probability<.0001?'<0.01':fmt.format(probability*100))+'%）':'';
        return [styles[index].name+' '+fmt.format(value)+chance];
      });
      tip.textContent=['距離 '+distance(raw),'合計 '+fmt.format(total),...detail].join(' / ');
    }
    tip.hidden=false;
    tip.style.transform='translateX('+Math.max(4,Math.min(width-tipWidth-4,hover+12))+'px)';
  }

  function scheduleTip(){
    if(!tipPaint)tipPaint=requestAnimationFrame(showTip);
  }

  function paintChart(view,pixelSize,pose,distribution,hasGuides,styles){
    const origin=view.x(pose.x),showDamage=show('damage'),ruler=show('ruler');
    const key=[Math.round(origin*100),view.zoom,view.width,pixelSize[0],showDamage,ruler,hasGuides].join(':');
    if(key===chartKey&&chartData?.distribution===distribution)return;
    chartKey=key;
    const width=view.width;
    chartData={width,origin,zoom:view.zoom,distribution,styles,enabled:showDamage};
    plot.hidden=!showDamage&&!ruler;
    board.hidden=plot.hidden&&!hasGuides;
    chartCaption.hidden=!showDamage&&!hasGuides;
    damageTitle.hidden=damageLegend.hidden=!showDamage;
    damageTitle.textContent=distribution.expected?'距離別ダメージ（期待値）':'距離別ダメージ';
    if(hover!==undefined)scheduleTip();
    if(plot.hidden)return;
    const height=(showDamage?96:4)+(ruler?26:6);
    chart.style.height=height+'px';
    const ratio=pixelSize[0]/width;
    sizeCanvas(chart,[pixelSize[0],Math.round(height*ratio)]);
    const ctx=chart.getContext('2d');
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,width,height);
    ctx.font='600 12px "KBCS Roboto", system-ui, sans-serif';
    ctx.textAlign='left';
    const pos=raw=>origin+raw*view.zoom/10;
    const baseline=height-(ruler?22:3);
    if(showDamage){
      const max=Math.max(1,distribution.peak);
      const ticks=distribution.peak?[0,.5,1]:[0];
      for(const fraction of ticks){
        const y=baseline-(baseline-8)*fraction;
        ctx.fillStyle='#364e6d';ctx.fillRect(0,y,width,1);
      }
      const scale=(baseline-8)/max;
      const y=value=>baseline-value*scale;
      const sections=distribution.sections.filter(({left,right})=>pos(right)>=0&&pos(left)<=width);
      const profiles=styles.map((style,index)=>({...style,...damagePaths(sections,pos,y,baseline,
        ({start,end})=>[start[index],end[index]])}));
      // 各撃を0から重ね、同じ高さの線も破線間隔で判別できるようにする。
      ctx.globalAlpha=.22;
      for(const {color,area} of profiles){ctx.fillStyle=color;ctx.fill(area);}
      ctx.globalAlpha=1;
      ctx.lineWidth=2;
      for(const {color,dash,line} of profiles){
        ctx.setLineDash(dash);
        ctx.strokeStyle=color;
        ctx.stroke(line);
      }
      ctx.setLineDash([]);
      const total=damagePaths(sections,pos,y,baseline,({startTotal,endTotal})=>[startTotal,endTotal]).line;
      ctx.strokeStyle='#101e35';ctx.lineWidth=4;ctx.stroke(total);
      ctx.strokeStyle=totalColor;ctx.lineWidth=2;ctx.stroke(total);
      for(const fraction of ticks){
        const label=fmt.format(Math.round(max*fraction));
        const y=Math.max(13,baseline-(baseline-8)*fraction-3);
        ctx.fillStyle='#101e35';ctx.fillRect(4,y-11,ctx.measureText(label).width+6,14);
        ctx.fillStyle='#f4f8ff';ctx.fillText(label,7,y);
      }
    }
    if(ruler){
      const step=rulerStep(view.zoom),scale=forward/(pixelsPerDistance*view.zoom);
      const start=-origin*scale,end=(width-origin)*scale;
      const low=Math.min(start,end),high=Math.max(start,end);
      ctx.fillStyle='#a8bfdc';ctx.fillRect(0,baseline,width,1);
      ctx.textAlign='center';
      for(let value=Math.ceil(low/step)*step;value<=high;value+=step){
        const at=pos(forward*value*4);
        ctx.fillRect(at,baseline,1,5);
        if(at>20&&at<width-20)ctx.fillText(fmt.format(value||0),at,baseline+17);
      }
    }
  }

  function paintLegend(element,entries){
    element.replaceChildren(...entries.map(({color,name,line})=>{
      const item=document.createElement('span'),swatch=document.createElement('i');
      swatch.style.background=color;
      if(line)swatch.className='unit-action-legend-line';
      swatch.setAttribute('aria-hidden','true');
      item.append(swatch,name);
      return item;
    }));
  }

  function paint(renderer,view,pixelSize,pose,geometry,rows,frame,distribution,hurtRange){
    const guides=positionGuides(geometry);
    const lanes=segments(geometry,rows,frame),hurt=show('hurt')?hurtRange:null;
    const sections=guides.map(({raw})=>[raw,0]);
    for(const {bands} of lanes)for(const {left,right} of bands)sections.push([left,right]);
    if(hurt)sections.push(hurt);
    const leaders=paintBands(renderer,view,pose,lanes);
    paintScene(view,pixelSize,pose,guides,sections,hurt,leaders);
    const entries=hurt?[...guides,{name:'被弾範囲',color:hurtColor}]:guides;
    const key=entries.map(guide=>guide.name).join(':');
    if(guideLegendKey!==key){
      guideLegendKey=key;
      paintLegend(guideLegend,entries);
    }
    if(legendDistribution!==distribution){
      legendDistribution=distribution;
      damageStyles=distribution.series.map(series=>damageSeriesStyle(series,geometry.hitCount));
      paintLegend(damageLegend,damageStyles.length?[{color:totalColor,name:'合計',line:true},...damageStyles]:[]);
    }
    paintChart(view,pixelSize,pose,distribution,entries.length>0,damageStyles);
  }

  function distances(geometry,rows,offset,distribution,hurtRange){
    const values=[];
    if(show('sense')&&geometry)values.push(offset+forward*geometry.range/10,offset+forward*geometry.castleRange/10);
    if((show('ranges')||show('hit'))&&geometry)for(const [a,b] of geometry.ranges.slice(0,geometry.hitCount))values.push(offset+a/10,offset+b/10);
    if(show('secondary'))for(const row of rows)for(const band of row.bands)values.push(offset+band.left/10,offset+band.right/10);
    const {sections}=distribution;
    if(show('damage')&&sections.length)values.push(offset+sections[0].left/10,offset+sections.at(-1).right/10);
    if(show('hurt')&&hurtRange)for(const raw of hurtRange)values.push(offset+raw/10);
    return values;
  }

  new ResizeObserver(([entry])=>{
    tipWidth=entry.borderBoxSize[0].inlineSize;
    if(hover!==undefined)scheduleTip();
  }).observe(tip,{box:'border-box'});
  chart.addEventListener('pointermove',event=>{hover=event.offsetX;scheduleTip();});
  chart.addEventListener('pointerleave',()=>{hover=undefined;scheduleTip();});
  for(const [key,input] of inputs)input.addEventListener('change',()=>{
    if(key==='background')background();
    schedule();
  });
  menu.addEventListener('change',background);
  return {open,paintBackground,paint,distances};
}

function sizeCanvas(canvas,[width,height]){
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
}
