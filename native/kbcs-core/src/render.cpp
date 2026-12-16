#include "kbcs_core.h"
#include "battle_camera.h"
#include "arm_arithmetic.h"
#include <algorithm>
#include <array>
#include <bit>
#include <cmath>
#include <limits>
#include <vector>

extern "C" uint32_t kbcs_core_boss_effect_anchor(int32_t x,int32_t y,int32_t scale,int32_t offset_x,int32_t offset_y,int32_t out[2]){
 if(!out)return 1;
 out[0]=battle_boss_raw_x(x,scale)/10+offset_x*scale/100+64;
 out[1]=y/10-scale*255/100+offset_y*scale/100+224;
 return 0;
}

namespace {
using namespace kbcs::arm;

I modulo(I n,I d) { return d ? (n%d+d)%d : 0; }

// FCVTZSは0方向へ丸め、範囲外を飽和させ、NaNを0にする。
Word fcvtzs(double value) {
  if (std::isnan(value)) return 0;
  return Word(std::clamp(value, double(INT32_MIN), double(INT32_MAX)));
}

struct Part {
  std::array<Word,13> base{},v{};
  Word factor_x,factor_y,factor_alpha,sx=0,sy=0,alpha=0;
  Word texture=-1,cut=-1;
  bool flip_x=false,flip_y=false,local_x=false,local_y=false,done=false,visible=false;
  std::array<float,6> matrix{};
  std::array<Word,8> points{};
};

#ifdef KBCS_POSE_VERIFY
// 検証用ビルドでのみ、描画前の部品状態を比較器に渡す。
thread_local int32_t *pose_witness = nullptr;
thread_local int32_t *track_witness = nullptr;
#endif

// 00467a10 / 00467b50: FMUL → FMADD → FADD の順に単精度へ丸める。
float translate_row(const float *row, Word x, Word y) {
  const float vertical = row[1] * float(y);
  return row[2] + std::fma(row[0], float(x), vertical);
}

std::array<Word,2> point(const Part &p, Word x, Word y) {
  return {fcvtzs(translate_row(p.matrix.data(), x, y)),
          fcvtzs(translate_row(p.matrix.data() + 3, x, y))};
}

void rotate_part(Part &part, Word angle_unit, bool mirrored) {
  // 0046e678–0046e690 と 0046dce4 / 0046dd1c の型変換と分岐。
  float degrees = (float(part.v[10]) * 360.0f) / float(angle_unit);
  if (mirrored) degrees = -degrees;
  if (part.flip_x != part.flip_y) degrees = -degrees;
  const double radians = (double(degrees) * 3.141592653589793) / 180.0;
  const float sine = float(std::sin(radians)), cosine = float(std::cos(radians));
  // 00467ab8–00467ad4: Y列の積を丸めてからX列の積と融合する。
  for (size_t row : {0u, 3u}) {
    const float x = part.matrix[row], y = part.matrix[row + 1];
    part.matrix[row] = std::fma(x, cosine, sine * y);
    part.matrix[row + 1] = std::fma(-x, sine, cosine * y);
  }
}

Word local_coordinate(Word scale, Word coordinate, Word unit) {
  return signed_divide(multiply(scale, coordinate), unit);
}

Word inherited_factor(Word base, Word factor, Word parent, Word unit) {
  const I product = multiply_wide(I(base) * factor, parent);
  return word(signed_divide(signed_divide(product, I(unit)), I(unit)));
}

std::array<Word,2> configuration_point(const Part &part, const KbcsPoseInput &input) {
  return point(part,
      local_coordinate(part.sx, subtract(input.config[2], part.v[6]), input.units[0]),
      local_coordinate(part.sy, subtract(input.config[3], part.v[7]), input.units[0]));
}

bool valid_parent(const std::vector<Part> &parts,int index,I parent) {
  for (size_t depth=0;parent!=-1;++depth) {
    if (depth>=parts.size() || parent<0 || parent>=I(parts.size()) || parent==index) return false;
    parent=parts[size_t(parent)].v[0];
  }
  return true;
}
Word track_value(const KbcsRenderKey *keys, int count, Word frame) {
  if (keys[0].frame == keys[count - 1].frame) return keys[0].value;
  if (frame == keys[count - 1].frame) return keys[count - 1].value;
  for (int i = 0; i + 1 < count; ++i) {
    const auto &a = keys[i], &b = keys[i + 1];
    if (frame < a.frame || frame >= b.frame) continue;
    if (a.easing == 1) return a.value;
    const Word elapsed = subtract(frame, a.frame);
    const Word span = subtract(b.frame, a.frame);
    const Word delta = subtract(b.value, a.value);
    if (a.easing == 0)
      return add(a.value, signed_divide(multiply(delta, elapsed), span));
    if (a.easing == 2) {
      const double t = double(elapsed) / double(span);
      const double eased = a.power < 0
          ? std::sqrt(1 - std::pow(1 - t, double(subtract(0, a.power))))
          : 1 - std::sqrt(1 - std::pow(t, double(a.power)));
      return fcvtzs(std::fma(double(delta), eased, double(a.value)));
    }
    if (a.easing != 3) return 0;
    int low = i, high = i + 1;
    while (low > 0 && keys[low - 1].easing == 3) --low;
    while (high < count - 1 && keys[high].easing == 3) ++high;
    uint64_t sum = 0;
    for (int j = low; j <= high; ++j) {
      I value = I(keys[j].value) * 4096;
      for (int k = low; k <= high; ++k) {
        if (k == j) continue;
        value = signed_divide(multiply_wide(value, I(frame) - keys[k].frame),
                              I(keys[j].frame) - keys[k].frame);
      }
      sum += uint64_t(value);
    }
    return word(std::bit_cast<I>(sum) / 4096);
  }
  return 0;
}
}

