use super::engine::{Observations, bounded};
use std::arch::x86_64::*;

pub const LANES: u64 = 8;
const RAW: usize = 16;

#[target_feature(enable = "avx2")]
pub unsafe fn prefix_mask(seed: u32, input: &Observations) -> u8 {
    let values = raw_batch(seed);
    let mut matches = 0;
    for (lane, raw) in values.iter().enumerate() {
        if !reject_prefix(raw, input) {
            matches |= 1 << lane;
        }
    }
    matches
}

#[target_feature(enable = "avx2")]
fn raw_batch(seed: u32) -> [[u32; RAW]; LANES as usize] {
    let initial =
        std::array::from_fn::<_, { LANES as usize }, _>(|lane| seed.wrapping_add(lane as u32));
    // 8個のu32を同じ並びのAVX2レーンとして扱う。
    let mut value: __m256i = unsafe { std::mem::transmute(initial) };
    let mut early = [value; RAW + 1];
    let mut output = [[0; RAW]; LANES as usize];
    let multiplier = _mm256_set1_epi32(0x6c078965);
    for i in 1..397 + RAW {
        let mixed = _mm256_xor_si256(value, _mm256_srli_epi32::<30>(value));
        value = _mm256_add_epi32(
            _mm256_mullo_epi32(mixed, multiplier),
            _mm256_set1_epi32(i as i32),
        );
        if i <= RAW {
            early[i] = value;
        }
        if i >= 397 {
            let position = i - 397;
            let high = _mm256_and_si256(early[position], _mm256_set1_epi32(i32::MIN));
            let low = _mm256_and_si256(early[position + 1], _mm256_set1_epi32(i32::MAX));
            let joined = _mm256_or_si256(high, low);
            let low_bit = _mm256_and_si256(joined, _mm256_set1_epi32(1));
            let magic = _mm256_and_si256(
                _mm256_sub_epi32(_mm256_setzero_si256(), low_bit),
                _mm256_set1_epi32(0x9908b0dfu32 as i32),
            );
            let mut twisted = _mm256_xor_si256(
                value,
                _mm256_xor_si256(_mm256_srli_epi32::<1>(joined), magic),
            );
            twisted = _mm256_xor_si256(twisted, _mm256_srli_epi32::<11>(twisted));
            twisted = _mm256_xor_si256(
                twisted,
                _mm256_and_si256(
                    _mm256_slli_epi32::<7>(twisted),
                    _mm256_set1_epi32(0x9d2c5680u32 as i32),
                ),
            );
            twisted = _mm256_xor_si256(
                twisted,
                _mm256_and_si256(
                    _mm256_slli_epi32::<15>(twisted),
                    _mm256_set1_epi32(0xefc60000u32 as i32),
                ),
            );
            twisted = _mm256_xor_si256(twisted, _mm256_srli_epi32::<18>(twisted));
            // __m256iとu32×8のサイズが等しい。変換後は通常の配列として参照する。
            let words: [u32; LANES as usize] = unsafe { std::mem::transmute(twisted) };
            for (lane, word) in words.into_iter().enumerate() {
                output[lane][position] = word;
            }
        }
    }
    output
}

fn reject_prefix(raw: &[u32], input: &Observations) -> bool {
    let mut cards = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    let mut words = raw.iter().copied();
    for floor in 0..cards.len() {
        let Some(offset) = bounded(cards.len() - floor, || words.next()) else {
            // 棄却でバッファが尽きた場合も厳密な経路へ渡す。
            return false;
        };
        cards.swap(floor, floor + offset);
        if !input.accepts(floor, cards[floor]) {
            return true;
        }
    }
    false
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn exhausted_raw_buffer_preserves_candidate() {
        let observation = serde_json::from_str(r#"[{"floor":1,"ids":[0]}]"#).unwrap();
        let input = Observations::new(observation, 16).unwrap();
        assert!(!reject_prefix(&[15; RAW], &input));
        assert!(reject_prefix(&[5], &input));
    }
}
