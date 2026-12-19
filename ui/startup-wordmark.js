// 提供原画 1920×1200。採用案07の猫、K/B/C/S、説明文、C++、Rust のみを再生する。
const width=1920,height=1200,duration=1080;
const sourceHash='df5cddb31bd59e09f826a6d0abcec8c4361f112e3def097cd0ebf625794fcb4f';
const bounds=[[28,267,885,590],[932,487,925,293],[936,793,794,75]];
const clamp=n=>Math.max(0,Math.min(1,n));
const ease=n=>1-(1-clamp(n))**3;
const phase=(p,start,end)=>clamp((p-start)/(end-start));

// 起動・更新以外のページで画素データを先読みしない。色は4バイトひと組のまま転記する。
export async function decodeStartupWordmark(){
  const {artwork:{colors,layers,rgbaSha256},encoded}=await import('./startup-wordmark-data.js');
  if(rgbaSha256!==sourceHash||colors!==6303||layers.map(item=>item[0]).join()!=='cat,K,B,C,S,sub,cpp,rust')
    throw Error('ロゴの版が一致しません。');
  if(typeof DecompressionStream!=='function')throw Error('この環境ではロゴの圧縮を展開できません。');
  const binary=atob(encoded),compressed=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)compressed[i]=binary.charCodeAt(i);
  const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate'));
  const raw=await new Response(stream).arrayBuffer();
  const runs=layers.reduce((sum,item)=>sum+item[5],0);
  if(raw.byteLength!==4*(colors+runs))throw Error('ロゴのデータ長が一致しません。');
  const palette=new Uint32Array(raw,0,colors),bytes=new Uint8Array(raw,4*colors);
  let offset=0;
  return layers.map(([name,x,y,w,h,count],index)=>{
    const group=index===0?0:index<5?1:2;
    const [left,top,boxWidth,boxHeight]=bounds[group];
    if(x<left||y<top||w<1||h<1||x+w>left+boxWidth||y+h>top+boxHeight)
      throw Error('ロゴの領域が不正です。');
    const pixels=new Uint32Array(w*h);
    let at=0;
    for(let i=0;i<count;i++,offset++){
      const length=bytes[offset]|bytes[runs+offset]<<8;
      const color=bytes[2*runs+offset]|bytes[3*runs+offset]<<8;
      if(!length||color>=colors||at+length>pixels.length)throw Error('ロゴの色データが不正です。');
      pixels.fill(palette[color],at,at+length);
      at+=length;
    }
    if(at!==pixels.length)throw Error('ロゴの画素が不足しています。');
    return {name,group,x,y,w,h,rgba:new Uint8ClampedArray(pixels.buffer)};
  });
}

function catTiles({w,h,rgba}){
  const tiles=[];
  for(let j=0;j<20;j++)for(let i=0;i<30;i++){
    const x=Math.round(i*w/30),y=Math.round(j*h/20);
    const dx=Math.round((i+1)*w/30)-x,dy=Math.round((j+1)*h/20)-y;
    let filled=false;
    for(let v=y+3;v<y+dy-1&&!filled;v+=3)for(let u=x+3;u<x+dx-1;u+=3){
      if(rgba[(v*w+u)*4+3]){filled=true;break;}
    }
    if(!filled)continue;
    let z=Math.imul(i+23,747796405)^Math.imul(j+67,2891336453);
    z=Math.imul(z^(z>>>19),2246822519);
    const n=((z^(z>>>13))>>>0)/4294967296;
    tiles.push({x,y,w:dx,h:dy,n,start:n*.28+j*.012});
  }
  return tiles;
}

function render(ctx,{tiles,images},progress,reduced){
  ctx.globalAlpha=1;
  ctx.fillStyle='#0b1c3f';
  ctx.fillRect(0,0,width,height);
  const cat=images[0];
  if(reduced){
    ctx.globalAlpha=ease(progress/.96);
    ctx.drawImage(cat.canvas,cat.x,cat.y);
  }else for(const t of tiles){
    const q=ease(phase(progress,t.start,t.start+.46));
    if(!q)continue;
    ctx.globalAlpha=clamp(q*2.5);
    ctx.drawImage(cat.canvas,t.x,t.y,t.w,t.h,cat.x+t.x+Math.round((1-q)*(t.n-.5)*28),
      cat.y+t.y-Math.round((1-q)*(95+180*t.n)),t.w,t.h);
  }
  for(let index=1;index<images.length;index++){
    const {single,x,y}=images[index];
    const lower=index>=5,i=lower?index-5:index-1;
    const start=lower?[.42,.49,.55][i]:.20+i*.069;
    const q=phase(progress,start,start+(lower ? .38 : .35));
    if(!q)continue;
    const e=ease(q),remaining=reduced?0:1-e;
    ctx.globalAlpha=lower?e:Math.min(1,q*2.7);
    const dx=Math.round((lower?[94,64,79][i]:118)*remaining);
    const dy=lower?-Math.round([0,12,15][i]*remaining):0;
    ctx.drawImage(single,x+dx,y+dy);
  }
  ctx.globalAlpha=1;
}

function canvasPart(name,[x,y,w,h]){
  const canvas=document.createElement('canvas');
  canvas.className='startup-wordmark-'+name;
  canvas.width=w;canvas.height=h;
  canvas.setAttribute('style','left:'+100*x/width+'%;top:'+100*y/height+'%;width:'+100*w/width+'%;height:'+100*h/height+'%');
  return canvas;
}