static uint32_t pose(const KbcsPoseInput *in,const KbcsRenderPart *bases,int32_t count,
    const KbcsRenderCut *cuts,int32_t cut_count,const KbcsRenderTrack *tracks,int32_t track_count,
    const KbcsRenderKey *keys,int32_t key_count,KbcsPosePacket *output,int32_t *written,int32_t *contact,
    KbcsWarpPose *warp=nullptr,const KbcsPoseTextures *textures=nullptr,KbcsPoseGeometry *geometry=nullptr) {
  if (!in || !bases || (!output && !contact && !warp) || (output && !written) || count<1 || count>4096 ||
      cut_count<0 || cut_count>8192 || (cut_count && !cuts) || (!cuts && !textures && !contact && !warp) ||
      track_count<0 || track_count>32768 || key_count<0 || key_count>262144 || (track_count && !tracks) ||
      (key_count && !keys) || in->units[0]<=0 || in->units[1]<=0 || in->units[2]<=0 ||
      (in->facing!=1 && in->facing!=-1) || in->loop<0 || in->loop>1 || in->anchor<0 || in->anchor>2) return 1;
  try {
    if (textures) {
      if (!textures->textures || textures->count<1 || textures->count>4096 ||
          textures->direct < -1 || textures->direct>=textures->count) return 1;
      for (int i=0;i<textures->count;++i) {
        const auto &texture=textures->textures[i];
        if (texture.first_cut<0 || texture.cut_count<0 || texture.first_cut>I(cut_count)-texture.cut_count ||
            (texture.whole && (texture.width<=0 || texture.height<=0))) return 1;
      }
    }
    const Word su=in->units[0],ou=in->units[2];
    I maximum=1;
    for(int i=0;i<track_count;++i) {
      const auto &t=tracks[i];
      if(t.first<0 || t.count<0 || t.first>I(key_count)-t.count) return 1;
      if(!t.count) continue;
      const auto *k=keys+t.first; const I first=k[0].frame,last=k[t.count-1].frame;
      maximum=std::max(maximum,last);
      if (t.loop!=-1) maximum=std::max(maximum,first+(last-first)*t.loop);
    }
    const Word frame=in->loop ? word(modulo(in->frame,maximum+1)) : in->frame;
    std::vector<Part> parts(size_t(count),Part{});
    for(int i=0;i<count;++i) {
      auto &p=parts[size_t(i)];
      std::copy_n(bases[i].cells,13,p.base.begin());
      if(i==0 && in->root_override==1) {
        const float scale=float(in->root[0])*float(su);
        p.base[8]=fcvtzs(scale*float(in->root[1]));
        p.base[9]=fcvtzs(scale*float(in->root[2]));
        p.base[10]=fcvtzs((float(in->root[3])*float(in->units[1]))/360.0f);
        p.base[11]=fcvtzs((float(in->root[4])*float(ou))/255.0f);
      } else if(i==0 && in->root_override==2) {
        // モデルの拡大率だけを書き換え、初期角度と不透明度は再量子化しない。
        p.base[8]=local_coordinate(p.base[8],fcvtzs(in->root[0]),1000);
        p.base[9]=local_coordinate(p.base[9],fcvtzs(in->root[1]),1000);
      }
      p.v=p.base;p.factor_x=su;p.factor_y=su;p.factor_alpha=ou;
      if(geometry) {
        std::copy_n(geometry[i].matrix,6,p.matrix.begin());
        std::copy_n(geometry[i].points,8,p.points.begin());
      }
    }
    for(int i=0;i<count;++i) if(!valid_parent(parts,i,parts[size_t(i)].v[0])) return 1;
    for(int i=0;i<track_count;++i) {
      const auto &t=tracks[i];
      if(!t.count || t.part<0 || t.part>=count || t.property<0 || t.property>14) continue;
      const auto *k=keys+t.first;
      const Word first=k[0].frame,last=k[t.count-1].frame;
      if (frame<first) continue;
      Word at=frame;
      if (frame>=last && last!=first) {
        const Word elapsed=subtract(frame,first),period=subtract(last,first);
        const Word iteration=signed_divide(elapsed,period);
        at=t.loop==-1 || (t.loop>0 && iteration<t.loop)
            ? add(subtract(elapsed,multiply(iteration,period)),first) : last;
      }
      const Word value=track_value(k,t.count,at);
      auto &p=parts[size_t(t.part)];const auto prop=t.property;
      if(prop==0)p.v[0]=value;
      else if(prop<=3)p.v[size_t(prop)]=value;
      else if(prop<=7)p.v[size_t(prop)]=add(p.base[size_t(prop)],value);
      else if(prop==11)p.v[10]=add(p.base[10],value);
      else if(prop==8)p.factor_x=p.factor_y=value;
      else if(prop==9)p.factor_x=value;
      else if(prop==10)p.factor_y=value;
      else if(prop==12)p.factor_alpha=value;
      else if(prop==13)p.local_x=value!=0;
      else if(prop==14)p.local_y=value!=0;
    }
#ifdef KBCS_POSE_VERIFY
    if(track_witness) {
      auto *out=track_witness;
      for(const auto &p:parts) {
        out=std::copy_n(p.v.begin(),8,out);
        *out++=p.factor_x;*out++=p.factor_y;*out++=p.v[10];*out++=p.factor_alpha;
        *out++=p.local_x;*out++=p.local_y;
      }
      return 0;
    }
#endif
    for(int i=0;i<count;++i) { auto &p=parts[size_t(i)];if(!valid_parent(parts,i,p.v[0]))p.v[0]=i==0?-1:0; }
    int complete=0;
    while(complete<count) {
      bool progressed=false;
      for(auto &p:parts) {
        if(p.done || (p.v[0]>=0 && !parts[size_t(p.v[0])].done))continue;
        p.done=true;++complete;progressed=true;
        const auto *parent=p.v[0]<0 ? nullptr : &parts[size_t(p.v[0])];
        if(!parent) {
          p.sx=local_coordinate(p.base[8],p.factor_x,su);
          p.sy=local_coordinate(p.base[9],p.factor_y,su);
          p.alpha=local_coordinate(p.base[11],p.factor_alpha,ou);
          if(in->facing<0)p.sx=subtract(0,p.sx);
          p.flip_x=p.local_x;p.flip_y=p.local_y;
        } else {
          p.sx=inherited_factor(p.base[8],p.factor_x,parent->sx,su);
          p.sy=inherited_factor(p.base[9],p.factor_y,parent->sy,su);
          p.alpha=inherited_factor(p.base[11],p.factor_alpha,parent->alpha,ou);
          p.flip_x=p.local_x!=parent->flip_x;p.flip_y=p.local_y!=parent->flip_y;
        }
        if(p.local_x)p.sx=subtract(0,p.sx);
        if(p.local_y)p.sy=subtract(0,p.sy);
        // 0046e2e8 / 0046e448 / 0046e4ac: 非描画グループは行列を更新し、無効cutは手前で戻る。
        if(p.v[1]!=-1 && (cuts || textures)) {
          Word width,height;
          if(textures) {
            const int index=textures->direct>=0 ? textures->direct : textures->group_zero ? 0 : p.v[1];
            if(index<0 || index>=textures->count) continue;
            const auto &texture=textures->textures[index];
            p.texture=index;
            if(texture.whole) {
              width=texture.width;height=texture.height;
            } else {
              if(p.v[2]<0 || p.v[2]>=texture.cut_count) continue;
              p.cut=texture.first_cut+p.v[2];
              width=cuts[p.cut].width;height=cuts[p.cut].height;
            }
          } else {
            if(p.v[1]<0) continue;
            p.texture=0;
            if(p.v[2]<0 || p.v[2]>=cut_count) continue;
            p.cut=p.v[2];
            width=cuts[p.cut].width;height=cuts[p.cut].height;
          }
          const Word left=local_coordinate(subtract(0,p.sx),p.v[6],su);
          const Word top=local_coordinate(subtract(0,p.sy),p.v[7],su);
          const Word right=add(left,local_coordinate(p.sx,width,su));
          const Word bottom=add(top,local_coordinate(p.sy,height,su));
          p.points={left,top,left,bottom,right,bottom,right,top};
          p.visible=true;
        }
        if(!parent) {
          // 0046e63c: 根の行列へ渡すのは位置加算の2成分。
          p.matrix={1,0,float(subtract(p.v[4],p.base[4])),0,1,float(subtract(p.v[5],p.base[5]))};
        } else {
          const Word x=local_coordinate(parent->sx,p.v[4],su),y=local_coordinate(parent->sy,p.v[5],su);
          p.matrix=parent->matrix;
          p.matrix[2]=translate_row(parent->matrix.data(),x,y);
          p.matrix[5]=translate_row(parent->matrix.data()+3,x,y);
        }
        rotate_part(p,in->units[1],in->facing<0);
        if (p.visible || p.v[1]==-1) {
          for(size_t j=0;j<8;j+=2) {
            const auto v=point(p,p.points[j],p.points[j+1]);
            p.points[j]=v[0];p.points[j+1]=v[1];
          }
        }
      }
      if(!progressed)return 1;
    }
#ifdef KBCS_POSE_VERIFY
    if (pose_witness) {
      size_t i = 0;
      for (const auto &p : parts) {
        pose_witness[i++] = p.v[0];
        pose_witness[i++] = p.sx;
        pose_witness[i++] = p.sy;
        pose_witness[i++] = p.alpha;
        for (float component : p.matrix) pose_witness[i++] = std::bit_cast<Word>(component);
        for (Word component : p.points) pose_witness[i++] = component;
        pose_witness[i++] = p.local_x | (p.flip_x << 8) | (p.local_y << 16) | (p.flip_y << 24);
        pose_witness[i++] = p.v[1];
        pose_witness[i++] = p.v[2];
        pose_witness[i++] = local_coordinate(p.alpha,255,ou);
      }
    }
#endif
    if(geometry) for(int i=0;i<count;++i) {
      std::copy(parts[i].matrix.begin(),parts[i].matrix.end(),geometry[i].matrix);
      std::copy(parts[i].points.begin(),parts[i].points.end(),geometry[i].points);
    }
    if(warp) {
      if(count<2)return 1;const auto &p=parts[1];
      *warp={((float(p.base[8])*float(p.factor_x))/float(su))/float(su),p.v[5],local_coordinate(p.alpha,255,ou)};return 0;
    }
    if(contact) {
      const int index=std::max(0,in->config[0]);if(index>=count)return 1;const auto &p=parts[size_t(index)];
      // 0044b854の0x4c/0x54は原点の基礎値/加算値。位置ではない。
      const auto at=configuration_point(p,*in);
      std::copy(at.begin(),at.end(),contact);return 0;
    }
    std::array<int32_t,2> anchor{};
    if(in->anchor) {
      const int index=std::max(0,in->config[0]);if(index>=count)return 1;const auto &p=parts[size_t(index)];
      anchor=configuration_point(p,*in);
    }
    std::vector<int> order;for(int i=0;i<count;++i)order.push_back(i);
    // 00470270–00470334: ZはW幅の符号付き値で、同じZでは部品番号順。
    std::sort(order.begin(),order.end(),[&](int a,int b){
      const Word za=parts[size_t(a)].v[3],zb=parts[size_t(b)].v[3];
      return za==zb ? a<b : za<zb;
    });
    std::vector<KbcsPosePacket> packets;int blend=0;
    for(int i:order) {
      const auto &p=parts[size_t(i)];if(p.texture<0)continue;
      // 0046e8f8はcutの妥当性やαを調べるより先に合成状態を更新する。
      if(p.v[12]>=0 && p.v[12]<4)blend=int(p.v[12]);
      const Word alpha=local_coordinate(p.alpha,255,ou);if(!alpha || !p.visible)continue;
      KbcsPosePacket packet{i,p.cut,blend,p.texture,double(alpha)/255.,{}};
      for(size_t j=0;j<8;++j)packet.points[j]=subtract(p.points[j],anchor[j%2]);packets.push_back(packet);
    }
    std::copy(packets.begin(),packets.end(),output);*written=int32_t(packets.size());return 0;
  } catch(int code) { return uint32_t(code); } catch(...) { return 3; }
}

