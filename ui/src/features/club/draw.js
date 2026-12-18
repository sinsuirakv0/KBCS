import {verifyCut} from './assets.js';
import {sideStrips} from './viewport.js';
import {canvasSize,displayExpiry} from './model.js';
import {CARD,cardCommands,digitRun,frameGeometry} from './layout.js';
import {panelSurface} from '../../../nine-patch.js';

const tints=new WeakMap();
function tinted(sheet,color){
  if(!color)return sheet.image;
  let saved=tints.get(sheet);
  if(!saved){saved=new Map();tints.set(sheet,saved);}
  if(saved.has(color))return saved.get(color);
  const canvas=document.createElement('canvas');
  canvas.width=sheet.image.naturalWidth;canvas.height=sheet.image.naturalHeight;
  const ctx=canvas.getContext('2d');
  ctx.drawImage(sheet.image,0,0);
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),data=pixels.data;
  const [r,g,b]=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255);
  for(let i=0;i<data.length;i+=4){data[i]*=r;data[i+1]*=g;data[i+2]*=b;}
  ctx.putImageData(pixels,0,0);saved.set(color,canvas);
  return canvas;
}

function sprite(ctx,sheet,index,x,y,width,height,color){
  const cut=verifyCut(sheet.image,sheet.cuts[index]);
  ctx.drawImage(tinted(sheet,color),cut.x,cut.y,cut.width,cut.height,x,y,width??cut.width,height??cut.height);
}

function panel(ctx,sheet,outer,inner,x,y,width,height){
  const frame=verifyCut(sheet.image,sheet.cuts[outer]);
  const center=verifyCut(sheet.image,sheet.cuts[inner]);
  ctx.drawImage(panelSurface(sheet.image,frame,center,width,height),x,y);
}

function photo(ctx,layer,box,radius=0){
  if(!layer?.image)return false;
  const {image,scale,opacity}=layer,{width:w,height:h}=box;
  const src=layer.source??{x:0,y:0,width:image.naturalWidth||image.width,height:image.naturalHeight||image.height};
  const factor=Math.max(w/src.width,h/src.height)*scale/100;
  const width=src.width*factor,height=src.height*factor;
  ctx.save();
  ctx.beginPath();
  if(radius&&ctx.roundRect)ctx.roundRect(box.x,box.y,w,h,radius);
  else ctx.rect(box.x,box.y,w,h);
  ctx.clip();
  ctx.globalAlpha=opacity/100;
  ctx.drawImage(image,src.x,src.y,src.width,src.height,box.x+(w-width)/2+layer.x,box.y+(h-height)/2+layer.y,width,height);
  ctx.restore();
  return true;
}

// 各タイルを小数倍率へ個別に投影すると、共有辺の被覆率が別々に合成されて
// 下地が透ける。原寸で繋いだ後にだけ拡縮する。縮尺・入力のたびに面を溜めない。
const woodLayers=new WeakMap();
function woodSurface(sheet,slot,width,height,draw){
  if(!Number.isSafeInteger(width)||!Number.isSafeInteger(height)||width<1||height<1||
     width>8192||height>2048||width*height>6000000)throw Error('木目の描画範囲が不正です。');
  let cache=woodLayers.get(sheet);
  if(!cache){cache=new Map();woodLayers.set(sheet,cache);}
  let surface=cache.get(slot);
  if(surface?.width===width&&surface.height===height)return surface;
  cache.delete(slot);
  if(!surface)surface=document.createElement('canvas');
  surface.width=width;surface.height=height;
  const paint=surface.getContext('2d');
  if(!paint)throw Error('木目の描画面を作成できません。');
  draw(paint);
  cache.set(slot,surface);
  return surface;
}

// 008d4c04。背景の原点だけは中央の縦シフトを相殺し、1pxずつ重ねて敷く。
function background(ctx,art,geo,layer){
  const {left,contentWidth,height,black}=geo;
  if(art){
    const {width:w,height:h}=verifyCut(art.club.image,art.club.cuts[1]);
    if(w<2||h<2)throw Error('背景タイルの大きさが不正です。');
    const dx=w-1,dy=h-1;
    // 原画の位相を変えず、枠の直下にだけ同じ繰り返しを続ける。木枠と地の境界も
    // サブピクセルになるため、背景と枠の両方を同じ位置で切り落とさない。
    const pad=left>0?dx:0,extra=geo.right>0?dx:0;
    const width=Math.ceil(contentWidth/dx)*dx+pad+extra+1,rows=Math.ceil(height/dy)*dy+1;
    const field=woodSurface(art.club,'field',width,rows,paint=>{
      for(let x=0;x<width-1;x+=dx){
        for(let y=0;y<rows-1;y+=dy)sprite(paint,art.club,1,x,y);
      }
    });
    ctx.drawImage(field,left-pad,black);
  }else{
    ctx.fillStyle='#102737';ctx.fillRect(0,0,geo.width,height);
  }
  photo(ctx,layer,geo.brown);
}

