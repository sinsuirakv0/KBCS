#pragma once

#include <bit>
#include <cstdint>
#include <limits>

namespace kbcs::arm {

using I = int64_t;
using Word = int32_t;

inline Word word(I value) { return std::bit_cast<Word>(uint32_t(value)); }
inline Word add(Word a, Word b) { return word(I(a) + b); }
inline Word subtract(Word a, Word b) { return word(I(a) - b); }
inline Word multiply(Word a, Word b) { return word(I(a) * b); }
inline I multiply_wide(I a, I b) { return std::bit_cast<I>(uint64_t(a) * uint64_t(b)); }

template<class Signed>
Signed signed_divide(Signed a, Signed b) {
  if (b == 0) return 0;
  if (b == -1 && a == std::numeric_limits<Signed>::min()) return a;
  return a / b;
}

}