extern "C" uint32_t kbcs_core_pose(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,
 const KbcsRenderCut *cuts,int32_t cut_count,const KbcsRenderTrack *tracks,int32_t track_count,
 const KbcsRenderKey *keys,int32_t key_count,KbcsPosePacket *output,int32_t *written) {
 return pose(in,parts,count,cuts,cut_count,tracks,track_count,keys,key_count,output,written,nullptr);
}

extern "C" uint32_t kbcs_core_pose_textures(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,
 const KbcsRenderCut *cuts,int32_t cut_count,const KbcsRenderTrack *tracks,int32_t track_count,
 const KbcsRenderKey *keys,int32_t key_count,const KbcsPoseTextures *textures,KbcsPoseGeometry *geometry,
 KbcsPosePacket *output,int32_t *written) {
  return pose(in,parts,count,cuts,cut_count,tracks,track_count,keys,key_count,output,written,nullptr,nullptr,textures,geometry);
}
#ifdef KBCS_POSE_VERIFY
extern "C" uint32_t kbcs_verify_pose(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,
 const KbcsRenderCut *cuts,int32_t cut_count,const KbcsRenderTrack *tracks,int32_t track_count,
 const KbcsRenderKey *keys,int32_t key_count,KbcsPosePacket *output,int32_t *written,int32_t *witness) {
  pose_witness = witness;
  const auto status = kbcs_core_pose(in,parts,count,cuts,cut_count,tracks,track_count,keys,key_count,output,written);
  pose_witness = nullptr;
  return status;
}
extern "C" uint32_t kbcs_verify_pose_textures(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,
 const KbcsRenderCut *cuts,int32_t cut_count,const KbcsRenderTrack *tracks,int32_t track_count,
 const KbcsRenderKey *keys,int32_t key_count,const KbcsPoseTextures *textures,KbcsPoseGeometry *geometry,
 KbcsPosePacket *output,int32_t *written,int32_t *witness) {
  pose_witness = witness;
  const auto status = kbcs_core_pose_textures(in,parts,count,cuts,cut_count,tracks,track_count,keys,key_count,textures,geometry,output,written);
  pose_witness = nullptr;
  return status;
}
extern "C" uint32_t kbcs_verify_tracks(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,
 const KbcsRenderTrack *tracks,int32_t track_count,const KbcsRenderKey *keys,int32_t key_count,int32_t *witness) {
  int32_t unused;
  track_witness=witness;
  const auto status=pose(in,parts,count,nullptr,0,tracks,track_count,keys,key_count,nullptr,nullptr,&unused);
  track_witness=nullptr;
  return status;
}
#endif
extern "C" uint32_t kbcs_core_model_contact(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,int32_t *out) {
 return pose(in,parts,count,nullptr,0,nullptr,0,nullptr,0,nullptr,nullptr,out);
}

