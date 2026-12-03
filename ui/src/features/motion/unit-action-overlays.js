import {loadStageDatabase} from '../../shared/game/stages.js';
import {loadStageScene,paintStageScene} from '../stages/native-media.js';
import {NativeWebGLRenderer} from './native-webgl-renderer.js';

// 戦闘内部10刻みを描画1、4刻みを図鑑の距離1として扱う。味方の前方は左。
const pixelsPerDistance=.4,stageOrigin=[10000,460];
const receive='#83e3ef',castle='#fbce79';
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
    const key=[menu.value,width,height,x(0),y(0),pixelSize[0],pixelSize[1],view.zoom].join(':');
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
        x((value-layout.viewport_width/2)/layout.zoom+layout.center-stageOrigin[0]),
    }).then(result=>{
      if(version===backgroundVersion&&key===renderKey&&result)back.hidden=false;
    }).catch(error=>{
      if(version===backgroundVersion&&key===renderKey)backgroundStatus.textContent=error.message;
    });
  }

  function paint(view,pixelSize,pose,geometry,row){
    paintBackground(view,pixelSize);
    sizeCanvas(sheet,pixelSize);
    const ctx=sheet.getContext('2d'),{width,height,x,y,zoom,fromX}=view;
    ctx.setTransform(pixelSize[0]/width,0,0,pixelSize[1]/height,0,0);
    ctx.clearRect(0,0,width,height);
    ctx.font='11px sans-serif';
    const origin=x(pose.x),originY=y(pose.y),axis=height-24;
    const place=raw=>x(pose.x+raw/10);
    const line=(from,to,color,dashed=false)=>{
      ctx.strokeStyle=color;ctx.setLineDash(dashed?[4,3]:[]);
      ctx.beginPath();ctx.moveTo(...from);ctx.lineTo(...to);ctx.stroke();
    };
    const text=(value,at,baseline,color,align='center')=>{
      if(at<0||at>width||baseline<9||baseline>height)return;
      ctx.textAlign=align;ctx.strokeStyle='#091322';ctx.lineWidth=3;
      ctx.strokeText(value,at,baseline);
      ctx.fillStyle=color;ctx.fillText(value,at,baseline);ctx.lineWidth=1;
    };
    const markers=[];
    if(show('sense')&&geometry){
      markers.push(['感知',-geometry.range,receive,16]);
      if(geometry.castleRange!==geometry.range)markers.push(['城感知',-geometry.castleRange,castle,32]);
    }
    for(const [label,raw,color,top] of markers){
      const at=place(raw);
      line([at,top+3],[at,axis],color,true);
      text(label+' '+distance(raw),Math.max(52,Math.min(width-52,at)),top,color);
    }

    if(show('origin')){
      line([origin,12],[origin,axis],'#d2dded',true);
      line([origin-5,originY],[origin+5,originY],'#fff');
      line([origin,originY-5],[origin,originY+5],'#fff');
      const coords='原点  X '+fmt.format(Math.round(pose.x*10))+' / Y '+fmt.format(Math.round(pose.y*10));
      text(coords,Math.max(4,Math.min(width-120,origin+8)),Math.max(18,Math.min(axis-10,originY-8)),'#fff','left');
    }

    if(show('ruler')){
      line([0,axis],[width,axis],'#8194aa');
      const interval=72/(pixelsPerDistance*zoom),power=10**Math.floor(Math.log10(interval));
      const step=([1,2,5,10].find(n=>n*power>=interval))*power;
      const low=(pose.x-fromX(width))/pixelsPerDistance,high=(pose.x-fromX(0))/pixelsPerDistance;
      for(let value=Math.ceil(low/step)*step;value<=high;value+=step){
        const at=x(pose.x-value*pixelsPerDistance);
        line([at,axis],[at,axis+5],'#bfcde0');
        text(fmt.format(value||0),at,axis+17,'#e4ecf7');
      }
    }

    const laneAxis=show('ruler')?axis-4:height-5;
    function bar(left,right,lane,color,active){
      const a=Math.max(1,Math.min(place(left),place(right))),b=Math.min(width-1,Math.max(place(left),place(right)));
      if(b<a)return;
      ctx.fillStyle=color;ctx.strokeStyle=color;ctx.setLineDash([]);
      ctx.globalAlpha=active ? .78 : .27;ctx.fillRect(a,lane,Math.max(2,b-a),9);
      ctx.globalAlpha=active?1:.65;ctx.strokeRect(a+.5,lane+.5,Math.max(1,b-a-1),8);
      ctx.globalAlpha=1;
    }
    let directRows=0;
    const currentHit=show('hit')?row?.hit:0;
    if(geometry){
      geometry.ranges.slice(0,geometry.hitCount).forEach(([left,right],index)=>{
        if(!show('ranges')&&currentHit!==index+1)return;
        bar(left,right,laneAxis-10-12*directRows++,hitColors[index],currentHit===index+1);
      });
    }
    const kinds=show('secondary')?[...new Set(row?.bands?.map(band=>band.kind)??[])].sort():[];
    for(const band of kinds.length?row.bands:[]){
      bar(band.left,band.right,laneAxis-10-12*(directRows+kinds.indexOf(band.kind)),effectColors[band.kind],true);
    }
    const list=[];
    if(geometry&&show('ranges'))geometry.ranges.slice(0,geometry.hitCount).forEach(([a,b],index)=>
      list.push([hitColors[index],'第'+(index+1)+'撃 '+distance(b)+'〜'+distance(a)]));
    else if(currentHit)list.push([hitColors[currentHit-1],'第'+currentHit+'撃']);
    for(const kind of kinds)list.push([effectColors[kind],effectNames[kind]]);
    const key=JSON.stringify(list);
    if(legendKey!==key){
      legendKey=key;
      legend.replaceChildren(...list.map(([color,caption])=>{
        const item=document.createElement('span'),swatch=document.createElement('i');
        swatch.style.background=color;item.append(swatch,caption);
        return item;
      }));
    }
  }

  function distances(geometry,rows,offset){
    const values=[];
    if(show('sense')&&geometry)values.push(offset-geometry.range/10,offset-geometry.castleRange/10);
    if((show('ranges')||show('hit'))&&geometry)for(const [a,b] of geometry.ranges.slice(0,geometry.hitCount))values.push(offset+a/10,offset+b/10);
    if(show('secondary'))for(const row of rows)for(const band of row.bands)values.push(offset+band.left/10,offset+band.right/10);
    return values;
  }

  for(const [key,input] of inputs)input.addEventListener('change',()=>{if(key==='background')background();schedule();});
  menu.addEventListener('change',background);
  return {open,paint,distances};
}

function sizeCanvas(canvas,[width,height]){
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
}
