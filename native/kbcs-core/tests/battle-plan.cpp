// 戦闘の所有APIを通して出撃記録と計画を照合する。入力は合成データのみ。
#include "kbcs_battle.h"
#include <algorithm>
#include <cassert>
#include <cstdio>
#include <vector>

namespace {
// battle-cheats.cpp と同じ最小構成。異なる編成枠と精霊用に味方を2種類作る。
KbcsBattleProfile profile(int slot,int raw_id){
 KbcsBattleProfile p{};int raw[119]{};
 raw[0]=10000;raw[1]=1;raw[3]=raw[4]=1;raw[5]=raw[9]=10000;raw[15]=9;raw[12]=raw[13]=1;
 raw[55]=raw[57]=raw[66]=raw[110]=-1;
 assert(!kbcs_core_actor_load(raw,119,1,p.definition.cells));p.definition.count=119;
 std::fill_n(p.definition.growth,20,100);p.spawn={0,raw_id,0,0,0,0,0};p.deployment_slot=slot;
 std::fill_n(p.motion.encoded,8,20);std::fill_n(p.motion.plain,8,20);p.motion.soul_frames=30;
 p.motion.encoded[2]=p.motion.plain[2]=3;p.death_soul_frames=30;p.cost=1000;p.recharge=30;
 p.price.fixed=-1;p.price.rarity_rate=100;return p;
}

KbcsBattleConfig config(){
 KbcsBattleConfig c{};c.environment.unit_modes[0]=1;c.environment.stage_width=16000;
 c.environment.castle_slot=-1;c.environment.castle_x=3200;c.environment.castle_scale=100;
 c.environment.hp_percent=c.environment.attack_percent=100;
 c.screen.speed=2;c.screen.fixed_money=-1;c.screen.viewport_width=960;
 c.screen.present[0]=c.screen.present[9]=1;
 c.state.money=20000;c.state.rows=2;c.state.intro=24;
 c.state.holding=c.state.pending_control=c.state.description_item=-1;
 c.castle_hp[0]=c.castle_hp[1]=1000000;c.enemy_max=c.unit_max=50;
 c.rules.total_limit=-1;c.seed=1572;
 c.cannon.encoded[0]=c.cannon.encoded[1]=c.cannon.encoded[2]=-1;
 const int phases[]={0x1040,0x10e8,0x2248,0x35b8,0x3628,0x16480};
 for(int i=0;i<6;++i){c.effect_clocks[i][0]=phases[i];c.effect_clocks[i][1]=c.effect_clocks[i][2]=33;}
 return c;
}

struct Battle {
 KbcsBattle *handle=nullptr;
 KbcsBattleScreenState state{};
 KbcsBattleScreenLayout view{};
 explicit Battle(KbcsBattleConfig c,bool summon=false){
  KbcsBattleProfile profiles[]={profile(0,2),profile(summon?-1:9,3)};
  if(summon){profiles[0].definition.cells[110]=1;c.screen.present[9]=0;}
  assert(!kbcs_core_battle_create(&c,profiles,2,nullptr,0,&handle));
 }
 Battle(const Battle&)=delete;
 Battle &operator=(const Battle&)=delete;
 ~Battle(){kbcs_core_battle_destroy(handle);}
 void step(int ticks,int slot=-1,int control=0){
  KbcsBattleScreenInput input{ticks,0,0,0,control};
  if(slot>=0){input.phase=2;input.x=view.slots[slot][0]+20;input.y=view.slots[slot][1]+20;}
  assert(!kbcs_core_battle_advance(handle,&input,&state,&view));
 }
 KbcsBattleDeployHistory history() const {
  KbcsBattleDeployHistory h{};assert(!kbcs_core_battle_deploy_history(handle,&h));return h;
 }
 KbcsProductionState production(uint32_t &seed) const {
  KbcsProductionState p{};assert(!kbcs_core_battle_production(handle,&p,&seed));return p;
 }
};

void event(const KbcsBattleDeployHistory &h,int index,int frame,int slot,int source,int kind=0){
 assert(index<h.length&&h.events);
 const auto &e=h.events[index];
 assert(e.frame==frame&&e.slot==slot&&e.source==source&&e.kind==kind&&e.count==1);
}

void checkReplay(){
 // 押したFではなく、表示5tickの待機を終えて実際に成功したFを採用する。
 const auto c=config();Battle manual(c);
 manual.step(0);manual.step(1,0);manual.step(4);
 assert(manual.state.frame==5&&!manual.history().length);
 manual.step(1);manual.step(6,9);manual.step(6,0); // 最後の再押下は再生産待ち。
 const auto h=manual.history();
 assert(h.initial_seed==c.seed&&h.length==2&&!h.truncated&&!h.planned&&!h.processed&&!h.rejected&&!h.cheats);
 event(h,0,5,0,0);event(h,1,11,9,0);
 std::vector<KbcsBattleDeployOrder> orders;
 for(int i=0;i<h.length;++i)orders.push_back({h.events[i].frame,h.events[i].slot});
 Battle replay(c);
 assert(!kbcs_core_battle_set_deploy_orders(replay.handle,orders.data(),int(orders.size())));
 orders[0]={0,9}; // 所有側の複製に影響しない。
 replay.step(18);
 const auto recorded=replay.history();
 assert(recorded.length==2&&recorded.planned==2&&recorded.processed==2&&!recorded.rejected);
 event(recorded,0,5,0,2);event(recorded,1,11,9,2);
 uint32_t a=0,b=0;
 const auto first=manual.production(a),second=replay.production(b);
 assert(a==b&&a!=c.seed&&manual.state.frame==replay.state.frame&&manual.state.money==replay.state.money);
 assert(first.total==2&&first.total==second.total&&first.money==second.money);
 for(int i=0;i<10;++i){
  assert(first.wait[i]==second.wait[i]&&first.maximum[i]==second.maximum[i]);
  assert(first.produced[i]==second.produced[i]&&first.last_cost[i]==second.last_cost[i]);
 }
}

void checkFrameOrder(){
 auto c=config();c.screen.items=c.state.items_on=1;c.state.speed_mode=1;
 Battle battle(c);
 const KbcsBattleDeployOrder orders[]={{0,9},{0,0},{0,9},{1,0}};
 assert(!kbcs_core_battle_set_deploy_orders(battle.handle,orders,4));
 battle.step(0);battle.step(5,-1,2);
 assert(battle.state.paused&&!battle.state.frame&&!battle.history().processed);
 battle.step(1,-1,1);
 const auto h=battle.history();
 assert(battle.state.frame==2&&h.processed==4&&h.rejected==2&&h.length==2);
 event(h,0,0,9,2);event(h,1,0,0,2);
 // 2倍速でも1Fを飛び越えず、コマ送りでは一度に1Fだけ消費する。
 for(const int control:{0,10}){
  Battle fast(c);const KbcsBattleDeployOrder odd{1,9};
  assert(!kbcs_core_battle_set_deploy_orders(fast.handle,&odd,1));
  fast.step(1,-1,control);
  if(control){assert(fast.state.frame==1&&!fast.history().processed);fast.step(1,-1,control);}
  assert(fast.state.frame==2&&fast.history().processed==1&&!fast.history().rejected);
  event(fast.history(),0,1,9,2);
 }
}

void checkSources(){
 // 同Fで手動が先。計画の重複は失敗として数え、同じ枠を二重に記録しない。
 Battle manual(config());
 const KbcsBattleDeployOrder orders[]={{5,9},{5,0}};
 assert(!kbcs_core_battle_set_deploy_orders(manual.handle,orders,2));
 manual.step(0);manual.step(6,0);
 const auto h=manual.history();
 assert(h.length==2&&h.processed==2&&h.rejected==1);
 event(h,0,5,0,0);event(h,1,5,9,2);
 // 計画の次に自動生産。9枠目を消費して候補を0枠目だけにする。
 auto c=config();c.screen.items=c.state.items_on=8;c.state.worker=7;
 Battle computer(c);const KbcsBattleDeployOrder first{0,9};
 assert(!kbcs_core_battle_set_deploy_orders(computer.handle,&first,1));
 computer.step(1);
 const auto autoHistory=computer.history();
 assert(autoHistory.length==2&&autoHistory.processed==1&&!autoHistory.rejected);
 event(autoHistory,0,0,9,2);event(autoHistory,1,0,0,1);
}

void checkProductionLimits(){
 auto c=config();c.state.intro=23;
 Battle battle(c);const KbcsBattleDeployOrder orders[]={{0,0},{29,0},{30,0}};
 assert(!kbcs_core_battle_set_deploy_orders(battle.handle,orders,3));
 battle.step(1);assert(!battle.state.frame&&!battle.history().processed);
 battle.step(30);assert(battle.history().processed==2&&battle.history().rejected==1);
 battle.step(1);const auto h=battle.history();
 assert(h.length==2&&h.processed==3&&h.rejected==1);
 event(h,0,0,0,2);event(h,1,30,0,2);
 c.state.intro=24;c.screen.fixed_money=c.state.money=0;
 Battle poor(c);assert(!kbcs_core_battle_set_deploy_orders(poor.handle,orders,1));
 poor.step(1);const auto refused=poor.history();
 assert(refused.processed==1&&refused.rejected==1&&!refused.length);
}

void checkSummon(){
 Battle battle(config(),true);
 const KbcsBattleDeployOrder orders[]={{0,0},{1,0},{20,0},{21,0}};
 assert(!kbcs_core_battle_set_deploy_orders(battle.handle,orders,4));
 battle.step(22);const auto h=battle.history();
 assert(h.processed==4&&h.rejected==2&&h.length==2);
 event(h,0,0,0,2);event(h,1,20,0,2,1);
 uint32_t seed=0;assert(battle.production(seed).total==1);
}

void checkLimits(){
 auto c=config();Battle battle(c);
 KbcsBattleDeployHistory out{};
 assert(kbcs_core_battle_deploy_history(nullptr,&out));
 assert(kbcs_core_battle_deploy_history(battle.handle,nullptr));
 assert(kbcs_core_battle_set_deploy_orders(nullptr,nullptr,0));
 assert(kbcs_core_battle_set_deploy_orders(battle.handle,nullptr,1));
 assert(kbcs_core_battle_set_deploy_orders(battle.handle,nullptr,-1));
 const KbcsBattleDeployOrder invalid[]={{-1,0},{1000001,0},{0,-1},{0,10},{0,1}};
 for(const auto &order:invalid)assert(kbcs_core_battle_set_deploy_orders(battle.handle,&order,1));
 const KbcsBattleDeployOrder unsorted[]={{2,9},{1,0}};
 assert(kbcs_core_battle_set_deploy_orders(battle.handle,unsorted,2));
 std::vector<KbcsBattleDeployOrder> orders(4097,{1000000,9});orders[0]={0,0};
 assert(kbcs_core_battle_set_deploy_orders(battle.handle,orders.data(),4097));
 assert(!battle.history().planned);
 assert(!kbcs_core_battle_set_deploy_orders(battle.handle,orders.data(),4096));
 assert(battle.history().planned==4096);
 assert(kbcs_core_battle_set_deploy_orders(battle.handle,nullptr,0));
 battle.step(1);assert(battle.history().processed==1);
 Battle empty(c);assert(!kbcs_core_battle_set_deploy_orders(empty.handle,nullptr,0));
 Battle late(c);late.step(1);assert(kbcs_core_battle_set_deploy_orders(late.handle,orders.data(),1));
 c.screen.blocked[0]=1;Battle blocked(c);
 assert(kbcs_core_battle_set_deploy_orders(blocked.handle,orders.data(),1));
 c.screen.blocked[0]=0;c.state.frame=1000001;Battle longBattle(c);
 longBattle.step(0);longBattle.step(6,0);
 assert(longBattle.history().truncated&&!longBattle.history().length);
 assert(!kbcs_core_battle_cheats(longBattle.handle,KBCS_BATTLE_INSTANT));
 assert(!kbcs_core_battle_cheats(longBattle.handle,0));
 assert(longBattle.history().cheats==KBCS_BATTLE_INSTANT);
}
}
int main(){
 checkReplay();checkFrameOrder();checkSources();checkProductionLimits();checkSummon();checkLimits();
 std::puts("battle deploy history, replay, logical frames, summons and limits passed");
}
