// 通常の51枠ABIは維持し、所有戦闘の追加個体だけを動的領域へ置く。
namespace {
constexpr int64_t actorBase=0x40000000LL,actorStride=0x10000000LL;
struct ActorExtra {
 KbcsActor actors[2]{};
 int32_t profiles[2]{-1,-1},forms[2]{},kill_orb=0,impacts[2][4]{};
 bool bonus=false;
 std::array<uint8_t,200> waves{};
};
// JP16.1.0 00afdc34 / 00afdf28 / 00afdf88。識別子は図鑑行の番号ではない。
enum class InterferenceKind:int32_t {All=-1,Weaken=0,Stop=2,Slow=3,Knockback=12,Warp=31,Curse=60,Delay=83};
int32_t interferenceAmount(int32_t base,int32_t bonus){
 return base ? int32_t(uint32_t(base)+uint32_t(bonus)) : 0; // ARM64 ADD W, 不所持には加算しない。
}
struct InterferenceBoost {
 int32_t threshold=0,chance=0,frames=0,clock=0;
 InterferenceKind target=InterferenceKind::All;
 bool matches(InterferenceKind kind) const {return target==InterferenceKind::All||target==kind;}
 bool active(const KbcsActor &actor) const {
  const auto &w=actor.words;
  const auto product=int32_t(uint32_t(w[7])*uint32_t(threshold)); // ARM64 MUL W
  return product>=100&&w[8]<=product/100;
 }
 bool visible(const KbcsActor &actor) const {
  if(!active(actor))return false;
  const auto &w=actor.words;
  // 00afdc34(対象=-1) の所持判定。表示は追加値の有無でなく基礎特性を参照する。
  return (matches(InterferenceKind::Weaken)&&w[68])||(matches(InterferenceKind::Stop)&&w[50])||
   (matches(InterferenceKind::Slow)&&w[52])||(matches(InterferenceKind::Knockback)&&w[49])||
   (matches(InterferenceKind::Warp)&&w[135])||(matches(InterferenceKind::Curse)&&w[147])||
   (matches(InterferenceKind::Delay)&&w[246]);
 }
};
struct ActorPool {
 KbcsActor (*base)[51];std::deque<ActorExtra> extra;
 int base_count=51;
 std::map<int32_t,std::array<int32_t,8>> rogue_damage{};
 std::vector<InterferenceBoost> boost_profiles{};
 std::array<std::vector<InterferenceBoost>,2> boost_slots{};
 InterferenceBoost *boost(int side,int slot){
  if(side<0||side>=2||slot<=0||size_t(slot)>=boost_slots[side].size()||!boost_slots[side][slot].threshold)return nullptr;
  return &boost_slots[side][slot];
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
