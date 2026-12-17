#include "kbcs_core.h"
#include "arm_arithmetic.h"

extern "C" uint32_t kbcs_core_enemy_stat(const KbcsEnemyStatInput *input, KbcsEnemyStatOutput *output) {
  // JP 16.1.0: 特殊城も符号付きの出現倍率を64bit積に使う。100万％では切らず、
  // 各段の結果がint32_tに収まるかで検査する。最大の非負int32_t同士の積もint64_tに収まる。
  if (!input || !output || input->base < 0 || input->row_percent < 0 ||
      input->crown_percent < 0 || input->crown_percent > 1000000 || input->crystal_max < 0 ||
      input->crystal_max > 10000 || input->crystal_treasure < 0 || input->crystal_treasure > input->crystal_max ||
      input->castle_attack < 0 || input->castle_attack > 1) return 1;
  KbcsEnemyStatOutput result{};
  // 出現行の倍率で丸めてから冠を切り捨て、最後にクリスタル不足分を加える。
  result.stages[0]=(int64_t(input->base)*input->row_percent+50)/100;
  if (result.stages[0] > INT32_MAX) return 2;
  result.stages[1]=result.stages[0]*(input->castle_attack ? 100 : input->crown_percent)/100;
  if (result.stages[1] > INT32_MAX) return 2;
  result.stages[2]=result.stages[1]+result.stages[1]*(input->crystal_max-input->crystal_treasure)/100;
  if (result.stages[2] > INT32_MAX) return 2;
  *output=result;
  return 0;
}

// JP 16.1.0 00b0b288。シールドは体力とは異なり、行・冠とも W レジスタで計算。
// 通常の日本編だけ章補正 (非該当は -1)、クリスタルは使わない。
extern "C" uint32_t kbcs_core_enemy_shield(const KbcsEnemyShieldInput *input, KbcsEnemyStatOutput *output) {
  if (!input || !output || input->shield_base < 0 || input->row_percent < 0 || input->row_percent > 1000000 ||
      input->crown_percent < 0 || input->crown_percent > 1000000 || input->chapter_rate < -1 ||
      input->chapter_rate > 1000000) return 1;
  using namespace kbcs::arm;
  const auto base = input->shield_base;
  if (input->chapter_rate >= 0) {
    const auto value = add(multiply(base, input->chapter_rate + 10), 5) / 10;
    *output = {{value, value, value}};
  } else {
    const auto row = add(multiply(base, input->row_percent), 50) / 100;
    const auto crown = multiply(row, input->crown_percent) / 100;
    *output = {{row, crown, crown}};
  }
  return 0;
}
