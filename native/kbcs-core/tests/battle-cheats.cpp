// 通常入力の待機と、拡張個体への命中/時計/描画用参照を所有APIで検査する。
#include "kbcs_battle.h"
#include "kbcs_core.h"
#include <algorithm>
#include <cassert>
#include <cstdio>
#include <cstdlib>
static int effect=0;

static KbcsBattleProfile profile(int side){
 KbcsBattleProfile p{};int raw[119]{};raw[0]=10000;raw[1]=1;raw[3]=side?100:1;
 raw[4]=1;raw[5]=10000;raw[9]=10000;raw[15]=9;raw[12]=1;raw[13]=1;raw[110]=-1;
 if(!side)raw[55]=raw[57]=raw[66]=-1;else{raw[11]=1;raw[59]=1;raw[50]=raw[51]=raw[53]=-1;
  if(effect==1){raw[27]=100;raw[28]=20;}
  if(effect==2){raw[81]=100;raw[82]=10400;raw[83]=1;raw[84]=1;}
  if(effect==3){raw[106]=100;raw[107]=10400;raw[108]=1;}
 }
 assert(!kbcs_core_actor_load(raw,side?113:119,!side,p.definition.cells));p.definition.count=side?113:119;
 std::fill_n(p.definition.growth,20,100);p.spawn={side,2,0,0,0,0,0};p.deployment_slot=side?-1:0;
 std::fill_n(p.motion.encoded,8,20);std::fill_n(p.motion.plain,8,20);p.motion.soul_frames=30;
 p.motion.encoded[2]=p.motion.plain[2]=3;p.death_soul_frames=30;p.cost=100000000;p.recharge=500;
 p.price.fixed=-1;p.price.rarity_rate=100;return p;
}
// 敵がいないとき、味方の拡張枠を砲の標的にしない。上限を戻した後も確認する。
static void checkComputerTargets(KbcsBattleConfig c,const KbcsBattleProfile *profiles){
 constexpr int unlimited=KBCS_BATTLE_MONEY|KBCS_BATTLE_INSTANT|KBCS_BATTLE_NO_LIMIT;
 c.screen.items=8;c.state.worker=7;c.screen.charge_start_combo=100;
 c.unit_max=0;c.rules.total_limit=-1;c.rules.rarity_limits[0]=0;
 for(int count:{50,51,80}){
  KbcsBattle *battle=nullptr;assert(!kbcs_core_battle_create(&c,profiles,2,nullptr,0,&battle));
  KbcsBattleScreenState state{};KbcsBattleScreenLayout view{};KbcsBattleScreenInput input{};
  assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
  assert(!kbcs_core_battle_cheats(battle,unlimited));
  input={1,2,view.slots[0][0]+20,view.slots[0][1]+20,0};
  for(int i=0;i<count;++i)assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
  KbcsProductionState production{};uint32_t seed=0;
  assert(!kbcs_core_battle_production(battle,&production,&seed));assert(production.total==count);
  input.phase=0;input.control=6; // ニャンピュータを一度だけ有効にする。
  for(int flags:{unlimited,unlimited&~KBCS_BATTLE_NO_LIMIT}){
   assert(!kbcs_core_battle_cheats(battle,flags));
   for(int i=0;i<10;++i){
    assert(!kbcs_core_battle_advance(battle,&input,&state,&view));input.control=0;
    assert(state.items_on&8);assert(!state.cannon&&!state.request_cannon);
    KbcsComputerState cpu{};assert(!kbcs_core_battle_computer_state(battle,&cpu));
    assert(cpu.cannon_state==0&&cpu.action!=1);
   }
  }
  kbcs_core_battle_destroy(battle);
 }
}
// チートなしの手動入力。精霊の準備と親の再生産は別々に判定する。
static void checkSummonWarning(KbcsBattleConfig c){
 auto parent=profile(0),child=profile(0);parent.definition.cells[110]=1;parent.cost=10000;parent.recharge=30;
 child.spawn.raw=3;child.deployment_slot=-1;const KbcsBattleProfile profiles[]={parent,child};
 for(int rule:{-1,0,3,7}){
  c.state.money=parent.cost;c.screen.fixed_money=rule==0?parent.cost:-1;c.rules.rarity_limits[0]=rule==3?1:0;c.rules.total_limit=rule==7?1:-1;
  KbcsBattle *battle=nullptr;assert(!kbcs_core_battle_create(&c,profiles,2,nullptr,0,&battle));
  KbcsBattleScreenState state{};KbcsBattleScreenLayout view{};KbcsBattleDeployment status{};int32_t message[3]{};
  auto step=[&](int ticks,bool press=false){
   KbcsBattleScreenInput input{ticks,press?2:0,view.slots[0][0]+20,view.slots[0][1]+20,0};
   assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
   assert(!kbcs_core_battle_deployment(battle,&status));assert(!kbcs_core_battle_warning(battle,message));
  };
  step(0);step(6,true);assert(status.total==1);
  step(6,true);assert(status.warning[1]!=3); // 召喚準備中
  step(9);step(6,true);assert(status.total==1);
  KbcsSceneLayout scene{};scene.zoom=1;scene.viewport_width=960;const int point[2]{};KbcsBattleHud hud{};
  assert(!kbcs_core_battle_hud(battle,&scene,point,&hud));assert(hud.summons[0][3]==1);
  step(2);step(1,true);step(4);
  KbcsProductionState production{};uint32_t seed=0;
  assert(!kbcs_core_battle_production(battle,&production,&seed));assert(production.wait[0]==1);
  step(1);assert(status.warning[1]!=3); // 受付時点で再生産残り1F
  assert(!kbcs_core_battle_production(battle,&production,&seed));assert(!production.wait[0]);
  step(6,true);assert(status.total==1&&state.money<parent.cost);
  const KbcsBattleSound *sounds=nullptr;int count=0;assert(!kbcs_core_battle_sounds(battle,&sounds,&count));
  assert(count>0&&sounds[count-1].id==15);
  if(rule<0){
   assert(status.warning[0]==29&&status.warning[1]==3&&!message[0]);
   step(1);assert(status.warning[0]==28&&message[0]==3&&message[1]==480&&message[2]==220);
   step(28);assert(!status.warning[0]&&!status.warning[1]&&!message[0]);
  }else assert(status.warning[1]==(rule==7?1:0));
  kbcs_core_battle_destroy(battle);
 }
}
// 行動4の親しかいなければ不成立。別の同種親が生存していれば生成は両方が対象。
static void checkSummonParents(const KbcsActorEnvironment &environment){
 for(int action:{0,4}){
  KbcsActor actors[2][51]{};actors[0][1].words[0]=actors[0][2].words[0]=2;
  actors[0][1].words[1]=4;actors[0][2].words[1]=action;
  actors[0][1].words[3]=6000;actors[0][2].words[3]=9000;
  KbcsSummonState state{};state.active[0]=1;KbcsSummonInput input{{0,3,0,0,0,0,0},0,2,0};KbcsSummonOutput out{};
  int next=2;uint32_t seed=1572;
  auto create=[](void *ctx,const KbcsSpawnRequest*,uint32_t*)->int32_t{return ++*static_cast<int*>(ctx);};
  assert(!kbcs_core_actor_summon(&input,&state,actors,&environment,&seed,create,&next,&out));
  if(action==4)assert(!out.count&&out.failure_sound==15&&!state.used[0]);
  else assert(out.count==2&&actors[0][3].words[3]==6000&&actors[0][4].words[3]==9000&&state.used[0]);
 }
}
// ニャンピュータの財布強化時だけ行う候補数抽選。動的制限中の精霊枠は数えない。
static void checkComputerSummon(KbcsBattleConfig c){
 c.screen.items=8;c.screen.worker_level=7;c.screen.wallet_level=2;c.state.money=26000;
 auto parent=profile(0),child=profile(0);parent.definition.cells[110]=1;parent.cost=14000;
 child.spawn.raw=3;child.deployment_slot=-1;const KbcsBattleProfile profiles[]={parent,child};
 for(int rule:{-1,0,3,7}){
  c.screen.fixed_money=rule==0?c.state.money:-1;
  c.rules.rarity_limits[0]=rule==3?1:0;c.rules.total_limit=rule==7?1:-1;
  KbcsBattle *battle=nullptr;assert(!kbcs_core_battle_create(&c,profiles,2,nullptr,0,&battle));
  KbcsBattleScreenState state{};KbcsBattleScreenLayout view{};KbcsBattleScreenInput input{};
  assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
  input={6,2,view.slots[0][0]+20,view.slots[0][1]+20,0};
  assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
  KbcsProductionState production{};uint32_t expected=0,actual=0;int32_t value=0;
  assert(!kbcs_core_battle_production(battle,&production,&expected));assert(production.total==1);
  assert(!kbcs_core_random_bounded(&expected,100,&value));
  if(rule<0)assert(!kbcs_core_random_bounded(&expected,1,&value));
  input={1,0,0,0,6};assert(!kbcs_core_battle_advance(battle,&input,&state,&view));assert(state.worker==1);
  assert(!kbcs_core_battle_production(battle,&production,&actual));
  assert(actual==expected&&production.total==1);
  kbcs_core_battle_destroy(battle);
 }
}
int main(int argc,char **argv){
 if(argc>1)effect=std::atoi(argv[1]);
 KbcsBattleConfig c{};c.environment.unit_modes[0]=1;c.environment.stage_width=16000;c.environment.castle_slot=-1;c.environment.castle_x=3200;c.environment.castle_scale=100;
 c.environment.hp_percent=c.environment.attack_percent=100;c.screen.speed=3;c.screen.fixed_money=-1;c.screen.present[0]=1;c.screen.viewport_width=960;
 c.state.rows=2;c.state.intro=24;c.state.holding=c.state.pending_control=c.state.description_item=-1;c.castle_hp[0]=c.castle_hp[1]=1000000;c.enemy_max=c.unit_max=50;
 c.waves.motion_frames[0]=c.waves.motion_frames[1]=13;c.areas.explosion_frames[0]=8;c.areas.explosion_frames[1]=6;c.areas.explosion_frames[2]=10;c.areas.explosion_frames[3]=4;
 for(int i=0;i<3;++i){c.areas.explosion_widths[i]=400;c.areas.explosion_damage[i]=100;}
 c.rules.total_limit=2;c.rules.rarity_limits[0]=1;c.seed=1572;c.cannon.encoded[0]=c.cannon.encoded[1]=c.cannon.encoded[2]=-1;
 const int phases[]={0x1040,0x10e8,0x2248,0x35b8,0x3628,0x16480};for(int i=0;i<6;++i){c.effect_clocks[i][0]=phases[i];c.effect_clocks[i][1]=c.effect_clocks[i][2]=33;}
 KbcsBattleProfile profiles[]={profile(0),profile(1)};KbcsStageRow row{{2,1,100,1000,1000,100,0,0,0,100,0,100,0,0}};
 if(effect==0){checkComputerTargets(c,profiles);checkSummonWarning(c);checkSummonParents(c.environment);checkComputerSummon(c);}
 KbcsBattle *battle=nullptr;assert(!kbcs_core_battle_create(&c,profiles,2,&row,1,&battle));
 KbcsBattleScreenState state{};KbcsBattleScreenLayout view{};KbcsBattleScreenInput input{};assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
 input={1,2,view.slots[0][0]+20,view.slots[0][1]+20,0};assert(!kbcs_core_battle_advance(battle,&input,&state,&view));assert(state.guard==1);
 input.phase=0;input.ticks=5;assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
 KbcsProductionState production{};uint32_t seed=0;assert(!kbcs_core_battle_production(battle,&production,&seed));assert(production.total==0);
 // 充填待ちなしは有効。次の未定義ビットは拒否する。
 assert(!kbcs_core_battle_cheats(battle,KBCS_BATTLE_CANNON_READY));
 assert(kbcs_core_battle_cheats(battle,32U)==1);assert(!kbcs_core_battle_cheats(battle,7));
 input.ticks=1;input.phase=2;
 for(int i=0;i<80;++i){const auto code=kbcs_core_battle_advance(battle,&input,&state,&view);if(code){int d[4];kbcs_core_battle_error(battle,d);std::printf("error %u at %d/%d/%d/%d\n",code,d[0],d[1],d[2],d[3]);return 1;}assert(!state.guard);assert(state.money==view.wallet_max);}
 assert(!kbcs_core_battle_production(battle,&production,&seed));assert(production.total==80&&production.wait[0]==0);
 const KbcsBattleActorRef *refs=nullptr;int count=0;assert(!kbcs_core_battle_actor_refs(battle,&refs,&count));assert(count==82);
 assert(refs[80].side==0&&refs[80].slot==80&&refs[80].profile==0);const int before=refs[80].actor->words[8];
 input.phase=0;for(int i=0;i<80;++i){const auto code=kbcs_core_battle_advance(battle,&input,&state,&view);if(code){int d[4];kbcs_core_battle_error(battle,d);std::printf("hit error %u at %d/%d/%d/%d\n",code,d[0],d[1],d[2],d[3]);return 2;}}
 assert(!kbcs_core_battle_actor_refs(battle,&refs,&count));if(refs[80].actor->words[8]>=before){for(int i=0;i<count;++i)if(refs[i].side||refs[i].slot==1||refs[i].slot==80){const auto &w=refs[i].actor->words;std::printf("side=%d slot=%d raw=%d hp=%d x=%d state=%d frame=%d range=%d attack=%d\n",refs[i].side,refs[i].slot,w[0],w[8],w[3],w[1],w[2],w[13],w[20]);}std::fflush(stdout);}assert(refs[80].actor->words[8]<before);assert(refs[80].actor->words[8]==refs[1].actor->words[8]);
 assert(!kbcs_core_battle_cheats(battle,0));input.phase=2;assert(!kbcs_core_battle_advance(battle,&input,&state,&view));input.phase=0;input.ticks=5;assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
 assert(!kbcs_core_battle_production(battle,&production,&seed));assert(production.total==80);
 const int expected[]={7500,6800,5500,5300};assert(refs[80].actor->words[8]==expected[effect]);
 std::printf("effect=%d finalHp=%d\n",effect,refs[80].actor->words[8]);
 kbcs_core_battle_destroy(battle);
 // 数量ルールのない場合も、OFF復帰後に51体目以降を増やさない。
 c.unit_max=0;c.rules.total_limit=-1;c.rules.rarity_limits[0]=0;
 assert(!kbcs_core_battle_create(&c,profiles,2,nullptr,0,&battle));assert(!kbcs_core_battle_cheats(battle,7));input.ticks=1;input.phase=2;
 for(int i=0;i<51;++i)assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
 assert(!kbcs_core_battle_cheats(battle,5));assert(!kbcs_core_battle_advance(battle,&input,&state,&view));assert(!kbcs_core_battle_production(battle,&production,&seed));assert(production.total==51);
 kbcs_core_battle_destroy(battle);
 // 召喚状態は保持し、非表示中のボタンだけを通常生産へ戻す。
 effect=0;auto parent=profile(0);parent.definition.cells[110]=1;auto child=profile(0);child.spawn.raw=3;child.deployment_slot=-1;
 const KbcsBattleProfile summon_profiles[]={parent,child};assert(!kbcs_core_battle_create(&c,summon_profiles,2,nullptr,0,&battle));assert(!kbcs_core_battle_cheats(battle,7));
 input.ticks=1;input.phase=2;assert(!kbcs_core_battle_advance(battle,&input,&state,&view));
 KbcsSceneLayout scene{};scene.zoom=1;scene.viewport_width=960;const int point[2]{};KbcsBattleHud hud{};assert(!kbcs_core_battle_hud(battle,&scene,point,&hud));assert(hud.summons[0][0]);
 assert(!kbcs_core_battle_cheats(battle,15));assert(!kbcs_core_battle_advance(battle,&input,&state,&view));assert(!kbcs_core_battle_hud(battle,&scene,point,&hud));assert(!hud.summons[0][0]);
 assert(!kbcs_core_battle_production(battle,&production,&seed));assert(production.total==2);
 assert(!kbcs_core_battle_cheats(battle,7));input.ticks=0;input.phase=0;assert(!kbcs_core_battle_advance(battle,&input,&state,&view));assert(!kbcs_core_battle_hud(battle,&scene,point,&hud));assert(hud.summons[0][0]);
 kbcs_core_battle_destroy(battle);std::puts("80 units, immediate input, funds, stage limits, area hit and disable passed");
}