extern "C" uint32_t kbcs_core_pose_contact(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,
 const KbcsRenderTrack *tracks,int32_t track_count,const KbcsRenderKey *keys,int32_t key_count,int32_t *out) {
 return pose(in,parts,count,nullptr,0,tracks,track_count,keys,key_count,nullptr,nullptr,out);
}
extern "C" uint32_t kbcs_core_pose_point(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,
 const KbcsRenderCut *cuts,int32_t cut_count,const KbcsRenderTrack *tracks,int32_t track_count,
 const KbcsRenderKey *keys,int32_t key_count,KbcsPoseGeometry *geometry,int32_t *out) {
 return pose(in,parts,count,cuts,cut_count,tracks,track_count,keys,key_count,nullptr,nullptr,out,nullptr,nullptr,geometry);
}
extern "C" uint32_t kbcs_core_warp_pose(const KbcsPoseInput *in,const KbcsRenderPart *parts,int32_t count,const KbcsRenderTrack *tracks,int32_t track_count,const KbcsRenderKey *keys,int32_t key_count,KbcsWarpPose *out) {
 return out ? pose(in,parts,count,nullptr,0,tracks,track_count,keys,key_count,nullptr,nullptr,nullptr,out) : 1;
}
extern "C" uint32_t kbcs_core_warp_packets(const KbcsWarpPose *warp,const int32_t anchor[4],const int32_t origin[2],const KbcsPosePacket *input,int32_t count,KbcsPosePacket *out){
 if(!warp||!anchor||!origin||count<0||count>4096||(!input&&count)||(!out&&count)||!std::isfinite(warp->scale))return 1;
 try{std::vector<KbcsPosePacket> result;result.reserve(count);
  for(int i=0;i<count;++i){auto p=input[i];if(!std::isfinite(p.opacity))return 1;
   const Word product=multiply(fcvtzs(std::round(p.opacity*255.)),warp->alpha);
   // 0046c3f0–0046c3fc: W幅の積に254を足し、符号なしで509と比較する。
   const Word alpha=uint32_t(add(product,254))>=509u ? signed_divide(product,Word(255)) : 0;
   p.opacity=double(alpha)/255.;
   for(int j=0;j<8;j+=2){
    p.points[j]=fcvtzs(std::fma(warp->scale,float(subtract(p.points[j],anchor[2])),float(anchor[2]))+float(subtract(origin[0],anchor[0])));
    p.points[j+1]=fcvtzs(std::fma(warp->scale,float(subtract(p.points[j+1],anchor[3])),float(anchor[3]))+float(add(subtract(origin[1],anchor[3]),warp->y)));
   }result.push_back(p);
  }std::copy(result.begin(),result.end(),out);return 0;
 }catch(int code){return uint32_t(code);}catch(...){return 3;}
}

