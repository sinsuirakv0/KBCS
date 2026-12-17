namespace {
bool detailOrbActive(const KbcsUnitDetailConditions &conditions,int produced){
 return conditions.production_kind<0||productionOrb(produced,conditions.production_kind,conditions.production_period);
}
int detailSpawn(const KbcsBattleProfile &profile,KbcsActorEnvironment &env,const KbcsUnitDetailConditions &conditions,KbcsActor actors[2][51],uint32_t &seed,KbcsDetailFormula *stats=nullptr){
 auto definition=profile.definition;
 definition.orb_enabled=definition.orb_enabled&&detailOrbActive(conditions,conditions.produced);
 int32_t slot=-1;const auto code=actorInitialize(&definition,&env,actors,&profile.spawn,&seed,&slot,stats);
 if(code||slot<1)throw AttackFailure{code?code:3};
 return slot;
}

// 実際の待機・攻撃の更新順で、常に射程内に相手がいるときの攻撃周期を測る。
int detailCycle(Context &ctx,int slot,const KbcsActorMotion &motion,int animations,int interval){
 if(animations<1||!n_00a95b24(ctx,0,slot))return 0;
 auto &unit=ctx.actors[0][slot].words;const auto saved=ctx.actors[0][slot];
 auto &target=ctx.actors[1][0].words;target[0]=1;target[3]=unit[3]-std::clamp(unit[13],0,100);
 // この測定で存在する味方と仮の相手だけを、戦闘更新の走査範囲に含める。
 ActorPool pool{ctx.actors,{},slot+1};ActorPoolScope scope(pool);
 unit[1]=1;unit[2]=0;n_00a95338(ctx,0,slot,-1);
 const auto sink=[](void *,KbcsActor (*)[51],uint32_t *,const KbcsActorAttackSelection *)->uint32_t{return 0;};
 int previous=-1,cycle=0;
 const int64_t limit=2*(int64_t(animations)+std::max(0,interval)+4);
 if(limit>100000)throw AttackFailure{2};
 KbcsActorClock clock{};
 for(int frame=0;frame<limit;++frame){
  int32_t handled=0,blocked=0,sound=-1;KbcsActorAttackResult result{};
  auto code=kbcs_core_actor_clock(ctx.actors,&clock);
  if(!code)code=kbcs_core_actor_begin(ctx.actors,&ctx.environment,0,slot);
  if(!code)code=kbcs_core_actor_transition(ctx.actors,&ctx.environment,0,slot,&motion,0,&sound);
  if(!code)code=kbcs_core_actor_intent(ctx.actors,&ctx.environment,&blocked);
  if(!code)code=kbcs_core_actor_attack_wait(ctx.actors,&ctx.environment,0,slot,&motion,blocked,&handled);
  if(code)throw AttackFailure{code};
  if(handled&&unit[1]==2){
   if(previous>=0){cycle=frame-previous;break;}
   previous=frame;
  }
  code=kbcs_core_actor_attack(ctx.actors,&ctx.environment,0,slot,&motion,&ctx.seed,sink,nullptr,&result);
  if(code)throw AttackFailure{code};
 }
 ctx.actors[0][slot]=saved;
 return cycle;
}

int detailTableCycle(Context &ctx,int slot,int animation,int interval,int side=0){
 const int hits=n_00a95b24(ctx,side,slot);
 if(!hits)return 0;
 int last=n_00a95bd0(ctx,side,slot,0);
 for(int hit=1;hit<hits;++hit)last=std::max(last,int(n_00a95bd0(ctx,side,slot,hit)));
 const auto cycle=std::max(int64_t(animation),int64_t(last)+interval-1);
 if(cycle>INT32_MAX)throw AttackFailure{2};
 return int(cycle);
}

void detailAbilities(Context &ctx,int slot,int32_t (&out)[30][4]){
 const auto get=[&](auto getter){return int32_t(getter(ctx,0,slot));};
 const auto resistance=[&](auto immune,auto rate){return get(immune)?100:get(rate);};
 const int32_t rows[30][4]={
  {get(n_00a97c00)},
  {get(n_00a99308),get(n_00a99394)},
  {get(n_00a99468),get(n_00a994f4)},
  {get(n_00a9a0cc)},
  {get(n_00a995c8),get(n_00a99654),get(n_00a996e0)},
  {get(n_00a998cc),100+get(n_00a99958)},
  {ctx.actors[0][slot].words[73]},
  {get(n_00a9a804)},
  {get(n_00a98658),100+get(n_00a9a9b0)},
  {get(n_00a9b790),get(n_00a9b81c)},
  {get(n_00a997b4),get(n_00a99840)},
  {get(n_00a9a8d8)},
  {get(n_00a97b38),get(n_00a97b78),get(n_00a97a14)==1},
  {get(n_00a98838),get(n_00a989dc),get(n_00a988c4),get(n_00a98950)},
  {get(n_00a98f70),get(n_00a98ffc),get(n_00a99088)},
  {get(n_00a9adf0)},
  {get(n_00a9ab68),get(n_00a9ac3c)},
  {resistance(n_00a9b308,n_00a9de38)},
  {resistance(n_00a9b1e0,n_00a9dec4)},
  {resistance(n_00a9b274,n_00a9df50)},
  {resistance(n_00a9b14c,n_00a9dfdc)},
  {resistance(n_00a9b024,n_00a9e068)},
  {resistance(n_00a9b430,n_00a9e180)},
  {resistance(n_00a9b8a8,n_00a9e20c)},
  {resistance(n_00a9b93c,n_00a9e298)},
  {resistance(n_00a9b9d0,n_00a9e324)},
  {resistance(n_00a9b6fc,n_00a9e0f4)},
  {get(n_00a98dbc),get(n_00a98e50),get(n_00a98c18),get(n_00a98d30)},
  {get(n_00a9e3b0),get(n_00a9e43c)},
  {get(n_00a987f8),get(n_00a9a48c),ctx.actors[0][slot].words[250]},
 };
 for(int i=0;i<30;++i)std::copy_n(rows[i],4,out[i]);
}

int detailHit(Context &ctx,KbcsActorHitContext &hit,KbcsActorClock &clock,KbcsActorSecondaryHit &call,int enemy,int &metal,KbcsDetailFormula *formula,KbcsDetailFormula *metal_formula,KbcsDetailFormula *poison=nullptr,bool attribute_estimate=false){
 const int side=call.hit.side,target=call.hit.target;
 const auto saved_unit=ctx.actors[0][side?target:call.hit.slot],saved_enemy=ctx.actors[1][enemy];
 const auto saved_seed=ctx.seed;
 KbcsActorHits owner;owner.formula=formula;owner.poison=poison;owner.attribute_estimate=attribute_estimate;
 if(formula)formula->base=n_00a95a68(ctx,side,call.hit.slot,call.hit.hit);
 KbcsActorDamageContext damage{};KbcsActorEffectEvents events{};int32_t applied=0;
 const auto code=kbcs_core_actor_hit(&owner,ctx.actors,&ctx.environment,&hit,&clock,&damage,&call,&ctx.seed,&applied,&events);
 if(code)throw AttackFailure{code};
 const int reserved=ctx.actors[1-side][target].words[19];
 if(formula&&(formula->count?formula->steps[formula->count-1].result:formula->base)!=reserved)
  detailStep(formula,applied?Clamp:Miss,Set,reserved,1,reserved);
 metal=0;
 if(const auto found=owner.metal.find(enemy);found!=owner.metal.end()){
  int hp=saved_enemy.words[8];
  for(int rate:found->second){
   const int value=metalDamage(rate,hp);
   if(metal_formula){
    metal_formula->base=hp;
    const int scaled=hp*rate/100;
    detailStep(metal_formula,Metal,Scale,rate,100,scaled);
    if(value!=scaled)detailStep(metal_formula,Clamp,Minimum,1,1,value);
   }
   metal+=value;hp=std::max(0,hp-value);
  }
 }
 ctx.actors[0][side?target:call.hit.slot]=saved_unit;ctx.actors[1][enemy]=saved_enemy;ctx.seed=saved_seed;
 return reserved;
}
}

