// JP16.1.0 の呼出/分岐を基準にし、実際の命中・予約・保護処理を通す。
// 波動/烈波/爆波の履歴は同じ発生元からの再命中を抑止する。別の効果の回数とは混ぜない。
#include "kbcs_battle.h"
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <vector>

namespace {
#define CHECK(x) do { if(!(x)){std::fprintf(stderr,"damage-secondary:%d: %s\n",__LINE__,#x);std::abort();} } while(false)
constexpr KbcsActorWaveRules waveRules{2,2,5,{13,13},0};
constexpr KbcsActorAreaRules areaRules{18,50,{93,93},{11,15,0,10},{600,400,400},{100,70,40}};

uint32_t after(int count){
 uint32_t seed=1572;
 while(count-->0){seed^=seed<<13;seed^=seed>>17;seed^=seed<<15;}
 return seed;
}

struct Contact {
 int frame,type,side,target,kind,rate,critical,savage,damage;
 bool operator==(const Contact&) const=default;
};
struct Sim {
 KbcsActor actors[2][51]{};
 KbcsActorEnvironment env{};
 KbcsActorHits *hits=nullptr;
 KbcsActorAreas *areas=nullptr;
 KbcsActorHitContext hit{};
 KbcsActorClock clock{};
 KbcsActorDamageContext damage{};
 uint32_t seed=1572;
 int frame=0;
 std::vector<Contact> contacts;
 Sim(){
  env.castle_slot=-1;env.unit_modes[0]=1;env.stage_width=16000;
  env.hp_percent=env.attack_percent=100;hit.effects.target_count=1;hit.parameters[0]=20;
  CHECK(!kbcs_core_actor_hits_create(&hits));
  CHECK(!kbcs_core_actor_areas_create(&areas));
  for(int i:{0,1}){
   auto &a=actors[i][1].words;
   a[0]=2;a[3]=10000;a[7]=a[8]=100000;a[11]=103;a[123]=1;
   auto &castle=actors[i][0].words;
   castle[0]=1;castle[7]=castle[8]=118019;castle[3]=i?3200:12800;
  }
 }
 Sim(const Sim&)=delete;
 Sim& operator=(const Sim&)=delete;
 ~Sim(){kbcs_core_actor_hits_destroy(hits);kbcs_core_actor_areas_destroy(areas);}
 static uint32_t shot(void *data,KbcsActor actors[2][51],uint32_t *seed,const KbcsActorSecondaryHit *call,int32_t *applied){
  auto &s=*static_cast<Sim*>(data);
  const auto &h=call->hit;
  auto &target=actors[1-h.side][h.target].words;
  const int before=target[19];
  KbcsActorEffectEvents events{};
  CHECK(!kbcs_core_actor_hit(s.hits,actors,&s.env,&s.hit,&s.clock,&s.damage,call,seed,applied,&events));
  CHECK(*applied==1);
  s.contacts.push_back({s.frame,call->attack_type,h.side,h.target,h.kind,h.rate,h.flags[0],h.flags[5],target[19]-before});
  return 0;
 }
 static uint32_t direct(void *data,KbcsActor actors[2][51],uint32_t *seed,const KbcsActorDirectHit *h,int32_t *applied){
  const KbcsActorSecondaryHit call{*h,0};
  return shot(data,actors,seed,&call,applied);
 }
 void stepAreas(){
  for(int phase:{0,1,2})CHECK(!kbcs_core_actor_areas_step(areas,phase,actors,&env,&areaRules,&seed,shot,this));
 }
 KbcsActorAreaCounts counts(){
  KbcsActorAreaCounts result{};
  CHECK(!kbcs_core_actor_areas_counts(areas,&result));
  return result;
 }
};

// 00715954/00716830 → 007171b8/00717384, 00717554, 007179c8。
// 攻撃力103、クリティカルと渾身(+50%)。ミニの20%と70/40%区画の丸めは倍化より前。
void chain(int side,int mini){
 Sim s;
 auto &source=s.actors[side][1].words;
 auto &target=s.actors[1-side][1].words;
 const int d=side?1000:500;
 source[39]=source[174]=source[224]=source[56]=source[163]=100;
 source[164]=50;source[40]=source[177]=2;source[182]=source[211]=mini;
 source[175]=d+250;source[176]=1;source[225]=d;source[226]=1;
 target[3]=10000+(side?d:-d);target[212]=target[239]=1;
 target[238]=53;target[56]=100;source[212]=1;
 KbcsActorWaves waves{};
 KbcsActorWaveSegments segments{};
 KbcsActorAttackSelection selection{side,1,0,1,{1}};
 KbcsActorEmission proc{};
 KbcsActorAreaEmission area{};
 CHECK(!kbcs_core_actor_emit_direct(s.actors,&s.env,&selection,&s.seed,Sim::direct,&s,&proc));
 CHECK(s.seed==after(13)); // 12効果＋回避
 int index=-1;
 CHECK(!kbcs_core_actor_emit_wave(s.actors,&s.env,&selection,&proc,&waves,&s.seed,&index));
 CHECK(!kbcs_core_actor_emit_area(s.actors,&s.env,&selection,&proc,&s.seed,&area));
 CHECK(!kbcs_core_actor_areas_append(s.areas,&area));
 CHECK(index==0&&area.surge_present&&area.explosion_present&&s.seed==after(18));
 // 生成された後に発生元を変更しても、抽選済みのクリティカル・渾身を引き直さない。
 source[56]=source[163]=0;
 for(s.frame=1;s.frame<=130;++s.frame){
  int sounds=0;
  for(int phase:{0,1})CHECK(!kbcs_core_actor_waves_step(phase,&waves,&segments,s.actors,&s.env,&waveRules,&s.seed,Sim::shot,&s,&sounds));
  s.stepAreas();
  if(s.frame==15)CHECK(!target[212]&&!target[239]&&s.counts().reflections==1);
  if(s.frame==35)CHECK(s.seed==after(22)&&s.counts().reflections==1);
  if(s.frame==64)CHECK(s.seed==after(35)&&s.counts().surges==2); // 反射の12抽選＋出現位置
 }
 const int main=mini?60:309,reflected=side?(mini?20:108):(mini?40:206);
 const std::vector<Contact> expected{
  {0,0,side,1,0,100,1,1,309},
  {mini?7:11,1,side,1,mini,100,1,1,main},
  {11,3,side,1,0,100,1,1,309},
  {15,2,side,1,2*mini,100,1,1,main},
  {35,2,side,1,2*mini,100,1,1,main},
  {79,2,1-side,1,2*mini,side?53:100,1,0,reflected},
  {99,2,1-side,1,2*mini,side?53:100,1,0,reflected}
 };
 CHECK(s.contacts==expected);
 CHECK(target[19]==618+3*main&&target[112]==target[19]&&target[38]&&target[166]);
 CHECK(source[19]==2*reflected&&source[38]&&!source[166]&&s.seed==after(37));
 const auto count=s.counts();
 CHECK(!count.surges&&!count.reflections&&!count.explosions);
}

// 005fbd00: 区画は左を含み右を含まない。同じ対象でも反対側の区画は別の履歴。
void explosionEdges(int side){
 Sim s;
 const int other=1-side;
 constexpr int offsets[]={-1101,-1100,-701,-700,-301,-300,299,300,699,700,1099,1100};
 constexpr int expected[]={0,41,41,72,72,103,103,72,72,41,41,0};
 for(int i=0;i<12;++i){
  auto &unit=s.actors[other][i+1];
  unit=s.actors[other][1];
  unit.words[14]=83;unit.words[3]=10000+offsets[i]+(other?83:-83);
 }
 KbcsActorAreaEmission area{};
 area.explosion_present=1;area.explosion.side=side;area.explosion.slot=1;area.explosion.x=10000;
 CHECK(!kbcs_core_actor_areas_append(s.areas,&area));
 for(s.frame=1;s.frame<=46;++s.frame){
  s.stepAreas();
  if(s.frame==11)CHECK(s.contacts.size()==2);
  if(s.frame==21)CHECK(s.contacts.size()==6);
  if(s.frame==31)CHECK(s.contacts.size()==10);
  if(s.frame==45)CHECK(s.counts().explosions==1);
 }
 CHECK(s.contacts.size()==10&&s.seed==after(10)&&!s.counts().explosions);
 for(int i=0;i<12;++i)CHECK(s.actors[other][i+1].words[19]==expected[i]);

 // 1枠を5区画すべてに移す。二重命中防止を対象全体の1bitで済ませない。
 Sim r;
 CHECK(!kbcs_core_actor_areas_append(r.areas,&area));
 auto &target=r.actors[other][1].words;
 for(r.frame=1;r.frame<=46;++r.frame){
  if(r.frame==21)target[3]=9500;
  if(r.frame==22)target[3]=10500;
  if(r.frame==31)target[3]=9100;
  if(r.frame==32)target[3]=10900;
  r.stepAreas();
 }
 CHECK(r.contacts.size()==5&&target[19]==329&&r.seed==after(5));
}

// 005f9c10 / 005f9fac: 命中候補を確定する前に波動ストッパーを走査する。
void stopWave(int side,int mini){
 Sim s;
 auto &a=s.actors[1-side][1];a.words[3]=side?11000:9500;
 auto &stop=s.actors[1-side][2];stop=a;stop.words[87]=1;
 KbcsActorWaves waves{};KbcsActorWaveSegments segments{};
 auto &w=waves.records[0];w.slot=1;w.side=w.state=side+1;w.level=3;w.x=10000;w.mini=mini;
 for(s.frame=1;s.frame<=20;++s.frame){
  int sounds=0;
  for(int phase:{0,1})CHECK(!kbcs_core_actor_waves_step(phase,&waves,&segments,s.actors,&s.env,&waveRules,&s.seed,Sim::shot,&s,&sounds));
  if(s.frame==(mini?4:7))CHECK(stop.words[95]==1&&!w.side);
 }
 CHECK(!w.state&&s.contacts.empty()&&!a.words[19]&&s.seed==1572);
}

// 005fdaa8 → 005fdfa4: 水鉄砲は現在HP、エンジェル砲は最大HPを参照。
// 攻撃率は通常砲だけ。実際の発射→動作→候補選択を通し、同じ砲IDでの再命中も監視する。
void cannon(){
 struct Case {int kind,action,metal,zombie,damage;};
 constexpr Case cases[]={
  {0,0,0,0,154},{0,0,1,0,1},{1,0,0,0,0},{3,0,0,0,50},{3,0,1,0,1},
  {4,0,0,0,1},{4,0,1,0,899},{5,0,0,0,0},{5,0,0,1,600},
  {5,11,0,1,1600},{5,12,0,1,1600},{5,13,0,1,1600},{6,0,0,0,0},{7,0,0,0,0}
 };
 constexpr int first[]={31,11,0,26,26,24,10,11}; // 下記合成モーション長・座標での最初の接触
 for(auto [kind,action,metal,zombie,expected]:cases){
  Sim s;
  auto &w=s.actors[1][1].words;
  w[7]=4001;w[8]=1999;w[47]=zombie;w[43]=metal;w[1]=action;w[3]=11500;
  auto &c=s.actors[0][0].words;
  c[6]=3;c[17]=kind;c[20]=kind==0?103:kind==3?50:0;c[21]=2000;
  c[27]=kind==4?450:150;c[30]=kind==4?1:0;c[31]=400;c[22]=kind==5;
  s.actors[0][1].words[3]=12000;
  KbcsActorCannon state{};KbcsCannonRules rules{{20,20,20,20},150};
  KbcsActorEffectEvents events{};KbcsCannonFire fire{};
  CHECK(!kbcs_core_actor_cannon_fire(s.actors,&s.env,nullptr,&s.seed,nullptr,nullptr,&fire));
  CHECK(fire.fired&&c[13]==1&&s.seed==1572);
  if(kind==3||kind==4)CHECK(c[18]==11000);
  for(int tick=1;tick<=55;++tick){
   CHECK(!kbcs_core_actor_cannon_action(&state,s.actors,&rules,0));
   CHECK(!kbcs_core_actor_cannon_step(&state,s.actors,&s.env,&s.hit,&s.clock,&s.damage,&rules,0,&s.seed,&events));
   const int landed=(tick>=first[kind]&&(kind!=5||zombie)); // 非ゾンビ倍率0は候補に入らない
   CHECK(w[19]==expected*landed&&w[112]==w[19]&&w[162]==landed&&w[107]==zombie*landed);
   CHECK(s.seed==after(landed));
  }
  CHECK(c[9]==0);
 }
 // 005b26f0 / 006627b4: 施設・宝・コンボ→Lv補間後の切り捨ての順。
 KbcsActor c{};
 const KbcsCannonSetup setup{3,12,9,21,227,13,{3,0,0,0,0,0}};
 const KbcsCannonGrowth growth[]={{0,10,30,39,0},{0,20,39,48,0},{0,30,48,57,0}};
 CHECK(!kbcs_core_actor_cannon_setup(&c,&setup,growth,3));
 CHECK(c.words[6]==12&&c.words[16]==1556&&c.words[20]==622);
}

// 005f60d8: 弾が着弾したときだけ回避を確認。正の残り時間中は抽選しない。
// 負値は符号境界の合成条件であり、現行の公式敵に負の時間があるという意味ではない。
void sniper(){
 for(int timer:{INT32_MIN,-1,0,1,INT32_MAX})for(int metal:{0,1}){
  Sim s;
  KbcsActorSniper state{};
  auto &w=s.actors[1][1].words;w[167]=timer;w[43]=metal;
  state.bullets[0]={1,10001,0,1,0,1500};
  int hits=-1;
  CHECK(!kbcs_core_actor_sniper_hit(&state,s.actors,&s.env,1,&s.seed,&hits));
  CHECK(state.bullets[0].active&&s.seed==1572&&!hits&&!w[19]);
  state.bullets[0].x=10000;
  CHECK(!kbcs_core_actor_sniper_hit(&state,s.actors,&s.env,1,&s.seed,&hits));
  const int landed=timer<=0,amount=landed*(metal?1:5900);
  CHECK(!state.bullets[0].active&&hits==landed&&s.seed==after(5*landed));
  CHECK(w[19]==amount&&w[112]==amount&&w[23]==landed&&w[162]==landed);
  CHECK(state.impacts[0][0]==12*landed&&state.impacts[0][3]==12*landed);
 }
 for(int action:{0,3}){
  Sim s;
  auto &w=s.actors[1][1].words;w[1]=action;w[165]=100;w[168]=30;
  KbcsActorSniper state{};state.bullets[0]={1,10000,0,1,0,1500};
  int hits=-1;
  CHECK(!kbcs_core_actor_sniper_hit(&state,s.actors,&s.env,1,&s.seed,&hits));
  CHECK(!state.bullets[0].active&&!hits&&!w[19]&&!w[162]);
  if(action==0)CHECK(s.seed==after(1)&&w[167]==30&&w[169]==1&&!state.impacts[0][0]);
  else CHECK(s.seed==after(4)&&!w[167]&&!w[169]&&state.impacts[0][0]==12);
 }
}

// 00afff08 / 00705be0: 同一Fのバリア比較は個々の加算量が「超えた」ときだけ。
// シールドは保留合計で処理し、等しければ割れる。通常破壊の余りはHPに通らない。
void protectedShots(){
 for(int barrier:{0,1})for(int durability:{5899,5900,6000,6054,6055}){
  Sim s;
  auto &target=s.actors[1][1].words;
  if(barrier)target[130]=durability;
  else target[184]=target[190]=durability;
  KbcsActorSniper sniper{};sniper.bullets[0]={1,10000,0,1,0,1500};
  int hits=-1;
  CHECK(!kbcs_core_actor_sniper_hit(&sniper,s.actors,&s.env,1,&s.seed,&hits));
  CHECK(hits==1&&target[19]==5900&&target[23]==1);
  auto &c=s.actors[0][0].words;c[13]=1;c[20]=103;
  KbcsActorCannon cannon{};KbcsCannonRules rules{{20,20,20,20},150};
  KbcsActorEffectEvents events{};
  CHECK(!kbcs_core_actor_cannon_hit(&cannon,s.actors,&s.env,&s.hit,&s.clock,&s.damage,&rules,0,1,1,&s.seed,&events));
  CHECK(target[19]==6054&&target[162]&&s.seed==after(6));
  KbcsActorProtection result{};
  CHECK(!kbcs_core_actor_protect(s.actors,1,1,&result));
  CHECK(!target[19]&&!target[162]&&target[112]==6054&&result.shield_hit==!barrier);
  if(barrier)CHECK(target[130]==(durability<5900?0:durability)&&target[131]==(durability<5900));
  else CHECK(target[190]==std::max(0,durability-6054)&&target[191]==(durability<=6054));
 }
}

// 005f9fac は敵の特殊城スロットを候補から除外。005fae7c と 005fbd00 は
// 対象にでき、00710fe8 の城分岐へ進む。この2つは回避を引かない。
void castleAreas(){
 for(int special:{0,1})for(int breaker:{0,1}){
  Sim s;
  s.env.castle_slot=special?1:-1;s.env.special_castle=special;
  s.actors[0][1].words[59]=breaker;
  auto &target=s.actors[1][1].words;target[3]=9500;
  KbcsActorWaves waves{};KbcsActorWaveSegments segments{};
  auto &w=waves.records[0];w.slot=w.side=w.state=1;w.level=2;w.x=10000;
  KbcsActorAreaEmission area{};
  area.explosion_present=area.surge_present=1;area.explosion.slot=area.surge.slot=1;
  area.explosion.x=9500;area.surge.x=9750;area.surge.level=1;
  CHECK(!kbcs_core_actor_areas_append(s.areas,&area));
  for(s.frame=1;s.frame<=50;++s.frame){
   int sounds=0;
   for(int phase:{0,1})CHECK(!kbcs_core_actor_waves_step(phase,&waves,&segments,s.actors,&s.env,&waveRules,&s.seed,Sim::shot,&s,&sounds));
   s.stepAreas();
  }
  CHECK(s.contacts.size()==(special?2u:3u));
  if(!special)CHECK(s.contacts.front().type==1);
  CHECK(s.contacts[s.contacts.size()-2].type==3&&s.contacts.back().type==2);
  CHECK(target[19]==(special?(breaker?824:206):309)&&target[112]==target[19]);
  CHECK(s.seed==after(special?0:3));
 }
}

// 00717ac8 / 00719344: 行動21の退場可否は、そのFの新しい烈波を作る前に決まる。
// 敵の移動と味方出撃は通常の所有戦闘を経由し、死後の1発が味方のHPに届くまで追う。
static KbcsBattleProfile profile(int side){
 KbcsBattleProfile p{};int raw[119]{};raw[0]=side?1:1000000;raw[1]=1;raw[3]=side?503:10000;
 raw[4]=1;raw[5]=10000;raw[9]=side?100:10000;raw[15]=9;raw[12]=side?0:1;raw[13]=side?0:1;raw[59]=side?0:10000;raw[61]=2;raw[110]=-1;
 if(!side){raw[55]=raw[57]=raw[66]=-1;raw[63]=1;}else{raw[89]=100;raw[90]=12030;raw[91]=1;raw[92]=1;raw[59]=1;raw[50]=raw[51]=raw[53]=-1;}
 CHECK(kbcs_core_actor_load(raw,side?113:119,!side,p.definition.cells)==0);p.definition.count=side?113:119;
 std::fill_n(p.definition.growth,20,100);p.spawn={side,2,0,0,0,0,0};p.deployment_slot=side?-1:0;
 std::fill_n(p.motion.encoded,8,20);std::fill_n(p.motion.plain,8,20);p.motion.soul_frames=30;
 p.motion.encoded[2]=p.motion.plain[2]=3;p.death_soul_frames=30;p.raw_attack[0]=p.raw_attack[1]=side?0:10000;
 p.price.raw=0;p.price.fixed=-1;p.price.rarity_rate=100;return p;
}
void deathSurge(int motion){
 KbcsBattleConfig config{};config.environment.unit_modes[0]=1;config.environment.stage_width=16000;
 config.environment.castle_slot=-1;config.environment.castle_x=3200;config.environment.castle_scale=100;
 config.environment.hp_percent=config.environment.attack_percent=100;
 config.screen.speed=2;config.screen.fixed_money=0;config.screen.present[0]=1;config.screen.viewport_width=960;
 config.state.rows=2;config.state.intro=24;config.state.holding=config.state.pending_control=-1;
 config.state.description_item=-1;config.castle_hp[0]=10000;config.castle_hp[1]=1000000;config.enemy_max=config.unit_max=50;
 config.rules.total_limit=-1;config.seed=1572;config.boss_frames=33;config.cannon.encoded[0]=config.cannon.encoded[1]=config.cannon.encoded[2]=-1;
 const int phases[]={0x1040,0x10e8,0x2248,0x35b8,0x3628,0x16480};for(int i=0;i<6;++i){config.effect_clocks[i][0]=phases[i];config.effect_clocks[i][1]=config.effect_clocks[i][2]=33;}

 config.hit.effects.target_count=1;config.hit.parameters[0]=20;
 config.death_surge_time=21;config.death_surge_motion[1]=motion;
 config.waves=waveRules;
 config.areas=areaRules;
 KbcsBattleProfile profiles[]={profile(0),profile(1)};
 KbcsStageRow row{{2,1,0,10,10,100,0,0,0,100,0,100,0,0}};
 KbcsBattle *b=nullptr;CHECK(!kbcs_core_battle_create(&config,profiles,2,&row,1,&b));
 KbcsBattleScreenState state{};KbcsBattleScreenLayout view{};KbcsBattleScreenInput input{};
 CHECK(!kbcs_core_battle_advance(b,&input,&state,&view));
 input.ticks=1;input.phase=2;input.x=view.slots[0][0]+20;input.y=view.slots[0][1]+20;

 for(int frame=1;frame<=136;++frame){
  CHECK(!kbcs_core_battle_advance(b,&input,&state,&view));input.phase=0;
  CHECK(state.frame==frame);
  const KbcsActor *actors=nullptr;const int32_t *indices=nullptr;
  CHECK(!kbcs_core_battle_actors(b,&actors,&indices));
  const auto &enemy=actors[52].words;const auto &ally=actors[1].words;
  int count=0,surges=0;const KbcsBattleVisual *visuals=nullptr;
  CHECK(!kbcs_core_battle_visuals(b,&visuals,&count));
  for(int i=0;i<count;++i)if(visuals[i].kind==2&&visuals[i].side==1)++surges;
  CHECK(surges==(frame>=52&&frame<96));
  if(frame==52)CHECK((enemy[0]==0)==(motion<=21));
  if(frame>=52){
   const int damage=frame>=66?503:0;
   CHECK(ally[112]==damage&&ally[8]==1000000-damage);
  }
  if(frame==136)CHECK(!enemy[0]);
 }
 KbcsProductionState production{};uint32_t seed=0;
 CHECK(!kbcs_core_battle_production(b,&production,&seed));
 // 死亡時烈波は確率100%でも戦闘乱数を1回消費する（旧727回 → 728回）。
 CHECK(seed==after(728));
 kbcs_core_battle_destroy(b);
}
} // namespace

int main(){
 sniper();cannon();protectedShots();castleAreas();
 for(int side:{0,1}){
  explosionEdges(side);
  for(int mini:{0,1}){chain(side,mini);stopWave(side,mini);}
 }
 for(int motion:{20,21,22,74})deathSurge(motion);
 std::puts("damage-secondary: ok");
}