extern "C" uint32_t kbcs_core_battle_scene_layout(const KbcsSceneInput *in,int32_t slot_slide,KbcsSceneLayout *out) {
  if(!in||!out||!std::isfinite(in->width)||!std::isfinite(in->center)||!std::isfinite(in->zoom)||in->width<=0||in->width>10000000||in->cut_height<=0||in->cut_height>100000||in->focus<0||in->focus>4||in->viewport_width<0||in->viewport_width>3840||in->battle_rows<0||in->battle_rows>2||slot_slide<0||slot_slide>1000)return 1;
  const double viewport=in->viewport_width?std::max(960,in->viewport_width):960;
  const int native_width=int(std::max(1.,in->width*4));
  const double width=in->battle_rows?native_width/10.:std::max(1.,in->width*.4);
  const int maximum=in->battle_rows?battle_camera_limit(in->battle_rows,slot_slide):20000;
  const double minimum=in->battle_rows?std::min(maximum,battle_camera_minimum(native_width))/10000.:std::min(1.,viewport/width);
  double zoom=in->focus==3?minimum:std::clamp(in->zoom,minimum,maximum/10000.);
  const double desired=in->focus==1?320:in->focus==2?width-320:in->focus==3?width/2:in->center;
  double center;
  if(in->battle_rows){
    const int scale=int(std::lround(zoom*10000));
    zoom=scale/10000.;
    const double half=480./zoom;
    const int left=int(std::lround(std::clamp((desired-half)*10.,0.,double(battle_camera_right(native_width,scale)))));
    center=left/10.+half;
  }else{
    const double half=viewport*.5/zoom;
    center=in->focus==4?desired:width<=half*2?width/2:std::clamp(desired,half,width-half);
  }
  const auto x=[&](double value){return viewport*.5+(value-center)*zoom;};
  // 005c8a6cは二段スロットの上端を超えた分もカメラへ戻す。
  const double anchor=in->battle_rows==2?505:520;
  const double offset=battle_camera_offset(in->battle_rows,int(std::lround(zoom*10000)),slot_slide);
  const auto y=[&](double value){return anchor+(value-anchor+offset)*zoom;};
  const int size=in->castle[2];if(size<0||size>100000)return 1;
  const double cx=std::trunc((3200-std::trunc(size*1180./100))/10)+std::trunc(size*double(in->castle[0])/100);
  const double cy=440-std::trunc(size*255./100)+std::trunc(size*double(in->castle[1])/100);
  *out={width,center,zoom,minimum,y(640-std::trunc(in->cut_height*640./510)),y(640),{x(cx),y(cy),std::trunc(size*127./100)*zoom,std::trunc(size*255./100)*zoom},x(width-320),viewport,anchor,offset};return 0;
}
extern "C" uint32_t kbcs_core_scene_layout(const KbcsSceneInput *in,KbcsSceneLayout *out) {
  return kbcs_core_battle_scene_layout(in,0,out);
}

