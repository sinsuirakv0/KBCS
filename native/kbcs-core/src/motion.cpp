#include "kbcs_core.h"
#include "arm_arithmetic.h"
#include <algorithm>

extern "C" uint32_t kbcs_core_motion_lengths(const KbcsRenderTrack *tracks,int32_t count,const KbcsRenderKey *keys,int32_t key_count,int32_t out[2]){
 if(!out||count<0||key_count<0||(!tracks&&count)||(!keys&&key_count))return 1;
 for(int i=0;i<count;++i)if(tracks[i].first<0||tracks[i].count<0||int64_t(tracks[i].first)+tracks[i].count>key_count)return 1;
 using namespace kbcs::arm;
 Word encoded=0,plain=0;
 bool infinite=false;
 for(int i=0;i<count;++i) {
  const auto &track=tracks[i];
  if(track.loop==-1)infinite=true;
  if(!track.count)continue;
  const Word last=keys[track.first+track.count-1].frame,first=keys[track.first].frame;
  plain=std::max(plain,last);
  if(!infinite) {
   // 0046f150–0046f15c: Wレジスタで終端を計算してから符号付き比較。
   const Word end=add(last,multiply(subtract(last,first),subtract(track.loop,1)));
   if(end>=encoded)encoded=add(end,1);
  }
 }
 out[0]=infinite?-1:encoded;out[1]=plain;return 0;
}

extern "C" uint32_t kbcs_core_motion_playback(const KbcsMotionPlaybackInput* in, KbcsMotionPlaybackOutput* out) {
    if (!in || !out || in->elapsed < 0 || in->elapsed > 1000000 || in->soul_frames < 0 || in->special_frames < 0 || in->soul_frames > 30000 || in->special_frames > 30000) return 1;
    // 通常体力KBは24F。移動はモデル姿勢とは別に加える。
    constexpr int jump[] = {0,-125,-125,-75,-75,-25,-25,0,0,25,25,75,75,125,125,-50,-50,-25,-25,25,25,50,50,0};
    KbcsMotionPlaybackOutput value{};
    const int age = std::min(in->elapsed, 23);
    value.x = age * 6.0;
    if (in->elapsed < 24) {
        value.frame = age;
        for (int index = 1; index <= age; ++index) value.y += jump[index] / 10.0;
    } else {
        value.frame = in->elapsed - 24;
        value.phase = value.frame < std::max({1, in->soul_frames, in->special_frames}) ? 1 : 2;
    }
    *out = value;
    return 0;
}