static uint32_t detailStats(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,int32_t timing,int32_t animation,int32_t *wait,KbcsUnitDetailStats *out){
 if(!profile||!input||!conditions||!out||profile->spawn.side!=0||conditions->produced<0||conditions->produced>=INT32_MAX||profile->orb_count<0||profile->orb_count>8)return 1;
 try{
  auto env=*input;KbcsActor actors[2][51]{};uint32_t seed=1;
  const int slot=detailSpawn(*profile,env,*conditions,actors,seed);
  Context ctx{profile->definition,env,actors,profile->spawn,seed};
  KbcsUnitDetailStats result{};
  result.hp=n_00a95824(ctx,0,slot);result.knockbacks=actors[0][slot].words[9];
  result.speed=actors[0][slot].words[10];result.range=actors[0][slot].words[13];
  result.hit_count=n_00a95b24(ctx,0,slot);
  for(int i=0;i<result.hit_count;++i){
   result.attacks[i]=n_00a95a68(ctx,0,slot,i);
   result.foreswings[i]=n_00a95bd0(ctx,0,slot,i);
   result.ability_hits[i]=n_00a95f08(ctx,0,slot,i);
  }
  if(timing){
   result.targets=unitTargets(ctx,profile->spawn.raw-2,profile->spawn.form,true);
   detailAbilities(ctx,slot,result.abilities);
   const auto interval=int32_t(n_00a95c2c(ctx,0,slot));
   if(wait){
    // 生成個体の攻撃間隔はフレーム換算済み。図鑑の待機はそこから1F引く。
    const auto raw_wait=int64_t(interval)-1;
    *wait=int32_t(std::max(int64_t(0),raw_wait));
    result.animation=animation;
    result.cycle=detailTableCycle(ctx,slot,animation,interval);
   }else{
    result.animation=profile->motion.encoded[2]==-1?profile->motion.plain[2]:profile->motion.encoded[2];
    result.cycle=detailCycle(ctx,slot,profile->motion,result.animation,interval);
   }
   result.cost=unitPrice(*profile,detailOrbActive(*conditions,conditions->produced));
   result.recharge=unitWait(*profile,actors[0][slot],profile->recharge,detailOrbActive(*conditions,conditions->produced+1));
  }
  *out=result;return 0;
 }catch(const AttackFailure &failure){return failure.code;}catch(...){return 3;}
}