// 0086281c → 00acb558。遷移終了後はカウンタ0で上下とも99だけ外に退く。
// 上下の模様を先に貼り、下だけ帯を縦反転。画面外の部分はCanvasで自然に切れる。
function horizontal(ctx,wood,geo){
  const x=geo.left-geo.offset,d=99;
  const {width:step,height}=verifyCut(wood.image,wood.cuts[10]);
  const width=Math.ceil(geo.contentWidth/step)*step;
  const strip=woodSurface(wood,'strip',width,height,paint=>{
    for(let i=0;i<width;i+=step)sprite(paint,wood,10,i,0);
  });
  ctx.drawImage(strip,x,-42-d);
  ctx.drawImage(strip,x,638+d);
  sprite(ctx,wood,0,x,-d,geo.contentWidth,55);
  ctx.save();
  ctx.translate(x,640+d);ctx.scale(1,-1);
  sprite(ctx,wood,0,0,0,geo.contentWidth,55);
  ctx.restore();
}

// 0085acb4 → 0085bf3c。左右枠はカードや操作部より後で、画面原点から回転合成する。
function drawSides(ctx,wood,geo){
  if(!geo.hasSafe)return;
  const parts=sideStrips(geo,wood.cuts[11],wood.cuts[12]);
  for(const direction of [-1,1]){
    const side=parts.filter(piece=>piece.direction===direction);
    const origin=direction<0?geo.left:geo.left+geo.contentWidth;
    let width=0,height=0;
    for(const {cut,x,y} of side){
      const tile=wood.cuts[cut];
      width=Math.max(width,Math.abs(x-origin)+tile.height);
      height=Math.max(height,y+tile.width);
    }
    const start=direction<0?origin-width:origin;
    const frame=woodSurface(wood,direction,width,height,paint=>{
      for(const {cut,x,y} of side){
        const tile=wood.cuts[cut];
        // 0048b000 の左右 ±90°。sin/cosを介さず整数の4頂点を維持する。
        paint.setTransform(0,direction,-direction,0,x-start+direction*tile.height,y+(direction<0?tile.width:0));
        sprite(paint,wood,cut,0,0);
      }
    });
    ctx.drawImage(frame,start,0);
  }
}

function border(ctx,art,geo){
  if(art)drawSides(ctx,art.wood,geo);
  if(geo.black>0){
    ctx.fillStyle='#000';
    ctx.fillRect(0,0,geo.pixelWidth,geo.black);
    ctx.fillRect(0,geo.height-geo.black,geo.pixelWidth,geo.black);
  }
}

function drawFace(ctx,art,geo,portrait,layer,tint){
  const box={...geo.character,x:geo.character.x-geo.offset,y:geo.character.y-geo.originY};
  if(!photo(ctx,layer,box)){
    const {cut,image}=portrait;
    ctx.drawImage(image,cut.x,cut.y,cut.width,cut.height,box.x,box.y,box.width,box.height);
  }
  const frame=art.club.cuts[75];
  sprite(ctx,art.club,75,box.x+(box.width-frame.width)/2,box.y+(box.height-frame.height)/2,undefined,undefined,tint);
}

function drawNative(ctx,art,model,geo,portrait,layers){
  const {club}=art;
  for(const item of cardCommands(model)){
    const {op,x,y,width,height,outer,inner,cut,tint}=item;
    switch(op){
      case 'sprite':sprite(ctx,club,cut,x,y);break;
      case 'digits':
        for(const digit of digitRun(art[item.sheet].cuts,item.base,item.value,x,y,item.spacing,item.flags,item.length,item.maxWidth)){
          sprite(ctx,art[item.sheet],digit.index,digit.x,digit.y,digit.width,undefined,tint);
        }
        break;
      case 'medal':ctx.drawImage(art.medals.get(item.id),x,y,57,57);break;
      case 'paper':{
        ctx.save();ctx.globalAlpha=model.cardOpacity/100;
        const {x,y,width,height}=CARD;
        panel(ctx,club,outer,inner,x,y,width,height);
        if(model.gold){
          ctx.globalCompositeOperation='multiply';sprite(ctx,club,48,x,y,width,height);
          ctx.globalCompositeOperation='lighter';sprite(ctx,club,49,x,y,width,height);
        }
        ctx.restore();
        photo(ctx,layers.card,CARD,24);
        break;
      }
      case 'portrait':drawFace(ctx,art,geo,portrait,layers.character,tint);break;
      case 'panel':panel(ctx,club,outer,inner,x,y,width,height);break;
      case 'stampNumber':{
        const stamp=club.cuts[16];
        ctx.save();ctx.globalAlpha=25/255;
        for(const d of digitRun(club.cuts,65,item.value,x+Math.trunc(stamp.width/2),y+Math.trunc(stamp.height/2),1,5)){
          sprite(ctx,club,d.index,d.x,d.y);
        }
        ctx.restore();break;
      }
      case 'action':{
        const label=club.cuts[cut];
        panel(ctx,club,outer,inner,x-width/2,y-height/2,width,height);
        sprite(ctx,club,cut,x-label.width/2,y-label.height/2);break;
      }
      case 'horizontal':horizontal(ctx,art.wood,geo);break;
      case 'back':{
        const {buttons}=art;
        const center=geo.left+51-geo.offset;
        sprite(ctx,buttons,9,center-47.5,588-47.5);
        sprite(ctx,buttons,3,center-1-42,588-30);
        break;
      }
    }
  }
}

