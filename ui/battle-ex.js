// 選出済みの当選先を読むだけ。EX抽選・入力・決定待ちは所有戦闘が処理する。
export function activeExPrompt(runtime){
 const prompt=runtime?.exPrompt;
 if(runtime?.result?.mode!==1||runtime?.ending?.phase!==7||!runtime?.ex?.source||
    !prompt?.layout?.resolvedSeed||prompt.layout.phase>=3)return null;
 return prompt;
}

export function acceptedEx(runtime,state){
 const {ex,exPrompt:prompt}=runtime;
 if(runtime.result?.mode!==1||runtime.receipt?.mode!==1||runtime.ending?.phase!==7||
    state.request_action!==302||prompt?.layout?.phase!==3||prompt.layout.choice!==1||
    !prompt.layout.resolvedSeed||![1,2].includes(ex?.source))return null;
 const seed=prompt.handoffSeed;
 if(!Number.isInteger(seed)||seed<1||seed>0xffffffff)return null;
 if(!Number.isInteger(ex.mapIndex)||ex.mapIndex<0||ex.mapIndex>999||
    !Number.isInteger(ex.stage)||ex.stage<0||ex.stage>99)return null;
 return {map:'EX'+String(ex.mapIndex).padStart(3,'0'),stage:ex.stage,seed,
  speedup:!!(state.items_on&1),speed:state.speed_mode===2?3:2};
}

// 前戦の出撃プラン・固定所持金・他のアイテムを次のステージにコピーしない。
export function exStageSettings(target,detail,previous){
 const map=detail.maps.find(value=>value.key===target.map&&value.series==='EX');
 const stage=detail.stages.find(value=>value.map===target.map&&value.index===target.stage);
 if(detail.buildId!==previous.buildId||detail.gameVersion!==previous.version)
  throw Error('出撃中にデータが更新されました。EXへの移動を中止しました。');
 if(!map||!stage)throw Error('選ばれたEXステージが現在のデータにありません。');
 return {map,stage:{...stage,musicTracks:(stage.musicTracks||[]).map(track=>({
  ...track,loop:detail.musicCatalog?.tracks?.[track.id]?.loop!==false,
 }))},crown:1,items:{speedup:target.speedup},speed:target.speedup?target.speed:1};
}