extern "C" int32_t kbcs_core_detail_interference_value(int32_t base,int32_t bonus){
 return interferenceAmount(base,bonus);
}

extern "C" uint32_t kbcs_core_detail_interference_base(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,
 const KbcsUnitDetailConditions *conditions,int32_t (*out)[7][2]){
 if(!profile||!input||!conditions||!out||profile->spawn.side<0||profile->spawn.side>1
    ||conditions->produced<0||conditions->produced>=INT32_MAX||profile->orb_count<0||profile->orb_count>8)return 1;
 try{
  auto env=*input;KbcsActor actors[2][51]{};uint32_t seed=1;
  const auto side=profile->spawn.side;
  const int slot=detailSpawn(*profile,env,*conditions,actors,seed);
  Context ctx{profile->definition,env,actors,profile->spawn,seed};
  const auto get=[&](auto fn){return int32_t(fn(ctx,side,slot));};
  // 項目順: 弱体、停止、鈍足、ふっとばし、ワープ、呪い、遅延。各値は戦闘と同じ getter。
  const int32_t rows[7][2]={{get(n_00a995c8),get(n_00a99654)},{get(n_00a99308),get(n_00a99394)},
   {get(n_00a99468),get(n_00a994f4)},{get(n_00a97c00),0},{get(n_00a983e0),get(n_00a9846c)},
   {get(n_00a997b4),get(n_00a99840)},{get(n_00a9af0c),0}};
  std::memcpy(*out,rows,sizeof(rows));
  return 0;
 }catch(const AttackFailure &failure){return failure.code;}catch(...){return 3;}
}

extern "C" uint32_t kbcs_core_unit_detail_stats(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,int32_t timing,KbcsUnitDetailStats *out){
 return detailStats(profile,input,conditions,timing,0,nullptr,out);
}

extern "C" uint32_t kbcs_core_unit_detail_table_stats(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,int32_t animation,int32_t *wait,KbcsUnitDetailStats *out){
 if(!wait||animation<0)return 1;
 return detailStats(profile,input,conditions,1,animation,wait,out);
}