// DB未導入でもローカル画像と入力を試せる、非公式の簡易レイアウト。
function drawPlain(ctx,geo,model,layers){
  const {x,y,width,height}=CARD;
  ctx.save();ctx.globalAlpha=model.cardOpacity/100;
  ctx.fillStyle=model.gold?'#f4d992':'#dbedf4';ctx.fillRect(x,y,width,height);
  ctx.restore();
  photo(ctx,layers.card,CARD);
  const text=(v,x,y,size=24,w=720)=>{
    ctx.font='600 '+size+'px sans-serif';ctx.fillStyle='#142536';ctx.fillText(String(v),x,y,w);
  };
  text('にゃんこクラブ  /  '+(model.gold?'ゴールド':'通常')+'会員',125,142,32,497);
  text('認定 '+(model.certificationRank||'なし')+'   会員番号 '+(model.memberVisible?String(model.memberNumber).padStart(8,'0'):'なし'),125,195,22,493);
  text('アビス  '+(model.activeMedals.map(id=>id+': '+model['abyss'+id]).join('   ')||'なし'),125,237,18,498);
  const box={...geo.character,x:geo.character.x-geo.offset,y:geo.character.y-geo.originY};
  if(!photo(ctx,layers.character,box))text('アイコン',box.x+18,box.y+64,22,124);
  const rows=[['ユーザーランク',model.userRank],['メダル',model.medalCount],['プレイ時間',model.playHours+' 時間 '+model.playMinutes+' 分'],
    ['認定ランク',model.certificationRank||'なし'],['にゃんこ図鑑',model.ownedCats+' 体'],['敵キャラ図鑑',model.enemyCats+' 体']];
  rows.forEach(([k,v],i)=>{
    const left=120+(i%2)*365,top=275+Math.floor(i/2)*53;
    text(k,left,top+32,20,153);text(v,left+165,top+32,22,178);
    ctx.fillStyle='#506e7a';ctx.fillRect(left,top+42,345,1);
  });
  if(model.gold){
    text((model.showCount?'累積 '+model.goldDays+' 回　':'')+'有効期限 '+displayExpiry(model.expires)+(model.nextPurchased?'　追加購入済':''),125,472,22);
    if(model.stampMatches)text('ログイン '+model.stampDays+' / 20 日　'+'●'.repeat(model.stampDays)+'○'.repeat(20-model.stampDays),125,526,20);
  }
  text('Kenkou Battle Cats Simulator 簡易表示',120,590,16);
}

export function drawCard(canvas,model,art,layers,portrait,scale=1){
  const {width,height}=canvasSize(model.screen,scale);
  if(canvas.width!==width)canvas.width=width;
  if(canvas.height!==height)canvas.height=height;
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('この解像度では描画できません。倍率を下げてください。');
  const geo=frameGeometry(model.screen,art?.crop);
  ctx.resetTransform();
  ctx.fillStyle='#000';ctx.fillRect(0,0,width,height);
  ctx.save();
  try{
    ctx.setTransform(geo.projection*scale,0,0,geo.projection*scale,0,0);
    ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='low';
    background(ctx,art,geo,layers.brown);
    ctx.save();
    try{
      ctx.translate(geo.offset,geo.originY);
      if(art)drawNative(ctx,art,model,geo,portrait??art.defaultPortrait,layers);
      else drawPlain(ctx,geo,model,layers);
    }finally{ctx.restore();}
    border(ctx,art,geo);
  }finally{ctx.restore();}
  return geo;
}
