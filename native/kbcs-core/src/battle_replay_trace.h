#pragma once
#include "kbcs_actor.h"

// 旧画面APIのシグネチャは維持。所有戦闘のリプレイ専用観測は論理や時計を変更しない。
using KbcsBattleReplayObserver=void(*)(void*,int32_t,const KbcsBattleScreenState*);
uint32_t kbcs_battle_screen_advance_observed(const KbcsBattleScreenConfig*,const KbcsBattleScreenState*,
 const KbcsBattleScreenInput*,KbcsBattleScreenState*,KbcsBattleScreenLayout*,KbcsBattleScreenHook,void*,
 int32_t immediate,int32_t planned,KbcsBattleReplayObserver);