static uint32_t detailDamage(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,const KbcsActorHitContext *base_hit,const KbcsUnitDetailHit *options,KbcsUnitDetailDamage *out,KbcsUnitDetailBreakdown *trace,bool attribute_estimate=false,int attack_kind=0,int attack_rate=100){
 if(!profile||!input||!conditions||!base_hit||!options||!out||profile->spawn.side!=0||profile->orb_count<0||profile->orb_count>8)return 1;
 const auto &in=*options;
 if(in.traits<0||in.traits>0xfff||in.special<0||in.special>15||in.weaken<1||in.weaken>100||in.kills<0||in.enemy_hp<1||in.enemy_hp>10000000||in.incoming<0||in.incoming>100000000||in.incoming_type<0||in.incoming_type>4||in.poison<1||in.poison>100)return 1;
 try{
  auto env=*input;KbcsActor actors[2][51]{};uint32_t seed=1;
  if(trace)*trace={};
  const int slot=detailSpawn(*profile,env,*conditions,actors,seed,trace?trace->stats:nullptr),enemy=in.castle?0:1;
  auto &enemy_words=actors[1][enemy].words;enemy_words[0]=in.castle?1:2;enemy_words[7]=enemy_words[8]=in.enemy_hp;enemy_words[240]=1;
  Context ctx{profile->definition,env,actors,profile->spawn,seed};
  using SetTrait=void (*)(Context &,int32_t,int32_t,uint32_t,...);
  const SetTrait traits[]={n_00a97228,n_00a972a8,n_00a972f4,n_00a97340,n_00a97458,n_00a974a4,n_00a9753c,n_00a97620,n_00a9740c,n_00a97588,n_00a975d4,n_00a9766c};
  for(int i=0;i<12;++i)traits[i](ctx,1,enemy,(uint32_t(in.traits)>>i)&1);
  n_00a97728(ctx,1,enemy,in.special&1);n_00a977e4(ctx,1,enemy,(in.special>>1)&1);
  n_00a978a0(ctx,1,enemy,(in.special>>2)&1);n_00a97934(ctx,1,enemy,(in.special>>3)&1);
  auto &unit=actors[0][slot].words;
  if(in.cursed&&!n_00a9b430(ctx,0,slot)){n_00a9c6a4(ctx,0,slot,1);n_00a9c744(ctx,0,slot,1);}
  if(in.strengthen&&n_00a998cc(ctx,0,slot)>0)unit[8]=int32_t(int64_t(unit[7])*n_00a998cc(ctx,0,slot)/100);
  if(in.weaken<100&&!n_00a9b308(ctx,0,slot)){
   n_00a9c3fc(ctx,0,slot,1);n_00a9c4dc(ctx,0,slot,1);n_00a9c568(ctx,0,slot,in.weaken);
  }
  const bool kill_boost=attribute_estimate&&conditions->production_kind<0&&profile->definition.orb_present[18];
  n_00a95784(ctx,0,slot,kill_boost?conditions->kill_threshold:in.kills);
  auto hit=*base_hit;unitHitContext(hit,*profile,env,actors,enemy,seed);
  KbcsActorClock clock{};clock.forms[0][slot]=profile->spawn.form;clock.kill_threshold=conditions->kill_threshold;clock.kill_orb[slot]=profile->definition.orb_present[18];
  KbcsUnitDetailDamage result{};
  if(in.castle||!n_00a97c8c(ctx,0,slot)||(n_00a962a8(ctx,0,slot,enemy)&1)){
   for(int i=0;i<int(n_00a95b24(ctx,0,slot));++i){
    KbcsActorSecondaryHit call{};call.hit.slot=slot;call.hit.target=enemy;call.hit.hit=i;call.hit.rate=100;
    const bool enabled=n_00a95f08(ctx,0,slot,i);
    if(attack_kind==4){
     if(i!=0||!n_00a98c18(ctx,0,slot))continue;
     call.attack_type=2;call.hit.kind=int(n_00a98d30(ctx,0,slot)!=0)<<1;
     call.hit.rate=n_00a98ca4(ctx,0,slot);
    }else if(attack_kind){
     if(!enabled)continue;
     call.attack_type=attack_kind;call.hit.rate=attack_rate;
     if(attack_kind==1)call.hit.kind=n_00a97a14(ctx,0,slot)==1;
     if(attack_kind==2)call.hit.kind=int(n_00a987f8(ctx,0,slot)!=0)<<1;
    }
    const int critical=enabled?std::clamp(int(n_00a9a0cc(ctx,0,slot)),0,100):0;
    const int savage=enabled?std::clamp(int(n_00a98658(ctx,0,slot)),0,100):0;
    call.hit.parameter=n_00a9adf0(ctx,0,slot);
    for(int variant=0;variant<4;++variant){
     const bool crit=(variant&1)!=0,sav=(variant&2)!=0;
     if((crit&&!critical)||(sav&&!savage))continue;
     call.hit.flags[0]=crit;call.hit.flags[5]=sav;
     const bool selected=attribute_estimate?crit==(critical==100)&&sav==(savage==100):crit==(in.critical&&critical)&&sav==(in.savage&&savage);
     // 0071632c: クリティカル・渾身は別抽選。表示する確定分岐と期待値の集計を分ける。
     // 片方が確定でも、normal 用の未発動値を残す。選択外で重み0の他の分岐だけ省く。
     const int weight=(crit?critical:100-critical)*(sav?savage:100-savage);
     if(!selected&&variant!=0&&!weight)continue;
     int metal=0;const int value=detailHit(ctx,hit,clock,call,enemy,metal,trace&&selected?&trace->outgoing[i]:nullptr,trace&&selected?&trace->metal[i]:nullptr);
     if(variant==0)result.normal[i]=value;
     if(selected){result.selected[i]=value;result.metal[i]=metal;}
     result.expected[i]+=double(value)*weight/10000;
    }
   }
  }else if(trace)for(int i=0;i<int(n_00a95b24(ctx,0,slot));++i){
   auto &formula=trace->outgoing[i];formula.base=n_00a95a68(ctx,0,slot,i);
   detailStep(&formula,Miss,Set,0,1,0);
  }
  // JP16.1.0 00a55b28 / 00719134 / 00af8474：登場中の行動10は被弾対象外。
  // 詳細の一撃は登場後を仮定する。実戦や動作プレビューの登場時計は進めない。
  if(unit[1]==10)n_00a94274(ctx,0,slot,0);
  if(in.incoming_type==4)n_00a987ac(ctx,1,enemy,in.poison);
  n_00a95ac4(ctx,1,enemy,0,in.incoming_type==4?0:in.incoming);
  KbcsActorSecondaryHit call{};call.hit.side=1;call.hit.slot=enemy;call.hit.target=slot;call.hit.rate=100;
  // 城への攻撃と、同じ入力属性を持つ敵から受ける攻撃は別の一撃として観測する。
  if(!enemy){actors[1][1]=actors[1][0];call.hit.slot=1;}
  call.attack_type=in.incoming_type==4?0:in.incoming_type;
  call.hit.flags[0]=in.incoming_critical&&in.incoming_type!=4;call.hit.flags[9]=in.incoming_type==4;
  int ignored=0;result.received=detailHit(ctx,hit,clock,call,call.hit.slot,ignored,trace?&trace->incoming:nullptr,nullptr,trace&&in.incoming_type==4?&trace->poison:nullptr,attribute_estimate);
  *out=result;return 0;
 }catch(const AttackFailure &failure){return failure.code;}catch(...){return 3;}
}

