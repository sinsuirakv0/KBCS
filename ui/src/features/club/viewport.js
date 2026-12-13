// JP 16.0.4 ARM64。OSが返すウィンドウ情報は比率からは決まらないので入力とする。
// 00b2e15cのFCVTAS（最近接、同距離は0から離れる）と、0046ce7cのFCVTPS（上へ）を区別。
const f = Math.fround;
const nearest = value => Math.sign(value)*Math.round(Math.abs(value));
const fit = (size,n,d) => nearest(f(f(size*n)/d));

export function viewport({pixelWidth:w,pixelHeight:h,insetLeft,insetTop,insetRight,insetBottom,windowRatio}){
  const wide = w >= f(f(960*h)/640);
  let width = wide ? fit(640,w,h) : 960;
  const baseHeight = wide ? 640 : fit(960,h,w);
  let height = baseHeight;
  let safeX = wide ? Math.max(insetLeft,insetRight) : 0;
  const safeY = wide ? insetTop : 0;
  const safeB = wide ? insetBottom : 0;
  const hasSafe = Boolean(safeX || safeY || safeB);
  const safeHeight = h-safeY-safeB;
  if(hasSafe){
    width = fit(width,h,safeHeight);
    height = fit(height,h,safeHeight);
    if(width>1308)safeX+=nearest(f((width-1308)/2*f(windowRatio)));
  }
  // 0046cd34: クラブ画面では左右に余白があればSDIVで有効幅を求める。右は残り。
  const projectedWidth=Math.trunc(w*height/width)>h ? fit(width,h,height) : w;
  // 00467e6c: 端末への投影は両軸同じ倍率。heightを使ってYだけ再拡縮しない。
  const projection=f(projectedWidth/width);
  const contentWidth = safeX ? Math.trunc((w-safeX*2)*baseHeight/safeHeight) : width;
  const left = Math.ceil(f(f(width*safeX)/w));
  const right = width-contentWidth-left;
  const vertical = baseHeight>=720 ? 40 : nearest((baseHeight-640)/2);
  const black = baseHeight>=720 ? Math.trunc((fit(width,h,w)-720)/2) : 0;
  return {width,height,baseHeight,projection,safeX,safeY,safeB,vertical,black,contentWidth,left,right,hasSafe};
}

// 0085bf3c: セーフエリアの外側に端と板を敷く。縦方向は90度回転後の幅分ずつ進む。
export function sideStrips(view,strip,rim){
  const list=[];
  if(!view.hasSafe)return list;
  if(Math.min(strip.height,rim.height,rim.width)<1)throw Error('木枠の切り抜き定義が不正です。');
  for(let y=0;y<view.height;y+=rim.width){
    for(const [direction,origin,margin] of [[-1,view.left,view.left],[1,view.left+view.contentWidth,view.right]]){
      list.push({cut:12,direction,x:origin,y});
      for(let d=rim.height;d<margin;d+=strip.height){
        list.push({cut:11,direction,x:origin+direction*d,y});
      }
    }
  }
  return list;
}
