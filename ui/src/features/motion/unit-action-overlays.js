import {loadStageDatabase} from '../../shared/game/stages.js';
import {loadStageScene,paintStageScene} from '../stages/native-media.js';
import {NativeWebGLRenderer} from './native-webgl-renderer.js';

// 戦闘内部10刻みを描画1、4刻みを図鑑の距離1として扱う。味方の前方は左。
const pixelsPerDistance=.4,stageOrigin=[10000,460];
const receive='#83e3ef',castle='#fbce79';
const directColor='#58acf5';
const hitColors=['#7bbcff','#ff9e71','#d4a3fa'];
const effectColors=['#64d9fb','#9cc6ff','#fa83e7','#c5a4ff','#ffb04b'];
const effectNames=['波動','小波動','烈波','小烈波','爆波'];
const fmt=new Intl.NumberFormat('ja',{maximumFractionDigits:2});
const distance=value=>fmt.format((-value/4)||0);

export function actionProjection(width,height,camera){
  const {zoom,center,y}=camera;
  return {
    x:value=>width/2+(value-center)*zoom,
    y:value=>height*.72+(value-y)*zoom,
    width,height,zoom,
    fromX:value=>center+(value-width/2)/zoom,
  };
}

export function createUnitActionOverlays(panel,schedule){
  const back=panel.querySelector('[data-action-background]'),sheet=panel.querySelector('[data-action-overlay]');
  const menu=panel.querySelector('[data-action-stage]'),legend=panel.querySelector('[data-action-legend]');
  const coordinates=panel.querySelector('[data-action-coordinates]'),board=panel.querySelector('[data-action-distance]');
  const chart=panel.querySelector('[data-action-chart]'),chartCaption=panel.querySelector('[data-action-damage-caption]');
  const tip=panel.querySelector('[data-action-damage-tip]');
  const labels=Array.from({length:3},()=>document.createElement('span'));
  coordinates.append(...labels);
  let chartKey,chartData,hover,effectCount=0;
  const backgroundStatus=panel.querySelector('[data-action-background-status]');
  const inputs=new Map([...panel.querySelectorAll('[data-action-layer]')].map(input=>[input.dataset.actionLayer,input]));
  const show=key=>inputs.get(key).checked;
  const backgrounds=new Map();
  let scene,backgroundRenderer,backgroundVersion=0,renderKey,catalog,legendKey;

  function background(){
    menu.disabled=!show('background');
    back.hidden=true;
    backgroundStatus.textContent='';
    const version=++backgroundVersion;
    if(!show('background'))return;
    const id=Number(menu.value);
    if(!backgrounds.has(id)){
      if(backgrounds.size>=4)backgrounds.delete(backgrounds.keys().next().value);
      backgrounds.set(id,loadStageScene({background:id,width:50000,castle:null,castleSet:3,enemyCastle:null},{
        center:stageOrigin[0],zoom:.09,focus:4,viewportWidth:1920,
        showEnemy:false,showPlayer:false,showEffects:false,
      }).catch(error=>{backgrounds.delete(id);throw error;}));
    }
    scene=null;
    renderKey=null;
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

  function paintBackground(view,pixelSize){
    if(!show('background')||!scene)return;
    const {width,height,x,y}=view,layout=scene.layout;
    // 背景の地形は描画座標960ごとに繰り返す。
    const center=view.fromX(width/2),phase=((center%960)+960)%960;
    const key=[menu.value,width,height,phase,y(0),pixelSize[0],pixelSize[1],view.zoom].join(':');
    if(renderKey===key)return;
    renderKey=key;
    sizeCanvas(back,pixelSize);
    backgroundRenderer??=new NativeWebGLRenderer(back);
    const version=backgroundVersion;
    // 原本の背景命令を戦闘世界座標へ戻し、個体と同じカメラに投影する。
    paintStageScene(back,scene,backgroundRenderer,null,{
      logicalWidth:width,logicalHeight:height,
      isCurrent:()=>version===backgroundVersion&&key===renderKey,
      projectPoint:(value,axis)=>axis?
        y((value-layout.y_origin)/layout.zoom+layout.y_origin-layout.y_offset-stageOrigin[1]):
        x((value-layout.viewport_width/2)/layout.zoom+layout.center-stageOrigin[0]+center-phase),
    }).then(result=>{
      if(version===backgroundVersion&&key===renderKey&&result)back.hidden=false;
    }).catch(error=>{
      if(version===backgroundVersion&&key===renderKey)backgroundStatus.textContent=error.message;
    });
  }

  function rulerStep(zoom){
    const interval=78/(pixelsPerDistance*zoom),power=10**Math.floor(Math.log10(interval));
    return [1,2,5,10].find(n=>n*power>=interval)*power;
  }

  function segments(geometry,row){
    const active=show('hit')?row?.hit:0,lanes=[];
    if(geometry)geometry.ranges.slice(0,geometry.hitCount).forEach(([left,right],index)=>{
      if(show('ranges')||active===index+1){
        lanes.push({color:hitColors[index],name:'第'+(index+1)+'撃 '+distance(right)+'〜'+distance(left),
          bands:[{left,right}],active:active===index+1});
      }
    });
    if(show('secondary')){
      const bands=row?.bands??[];
      const kinds=new Set(bands.map(band=>band.kind));
      for(const kind of kinds)lanes.push({color:effectColors[kind],name:effectNames[kind],bands:bands.filter(band=>band.kind===kind),active:true});
    }
    return lanes;
  }

  function paintScene(view,pixelSize,pose,geometry,lanes){
    sizeCanvas(sheet,pixelSize);
    const ctx=sheet.getContext('2d'),{width,height,x,y}=view;
    ctx.setTransform(pixelSize[0]/width,0,0,pixelSize[1]/height,0,0);
    ctx.clearRect(0,0,width,height);
    const origin=x(pose.x),originY=y(pose.y);
    const place=raw=>x(pose.x+raw/10);
    const line=(at,top,bottom,color)=>{
      ctx.setLineDash([6,4]);
      ctx.beginPath();ctx.moveTo(at,top);ctx.lineTo(at,bottom);
      ctx.strokeStyle='#091322';ctx.lineWidth=4;ctx.stroke();
      ctx.strokeStyle=color;ctx.lineWidth=2;ctx.stroke();
    };
    const label=(index,text,at,top,color)=>{
      const element=labels[index];
      element.hidden=!text;
      if(!text)return;
      if(element.textContent!==text)element.textContent=text;
      element.style.left=Math.round(at)+'px';
      element.style.top=Math.round(top)+'px';
      element.style.color=color;
    };
    labels.forEach(element=>{element.hidden=true;});
    if(show('sense')&&geometry){
      for(const [index,name,range,color,top] of [[0,'感知',geometry.range,receive,9],[1,'城感知',geometry.castleRange,castle,35]]){
        if(index===1&&geometry.castleRange===geometry.range)continue;
        const at=place(-range);
        if(at<0||at>width)continue;
        line(at,top+19,height,color);
        label(index,name+' '+distance(-range),Math.max(55,Math.min(width-55,at)),top,color);
      }
    }
    if(show('origin')&&origin>=0&&origin<=width){
      line(origin,8,height,'#e1ebf8');
      ctx.setLineDash([]);
      ctx.beginPath();ctx.moveTo(origin-6,originY);ctx.lineTo(origin+6,originY);ctx.moveTo(origin,originY-6);ctx.lineTo(origin,originY+6);
      ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
      const coords='原点   X '+fmt.format(Math.round(pose.x*10))+' / Y '+fmt.format(Math.round(pose.y*10));
      label(2,coords,Math.max(83,Math.min(width-83,origin+83)),Math.max(8,Math.min(height-27,originY-26)),'#fff');
    }
    ctx.setLineDash([]);
    for(const {color,bands,active} of lanes)if(active)for(const {left,right} of bands){
      const a=place(left),b=place(right);
      ctx.fillStyle='#091322';ctx.fillRect(a-1,originY+4,Math.max(4,b-a+2),8);
      ctx.fillStyle=color;ctx.fillRect(a,originY+5,Math.max(2,b-a),6);
    }
  }

  function showTip(){
    if(!hover||!chartData?.enabled){tip.hidden=true;return;}
    const {width,origin,zoom,distribution}=chartData;
    const raw=Math.round((hover-origin)*10/zoom);
    const section=distribution.find(item=>item.left<=raw&&raw<item.right);
    const parts=section?.parts.flatMap((value,index)=>value?[(index?effectNames[index-1]:'通常')+' '+fmt.format(value)]:[]);
    tip.textContent='距離 '+distance(raw)+'  /  合計 '+fmt.format(section?.total??0)+(parts?.length>1?'（'+parts.join(' / ')+'）':'');
    tip.hidden=false;
    tip.style.left=Math.max(4,Math.min(width-tip.offsetWidth-4,hover+12))+'px';
  }

  function paintChart(view,pixelSize,pose,geometry,lanes,distribution){
    const origin=view.x(pose.x),showDamage=show('damage'),ruler=show('ruler');
    const key=[Math.round(origin*100),view.zoom,view.width,pixelSize[0],showDamage,ruler,JSON.stringify(lanes)].join(':');
    if(key===chartKey&&chartData?.distribution===distribution)return;
    chartKey=key;
    const width=view.width;
    chartData={width,origin,zoom:view.zoom,distribution,enabled:showDamage};
    board.hidden=!showDamage&&!lanes.length&&!ruler;
    chartCaption.hidden=!showDamage;
    if(board.hidden)return;
    const directLanes=show('ranges')||show('hit')?geometry?.hitCount??0:0;
    const laneSlots=directLanes+(show('secondary')?effectCount:0);
    const height=(showDamage?96:4)+Math.max(laneSlots,lanes.length)*12+(ruler?26:6);
    chart.style.height=height+'px';
    const ratio=pixelSize[0]/width;
    sizeCanvas(chart,[pixelSize[0],Math.round(height*ratio)]);
    const ctx=chart.getContext('2d');
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,width,height);
    ctx.font='600 12px "KBCS Roboto", system-ui, sans-serif';
    ctx.textAlign='left';
    const pos=raw=>origin+raw*view.zoom/10;
    const baseline=height-(ruler?22:3),plotBottom=baseline-Math.max(laneSlots,lanes.length)*12-4;
    if(showDamage){
      const max=Math.max(1,...distribution.map(item=>item.total));
      const ticks=distribution.length?[0,.5,1]:[0];
      for(const fraction of ticks){
        const y=plotBottom-(plotBottom-8)*fraction;
        ctx.fillStyle='#364e6d';ctx.fillRect(0,y,width,1);
      }
      for(const [left,right,parts] of distribution.map(item=>[pos(item.left),pos(item.right),item.parts])){
        if(right<0||left>width)continue;
        let y=plotBottom;
        parts.forEach((value,index)=>{
          if(!value)return;
          const size=Math.max(1,value/max*(plotBottom-8));
          y-=size;
          ctx.fillStyle=index?effectColors[index-1]:directColor;
          ctx.fillRect(left,y,right-left,size);
        });
      }
      for(const fraction of ticks){
        const label=fmt.format(Math.round(max*fraction));
        const y=Math.max(13,plotBottom-(plotBottom-8)*fraction-3);
        ctx.fillStyle='#101e35';ctx.fillRect(4,y-11,ctx.measureText(label).width+6,14);
        ctx.fillStyle='#f4f8ff';ctx.fillText(label,7,y);
      }
    }
    lanes.forEach(({color,bands,active},index)=>{
      const y=baseline-(index+1)*12;
      for(const {left,right} of bands){
        const a=pos(left),b=pos(right);
        if(b<0||a>width)continue;
        ctx.fillStyle=color;
        ctx.globalAlpha=active?1:.68;
        ctx.fillRect(a,y,Math.max(2,b-a),9);
        ctx.globalAlpha=1;
        ctx.strokeStyle=color;ctx.strokeRect(a+.5,y+.5,Math.max(1,b-a-1),8);
      }
    });
    if(ruler){
      const step=rulerStep(view.zoom),low=(origin-width)/(pixelsPerDistance*view.zoom),high=origin/(pixelsPerDistance*view.zoom);
      ctx.fillStyle='#a8bfdc';ctx.fillRect(0,baseline,width,1);
      ctx.textAlign='center';
      for(let value=Math.ceil(low/step)*step;value<=high;value+=step){
        const at=pos(-value*4);
        ctx.fillRect(at,baseline,1,5);
        if(at>20&&at<width-20)ctx.fillText(fmt.format(value||0),at,baseline+17);
      }
    }
    showTip();
  }

  function paint(view,pixelSize,pose,geometry,row,distribution){
    paintBackground(view,pixelSize);
    const lanes=segments(geometry,row);
    paintScene(view,pixelSize,pose,geometry,lanes);
    paintChart(view,pixelSize,pose,geometry,lanes,distribution);
    const entries=lanes.map(({color,name})=>[color,name]);
    const effects=new Set(distribution.flatMap(item=>item.parts.flatMap((amount,index)=>index&&amount?[index-1]:[])));
    if(show('damage')){
      entries.unshift([directColor,'通常攻撃']);
      for(const kind of effects)if(!entries.some(([,name])=>name===effectNames[kind]))entries.push([effectColors[kind],effectNames[kind]]);
    }
    const key=JSON.stringify(entries);
    if(legendKey!==key){
      legendKey=key;
      legend.replaceChildren(...entries.map(([color,caption])=>{
        const item=document.createElement('span'),swatch=document.createElement('i');
        swatch.style.background=color;item.append(swatch,caption);
        return item;
      }));
    }
  }

  function distances(geometry,rows,offset,distribution){
    const values=[];
    if(show('sense')&&geometry)values.push(offset-geometry.range/10,offset-geometry.castleRange/10);
    if((show('ranges')||show('hit'))&&geometry)for(const [a,b] of geometry.ranges.slice(0,geometry.hitCount))values.push(offset+a/10,offset+b/10);
    if(show('secondary'))for(const row of rows)for(const band of row.bands)values.push(offset+band.left/10,offset+band.right/10);
    if(show('damage')&&distribution.length)values.push(offset+distribution[0].left/10,offset+distribution.at(-1).right/10);
    return values;
  }

  chart.addEventListener('pointermove',event=>{hover=event.clientX-chart.getBoundingClientRect().left;showTip();});
  chart.addEventListener('pointerleave',()=>{hover=undefined;showTip();});
  for(const [key,input] of inputs)input.addEventListener('change',()=>{
    if(key==='background')background();
    chartKey=undefined;schedule();
  });
  menu.addEventListener('change',background);
  return {open,paint,distances,setEffectCount(count){effectCount=count;chartKey=undefined;}};
}

function sizeCanvas(canvas,[width,height]){
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
}