extern "C" uint32_t kbcs_core_unit_detail_damage(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,const KbcsActorHitContext *base_hit,const KbcsUnitDetailHit *options,KbcsUnitDetailDamage *out){
 return detailDamage(profile,input,conditions,base_hit,options,out,nullptr);
}

extern "C" uint32_t kbcs_core_unit_detail_explain(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,const KbcsActorHitContext *base_hit,const KbcsUnitDetailHit *options,KbcsUnitDetailDamage *out,KbcsUnitDetailBreakdown *trace){
 if(!trace)return 1;
 return detailDamage(profile,input,conditions,base_hit,options,out,trace);
}

extern "C" uint32_t kbcs_core_unit_detail_estimate_variant(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,const KbcsActorHitContext *base_hit,const KbcsUnitDetailHit *options,int32_t attack_kind,int32_t attack_rate,KbcsUnitDetailDamage *out,KbcsUnitDetailBreakdown *trace){
 if(!trace||attack_kind<0||attack_kind>4||attack_rate<0||attack_rate>100)return 1;
 return detailDamage(profile,input,conditions,base_hit,options,out,trace,true,attack_kind,attack_rate);
}
extern "C" uint32_t kbcs_core_unit_detail_estimate(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,const KbcsUnitDetailConditions *conditions,const KbcsActorHitContext *base_hit,const KbcsUnitDetailHit *options,KbcsUnitDetailDamage *out,KbcsUnitDetailBreakdown *trace){
 return kbcs_core_unit_detail_estimate_variant(profile,input,conditions,base_hit,options,0,100,out,trace);
}

