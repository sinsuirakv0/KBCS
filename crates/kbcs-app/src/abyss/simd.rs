use super::engine::{Observations, bounded};
use std::arch::x86_64::*;

const WIDTH: usize = 8;
const BATCHES: usize = 4;
pub const LANES: u64 = (WIDTH * BATCHES) as u64;
const RAW: usize = 16;
const TWIST: usize = 397;
type Batch = [__m256i; BATCHES];

#[target_feature(enable = "avx2")]
pub unsafe fn prefix_mask(seed: u32, input: &Observations) -> u32 {
    let values = raw_batch(seed);
    let mut matches = 0;
    for batch in 0..BATCHES {
        for lane in 0..WIDTH {
            let words = values.iter().map(|raw| raw[batch][lane]);
            if !reject_prefix(words, input) {
                matches |= 1 << (batch * WIDTH + lane);
            }
        }
    }
    matches
}

#[inline]
#[target_feature(enable = "avx2")]
fn advance(states: &mut Batch, index: usize) {
    let multiplier = _mm256_set1_epi32(0x6c078965);
    let offset = _mm256_set1_epi32(index as i32);
    for state in states {
        let mixed = _mm256_xor_si256(*state, _mm256_srli_epi32::<30>(*state));
        *state = _mm256_add_epi32(_mm256_mullo_epi32(mixed, multiplier), offset);
    }
}

#[inline]
#[target_feature(enable = "avx2")]
fn output(state: __m256i, left: __m256i, right: __m256i) -> [u32; WIDTH] {
    let high = _mm256_and_si256(left, _mm256_set1_epi32(i32::MIN));
    let low = _mm256_and_si256(right, _mm256_set1_epi32(i32::MAX));
    let joined = _mm256_or_si256(high, low);
    let low_bit = _mm256_and_si256(joined, _mm256_set1_epi32(1));
    let magic = _mm256_and_si256(
        _mm256_sub_epi32(_mm256_setzero_si256(), low_bit),
        _mm256_set1_epi32(0x9908b0dfu32 as i32),
    );
    let mut twisted = _mm256_xor_si256(
        state,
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
    // レーン順のまま保持し、検査前の並べ替えを省く。
    unsafe { std::mem::transmute(twisted) }
}

#[target_feature(enable = "avx2")]
fn raw_batch(seed: u32) -> [[[u32; WIDTH]; BATCHES]; RAW] {
    let offsets = _mm256_setr_epi32(0, 1, 2, 3, 4, 5, 6, 7);
    let mut states: Batch = std::array::from_fn(|batch| {
        let start = seed.wrapping_add((batch * WIDTH) as u32);
        _mm256_add_epi32(_mm256_set1_epi32(start as i32), offsets)
    });
    let mut early = [states; RAW + 1];
    for (index, saved) in early.iter_mut().enumerate().skip(1) {
        advance(&mut states, index);
        *saved = states;
    }
    // 独立した4組の積和を交互に進め、初期化中の乗算待ちを重ねる。
    for index in RAW + 1..TWIST {
        advance(&mut states, index);
    }
    std::array::from_fn(|position| {
        advance(&mut states, TWIST + position);
        std::array::from_fn(|batch| {
            output(
                states[batch],
                early[position][batch],
                early[position + 1][batch],
            )
        })
    })
}

fn reject_prefix(mut words: impl Iterator<Item = u32>, input: &Observations) -> bool {
    let mut cards = [0, 1, 2, 3, 4, 5, 6, 7, 8];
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
    use crate::abyss::engine::{Engine, Observation};

    #[test]
    fn exhausted_raw_buffer_preserves_candidate() {
        let observation = serde_json::from_str(r#"[{"floor":1,"ids":[0]}]"#).unwrap();
        let input = Observations::new(observation, 16).unwrap();
        assert!(!reject_prefix([15; RAW].into_iter(), &input));
        assert!(reject_prefix([5].into_iter(), &input));
    }

    #[test]
    fn interleaved_batches_preserve_every_lane() {
        if !std::is_x86_feature_detected!("avx2") {
            return;
        }
        let mut engine = Engine::default();
        let base = u32::MAX - LANES as u32 + 1;
        for lane in 0..LANES as u32 {
            let route = engine.generate(base + lane);
            let input = Observations::new(
                route[..9]
                    .iter()
                    .enumerate()
                    .map(|(index, &id)| Observation {
                        floor: index + 1,
                        ids: vec![id],
                    })
                    .collect(),
                LANES,
            )
            .unwrap();
            assert_ne!(unsafe { prefix_mask(base, &input) } & (1 << lane), 0);
        }
    }
}
