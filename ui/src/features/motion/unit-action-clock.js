// 移動・待機の戦闘時計は単調に進む。全トラックの位相が一致する区間だけキャッシュに畳む。
export function continuousPoseClock(motion){
  const gcd=(a,b)=>b?gcd(b,a%b):a;
  let intro=0,period=1,looping=false;
  for(const track of motion.tracks){
    if(!track.keys.length)continue;
    const span=track.lastFrame-track.firstFrame;
    if(track.loop===-1&&span>0&&track.keys.some(key=>key.value!==track.keys[0].value)){
      looping=true;
      period=period/gcd(period,span)*span;
      if(period>4096)return {frame:age=>age,limit:1000001};
    }
    const end=track.loop>0&&span>0?track.firstFrame+span*track.loop:track.lastFrame;
    intro=Math.max(intro,end-track.offset);
  }
  return looping?{
    frame:age=>age<intro?age:intro+(age-intro)%period,limit:intro+period,
  }:{frame:age=>Math.min(age,intro),limit:intro+1};
}