namespace {
void actionDistribution(Context &context,int side,int slot,int hitCount,const KbcsActorWaveRules &waveRules,const KbcsActorAreaRules &areaRules,
 KbcsUnitActionDistributionSink sink,void *user){
 const int origin=actorAt(context.actors,side,slot).words[3];
 std::vector<KbcsUnitActionBand> bands;
 context.actionBands=&bands;
 const auto send=[&](KbcsUnitActionBand band,int positions,int step,int chance,int repeats){
  band.left-=origin;band.right-=origin;
  const KbcsUnitActionDistributionBand item{band,std::max(1,positions),step,chance,repeats};
  sink(user,&item);
 };
 const auto secondary=[](void*,KbcsActor (*)[51],uint32_t*,const KbcsActorSecondaryHit*,int32_t*)->uint32_t{return 0;};
 KbcsActorWaves waves{};KbcsActorWaveSegments segments{};
 for(int hit=0;hit<hitCount;++hit){
  if(const int chance=secondaryChance(context,side,slot,hit,0);chance>0){
   // 単一の波を戦闘と同じ処理で進め、実際に判定が出る区間だけを取り出す。
   auto &wave=waves.records[0];initializeWave(context,wave,side,slot,hit);
   int sounds=0;
   while(wave.side||wave.state){
    advanceWaves(context,waves,segments,waveRules,sounds);
    hitWaves(context,waves,segments,waveRules,secondary,nullptr);
   }
   for(const auto &band:bands)send(band,1,1,chance,1);
   bands.clear();
  }
  if(const int chance=secondaryChance(context,side,slot,hit,1);chance>0){
   const auto placement=surgePlacement(context,side,slot);
   KbcsActorSurge surge{};surge.side=side;surge.x=placement.x;surge.hit=hit;surge.mini=miniSurge(context,side,slot);
   const int repeats=n_00a989dc(context,side,slot);
   if(repeats>0)send(surgeBand(surge,context.read(0xc23e68,4),context.read(0xc23e78,4),0),placement.bound,placement.step,chance,repeats);
  }
  if(const int chance=secondaryChance(context,side,slot,hit,2);chance>0){
   const auto placement=explosionPlacement(context,side,slot);
   KbcsActorExplosion explosion{};explosion.x=placement.x;explosion.hit=hit;
   for(int phase=0;phase<3;++phase)for(int half=0;half<(phase?2:1);++half)
    send(explosionBand(explosion,areaRules,phase,half),placement.bound,placement.step,chance,1);
  }
 }
 context.actionBands=nullptr;
}
}

