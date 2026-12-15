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
