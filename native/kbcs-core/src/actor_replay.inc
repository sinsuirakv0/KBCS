namespace {
// リプレイの不一致検出用。署名やデータ同一性の認証には使わない。
// パディング、アドレス、確保容量、構造体のstd::vector表現は入力にしない。
struct ReplayHash {
 uint64_t value=14695981039346656037ULL;
 void bytes(const void *values,size_t count){
  const auto *p=static_cast<const uint8_t*>(values);
  for(size_t i=0;i<count;++i){value^=p[i];value*=1099511628211ULL;}
 }
 template<class T> void pod(const T &data){
  static_assert(std::endian::native==std::endian::little,"リプレイの固定バイト順");
  static_assert(std::has_unique_object_representations_v<T>,"フィールドを個別に追加する");
  static_assert(!std::is_pointer_v<T> && !std::is_same_v<T,bool>,"アドレスとboolの表現は含めない");
  bytes(&data,sizeof(data));
 }
 template<class ...T> void fields(const T &...data){(pod(data),...);}
 void count(size_t n){pod(uint32_t(n));}
 void flag(bool b){pod(uint8_t(b));}
 void float32(float v){pod(std::bit_cast<uint32_t>(v));}
 void float64(double v){pod(std::bit_cast<uint64_t>(v));}
 template<class T> void list(const std::vector<T> &data){
  static_assert(std::has_unique_object_representations_v<T> && !std::is_pointer_v<T>);
  count(data.size());if(!data.empty())bytes(data.data(),sizeof(T)*data.size());
 }
 void map(const std::map<int32_t,std::vector<int32_t>> &data){
  count(data.size());
  for(const auto &[key,values]:data){pod(key);list(values);}
 }
 void source(const KbcsBattleInspectionSource &s){fields(s.kind,s.actor_id,s.side,s.profile,s.detail,s.reserved);}
 void boost(const InterferenceBoost &b){fields(b.threshold,b.target,b.chance,b.frames,b.clock);}
 void visual(const KbcsBattleVisual &v){fields(v.kind,v.side,v.slot,v.phase,v.frame,v.x,v.y,v.layer,v.root);}
};
}

uint64_t KbcsBattle::replay_assets() const{
 // 個体表と出現行は戦闘開始前から固定。観測開始時だけまとめて計算する。
 ReplayHash h;h.pod(uint32_t(2));h.list(definitions);h.list(rows);
 h.count(pool.boost_profiles.size());for(const auto &b:pool.boost_profiles)h.boost(b);
 return h.value;
}