extern "C" uint32_t kbcs_core_enemy_detail_damage(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,
 const KbcsActorHitContext *hit,int32_t flags,int32_t kind,int32_t rate,int32_t (*out)[3]){
 if(!profile||!input||!hit||!out||profile->spawn.side!=1||flags<0||flags>7||kind<0||kind>3||rate<0||rate>100)return 1;
 try{
  auto env=*input;KbcsActor actors[2][51]{};uint32_t seed=1;
  const int slot=detailSpawn(*profile,env,{},actors,seed),target=1;
  ActorPool pool{actors,{},std::max(slot,target)+1};ActorPoolScope scope(pool);
  auto &dummy=actors[0][target].words;dummy[0]=2;dummy[7]=dummy[8]=1000000000;dummy[240]=1;
  Context ctx{profile->definition,env,actors,profile->spawn,seed};
  auto &enemy=actors[1][slot].words;
  if(flags&1){const int threshold=n_00a998cc(ctx,1,slot);if(threshold>0)enemy[8]=int32_t(int64_t(enemy[7])*threshold/100);}
  auto context=*hit;context.effects.target_count=1;
  KbcsActorClock clock{};
  for(int i=0;i<3;++i)(*out)[i]=0;
  for(int i=0;i<int(n_00a95b24(ctx,1,slot));++i){
   const bool enabled=n_00a95f08(ctx,1,slot,i);
   if(kind&&!enabled)continue;
   KbcsActorSecondaryHit call{};call.attack_type=kind;call.hit.side=1;call.hit.slot=slot;call.hit.target=target;call.hit.hit=i;call.hit.rate=rate;
   if(kind==1)call.hit.kind=n_00a97a14(ctx,1,slot)==1;
   if(kind==2)call.hit.kind=int(miniSurge(ctx,1,slot))<<1;
   call.hit.flags[0]=enabled&&(flags&2)&&n_00a9a0cc(ctx,1,slot)>0;
   call.hit.flags[5]=enabled&&(flags&4)&&n_00a98658(ctx,1,slot)>0;
   int ignored=0;(*out)[i]=detailHit(ctx,context,clock,call,slot,ignored,nullptr,nullptr);
  }
  return 0;
 }catch(const AttackFailure &failure){return failure.code;}catch(...){return 3;}
}