static bool project_scene_point(const KbcsSceneLayout &layout, double viewport, double x, double y,
    double px, double py, double sn, double cs, double *out) {
  out[0] = viewport*.5+(x+px*cs-py*sn-layout.center)*layout.zoom;
  out[1] = layout.y_origin+(y+px*sn+py*cs-layout.y_origin+layout.y_offset)*layout.zoom;
  return std::isfinite(out[0]) && std::isfinite(out[1]);
}

extern "C" uint32_t kbcs_core_scene_transform(const KbcsSceneLayout *layout,const KbcsDrawCommand *in,
    double x,double y,double angle,KbcsDrawCommand *out) {
  if(!layout||!in||!out||in->count<3||in->count>8||!std::isfinite(x)||!std::isfinite(y)||!std::isfinite(angle))return 1;
  auto result=*in;const double radians=angle*3.141592653589793/180,sn=std::sin(radians),cs=std::cos(radians);
  const double viewport=layout->viewport_width?layout->viewport_width:960;
  for(int i=0;i<in->count;++i){
    if(!project_scene_point(*layout,viewport,x,y,in->points[i*2],in->points[i*2+1],sn,cs,result.points+i*2))return 2;
  }
  *out=result;return 0;
}

extern "C" uint32_t kbcs_core_scene_pose_commands(const KbcsSceneLayout *layout,
    const KbcsPosePacket *packets, int32_t count, const KbcsRenderCut *cuts, int32_t cut_count,
    int32_t texture, const double origin[2], int32_t clip, KbcsDrawCommand *out,
    int32_t *written, int32_t *culled) {
  if (!layout || !packets || !cuts || !origin || !out || !written || !culled ||
      count < 0 || count > 4096 || cut_count < 0 || cut_count > 8192 ||
      !std::isfinite(origin[0]) || !std::isfinite(origin[1])) return 1;
  const double viewport = layout->viewport_width ? layout->viewport_width : 960;
  int32_t emitted = 0, skipped = 0;
  for (int i = 0; i < count; ++i) {
    const auto &packet = packets[i];
    if (packet.opacity == 0.) continue;
    if (packet.cut < 0 || packet.cut >= cut_count) return 1;
    double points[8];
    for (int j = 0; j < 8; j += 2) {
      if (!project_scene_point(*layout, viewport, origin[0], origin[1],
          packet.points[j], packet.points[j + 1], 0., 1., points + j)) return 2;
    }
    if (clip && texture >= 0) {
      // GPUでの丸めを考慮し、四角形が画面の同じ辺から1論理ピクセル以上外れる時だけ省く。
      bool left = true, right = true, above = true, below = true;
      for (int j = 0; j < 8; j += 2) {
        left &= points[j] < -1.; right &= points[j] > viewport + 1.;
        above &= points[j + 1] < -1.; below &= points[j + 1] > 641.;
      }
      if (left || right || above || below) { ++skipped; continue; }
    }
    const auto &cut = cuts[packet.cut];
    auto &command = out[emitted++];
    command = {texture, 2, 4, packet.blend, packet.opacity, {},
        {cut.x, cut.y, cut.width, cut.height}, {0, 0, 0, 0, 1, 0}};
    std::copy_n(points, 8, command.points);
  }
  *written = emitted; *culled = skipped;
  return 0;
}
extern "C" uint32_t kbcs_core_scene_sprite(const KbcsSceneLayout *layout,const KbcsSpriteInput *in,KbcsDrawCommand *out) {
  if(!layout||!in||!out)return 1;
  KbcsDrawCommand command{in->texture,in->layer,4,in->blend,in->opacity,{0,0,0,in->rect[3],in->rect[2],in->rect[3],in->rect[2],0},{},{}};
  std::copy_n(in->cut,4,command.cut);
  return kbcs_core_scene_transform(layout,&command,in->rect[0],in->rect[1],in->angle,out);
}
extern "C" uint32_t kbcs_core_live_scene_paint(const KbcsPaintInput *in,int32_t slot_slide,int32_t player_castle_state,int32_t battle_frame,KbcsSceneLayout *layout,KbcsDrawCommand *out,int32_t capacity,int32_t *written) {
  if(!in||!layout||!out||!written||capacity<1||capacity>16384)return 1;
  try {
  KbcsSceneLayout camera{};const auto code=kbcs_core_battle_scene_layout(&in->scene,slot_slide,&camera);if(code)return code;
  if(in->cut[2]<=0||in->cut[3]<=0)return 1;
  std::vector<KbcsDrawCommand> commands;
  const auto gradient=[&](const int32_t *start,const int32_t *end,double top,double bottom,double alpha,int layer){
    if(bottom<=top)return;
    KbcsDrawCommand command{-1,layer,4,0,alpha,{0,top,0,bottom,camera.viewport_width,bottom,camera.viewport_width,top},{},{}};
    std::copy_n(start,3,command.colors);std::copy_n(end,3,command.colors+3);commands.push_back(command);
  };
  gradient(in->colors,in->colors+3,std::min(0.,camera.top-640*camera.zoom),std::max(0.,camera.top),1,0);
  gradient(in->colors+6,in->colors+9,std::max(0.,camera.bottom),in->scene.battle_rows?680:640,1,0);
  const double left=camera.center-camera.viewport_width*.5/camera.zoom,right=camera.center+camera.viewport_width*.5/camera.zoom;
  const auto sprite=[&](int texture,int layer,const int32_t *cut,double x,double y,double w,double h){
    KbcsSpriteInput source{{x,y,w,h},0,1,texture,layer,0,{}};std::copy_n(cut,4,source.cut);
    KbcsDrawCommand command{};
    if(kbcs_core_scene_sprite(&camera,&source,&command)==0)commands.push_back(command);
  };
  const double height=std::trunc(in->cut[3]*640./510);
  for(double x=std::floor(left/960)*960;x<right;x+=960){
    if(commands.size()>size_t(capacity))return 2;
    if(in->top[2]>0)sprite(0,0,in->top,x,-640,960,640);
    sprite(0,0,in->cut,x,640-height,960,height);
  }
  if(in->show_enemy){
    const double size=in->scene.castle[2];const int32_t cut[4]={0,0,-1,-1};
    sprite(1,2,cut,std::trunc((3200-std::trunc(size*1180/100))/10)+std::trunc(size*in->scene.castle[0]/100),440-std::trunc(size*255/100)+std::trunc(size*in->scene.castle[1]/100),std::trunc(size*127/100),std::trunc(size*255/100));
  }
  // 007082e8: 自城の状態が非ゼロの間は、戦闘の奇数フレームで描画位置だけをずらす。
  const double player_x=camera.width-320+(player_castle_state!=0&&battle_frame%2==1?4:0);
  if(in->show_player)for(int i=0;i<3;++i){
    if(in->self_sizes[i*2]<=0||in->self_sizes[i*2+1]<=0)continue;
    const int32_t cut[4]={0,0,in->self_sizes[i*2],in->self_sizes[i*2+1]};
    // 005e4464: 各PNGの寸法に127を掛けて整数除算。砲と残り2部品で倍率は共通。
    sprite(2+i,2,cut,player_x,i==2?117:280,int64_t(cut[2])*127/100,int64_t(cut[3])*127/100);
  }
  if(in->overlay[6]>=0)gradient(in->overlay,in->overlay+3,0,640,double(in->overlay[6])/255,4);
  if(commands.size()>size_t(capacity))return 2;
  std::copy(commands.begin(),commands.end(),out);*written=int32_t(commands.size());*layout=camera;return 0;
  } catch(...) { return 3; }
}
extern "C" uint32_t kbcs_core_battle_scene_paint(const KbcsPaintInput *in,int32_t slot_slide,KbcsSceneLayout *layout,KbcsDrawCommand *out,int32_t capacity,int32_t *written) {
  return kbcs_core_live_scene_paint(in,slot_slide,0,0,layout,out,capacity,written);
}

extern "C" uint32_t kbcs_core_scene_paint(const KbcsPaintInput *in,KbcsSceneLayout *layout,KbcsDrawCommand *out,int32_t capacity,int32_t *written) {
  return kbcs_core_battle_scene_paint(in,0,layout,out,capacity,written);
}

extern "C" uint32_t kbcs_core_scene_instance(const KbcsSceneLayout *layout,const KbcsDrawCommand *input,double x,double y,double spacing,int32_t index,KbcsDrawCommand *output) {
  return kbcs_core_scene_transform(layout,input,x+spacing*index,y,0,output);
}