KbcsBattleReplayCheckpoint KbcsBattle::replay_checkpoint(const KbcsBattleScreenState &screen,int32_t kind) const{
 ReplayHash h;
 h.fields(uint32_t(1),replay_assets_cached?replay_asset_digest:replay_assets(),seed,screen);
 // config.stateは画面関数の作業途中ではまだ前回の値。その区間は引数のscreenを使う。
 h.fields(config.environment,config.screen,config.clock,config.hit,config.areas,config.waves,
  config.castle_hp,config.enemy_max,config.unit_max,config.global_min,config.global_max,config.accounting_level,
  config.death_surge_time,config.death_surge_motion,config.guard_enabled,config.red_gauge_frames,
  config.castle_offsets,config.summon_position,config.boss_frames,config.castle_y_offset,config.effect_clocks,
  config.price_rule,config.rules,config.castle,config.cannon,config.seed);
 h.flag(outer_rng.supported);
 h.fields(outer_rng.classic,outer_rng.shake_remaining,outer_rng.shake_angle,outer_rng.weather_updates,outer_rng.weather);
 h.flag(outer_rng.weak_shake);h.fields(outer_rng.castle_shake_hits,outer_rng.castle_shake_age);
 if(KbcsWindBackground::style(outer_rng.classic))h.fields(outer_rng.wind.particles);
 if(outer_rng.classic==40)h.fields(outer_rng.bubbles.particles);
 if(KbcsTwilightBackground::style(outer_rng.classic))h.fields(outer_rng.twilight.particles);
 if(KbcsOuterRng::rain_style(outer_rng.classic))h.fields(outer_rng.rain_width,outer_rng.rain_zoom_deficit,outer_rng.rain);
 if(KbcsOuterRng::drift_style(outer_rng.classic))h.fields(outer_rng.drift_deficit,outer_rng.drift);
 if(KbcsOuterRng::snow_style(outer_rng.classic))h.fields(outer_rng.snow_span,outer_rng.snow_y,outer_rng.snow_y_offset,outer_rng.snow);
 if(outer_rng.classic==137){
  const auto &d=outer_rng.dust;h.pod(d.count);h.float32(d.left);h.float32(d.right);h.float32(d.boundary);
  for(int i=0;i<d.count;++i){const auto &p=d.particles[i];h.fields(p.wait,p.frame);for(float v:{p.x,p.y,p.scale,p.alpha,p.vx})h.float32(v);}
 }
 h.fields(actors,profiles,pool.base_count);
 h.count(pool.extra.size());
 for(const auto &s:pool.extra){
  h.fields(s.actors,s.profiles,s.forms,s.kill_orb,s.impacts,s.waves);h.flag(s.bonus);
 }
 h.count(pool.rogue_damage.size());
 for(const auto &[key,values]:pool.rogue_damage)h.fields(key,values);
 for(const auto &slots:pool.boost_slots){
  h.count(slots.size());for(const auto &b:slots)h.boost(b);
 }

 h.list(states);h.list(seen);h.list(extras);
 h.fields(stage,production,red_gauge,rogue_extra,summons,summon_age,invoke_age,invoke_seen,
  cannon,computer,result,points,warning,notice,kills,preserve_castle,marker_frame,impacts,cheats);
 for(const bool b:invoke_builtin)h.flag(b);
 for(const bool b:bonus_slots)h.flag(b);
 h.float32(sniper_phase);h.pod(camera);h.float64(camera_zoom);
 h.float32(sniper.angle);h.float32(sniper.desired);
 h.fields(sniper.target,sniper.wait,sniper.firing,sniper.frame,sniper.gun_recoil,sniper.body_bump,
  sniper.bullets,sniper.impacts,sniper.smoke_active,sniper.smoke);
 h.map(hits.metal);h.map(hits.credits);h.flag(hits.failed);h.flag(hits.attribute_estimate);
 // 波動・烈波・反射・爆波の生存状態と、同じ相手へ再命中を防ぐ履歴。
 for(const auto &w:waves.records)h.fields(w.side,w.slot,w.state,w.frame,w.x,w.level,w.hit,w.flags,w.parameter,w.mini);
 h.fields(waves.hits,segments);
 h.count(areas.surges.size());
 for(const auto &s:areas.surges){
  const auto &w=s.record;h.fields(w.side,w.slot,w.frame,w.x,w.level,w.hit,w.flags,w.parameter,w.mini,w.kind,
   s.history.cycles,s.history.present);h.source(s.source);
  h.count(s.extra.size());
  for(const auto &[key,pair]:s.extra)h.fields(key,pair.first,pair.second);
 }
 h.count(areas.reflections.size());
 for(const auto &r:areas.reflections){
  h.fields(r.side,r.slot,r.state,r.frame,r.x,r.level,r.offset,r.span,r.mini);h.source(r.source);
 }
 h.count(areas.explosions.size());
 for(const auto &e:areas.explosions){
  h.fields(e.record,e.history);h.source(e.source);h.count(e.extra.size());
  for(const auto &[key,values]:e.extra)h.fields(key,values);
 }
 h.list(areas.events);h.flag(areas.busy);h.flag(areas.failed);

 // 勝敗・精算・継続UIの時計、演出と音のキューも、共通seedが一致するだけでは比較できない。
 h.fields(ending,music,end_camera,ex,rewards,score_display,return_frame,hint_id,hint_fallback_lines,
  continue_pressed,continue_choice,continue_frame,continues);
 if(ex_prompt.resolved_seed)h.fields(ex_prompt,ex_release);
 const auto &r=reward_rules;
 h.fields(r.enabled,r.mode,r.count,r.acquired,r.radar,r.chances,r.material_enabled);
 h.float32(r.material.count);h.float32(r.material.multiplier);h.fields(r.material.miss,r.material.weights,
  r.win_type,r.win_count,r.win_sounds,r.lose_type,r.lose_count,r.lose_sounds,r.music,r.music_threshold,
  r.music_delay,r.start_sound,r.ex,r.ex_count,r.ex_choices);
 for(const bool b:{popup_release,ending_clicked,map_pressed,map_clicked,end_sound,continue_allowed,continue_forbidden,
   continue_pending,end_camera_castle_reached,failed,orders_set,advanced,deploy_log.truncated,plan_log.truncated})h.flag(b);
 if(god.enabled)h.fields(god.view(),god.balance,god.open_guard,god.action,god.completed);
 h.list(hint_ids);h.list(hint_lines);
 h.count(transient.size());for(const auto &v:transient)h.visual(v);
 for(const auto &v:killer_visuals)h.visual(v);
 for(const auto &v:barrier_visuals)h.visual(v);
 for(const auto &v:shield_visuals)h.visual(v);
 for(const auto &v:critical_visuals)h.visual(v);
 h.list(sounds);
 h.list(deploy_orders);h.fields(processed_orders,rejected_orders,used_cheats);
 // 出撃履歴の末尾は成功順の確認用。履歴全体を毎tickなめず、再生中の先行checkpointで差を検出する。
 h.count(deploy_log.events.size());if(!deploy_log.events.empty())h.pod(deploy_log.events.back());
 h.count(plan_log.events.size());if(!plan_log.events.empty())h.pod(plan_log.events.back());
 return {h.value,seed,screen.frame,screen.ui_frame,kind};
}

void KbcsBattle::replay_observe(void *user,int32_t kind,const KbcsBattleScreenState *screen){
 auto &battle=*static_cast<KbcsBattle*>(user);
 // 最大120件を最初に予約する。呼び出し毎に空にするため、継続戦闘でも増え続けない。
 if(battle.replay_trace.size()<replay_trace_limit)battle.replay_trace.push_back(battle.replay_checkpoint(*screen,kind));
}

extern "C" uint32_t kbcs_core_battle_replay_trace_mode(KbcsBattle *battle,int32_t enabled){
 if(!battle||battle->failed||enabled<0||enabled>1)return 1;
 try{
  if(enabled)battle->replay_trace.reserve(KbcsBattle::replay_trace_limit);
  battle->replay_asset_digest=battle->replay_assets();battle->replay_assets_cached=true;
  battle->replay_trace_on=enabled!=0;battle->replay_trace.clear();return 0;
 }catch(...){return 3;}
}

extern "C" uint32_t kbcs_core_battle_replay_checkpoint(const KbcsBattle *battle,KbcsBattleReplayCheckpoint *out){
 if(!battle||battle->failed||!out)return 1;
 *out=battle->replay_checkpoint(battle->config.state,0);return 0;
}

extern "C" uint32_t kbcs_core_battle_replay_trace(const KbcsBattle *battle,const KbcsBattleReplayCheckpoint **out,int32_t *count){
 if(!battle||battle->failed||!out||!count)return 1;
 *out=battle->replay_trace.data();*count=int32_t(battle->replay_trace.size());return 0;
}
