#pragma once
#include "kbcs_actor.h"

// 即時操作7・アイテム205の待機完了・論理F予約で同じ成立条件を使う。
inline bool toggleSniper(const KbcsBattleScreenConfig &config,KbcsBattleScreenState &screen){
 if(!(config.items&32))return false;
 screen.items_on^=32;
 return true;
}
