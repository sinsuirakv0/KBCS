// JP 16.0.4 / ARM64。画像の座標は同じ版のimgcutから、配置と条件は008d4c04等から取得。
export const CARD = {x:90,y:78,width:780,height:484};

export function frameGeometry(view,crop={width:110,height:85}){
  const {contentWidth,left,vertical,black,height}=view;
  const offset=left+Math.trunc((contentWidth-960)/2);
  const originY=vertical+black;
  // 008d3218では1.5倍した矩形の中心を整数で登録する。隣の額縁の幅はアイコンと異なる。
  const w=crop.width*1.5,h=crop.height*1.5;
  const cx=666+Math.trunc(w/2),cy=125+Math.trunc(h/2);
  return {
    ...view,offset,originY,
    brown:{x:left,y:black,width:contentWidth,height:height-2*black},
    card:{...CARD,x:offset+CARD.x,y:originY+CARD.y},
    character:{x:offset+cx-w/2,y:originY+cy-h/2,width:w,height:h},
  };
}

// 0046b290。桁ごとの幅を合計し、桁間は末尾の後に足さない。桁位置はfloatのまま渡す。
export function digitRun(cuts,base,value,x,y,spacing,flags=2,length=0,maxWidth=Infinity){
  const text=(flags&16)?String(value).padStart(length,'0'):String(value);
  const indexes=Array.from(text,n=>base+Number(n));
  const width=indexes.reduce((sum,index)=>sum+cuts[index].width,(indexes.length-1)*spacing);
  // Larger illustration values fit the recorded field; never clip or discard digits.
  const scale=Math.min(1,maxWidth/width);
  if(flags&1)x-=width*scale/2;
  else if(flags&2)x-=width*scale;
  if(flags&4)y-=cuts[base].height/2;
  else if(flags&8)y-=cuts[base].height;
  return indexes.map(index=>{
    const glyph=scale===1?{index,x,y}:{index,x,y,width:cuts[index].width*scale};
    x+=(cuts[index].width+spacing)*scale;
    return glyph;
  });
}

// 基準面960×640。ボタンとプロフィールは画面座標、会員情報の基準点だけが40上にある。
export function cardCommands(model){
  const list=[];
  const add=(op,values={})=>list.push({op,...values});
  const sprite=(cut,x,y,extra={})=>add('sprite',{cut,x,y:y-40,...extra});
  const number=(value,x,y,extra={})=>add('digits',{value,x,y:y-40,base:19,spacing:-5,sheet:'club',tint:'#ffa200',...extra});
  const small={base:57,sheet:'figures',spacing:-3,tint:null};
  // Preserve the native geometry for values accepted by the previous editor.
  const fit=(value,oldDigits,maxWidth)=>String(value).length>oldDigits?{maxWidth}:{};
  for(const [slot,id] of model.activeMedals.entries()){
    add('medal',{id,x:90+53*slot,y:26});
    const value=model['abyss'+id];
    number(value,145+54*slot,116,{...small,flags:10,...fit(value,4,52)});
  }
  const gold=model.gold;
  add('paper',{outer:gold?51:50,inner:gold?60:61});
  if(model.memberVisible){
    sprite(30,663,134);
    number(model.memberNumber,830,136,{...small,flags:18,length:8,...fit(model.memberNumber,8,98)});
  }
  const rank=model.certificationRank;
  sprite(29,rank>0?258:193,162);
  if(rank>0){
    sprite(78,100,130);
    if(rank<10)sprite(80+rank,168,161);
    else if(rank<100){
      sprite(80+Math.trunc(rank/10),156,165);
      sprite(80+rank%10,176,160);
    }else number(rank,248,163,{base:80,spacing:-2,tint:null,maxWidth:91});
  }
  add('portrait',{tint:gold?'#313131':'#9ad5dc'});
  if(gold){
    sprite(32,678,305);
    if(model.showCount){
      sprite(34,708,346);number(model.goldDays,769,348,{...small,...fit(model.goldDays,4,23)});sprite(33,770,347);
    }
    sprite(8,726,model.showCount?374:356);
  }
  sprite(10,136,317);sprite(40,178,317);sprite(gold?59:57,133,354);
  number(model.userRank,437,317,fit(model.userRank,5,102));
  sprite(76,465,317);sprite(77,499,317);number(model.medalCount,636,317,fit(model.medalCount,4,61));
  sprite(13,135,374);sprite(47,178,375);sprite(44,323,384);
  sprite(45,483,380);sprite(46,583,381);sprite(gold?59:57,133,416);
  number(model.playHours,483,378,fit(model.playHours,4,96));number(model.playMinutes,583,378);
  sprite(11,136,442);sprite(42,178,438);sprite(41,420,440);number(model.ownedCats,419,440,fit(model.ownedCats,4,84));
  sprite(12,508,443);sprite(43,552,439);sprite(41,796,440);number(model.enemyCats,796,440,fit(model.enemyCats,4,86));
  sprite(gold?58:56,133,478);
  if(gold){
    add('panel',{outer:54,inner:64,x:116,y:462,width:727,height:74});
    sprite(31,134,509);
    if(model.nextPurchased)sprite(18,351,512);
    sprite(35,458,507);
    const day={base:14,sheet:'figures',spacing:-4,tint:null};
    const time={...day,flags:18,length:2};
    number(model.expires.getMonth()+1,585,508,day);sprite(39,586,510);
    number(model.expires.getDate(),646,508,day);sprite(38,649,510);
    number(model.expires.getHours(),705,508,time);sprite(37,709,509);
    number(model.expires.getMinutes(),768,508,time);sprite(36,769,509);
    if(model.stampMatches)for(let i=0;i<20;i++){
      const x=136+i*35;
      sprite(i<model.stampDays?16:17,x,538);
      add('stampNumber',{x,y:498,value:i+1});
    }
  }else{
    for(const x of [132,343,555,766])sprite(3,x,508);
    for(const x of [245,456,668])sprite(2,x,523);
  }
  // 008d4c04の第3引数bit0が立つと、操作部1〜3・0は描画されず4は残る。
  if(model.controls){
    add('sprite',{cut:14,x:682,y:34});
    if(gold?model.renew:model.purchase){
      add('action',{outer:53,inner:63,x:480,y:599,width:276,height:57,cut:gold?9:55});
    }
    add('action',{outer:52,inner:62,x:783,y:594,width:176,height:46,cut:15});
  }
  add('horizontal');
  if(model.controls)add('back');
  return list;
}

// 固定レイアウトなので桁あふれを勝手に縮めない。警告は比較に使う画像の外だけに出す。
export function crowdedLabels(model,art){
  if(!art)return [];
  const labels=[];
  if(String(model.medalCount).length<=4&&digitRun(art.club.cuts,19,model.medalCount,636,0,-5)[0].x<499+art.club.cuts[77].width)labels.push('メダル数');
  if(model.showCount&&String(model.goldDays).length<=4&&digitRun(art.figures.cuts,57,model.goldDays,769,0,-3)[0].x<708+art.club.cuts[34].width){
    labels.push('累積回数');
  }
  return labels;
}
