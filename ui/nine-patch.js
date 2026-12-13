export function ninePatch(outer,inner,width,height){
  const left=inner.x-outer.x,top=inner.y-outer.y;
  const right=outer.width-left-inner.width,bottom=outer.height-top-inner.height;
  if(Math.min(left,right,top,bottom,width-left-right,height-top-bottom)<0)throw Error('枠の定義が不正です。');
  const sx=[outer.x,inner.x,inner.x+inner.width,outer.x+outer.width];
  const sy=[outer.y,inner.y,inner.y+inner.height,outer.y+outer.height];
  const dx=[0,left,width-right,width],dy=[0,top,height-bottom,height];
  const pieces=[];
  for(let y=0;y<3;y++)for(let x=0;x<3;x++){
    if(dx[x+1]===dx[x]||dy[y+1]===dy[y])continue;
    pieces.push([sx[x],sy[y],sx[x+1]-sx[x],sy[y+1]-sy[y],dx[x],dy[y],dx[x+1]-dx[x],dy[y+1]-dy[y]]);
  }
  return pieces;
}

// 004699cc → 0048b000 は隣り合う辺の座標を共有する。Canvas/SVGで別々に
// 小数位置へ投影すると境界の被覆率を2度合成し、下地が透ける。等倍の透明面に
// 整数で組み立ててから一度だけ投影する。半透明の輪郭を重ね塗りしない。
const surfaces=new WeakMap();
export function panelSurface(image,outer,inner,width,height){
  const key=[outer.x,outer.y,outer.width,outer.height,inner.x,inner.y,inner.width,inner.height,width,height].join(',');
  let cache=surfaces.get(image);
  if(!cache){cache=new Map();surfaces.set(image,cache);}
  if(cache.has(key))return cache.get(key);
  const pieces=ninePatch(outer,inner,width,height);
  const surface=document.createElement('canvas');
  surface.width=width;surface.height=height;
  const paint=surface.getContext('2d');
  for(const piece of pieces)paint.drawImage(image,...piece);
  // 元画像ごとに固定寸法だけを保持。画面倍率・保存倍率・不透明度は投影時に適用する。
  cache.set(key,surface);
  return surface;
}
