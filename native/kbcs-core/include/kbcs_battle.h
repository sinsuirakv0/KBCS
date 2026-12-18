#pragma once
#include "kbcs_actor.h"
#ifdef __cplusplus
extern "C" {
#endif

/* DB・描画から独立した所有戦闘。生成時に入力を複製し、外部ポインタを保持しない。 */
typedef struct { int32_t effect,mask,values[4]; } KbcsBattleOrb;
uint32_t kbcs_core_battle_equipment(const KbcsBattleOrb*,const int32_t *grades,int32_t count,KbcsActorDefinition*);
typedef struct {int32_t unit_id,values[32];} KbcsBattleUnitCombo;
typedef struct {int32_t kind,rate,tier_count,tiers[32][2],fever_count,fever[10];} KbcsPointRules;
typedef struct {int32_t score,origin,wait,frame,phase,ending,gauge;} KbcsBattlePoints;
typedef struct {int32_t event,count,values[2],timer,limit;} KbcsPointInput;
uint32_t kbcs_core_battle_point_add(const KbcsPointRules*,KbcsBattlePoints*,const KbcsPointInput*);
uint32_t kbcs_core_battle_point_fever(const KbcsPointRules*,KbcsBattlePoints*,int32_t *changed);
uint32_t kbcs_core_battle_point_display(const KbcsPointRules*,KbcsBattlePoints*);
uint32_t kbcs_core_battle_point_render(const KbcsPointRules*,KbcsBattlePoints*);
/* 原本のマップ種別と解決済みルール。総生産上限の-1はルールなし。 */
typedef struct {
 int32_t native_kind,score_type,time_limit,bonus[32],rarity_limits[6],slot_rarity[10],total_limit;
 int32_t extra_rule[3],production_kind,production_periods[6],recharge_fixed;
 int32_t cost_chapter;
 KbcsPointRules point;
 int32_t unit_combo_count;KbcsBattleUnitCombo unit_combos[32];
} KbcsBattleRules;
typedef struct {int32_t mode,timer,elapsed,score,finished_frame,reason;} KbcsBattleResult;
/* 006e15e8。スコア加算と表示補間は別。表示更新1回ごとに進める。 */
typedef struct {int32_t phase,frame,origin,value,scale;} KbcsScoreDisplay;
uint32_t kbcs_core_battle_score_display(int32_t,KbcsScoreDisplay*);
typedef struct {int32_t blocked[10],active[6],total,warning[2];} KbcsBattleDeployment;
/* KBCSの観測用。idはセッション内通番、serialは本家word240。retired_frame=-1は枠を保持中。 */
typedef struct {
 int32_t id,side,slot,profile,serial,born_frame,last_frame,retired_frame;
 int32_t action,animation,hp,maximum,x,y,layer,barrier,barrier_max,shield,shield_max;
 int32_t revives,revive_wait,burrows,stop,slow,weaken,weaken_rate,curse,survive,kills,deaths,revivals,revives_max,burrows_max,death_frame;
} KbcsBattleInspection;
/* 観測用の攻撃元。kind=1個体/2砲/3スニャイパー/4その他。reservedはHP確定前の正の予約量。 */
typedef struct {int32_t kind,actor_id,side,profile,detail;int64_t reserved;} KbcsBattleInspectionSource;
typedef struct {int32_t fixed_money,money,cost,rarity_limit,active,total_limit,total;} KbcsBattleLimit;
uint32_t kbcs_core_battle_limit(const KbcsBattleLimit*,int32_t*);
uint32_t kbcs_core_battle_bonus(const KbcsBattleRules*,int32_t type,int32_t count,int32_t*);
void kbcs_core_battle_screen_economy(const KbcsBattleScreenConfig*,KbcsBattleScreenState*);
uint32_t kbcs_core_battle_result_step(const KbcsBattleRules*,KbcsBattleResult*,int32_t phase,int32_t frame,int32_t castle_slot,KbcsActor actors[2][51],uint32_t*);
typedef struct {
 KbcsActorDefinition definition;
 KbcsSpawnRequest spawn;
 KbcsActorMotion motion;
 int32_t deployment_slot,cost,recharge,recharge_plain,money_base,boundary,death_body_frames,death_soul_frames,summon_mode;
 int32_t raw_attack[3],orb_count;KbcsBattleOrb orbs[8];
 KbcsProductionCost price;
} KbcsBattleProfile;
/* 図鑑の標準出撃条件。producedは生成前、killsは生成後の撃破数。 */
typedef struct {
 int32_t produced,production_kind,production_period,kill_threshold;
} KbcsUnitDetailConditions;
typedef struct {
 int32_t hp,attacks[3],knockbacks,speed,range,cycle,animation,foreswings[3],ability_hits[3],hit_count,cost,recharge,targets,abilities[30][4];
} KbcsUnitDetailStats;
typedef struct {
 int32_t traits,special,castle,cursed,strengthen,critical,savage,weaken,kills,enemy_hp,incoming,incoming_type,incoming_critical,poison;
} KbcsUnitDetailHit;
typedef struct {
 int32_t normal[3],selected[3],metal[3],received;double expected[3];
} KbcsUnitDetailDamage;
typedef struct {int64_t result,numerator,denominator,subject;int32_t effect,operation;} KbcsDetailStep;
typedef struct {int64_t base;int32_t count;KbcsDetailStep steps[40];} KbcsDetailFormula;
typedef struct {
 KbcsDetailFormula stats[4],outgoing[3],incoming,poison,metal[3];
} KbcsUnitDetailBreakdown;
int32_t kbcs_core_detail_interference_value(int32_t base,int32_t bonus);
uint32_t kbcs_core_detail_interference_base(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,int32_t (*)[7][2]);
uint32_t kbcs_core_unit_detail_stats(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,int32_t,KbcsUnitDetailStats*);
uint32_t kbcs_core_unit_detail_table_stats(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,int32_t,int32_t*,KbcsUnitDetailStats*);
uint32_t kbcs_core_unit_detail_damage(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,const KbcsActorHitContext*,const KbcsUnitDetailHit*,KbcsUnitDetailDamage*);
uint32_t kbcs_core_unit_detail_explain(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,const KbcsActorHitContext*,const KbcsUnitDetailHit*,KbcsUnitDetailDamage*,KbcsUnitDetailBreakdown*);
uint32_t kbcs_core_unit_detail_estimate(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,const KbcsActorHitContext*,const KbcsUnitDetailHit*,KbcsUnitDetailDamage*,KbcsUnitDetailBreakdown*);
uint32_t kbcs_core_unit_detail_estimate_variant(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,const KbcsActorHitContext*,const KbcsUnitDetailHit*,int32_t,int32_t,KbcsUnitDetailDamage*,KbcsUnitDetailBreakdown*);
typedef struct {
 KbcsActorEnvironment environment;
 KbcsBattleScreenConfig screen;
 KbcsBattleScreenState state;
 KbcsActorClock clock;
 KbcsActorHitContext hit;
 KbcsActorAreaRules areas;
 KbcsActorWaveRules waves;
 int32_t castle_hp[2],enemy_max,unit_max,global_min,global_max;
 int32_t accounting_level,death_surge_time,death_surge_motion[2],guard_enabled,red_gauge_frames;
 int32_t castle_offsets[6],summon_position,boss_frames,castle_y_offset,effect_clocks[64][3];
 int32_t price_rule[4];
 KbcsBattleRules rules;
 KbcsActor castle;KbcsCannonRules cannon;
 uint32_t seed;
} KbcsBattleConfig;
/* kind: 0..4=二次攻撃、5=砲、6=独立演出、7=状態、8=衝撃波、9=反射待ち、10=死亡時烈波の魂。
 * kind=6 の被弾演出のみ root[0]=1/10単位のX、root[1]=除算後の補正X。xは従来の整数値。 */
typedef struct {int32_t kind,side,slot,phase,frame,x,y,layer,root[2];} KbcsBattleVisual;
typedef struct {int32_t range,castle_range,hit_count,ranges[3][2],move_per_frame;} KbcsUnitActionGeometry;
typedef struct {int32_t kind,left,right,hit,pulse,rate;} KbcsUnitActionBand;
typedef void (*KbcsUnitActionSink)(void*,int32_t,int32_t,int32_t,const KbcsBattleVisual*,int32_t,const KbcsUnitActionBand*,int32_t);
uint32_t kbcs_core_unit_detail_action(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,
 const KbcsActorWaveRules*,const KbcsActorAreaRules*,uint32_t,uint32_t,KbcsUnitActionGeometry*,KbcsUnitActionSink,void*);
typedef struct {int32_t hurt_range[2],origin_y;} KbcsUnitActionPosition;
uint32_t kbcs_core_unit_detail_action_position(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,
 const KbcsActorWaveRules*,const KbcsActorAreaRules*,uint32_t,uint32_t,KbcsUnitActionGeometry*,KbcsUnitActionPosition*,KbcsUnitActionSink,void*);
/* 抽選値0の判定帯と、発生位置の抽選範囲・向き・発動率・命中周期数。 */
typedef struct {KbcsUnitActionBand band;int32_t positions,step,chance,repeats;} KbcsUnitActionDistributionBand;
typedef void (*KbcsUnitActionDistributionSink)(void*,const KbcsUnitActionDistributionBand*);
uint32_t kbcs_core_enemy_detail_damage(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsActorHitContext*,int32_t,int32_t,int32_t,int32_t (*)[3]);
uint32_t kbcs_core_unit_detail_action_distribution(const KbcsBattleProfile*,const KbcsActorEnvironment*,const KbcsUnitDetailConditions*,
 const KbcsActorWaveRules*,const KbcsActorAreaRules*,uint32_t,uint32_t,KbcsUnitActionGeometry*,KbcsUnitActionPosition*,
 KbcsUnitActionSink,KbcsUnitActionDistributionSink,void*);
typedef struct { int32_t gauges[10][5],health[2][3];double anchors[2][2],scale;int32_t title[2],summons[10][5]; } KbcsBattleHud;
// id >= 0: 再生、id < 0: ~idの音源を停止（00459bb4）。負の値は音源番号ではない。
typedef struct {int32_t frame,id;} KbcsBattleSound;

/* 006ee6c8。候補選択は表示更新ごと。可否と価格は呼出時の値を渡す。 */
typedef struct {
 int32_t enabled,mode,worker,money,wallet,upgrade_cost,worker_level;
 int32_t page,page_frame,page_direction,page_step,full;
 int32_t cannon_wait,cannon_action,cannon_range,castle_x,camera;
 int32_t raw[10],cost[10],eligible[10],wait[10],summoned[10];
} KbcsComputerInput;
typedef struct {
 int32_t action,selected,pending_raw,cannon_state,cannon_wait,candidates[10],choices[10];
} KbcsComputerState;
typedef struct {int32_t deploy,upgrade,fire,page_start,page_step;} KbcsComputerOutput;
uint32_t kbcs_core_battle_computer(const KbcsComputerInput*,KbcsComputerState*,const KbcsActor opponents[51],uint32_t*,KbcsComputerOutput*);
typedef struct KbcsBattle KbcsBattle;
/* 次の変更操作まで借用可能。空記録ではcount=0。読み取りはRNGを消費しない。 */
uint32_t kbcs_core_battle_inspection(const KbcsBattle*,const KbcsBattleInspection**,int32_t*);
uint32_t kbcs_core_battle_inspection_sources(const KbcsBattle*,int32_t,const KbcsBattleInspectionSource**,int32_t*);
/* KBCS専用。原本ルールは保持し、明示した戦闘のみに上書きを適用する。 */
enum {KBCS_BATTLE_MONEY=1,KBCS_BATTLE_NO_LIMIT=2,KBCS_BATTLE_INSTANT=4,KBCS_BATTLE_HIDE_SUMMON=8,KBCS_BATTLE_CANNON_READY=16};
uint32_t kbcs_core_battle_cheats(KbcsBattle*,uint32_t flags);
/* background=0 allows the JP boss shake without shared classic weather. */
uint32_t kbcs_core_battle_outer_rng(KbcsBattle*,int32_t background);
/* The caller owns the buffer; count=-1 means private scene effects. Never advances RNG. */
uint32_t kbcs_core_battle_shake_y(const KbcsBattle*,int32_t *out);
uint32_t kbcs_core_battle_wind(const KbcsBattle*,int32_t out[100][5],int32_t *count);
uint32_t kbcs_core_battle_twilight(const KbcsBattle*,int32_t out[200][8],int32_t *count);
uint32_t kbcs_core_battle_bubbles(const KbcsBattle*,int32_t out[200][6],int32_t *count);
uint32_t kbcs_core_battle_rain(const KbcsBattle*,int32_t out[200][7],int32_t *count);
uint32_t kbcs_core_battle_drift(const KbcsBattle*,int32_t out[100][4],int32_t *count);
uint32_t kbcs_core_battle_snow(const KbcsBattle*,int32_t out[100][5],int32_t *count);
uint32_t kbcs_core_battle_shared_weather(const KbcsBattle*,int32_t out[90][3],int32_t *count);
typedef struct {int32_t wait,frame;float x,y,scale,alpha,vx;} KbcsBattleDust;
uint32_t kbcs_core_battle_dust(const KbcsBattle*,KbcsBattleDust out[30],int32_t *count);
/* 借用個体。次のadvance/参照一覧取得/破棄まで、所有者を排他で保持する。 */
typedef struct {const KbcsActor *actor;int32_t side,slot,profile;} KbcsBattleActorRef;
uint32_t kbcs_core_battle_actor_refs(const KbcsBattle*,const KbcsBattleActorRef**,int32_t*);
uint32_t kbcs_core_battle_slots(const KbcsBattle*,int32_t*);
/* 006ddfb8の上部表示と、終了帯の原本描画。texture0=img001、1=FeverEffect、2=任意のステージ名。 */
uint32_t kbcs_core_battle_top_draw(const KbcsBattle*,const KbcsRenderCut*,int32_t,const KbcsRenderCut*,int32_t,const KbcsRenderCut*,KbcsDrawCommand*,int32_t,int32_t*);
uint32_t kbcs_core_battle_overlay(const KbcsBattle*,KbcsDrawCommand*,int32_t,int32_t*);
/* 報酬抽選は勝敗確定の同じ論理Fで行い、保存だけをホストへ返す。 */
typedef struct {int32_t enabled,mode,count,acquired,radar,chances[10],material_enabled;KbcsMaterialInput material;int32_t win_type,win_count,win_sounds[32],lose_type,lose_count,lose_sounds[32];int32_t music[2],music_threshold,music_delay,start_sound;KbcsExTransitionInput ex;int32_t ex_count;KbcsExChoice ex_choices[32];} KbcsBattleRewardRules;
typedef struct {int32_t id,serial,wait,changed,started,delay;} KbcsBattleMusic;
typedef struct {int32_t left,zoom,moving,width,rows;} KbcsBattleEndCamera;
typedef struct {int32_t ready,winner,mark,radar_blocked,materials[16];uint32_t seed_before,seed_after;} KbcsBattleRewards;
typedef struct {int32_t index,count,phase,scale_frame,flash,wait;} KbcsBattlePopup;
typedef struct {int32_t viewport,count,widths[8],scale_frame,cut[4],padding[2];} KbcsBattlePopupInput;
typedef struct {int32_t body[4],text_y,text_x[8],parts[9][8];float text_scale[8];} KbcsBattlePopupLayout;
typedef struct {int32_t phase,frame,panel,title[3],bar_x,number_x,shade,ready,button[4],visual_button[4],label[4],pressed,guard,action;KbcsBattlePopup popup;} KbcsBattleEnding;
typedef struct {
 int32_t ready,pending,resumes,panel[4],buttons[2][4],labels[2][4],pressed,guard;
} KbcsBattleContinue;
typedef struct {int32_t mode,map_id,stage,crown,special,progress,cosmos;} KbcsBattleHintContext;
typedef struct {int32_t id,panel[4],text_y,ready;} KbcsBattleHint;
uint32_t kbcs_core_battle_hint_candidates(const KbcsBattleHintContext*,const int32_t *groups,int32_t count,const int32_t *settings,int32_t rows,int32_t columns,int32_t *out,int32_t *out_count);
uint32_t kbcs_core_battle_hints(KbcsBattle*,const int32_t *ids,const int32_t *lines,int32_t count,int32_t fallback_lines);
uint32_t kbcs_core_battle_hint(const KbcsBattle*,KbcsBattleHint*);
uint32_t kbcs_core_battle_notifications(KbcsBattle*,int32_t count);
uint32_t kbcs_core_battle_popup_step(int32_t release,KbcsBattlePopup*);
uint32_t kbcs_core_battle_popup_layout(const KbcsBattlePopupInput*,KbcsBattlePopupLayout*);
uint32_t kbcs_core_battle_reward_rules(KbcsBattle*,const KbcsBattleRewardRules*);
uint32_t kbcs_core_battle_rewards(const KbcsBattle*,KbcsBattleRewards*);
uint32_t kbcs_core_battle_ending(const KbcsBattle*,KbcsBattleEnding*);
uint32_t kbcs_core_battle_ending_map(const KbcsBattle*,int32_t out[4]);
/* 神様の外周時計。支払先はホストのシミュレーション在庫だけ。 */
typedef struct {int32_t available,active,opening,choice,guard,pending,error,caption,caption_frames,effect_frame,supported,rush; int32_t costs[4],heal[10][3],reserved[2];} KbcsBattleGod;
uint32_t kbcs_core_battle_god_configure(KbcsBattle*,int32_t enabled,int32_t discount,int32_t supported);
uint32_t kbcs_core_battle_god_balance(KbcsBattle*,int32_t balance);
uint32_t kbcs_core_battle_god_view(const KbcsBattle*,KbcsBattleGod*);
uint32_t kbcs_core_battle_god_payment(KbcsBattle*,int32_t paid);
uint32_t kbcs_core_battle_allow_continue(KbcsBattle*,int32_t policy);
uint32_t kbcs_core_battle_continue_view(const KbcsBattle*,KbcsBattleContinue*);
uint32_t kbcs_core_battle_continue_payment(KbcsBattle*,int32_t paid);
uint32_t kbcs_core_battle_ending_step(int32_t mode,int32_t point,KbcsBattleEnding*);
uint32_t kbcs_core_battle_music(const KbcsBattle*,KbcsBattleMusic*);
uint32_t kbcs_core_battle_end_camera(const KbcsBattle*,KbcsBattleEndCamera*);
uint32_t kbcs_core_battle_defeat_boss_hp(const KbcsBattle*,int32_t*);
uint32_t kbcs_core_battle_ex(const KbcsBattle*,KbcsExTransitionOutput*);
/* 当選時のみ。phase 0:開く 1:選択 2:決定中 3:終了。choice 1:承認 2:辞退。 */
typedef struct {
 uint32_t resolved_seed;
 int32_t phase,scale_frame,flash,wait,pressed,choice,buttons[2][4];
} KbcsBattleExPrompt;
uint32_t kbcs_core_battle_ex_prompt(const KbcsBattle*,KbcsBattleExPrompt*);
uint32_t kbcs_core_battle_end_camera_step(KbcsBattleEndCamera*);
uint32_t kbcs_core_battle_camera_limits(const KbcsBattle*,int32_t out[4]);
uint32_t kbcs_core_battle_music_cross(const KbcsBattleRewardRules*,int32_t previous,int32_t current,int32_t maximum,KbcsBattleMusic*);
uint32_t kbcs_core_battle_music_tick(const KbcsBattleRewardRules*,KbcsBattleMusic*);
typedef struct {const KbcsRenderCut *cuts[2];int32_t counts[2],textures[2];} KbcsBattleAtlases;
uint32_t kbcs_core_battle_camera(KbcsBattle*,const KbcsSceneLayout*);
uint32_t kbcs_core_battle_sniper_draw(const KbcsBattle*,const KbcsSceneLayout*,const KbcsBattleAtlases*,KbcsDrawCommand*,int32_t,int32_t*);
uint32_t kbcs_core_actor_cannon_draw(const KbcsActor*,int32_t,const KbcsSceneLayout*,const KbcsBattleAtlases*,KbcsDrawCommand*,int32_t,int32_t*);
uint32_t kbcs_core_battle_hit_draw(const KbcsBattle*,const KbcsSceneLayout*,const KbcsBattleAtlases*,KbcsDrawCommand*,int32_t,int32_t*);
uint32_t kbcs_core_battle_cannon_draw(const KbcsBattle*,const KbcsSceneLayout*,const KbcsBattleAtlases*,KbcsDrawCommand*,int32_t,int32_t*);
uint32_t kbcs_core_actor_cannon_range_draw(const KbcsActor*,int32_t side,int32_t camera,int32_t frame,const KbcsSceneLayout*,const KbcsBattleAtlases*,KbcsDrawCommand*,int32_t,int32_t*);
uint32_t kbcs_core_battle_cannon_range_draw(const KbcsBattle*,const KbcsSceneLayout*,const KbcsBattleAtlases*,KbcsDrawCommand*,int32_t,int32_t*);
uint32_t kbcs_core_battle_sniper_status(const KbcsBattle*,int32_t out[5]);
uint32_t kbcs_core_battle_viewport(KbcsBattle*,int32_t);
uint32_t kbcs_core_battle_error(const KbcsBattle*,int32_t out[4]);
uint32_t kbcs_core_battle_sounds(const KbcsBattle*,const KbcsBattleSound**,int32_t*);
uint32_t kbcs_core_battle_computer_state(const KbcsBattle*,KbcsComputerState*);
uint32_t kbcs_core_battle_result(const KbcsBattle*,KbcsBattleResult*);
uint32_t kbcs_core_battle_deployment(const KbcsBattle*,KbcsBattleDeployment*);
uint32_t kbcs_core_battle_visuals(KbcsBattle*,const KbcsBattleVisual**,int32_t*);
uint32_t kbcs_core_battle_warning(const KbcsBattle*,int32_t out[3]);
/* [枠][召喚表示の経過、条件付き効果の発動光]。非表示は -1。従来の HUD ABI は固定。 */
uint32_t kbcs_core_battle_slot_effects(const KbcsBattle*,int32_t out[10][2]);
uint32_t kbcs_core_battle_orb_visibility(const KbcsBattle*,int32_t out[10]);
uint32_t kbcs_core_battle_hud(const KbcsBattle*,const KbcsSceneLayout*,const int32_t point[2],KbcsBattleHud*);
uint32_t kbcs_core_battle_create(const KbcsBattleConfig*,const KbcsBattleProfile*,int32_t,
    const KbcsStageRow*,int32_t,KbcsBattle**);
void kbcs_core_battle_destroy(KbcsBattle*);
/* JP16.1.0の味方列119..122。既存の119列・251wordのABIはそのまま。戦闘開始前に設定。 */
uint32_t kbcs_core_battle_rogue_extra(KbcsBattle*,int32_t profile,int32_t count,int32_t gap);
uint32_t kbcs_core_battle_rogue_damage(KbcsBattle*,int32_t profile,const int32_t values[8]);
uint32_t kbcs_core_battle_interference(KbcsBattle*,int32_t profile,const int32_t values[4]);
uint32_t kbcs_core_battle_advance(KbcsBattle*,const KbcsBattleScreenInput*,KbcsBattleScreenState*,KbcsBattleScreenLayout*);
/* リプレイ検証専用。戦闘・乱数・表示時計を変更しない。いずれも同一所有handle内で使う。
   kind: 0=パケット境界、1=論理Fの末尾、2=表示tickの末尾。traceは次のadvanceまで借用。 */
typedef struct {
 uint64_t digest;uint32_t seed;int32_t frame,display_tick,kind;
} KbcsBattleReplayCheckpoint;
uint32_t kbcs_core_battle_replay_trace_mode(KbcsBattle*,int32_t enabled);
uint32_t kbcs_core_battle_replay_checkpoint(const KbcsBattle*,KbcsBattleReplayCheckpoint*);
uint32_t kbcs_core_battle_replay_trace(const KbcsBattle*,const KbcsBattleReplayCheckpoint**,int32_t*);
/* 借用は次のadvance/破棄まで。同じhandleへ並列にアクセスしない。 */
uint32_t kbcs_core_battle_actors(const KbcsBattle*,const KbcsActor **actors,const int32_t **profiles);
/* KBCSの入力計画。frameは更新済みの論理F数。slotは0始まりの編成枠。 */
typedef struct { int32_t frame,slot; } KbcsBattleDeployOrder;
/* v2。砲・スニャ切替ではslot=-1。v1の構造体・入力範囲は変更しない。 */
enum { KBCS_PLAN_SLOT=0, KBCS_PLAN_CANNON=1, KBCS_PLAN_SNIPER=2 };
typedef struct { int32_t frame,slot,action; } KbcsBattlePlanOrder;
/* source: 0=手動、1=ニャンピュータ、2=計画。kind: 0=生産、1=精霊召喚。
   plan_historyのみ 2=砲発射、3=スニャ切替（slot=-1、count=1）も含む。 */
typedef struct { int32_t frame,slot,source,kind,count; } KbcsBattleDeployEvent;
typedef struct {
 const KbcsBattleDeployEvent *events;
 uint32_t initial_seed;
 int32_t length,truncated,planned,processed,rejected,cheats;
} KbcsBattleDeployHistory;
/* 戦闘開始時にだけ登録。履歴のポインタは次の更新・破棄までのみ有効。 */
uint32_t kbcs_core_battle_set_deploy_orders(KbcsBattle*,const KbcsBattleDeployOrder*,int32_t);
uint32_t kbcs_core_battle_deploy_history(const KbcsBattle*,KbcsBattleDeployHistory*);
uint32_t kbcs_core_battle_set_plan_orders(KbcsBattle*,const KbcsBattlePlanOrder*,int32_t);
uint32_t kbcs_core_battle_plan_history(const KbcsBattle*,KbcsBattleDeployHistory*);
uint32_t kbcs_core_battle_production(const KbcsBattle*,KbcsProductionState*,uint32_t *seed);
uint32_t kbcs_core_battle_prices(const KbcsBattle*,int32_t out[10]);
uint32_t kbcs_core_battle_extras(const KbcsBattle*,const KbcsProductionExtra**,int32_t*);
uint32_t kbcs_core_battle_points(const KbcsBattle*,KbcsBattlePoints*);
#ifdef __cplusplus
}
#endif
