import {godMenuLayout,paintGodMenu,prepareGodMenuArt} from './battle-god-art.js';

// 操作は既存の戦闘入力・リプレイを通す。描画時には乱数も財布も進めない。
export function mountBattleGod(parent, send, playing, art=null) {
 const images=new Map(),abort=new AbortController();
 let artAvailable=false,artPending=false,model=null,openedAt=null;
 const make=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el;};
 const open=make('button','battle-god-open','神さま');open.type='button';open.hidden=true;
 const rush=make('output','battle-god-rush');rush.hidden=true;
 const dialog=make('dialog','battle-god-sheet');dialog.setAttribute('aria-label','神さま');
 const heading=make('h2',null,'神さま'),balance=make('p','battle-god-balance'),caption=make('p','battle-god-caption');
 const powers=make('div','battle-god-powers'),description=make('p','battle-god-detail'),error=make('p','battle-god-error');
 error.setAttribute('role','status');const actions=make('div','battle-god-actions');
 const iconUrl='/api/asset/Image/img042.png';
 const powerButtons=Array.from({length:4},(_,i)=>{
  const button=make('button','battle-god-power');
  const icon=make('span','battle-god-icon');icon.setAttribute('aria-hidden','true');icon.style.backgroundImage='url('+iconUrl+')';icon.style.backgroundPositionX=(-64*i-1)+'px';
  const text=make('span');button.append(icon,text);
  button.type='button';button.addEventListener('click',()=>send(401+i));powers.append(button);return {button,text};
 });
 const buy=make('button',null,'使う'),back=make('button',null,'戻る');
 for(const button of [buy,back])button.type='button';
 buy.addEventListener('click',()=>send(406));back.addEventListener('click',()=>send(405));
 open.addEventListener('click',()=>send(400));
 dialog.addEventListener('cancel',event=>{event.preventDefault();if(!back.disabled)send(405);});
 actions.append(back,buy);dialog.append(heading,balance,caption,powers,description,error,actions);parent.append(open,rush,dialog);
 let chosen,wasLocked=true,lastPlacement;
 return {
  update(god,state,playbackPaused=false){
   model=god;
   if(art&&god?.layout?.available&&!artPending){
    artPending=true;
    // 旧版や指定のPNGがないDBは、従来の説明付きダイアログのまま使う。
    if(god.layout.supported===15)void prepareGodMenuArt(images,abort.signal,art.version)
     .then(ready=>{artAvailable=ready;if(ready)art.redraw();},()=>{});
   }
   const layout=god?.layout,active=Boolean(layout?.active);
   open.hidden=!layout?.available||active||state.intro<24||state.paused;
   open.disabled=Boolean(playing||state.guard||playbackPaused);
   const menuOpen=active&&!layout.effectFrame;
   if(!menuOpen)openedAt=null;
   else if(openedAt===null)openedAt=(state.ui_frame??0)-(85-layout.opening);
   rush.hidden=!layout?.rush; if(!rush.hidden)rush.textContent='ベビーラッシュ '+Math.ceil(layout.rush/30)+'秒';
   if(menuOpen&&!dialog.open){
    if(playing)dialog.show();else dialog.showModal();
   }else if(!menuOpen&&dialog.open){dialog.close();if(!open.hidden&&!playing)open.focus({preventScroll:true});}
   if(!menuOpen){chosen=undefined;wasLocked=true;lastPlacement=undefined;dialog.removeAttribute('data-retail');return;}
   const next=layout.choice,locked=Boolean(playing||layout.opening||layout.guard||layout.pending||layout.effectFrame);
   dialog.setAttribute('aria-busy',String(Boolean(layout.opening||layout.pending)));
   balance.textContent=god.balance==null?'ネコカン：取得できません':'ネコカン：'+god.balance;
   caption.textContent=god.caption||'';
   for(const [i,{button,text}] of powerButtons.entries()){
    text.textContent=god.names[i]+'　'+layout.costs[i];
    button.disabled=locked||next>=0;button.setAttribute('aria-pressed',String(i===next));
   }
   powers.hidden=Boolean(layout.opening||layout.effectFrame);
   back.textContent=next<0?'戦闘に戻る':'取消';
   back.disabled=locked;buy.hidden=next<0||Boolean(layout.effectFrame);
   // 版と原本時計を照合できない効果ではUIから決済を送らない。
   buy.disabled=locked||next<0||!(layout.supported&(1<<next));
   description.textContent=layout.opening?'神さまが登場中…':layout.effectFrame?'発動中…':next>=0?god.explanations[next]:'';
   error.textContent=god.error||(layout.error?'ネコカンが足りません。':next>=0&&!(layout.supported&(1<<next))?'戦闘効果の検証中です。':'');
   if(!locked&&next>=0&&(next!==chosen||wasLocked))(buy.disabled?back:buy).focus({preventScroll:true});
   else if(!locked&&next<0&&wasLocked)powerButtons[0].button.focus({preventScroll:true});
   chosen=next;wasLocked=locked;
  },
  paint(context,width,number,state){
   const god=model;
   if(!artAvailable||!dialog.open||!god?.layout?.active||god.layout.effectFrame)return;
   const box=art.contentBox();
   if(!(box.width>0&&box.height>0))return;
   const {icons,back:backRect,buy:buyRect}=godMenuLayout(width,god.layout.choice);
   const place=(element,[x,y,w,h])=>{
    const sx=box.width/width,sy=box.height/640;
    element.style.left=(box.left+x*sx)+'px';element.style.top=(box.top+y*sy)+'px';
    element.style.width=w*sx+'px';element.style.height=h*sy+'px';
   };
   const placement=[box.left,box.top,box.width,box.height,width,god.layout.choice].join(':');
   if(placement!==lastPlacement){
    dialog.setAttribute('data-retail','');lastPlacement=placement;
    icons.forEach((rect,i)=>place(powerButtons[i].button,rect));place(back,backRect);place(buy,buyRect);
   }
   paintGodMenu(context,images,number,god,width,(state.ui_frame??0)-openedAt);
  },
  dispose(){abort.abort();if(dialog.open)dialog.close();dialog.remove();open.remove();rush.remove();}
 };
}
