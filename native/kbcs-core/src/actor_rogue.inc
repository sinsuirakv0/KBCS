// JP16.1.0 の取得済み効果。アプリ側で版・マップ・冠・対象を検証する。
// 1001..1007 は全員共通、1008 は対象の味方IDのみ。別の戦闘や再利用枠に残さない。
extern "C" uint32_t kbcs_core_battle_rogue_damage(KbcsBattle *battle,int32_t profile,const int32_t values[8]){
 if(!battle||battle->failed||battle->current_frame||!values||profile<0||size_t(profile)>=battle->definitions.size())return 1;
 const auto &p=battle->definitions[profile];
 if(p.spawn.side||p.spawn.raw<2||p.orb_count||p.definition.orb_enabled)return 1;
 const int id=p.spawn.raw-2;
 const int32_t steps[8]={15,50,15,20,20,20,20,100};
 std::array<int32_t,8> effects{};
 for(int i=0;i<8;++i){
  if(values[i]<0||values[i]>steps[i]*(i==7?1:5)||values[i]%steps[i])return 1;
  effects[i]=values[i];
 }
 if(effects[7]&&id!=830&&id!=137&&id!=271)return 1;
 auto &rows=battle->pool.rogue_damage;
 if(!rows.empty()&&!std::equal(effects.begin(),effects.begin()+7,rows.begin()->second.begin()))return 1;
 try{
  const auto [it,inserted]=rows.emplace(id,effects);
  return inserted||it->second==effects?0:1;
 }catch(...){return 3;}
}

// 00a5642c。取得効果1009は追加の支払い・待ち時間なしに通常生産の後だけ予約する。
extern "C" uint32_t kbcs_core_battle_rogue_extra(KbcsBattle *battle,int32_t profile,int32_t count,int32_t gap){
 if(!battle||battle->failed||battle->current_frame||profile<0||size_t(profile)>=battle->definitions.size())return 1;
 const auto &p=battle->definitions[profile];const int slot=p.deployment_slot;
 if(p.spawn.side||p.spawn.raw<2||slot<0||slot>9||count<1||count>3||gap!=60)return 1;
 const int id=p.spawn.raw-2;
 constexpr int targets[]={25,30,44,91,93,149,151,258,284,308,322,358,619,634,733,811,850};
 if(!battle->pool.rogue_damage.count(id)||!std::binary_search(std::begin(targets),std::end(targets),id))return 1;
 for(auto value:battle->config.rules.extra_rule)if(value)return 1;
 auto &rule=battle->rogue_extra[slot];
 if(rule[0])return rule[1]==count&&rule[2]==gap?0:1;
 rule[0]=0x3f;rule[1]=count;rule[2]=gap;return 0;
}