extern "C" uint32_t kbcs_core_unit_detail_action_distribution(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,
 const KbcsUnitDetailConditions *conditions,const KbcsActorWaveRules *waveRules,const KbcsActorAreaRules *areaRules,
 uint32_t seed,uint32_t enabled,KbcsUnitActionGeometry *geometry,KbcsUnitActionPosition *position,
 KbcsUnitActionSink frameSink,KbcsUnitActionDistributionSink distributionSink,void *user){
 if(!profile||!input||!conditions||!waveRules||!areaRules||!seed||enabled>31||!geometry||profile->spawn.side<0||profile->spawn.side>1)return 1;
 try{
  auto env=*input;KbcsActor actors[2][51]{};
  const int slot=detailSpawn(*profile,env,*conditions,actors,seed);
  ActorPool pool{actors,{},slot+1};ActorPoolScope scope(pool);
  const int side=profile->spawn.side,direction=side?1:-1;
  auto &words=actors[side][slot].words;
  const int originX=words[3]/10,originY=words[4]/10+words[5]*4;
  // 006dda04の通常攻撃が使う接触端。敵は原点から左へ引いた座標を使う。
  if(position){
   position->hurt_range[0]=-direction*words[14];position->hurt_range[1]=-direction*words[15];
   position->origin_y=originY;
  }
  const auto &motion=profile->motion;
  Context ctx{profile->definition,env,actors,profile->spawn,seed};
  KbcsUnitActionGeometry result{};
  result.range=words[13];
  // 006eb8c0の通常移動。味方は内部Xの負方向へ進む。
  result.move_per_frame=direction*int32_t(n_00a943dc(ctx,side,slot));
  result.castle_range=n_00a97f6c(ctx,side,slot,0)?int32_t(n_00a980b8(ctx,side,slot,0)):result.range;
  result.hit_count=n_00a95b24(ctx,side,slot);
  for(int hit=0;hit<result.hit_count;++hit){
   // 006dda04で相手の幅を加える前の接触座標を原点相対で返す。
   const bool special=n_00a97f6c(ctx,side,slot,hit);
   const int start=special?int32_t(n_00a980b8(ctx,side,slot,hit)):0;
   const int end=special?start+int32_t(n_00a98224(ctx,side,slot,hit)):result.range;
   result.ranges[hit][0]=std::min(direction*start,direction*end);result.ranges[hit][1]=std::max(direction*start,direction*end);
  }
  *geometry=result;
  if(distributionSink&&result.hit_count)actionDistribution(ctx,side,slot,result.hit_count,*waveRules,*areaRules,distributionSink,user);
  if(!frameSink||!result.hit_count)return 0;
  const int interval=n_00a95c2c(ctx,side,slot);
  const int animation=motion.encoded[2]==-1?motion.plain[2]:motion.encoded[2];
  const int cycle=detailTableCycle(ctx,slot,animation,interval,side);
  // 命中対象を置かず、選択した攻撃を開始する。
  n_00a94274(ctx,side,slot,2);n_00a9478c(ctx,side,slot,0);
  struct Preview {
   const KbcsActorEnvironment &env;
   uint32_t enabled;
   KbcsActorWaves waves{};
   KbcsActorAreas areas;
   int hit=0;
  } preview{env,enabled,{},{},0};
  const auto attack=[](void *user,KbcsActor (*actors)[51],uint32_t *seed,const KbcsActorAttackSelection *selection)->uint32_t{
   auto &state=*static_cast<Preview*>(user);
   state.hit=selection->hit+1;
   if(!state.enabled)return 0;
   const auto direct=[](void*,KbcsActor (*)[51],uint32_t*,const KbcsActorDirectHit*,int32_t*)->uint32_t{return 0;};
   return emitSecondaryAttacks(actors,state.env,*selection,*seed,state.waves,state.areas,direct,nullptr,state.enabled);
  };
  const auto secondary=[](void*,KbcsActor (*)[51],uint32_t*,const KbcsActorSecondaryHit*,int32_t*)->uint32_t{return 0;};
  ctx.motion=&motion;ctx.previewHit=true;ctx.attackSink=attack;ctx.attackUser=&preview;
  KbcsActorWaveSegments segments{};std::vector<KbcsBattleVisual> visuals;std::vector<KbcsUnitActionBand> bands;
  ctx.actionBands=&bands;
  frameSink(user,2,0,0,nullptr,0,nullptr,0);
  for(int frame=1;frame<100000;++frame){
   preview.hit=0;
   if(words[1]==2){
    if(side)n_006d8cf8(ctx,0,0,slot);else n_006d8584(ctx,0,0,slot);
    if(words[1]!=2){n_00a94274(ctx,side,slot,1);n_00a9478c(ctx,side,slot,0);}
   }else n_009f4688(ctx,0,0,side,slot);
   bands.clear();
   if(enabled){
    int sounds=0;
    advanceWaves(ctx,preview.waves,segments,*waveRules,sounds);
    hitWaves(ctx,preview.waves,segments,*waveRules,secondary,nullptr);
    preview.areas.events.clear();
    stepSurges(preview.areas,ctx,secondary,nullptr);
    stepReflections(preview.areas,ctx,*areaRules);
    stepExplosions(preview.areas,ctx,*areaRules,secondary,nullptr);
   }
   visuals.clear();
   appendSecondaryVisuals(visuals,actors,preview.waves,segments,preview.areas,*waveRules,*areaRules);
   for(auto &visual:visuals){visual.x-=originX;visual.y-=originY;}
   for(auto &band:bands){band.left-=words[3];band.right-=words[3];}
   const bool attacking=words[1]==2;
   frameSink(user,attacking?2:1,words[2],preview.hit,visuals.data(),int32_t(visuals.size()),bands.data(),int32_t(bands.size()));
   if(!attacking&&frame>=cycle&&preview.areas.surges.empty()&&preview.areas.explosions.empty()&&
      std::none_of(std::begin(preview.waves.records),std::end(preview.waves.records),[](const auto &wave){return wave.side||wave.state;}))return 0;
  }
  return 2;
 }catch(const AttackFailure &failure){return failure.code;}catch(...){return 3;}
}

extern "C" uint32_t kbcs_core_unit_detail_action_position(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,
 const KbcsUnitDetailConditions *conditions,const KbcsActorWaveRules *waveRules,const KbcsActorAreaRules *areaRules,
 uint32_t seed,uint32_t enabled,KbcsUnitActionGeometry *geometry,KbcsUnitActionPosition *position,KbcsUnitActionSink frameSink,void *user){
 return kbcs_core_unit_detail_action_distribution(profile,input,conditions,waveRules,areaRules,seed,enabled,geometry,position,frameSink,nullptr,user);
}

extern "C" uint32_t kbcs_core_unit_detail_action(const KbcsBattleProfile *profile,const KbcsActorEnvironment *input,
 const KbcsUnitDetailConditions *conditions,const KbcsActorWaveRules *waveRules,const KbcsActorAreaRules *areaRules,
 uint32_t seed,uint32_t enabled,KbcsUnitActionGeometry *geometry,KbcsUnitActionSink frameSink,void *user){
 return kbcs_core_unit_detail_action_position(profile,input,conditions,waveRules,areaRules,seed,enabled,geometry,nullptr,frameSink,user);
}