export function createStartupWordmark(host,{reducedMotion=false}={}){
  const root=document.createElement('div');
  root.className='startup-wordmark'+(reducedMotion?' is-reduced':'');
  root.setAttribute('role','img');
  root.setAttribute('aria-label','KBCS Kenkou Battle Cats Simulator');
  const parts=['logo','title','lower'].map((name,i)=>canvasPart(name,bounds[i]));
  root.append(...parts);
  host.append(root);
  let ready,state,animation,error=null,disposed=false;
  let playback,resolvePlay,raf=null,last=null,elapsed=0,progress=0;

  function clearAnimation(){
    if(!animation)return;
    const canvas=animation.canvas;
    canvas.remove();canvas.width=canvas.height=0;
    animation=null;
    for(const image of state.images)if(image.single){
      image.single.width=image.single.height=0;
      image.single=null;
    }
  }
  function fallback(reason){
    if(disposed||error)return;
    error=reason instanceof Error?reason:Error(String(reason));
    progress=1;
    clearAnimation();
    const original=document.createElement('img');
    original.className='startup-wordmark-original';
    original.alt='KBCS Kenkou Battle Cats Simulator';
    original.onerror=()=>{if(!disposed)root.textContent=original.alt;};
    original.src='/images/brand/loading-center.png';
    root.replaceChildren(original);
    const message='起動ロゴの再生に失敗したため原画を表示します。'+error.message;
    console.warn(message);
    host.dispatchEvent?.(new CustomEvent('kbcs:startup-wordmark-error',{bubbles:true,detail:{message}}));
  }
  function prepare(){
    if(!ready)ready=decodeStartupWordmark().then(layers=>{
      if(disposed)return;
      const tiles=catTiles(layers[0]);
      // 終端用の透過面をそのままアニメーションの素材にする。画素配列は保持しない。
      const images=layers.map(({x,y,w,h,group,rgba})=>{
        const [left,top]=bounds[group],canvas=parts[group];
        const ctx=canvas.getContext('2d');
        if(!ctx)throw Error('起動ロゴ用の描画面を作成できません。');
        ctx.putImageData(new ImageData(rgba,w,h),x-left,y-top);
        return {x,y,w,h,left,top,canvas};
      });
      state={tiles,images};
    }).catch(fallback);
    return ready;
  }
  function paint(value){
    if(disposed||error)return;
    progress=value;
    try{
      if(progress>=1){
        root.classList.add('is-complete');
        clearAnimation();
        return;
      }
      root.classList.remove('is-complete');
      if(!animation){
        const canvas=canvasPart('animation',[0,0,width,height]);
        animation=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
        if(!animation)throw Error('起動アニメーションの描画面を作成できません。');
        animation.imageSmoothingEnabled=false;
        // 元案の文字と同じ単独面で合成する。領域指定の合成は半透明時に最大2階調ずれる。
        for(const image of state.images.slice(1)){
          const {canvas:atlas,x,y,w,h,left,top}=image;
          const single=image.single=document.createElement('canvas');
          single.width=w;single.height=h;
          single.getContext('2d').drawImage(atlas,x-left,y-top,w,h,0,0,w,h);
        }
        root.append(canvas);
      }
      render(animation,state,progress,reducedMotion);
    }catch(reason){fallback(reason);}
  }
  async function frame(progress){
    if(disposed)return;
    await prepare();
    paint(clamp(Number(progress)||0));
  }

  function pause(){
    if(raf!==null)cancelAnimationFrame(raf);
    raf=last=null;
  }
  function finish(){
    pause();
    document.removeEventListener?.('visibilitychange',visibility);
    resolvePlay?.();
    resolvePlay=null;
  }
  function step(at){
    raf=null;
    if(disposed||document.hidden){last=null;return;}
    // 完成した1枚を描画する機会を設けてから、移動や進捗への移行を許可する。
    if(last!==null&&elapsed===duration){finish();return;}
    if(!Number.isFinite(at)){paint(1);finish();return;}
    if(last!==null)elapsed=Math.min(duration,elapsed+Math.max(0,Math.min(100,at-last)));
    last=at;
    paint(elapsed/duration);
    raf=requestAnimationFrame(step);
  }
  function visibility(){
    pause();
    if(!disposed&&!document.hidden)raf=requestAnimationFrame(step);
  }
  function play(from=0){
    if(playback)return playback;
    if(disposed)return Promise.resolve();
    elapsed=clamp(Number(from)||0)*duration;
    playback=new Promise(resolve=>{resolvePlay=resolve;});
    prepare().then(()=>{
      if(disposed)return;
      if(typeof requestAnimationFrame!=='function'){
        fallback(Error('アニメーションに対応していません。'));
        finish();
        return;
      }
      document.addEventListener('visibilitychange',visibility);
      visibility();
    });
    return playback;
  }
  function destroy(){
    if(disposed)return;
    disposed=true;
    finish();
    clearAnimation();
    for(const canvas of parts)canvas.width=canvas.height=0;
    state=null;
    root.remove();
  }
  return {play,frame,logo:parts[0],title:parts[1],get error(){return error;},get progress(){return progress;},destroy};
}
