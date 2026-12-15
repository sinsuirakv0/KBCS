// 通常の51枠ABIは維持し、所有戦闘の追加個体だけを動的領域へ置く。
namespace {
constexpr int64_t actorBase=0x40000000LL,actorStride=0x10000000LL;
struct ActorExtra {
 KbcsActor actors[2]{};
 int32_t profiles[2]{-1,-1},forms[2]{},kill_orb=0,impacts[2][4]{};
 bool bonus=false;
 std::array<uint8_t,200> waves{};
};
// JP16.1.0 00afdc34 / 00afdf28。配信済みの対象は鈍足(3)、時間加算は0。
// 表示時計と命中時の判定を分離し、低体力になった後に回復した場合も再判定する。
struct InterferenceBoost {
 int32_t threshold=0,bonus=0,clock=0;
 bool active(const KbcsActor &actor) const {
  const auto &w=actor.words;
  const auto product=int32_t(uint32_t(w[7])*uint32_t(threshold)); // ARM64 MUL W
  return w[52]!=0&&product>=100&&w[8]<=product/100;
 }
};
struct ActorPool {
 KbcsActor (*base)[51];std::deque<ActorExtra> extra;
 int base_count=51;
 std::map<int32_t,std::array<int32_t,8>> rogue_damage{};
 std::vector<InterferenceBoost> boost_profiles{},boost_slots{};
 InterferenceBoost *boost(int side,int slot){
  if(side||slot<=0||size_t(slot)>=boost_slots.size()||!boost_slots[slot].threshold)return nullptr;
  return &boost_slots[slot];
 }
 int size() const {return base_count+int(extra.size());}
};
thread_local ActorPool *activePool=nullptr;
struct ActorPoolScope {
 ActorPool *previous;
 explicit ActorPoolScope(ActorPool &pool):previous(activePool){activePool=&pool;}
 explicit ActorPoolScope(ActorPool *pool):previous(activePool){activePool=pool;}
 ~ActorPoolScope(){activePool=previous;}
};
int actorEnd(){return activePool?activePool->size():51;}
int actorCount(const KbcsActor (*base)[51]){return activePool&&activePool->base==base?activePool->size():51;}
KbcsActor &actorAt(KbcsActor (*base)[51],int side,int slot){
 if(side<0||side>1||slot<0||slot>=actorCount(base))throw std::out_of_range("actor slot");
 return slot<51?base[side][slot]:activePool->extra[slot-51].actors[side];
}
const KbcsActor &actorAt(const KbcsActor (*base)[51],int side,int slot){return actorAt(const_cast<KbcsActor (*)[51]>(base),side,slot);}
int actorForm(const KbcsActorClock *clock,int side,int slot){return slot<51?clock->forms[side][slot]:activePool->extra[slot-51].forms[side];}
int actorKillOrb(const KbcsActorClock *clock,int slot){return slot<51?clock->kill_orb[slot]:activePool->extra[slot-51].kill_orb;}
thread_local const KbcsActorAttackSelection *extendedSelection=nullptr;
thread_local const std::vector<int> *extendedTargets=nullptr;
struct ActorTargetScope {
 const KbcsActorAttackSelection *previous;const std::vector<int> *targets;
 ActorTargetScope(const KbcsActorAttackSelection &value,const std::vector<int> &values):previous(extendedSelection),targets(extendedTargets){extendedSelection=&value;extendedTargets=&values;}
 ~ActorTargetScope(){extendedSelection=previous;extendedTargets=targets;}
};
}
extern "C" int32_t kbcs_core_actor_slot_count(){return actorEnd();}
