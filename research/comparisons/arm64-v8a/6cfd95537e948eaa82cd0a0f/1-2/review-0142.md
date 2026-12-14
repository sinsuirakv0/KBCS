# v16.0.4 → v16.1.0 · 追加調査 (142)

[一覧の目次](README.md)

<a id="review-fbb5bad65807f57719b8e52197cf2a23"></a>

### v16.1.0 [`00c5f0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0f0.md) &lt;EXTERNAL&gt;::glViewport

`competing_candidates` 

呼出元 1件 [`005940a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00594/005940a8.md) · 呼出先 1件 [`0115a3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a3f8.md)

- 1. [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`00c5b210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b210.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`00c5d210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d210.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00c5b7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b7d0.md) · スコア 65.0 · 採用条件未達 · 順位差 -15.0 / -15.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c59210",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c5b210",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c5d210",
      "score": 80.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-777de7d3460b7f04b3a4161afde39fcd"></a>

### v16.1.0 [`00c5f570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f570.md) &lt;EXTERNAL&gt;::cosf

`competing_candidates` 

呼出元 1件 [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 1件 [`0115a558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a558.md)

- 1. [`00c59690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59690.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`00c5b690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b690.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`00c5d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d690.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`00c5f690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f690.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00c5bc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc50.md) · スコア 65.0 · 採用条件未達 · 順位差 -15.0 / -15.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c59690",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c5b690",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c5d690",
      "score": 80.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-25a9c5ffcd48d0b640b7dc3c73eef9e2"></a>

### v16.1.0 [`00c5f7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7a0.md) &lt;EXTERNAL&gt;::atan2

`competing_candidates` 

呼出元 1件 [`00a7a3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7a/00a7a3ec.md) · 呼出先 1件 [`0115a568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a568.md)

- 1. [`00c598c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598c0.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`00c5b8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b8c0.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`00c5d8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8c0.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00c5be80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be80.md) · スコア 65.0 · 採用条件未達 · 順位差 -15.0 / -15.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c598c0",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c5b8c0",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          1.0,
          1.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 80.0,
        "reverse_margin": 0.0
      },
      "new": "00c5d8c0",
      "score": 80.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-bd7f54c3bf5919ac8d3bfcc0d89082be"></a>

### v16.1.0 [`0115a000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a000.md) &lt;EXTERNAL&gt;::__cxa_finalize

`competing_candidates` 

呼出元 1件 [`00c5ca70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca70.md) · 呼出先 0件 

- 1. [`0112b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b000.md) · スコア 79.0 · 採用条件未達 · 順位差 79.0 / 79.0 · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 79.0,
        "reverse_margin": 79.0
      },
      "new": "0112b000",
      "score": 79.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-4c5b92843aa5b86e08ae163911d1d324"></a>

### v16.1.0 [`0115a148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a148.md) &lt;EXTERNAL&gt;::closedir

`competing_candidates` 

呼出元 1件 [`004fe49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md) · 呼出先 0件 

- 1. [`0112b148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b148.md) · スコア 84.0 · 採用条件未達 · 順位差 84.0 / 84.0 · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 84.0,
        "reverse_margin": 84.0
      },
      "new": "0112b148",
      "score": 84.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-2e7292b173c24f2fb91541fbc22489f6"></a>

### v16.1.0 [`0115a188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a188.md) &lt;EXTERNAL&gt;::siglongjmp

`competing_candidates` 

呼出元 1件 [`00c5e530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e530.md) · 呼出先 0件 

- 1. [`0112b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b188.md) · スコア 84.0 · 採用条件未達 · 順位差 84.0 / 84.0 · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 84.0,
        "reverse_margin": 84.0
      },
      "new": "0112b188",
      "score": 84.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-7bc4445a291f9993de9aa7ea491629b1"></a>

### v16.1.0 [`0115a280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a280.md) &lt;EXTERNAL&gt;::AAsset_seek

`competing_candidates` 

呼出元 1件 [`00c5ede0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ede0.md) · 呼出先 0件 

- 1. [`0112b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b280.md) · スコア 84.0 · 採用条件未達 · 順位差 15.0 / 15.0 · 
- 2. [`0112b288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b288.md) · スコア 69.0 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 15.0,
        "reverse_margin": 15.0
      },
      "new": "0112b280",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "0112b288",
      "score": 69.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-f49c2eaa93340b1c3e623a3ee40a55c6"></a>

### v16.1.0 [`0115a288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a288.md) &lt;EXTERNAL&gt;::AAsset_openFileDescriptor64

`competing_candidates` 

呼出元 1件 [`00c5edf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5edf0.md) · 呼出先 0件 

- 1. [`0112b288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b288.md) · スコア 84.0 · 採用条件未達 · 順位差 15.0 / 15.0 · 
- 2. [`0112b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b280.md) · スコア 69.0 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 15.0,
        "reverse_margin": 15.0
      },
      "new": "0112b288",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "0112b280",
      "score": 69.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-314676111e21a63d221b5a13870adf8a"></a>

### v16.1.0 [`0115a2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a2b0.md) &lt;EXTERNAL&gt;::feof

`competing_candidates` 

呼出元 1件 [`00c5ee40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee40.md) · 呼出先 0件 

- 1. [`0112b2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b2b0.md) · スコア 84.0 · 採用条件未達 · 順位差 84.0 / 84.0 · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 84.0,
        "reverse_margin": 84.0
      },
      "new": "0112b2b0",
      "score": 84.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-3f02e6740713ab308ee70eccc622cf29"></a>

### v16.1.0 [`0115a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a3c0.md) &lt;EXTERNAL&gt;::glFrontFace

`competing_candidates` 

呼出元 1件 [`00c5f080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f080.md) · 呼出先 0件 

- 1. [`0112b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b3c0.md) · スコア 84.0 · 採用条件未達 · 順位差 15.0 / 15.0 · 
- 2. [`0112b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b3c8.md) · スコア 69.0 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 15.0,
        "reverse_margin": 15.0
      },
      "new": "0112b3c0",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "0112b3c8",
      "score": 69.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-ece0fe036c57209c1fafba5f5b690fc8"></a>

### v16.1.0 [`0115a3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a3c8.md) &lt;EXTERNAL&gt;::glLineWidth

`competing_candidates` 

呼出元 1件 [`00c5f090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f090.md) · 呼出先 0件 

- 1. [`0112b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b3c8.md) · スコア 84.0 · 採用条件未達 · 順位差 15.0 / 15.0 · 
- 2. [`0112b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b3c0.md) · スコア 69.0 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 15.0,
        "reverse_margin": 15.0
      },
      "new": "0112b3c8",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "0112b3c0",
      "score": 69.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-e206cb8882d66db7d75507bd929abe78"></a>

### v16.1.0 [`0115a3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a3f8.md) &lt;EXTERNAL&gt;::glViewport

`competing_candidates` 

呼出元 1件 [`00c5f0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f0f0.md) · 呼出先 0件 

- 1. [`0112b3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b3f8.md) · スコア 84.0 · 採用条件未達 · 順位差 84.0 / 84.0 · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 84.0,
        "reverse_margin": 84.0
      },
      "new": "0112b3f8",
      "score": 84.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-aac0fd595ea91f87894285c24bb1d20d"></a>

### v16.1.0 [`0115a558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a558.md) &lt;EXTERNAL&gt;::cosf

`competing_candidates` 

呼出元 1件 [`00c5f570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f570.md) · 呼出先 0件 

- 1. [`0112b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b558.md) · スコア 84.0 · 採用条件未達 · 順位差 84.0 / 84.0 · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 84.0,
        "reverse_margin": 84.0
      },
      "new": "0112b558",
      "score": 84.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-21ae4a162c47eb3f06eac2ace4476ffb"></a>

### v16.1.0 [`0115a568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a568.md) &lt;EXTERNAL&gt;::atan2

`competing_candidates` 

呼出元 1件 [`00c5f7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f7a0.md) · 呼出先 0件 

- 1. [`0112b568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b568.md) · スコア 84.0 · 採用条件未達 · 順位差 84.0 / 84.0 · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 84.0,
        "reverse_margin": 84.0
      },
      "new": "0112b568",
      "score": 84.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

### v16.0.4 [`004449e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00444/004449e8.md) FUN_004449e8

`initial_match_conflict` [`00446c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00446/00446c18.md)

呼出元 1件 [`00852660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852660.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00444984",
    "00444f48",
    "00446bb4",
    "00447178"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0044fc98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc98.md) FUN_0044fc98

`initial_match_conflict` [`00451ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451ec8.md)

呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0044fc50",
    "0044fcb8",
    "00451e80",
    "00451ee8"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 30.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 30.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0046820c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046820c.md) FUN_0046820c

`initial_match_conflict` [`0046a43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a43c.md)

呼出元 6件 [`0065d0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065d/0065d0cc.md) [`0065da30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065d/0065da30.md) [`0068c228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068c/0068c228.md) [`006d51a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d5/006d51a8.md) [`00863c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00863/00863c14.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046812c",
    "0046821c",
    "0046a35c",
    "0046a44c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00468214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468214.md) FUN_00468214

`initial_match_conflict` [`0046a444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a444.md)

呼出元 9件 [`0065d0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065d/0065d0cc.md) [`0065da30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065d/0065da30.md) [`00679c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00679/00679c00.md) [`0068c228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068c/0068c228.md) [`006d51a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d5/006d51a8.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046812c",
    "0046821c",
    "0046a35c",
    "0046a44c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0046ce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce74.md) FUN_0046ce74

`initial_match_conflict` [`0046f0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f0a4.md)

呼出元 1件 [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046ce5c",
    "0046ce7c",
    "0046f08c",
    "0046f0ac"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0046eae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eae8.md) FUN_0046eae8

`initial_match_conflict` [`00470d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d18.md)

呼出元 7件 [`006316f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316f4.md) [`0066ed50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066e/0066ed50.md) [`006ab79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ab/006ab79c.md) [`0082f0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082f0bc.md) [`008fe868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008fe/008fe868.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046ea9c",
    "0046eaf0",
    "00470ccc",
    "00470d20"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0046eb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb00.md) FUN_0046eb00

`initial_match_conflict` [`00470d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d30.md)

呼出元 3件 [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046eaf8",
    "0046eb08",
    "00470d28",
    "00470d38"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0046eb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb1c.md) FUN_0046eb1c

`initial_match_conflict` [`00470d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d4c.md)

呼出元 8件 [`00681208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00681/00681208.md) [`006acf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acf04.md) [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`008f1d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f1/008f1d3c.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046eb10",
    "0046eb34",
    "00470d40",
    "00470d64"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0046eb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb24.md) FUN_0046eb24

`initial_match_conflict` [`00470d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d54.md)

呼出元 8件 [`00681208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00681/00681208.md) [`006acf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acf04.md) [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`008f1d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f1/008f1d3c.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046eb10",
    "0046eb34",
    "00470d40",
    "00470d64"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0046eb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb2c.md) FUN_0046eb2c

`initial_match_conflict` [`00470d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470d5c.md)

呼出元 9件 [`00681208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00681/00681208.md) [`006acf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ac/006acf04.md) [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`008e8738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e8/008e8738.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0046eb10",
    "0046eb34",
    "00470d40",
    "00470d64"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00470494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470494.md) FUN_00470494

`initial_match_conflict` [`004726c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/004726c4.md)

呼出元 2件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`0091bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0091b/0091bee0.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00470450",
    "0047049c",
    "00472680",
    "004726cc"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`004704ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004704ac.md) FUN_004704ac

`initial_match_conflict` [`004726dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/004726dc.md)

呼出元 3件 [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0047049c",
    "004704c4",
    "004726cc",
    "004726f4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`004704b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004704b4.md) FUN_004704b4

`initial_match_conflict` [`004726e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/004726e4.md)

呼出元 3件 [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0047049c",
    "004704c4",
    "004726cc",
    "004726f4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`004704bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/004704bc.md) FUN_004704bc

`initial_match_conflict` [`004726ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/004726ec.md)

呼出元 8件 [`005ede7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ed/005ede7c.md) [`005ee9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ee/005ee9d0.md) [`005ef9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ef/005ef9ac.md) [`005fc7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fc/005fc7a0.md) [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0047049c",
    "004704c4",
    "004726cc",
    "004726f4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00472d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d70.md) FUN_00472d70

`initial_match_conflict` [`00474fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474fa0.md)

呼出元 1件 [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "004729e0",
    "00472d7c",
    "00474c10",
    "00474fac"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00472f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f1c.md) FUN_00472f1c

`initial_match_conflict` [`0047514c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047514c.md)

呼出元 4件 [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`00898bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00898/00898bf8.md) [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00472e68",
    "00472f2c",
    "00475098",
    "0047515c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0047a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a128.md) FUN_0047a128

`initial_match_conflict` [`0047c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c358.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0047a11c",
    "0047a138",
    "0047c34c",
    "0047c368"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 95.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 95.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0047bb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb30.md) FUN_0047bb30

`initial_match_conflict` [`0047dd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047dd60.md)

呼出元 3件 [`005bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab98.md) [`008557cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/008557cc.md) [`00878270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00878/00878270.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0047b87c",
    "0047bb3c",
    "0047daac",
    "0047dd6c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0047f114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f114.md) FUN_0047f114

`initial_match_conflict` [`00481344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481344.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0047f10c",
    "0047f124",
    "0048133c",
    "00481354"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0047f11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f11c.md) FUN_0047f11c

`initial_match_conflict` [`0048134c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/0048134c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0047f10c",
    "0047f124",
    "0048133c",
    "00481354"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0048d050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d050.md) FUN_0048d050

`initial_match_conflict` [`0048f280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f280.md)

呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0048cca8",
    "0048d058",
    "0048eed8",
    "0048f288"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00493ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ce8.md) FUN_00493ce8

`initial_match_conflict` [`00495f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f18.md)

呼出元 1件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00493c44",
    "00493cf0",
    "00495e74",
    "00495f20"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 95.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 95.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0049d468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d468.md) FUN_0049d468

`initial_match_conflict` [`0049f698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f698.md)

呼出元 1件 [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0049d3f8",
    "0049d470",
    "0049f628",
    "0049f6a0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`004cf828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf828.md) FUN_004cf828

`initial_match_conflict` [`004d1a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1a58.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "004cede8",
    "004cf834",
    "004d1018",
    "004d1a64"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`004cf85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf85c.md) FUN_004cf85c

`initial_match_conflict` [`004d1a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1a8c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "004cf834",
    "004cf864",
    "004d1a64",
    "004d1a94"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`004f6cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6cc4.md) FUN_004f6cc4

`initial_match_conflict` [`004f8ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8ef4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "004f6c80",
    "004f6ccc",
    "004f8eb0",
    "004f8efc"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0052f488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f488.md) FUN_0052f488

`initial_match_conflict` [`005316b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/005316b8.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0052f460",
    "0052f5d8",
    "00531690",
    "00531808"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0052f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f774.md) FUN_0052f774

`initial_match_conflict` [`005319a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/005319a4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0052f74c",
    "0052f8c4",
    "0053197c",
    "00531af4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0052fa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fa60.md) FUN_0052fa60

`initial_match_conflict` [`00531c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531c90.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0052fa38",
    "0052fbb0",
    "00531c68",
    "00531de0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0052fbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fbfc.md) FUN_0052fbfc

`initial_match_conflict` [`00531e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531e2c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0052fbb0",
    "0052fc0c",
    "00531de0",
    "00531e3c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0052fc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc04.md) FUN_0052fc04

`initial_match_conflict` [`00531e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531e34.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0052fbb0",
    "0052fc0c",
    "00531de0",
    "00531e3c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0052fc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc74.md) FUN_0052fc74

`initial_match_conflict` [`00531ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531ea4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0052fc0c",
    "0052fc90",
    "00531e3c",
    "00531ec0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00530464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530464.md) FUN_00530464

`initial_match_conflict` [`00532694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532694.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005303d4",
    "00530490",
    "00532604",
    "005326c0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 96.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 96.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0053063c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053063c.md) FUN_0053063c

`initial_match_conflict` [`0053286c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053286c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005305d4",
    "00530658",
    "00532804",
    "00532888"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005309c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005309c4.md) FUN_005309c4

`initial_match_conflict` [`00532bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532bf4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00530980",
    "005309d4",
    "00532bb0",
    "00532c04"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 95.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 95.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005309cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005309cc.md) FUN_005309cc

`initial_match_conflict` [`00532bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532bfc.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00530980",
    "005309d4",
    "00532bb0",
    "00532c04"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 95.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 95.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00530b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b34.md) FUN_00530b34

`initial_match_conflict` [`00532d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d64.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00530b14",
    "00530b3c",
    "00532d44",
    "00532d6c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 99.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 99.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00531214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531214.md) FUN_00531214

`initial_match_conflict` [`00533444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533444.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00531194",
    "0053121c",
    "005333c4",
    "0053344c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0053146c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053146c.md) FUN_0053146c

`initial_match_conflict` [`0053369c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053369c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0053142c",
    "0053147c",
    "0053365c",
    "005336ac"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00531674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531674.md) FUN_00531674

`initial_match_conflict` [`005338a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005338a4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00531574",
    "00531684",
    "005337a4",
    "005338b4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0053187c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053187c.md) FUN_0053187c

`initial_match_conflict` [`00533aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533aac.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0053177c",
    "005318c4",
    "005339ac",
    "00533af4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00531a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a7c.md) FUN_00531a7c

`initial_match_conflict` [`00533cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533cac.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00531a44",
    "00531b8c",
    "00533c74",
    "00533dbc"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00531c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c4c.md) FUN_00531c4c

`initial_match_conflict` [`00533e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e7c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00531c14",
    "00531c64",
    "00533e44",
    "00533e94"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00531f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f64.md) FUN_00531f64

`initial_match_conflict` [`00534194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534194.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00531ef4",
    "0053201c",
    "00534124",
    "0053424c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005320cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320cc.md) FUN_005320cc

`initial_match_conflict` [`005342fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005342fc.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005320a4",
    "005320d4",
    "005342d4",
    "00534304"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 99.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 99.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005323d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005323d4.md) FUN_005323d4

`initial_match_conflict` [`00534604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534604.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005321cc",
    "005323e4",
    "005343fc",
    "00534614"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.2047,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.2047,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005328b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005328b8.md) FUN_005328b8

`initial_match_conflict` [`00534ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534ae8.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00532874",
    "005328c8",
    "00534aa4",
    "00534af8"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00532df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532df8.md) FUN_00532df8

`initial_match_conflict` [`00535028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535028.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00532dc0",
    "00532e00",
    "00534ff0",
    "00535030"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 99.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 99.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00532e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532e9c.md) FUN_00532e9c

`initial_match_conflict` [`005350cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005350cc.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00532e00",
    "00532ea4",
    "00535030",
    "005350d4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005330e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330e8.md) FUN_005330e8

`initial_match_conflict` [`00535318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535318.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005330a8",
    "005330f0",
    "005352d8",
    "00535320"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 99.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 99.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00533eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533eb0.md) FUN_00533eb0

`initial_match_conflict` [`005360e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/005360e0.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00533e84",
    "00533eb8",
    "005360b4",
    "005360e8"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 99.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 99.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00534140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534140.md) FUN_00534140

`initial_match_conflict` [`00536370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536370.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00534008",
    "0053415c",
    "00536238",
    "0053638c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005342f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005342f0.md) FUN_005342f0

`initial_match_conflict` [`00536520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536520.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005342ec",
    "00534328",
    "0053651c",
    "00536558"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.9091,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.9091,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0053432c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/0053432c.md) FUN_0053432c

`initial_match_conflict` [`0053655c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/0053655c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00534328",
    "0053433c",
    "00536558",
    "0053656c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00534360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534360.md) FUN_00534360

`initial_match_conflict` [`00536590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536590.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0053433c",
    "0053436c",
    "0053656c",
    "0053659c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00534408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534408.md) FUN_00534408

`initial_match_conflict` [`00536638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536638.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005343ac",
    "00534410",
    "005365dc",
    "00536640"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00534534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534534.md) FUN_00534534

`initial_match_conflict` [`00536764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536764.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00534410",
    "0053453c",
    "00536640",
    "0053676c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005349d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349d4.md) FUN_005349d4

`initial_match_conflict` [`00536c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536c04.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005349a4",
    "005349e4",
    "00536bd4",
    "00536c14"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00534ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534ca4.md) FUN_00534ca4

`initial_match_conflict` [`00536ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00536/00536ed4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0052e6a4",
    "00572fd8",
    "005308d4",
    "00575208"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1346,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": false,
  "local_unique_shape": false,
  "margin": 30.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 30.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": true,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005366c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005366c4.md) FUN_005366c4

`initial_match_conflict` [`005388f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005388f4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005366bc",
    "005366f4",
    "005388ec",
    "00538924"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00536c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c44.md) FUN_00536c44

`initial_match_conflict` [`00538e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538e74.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00536c1c",
    "00536c4c",
    "00538e4c",
    "00538e7c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005378c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/005378c0.md) FUN_005378c0

`initial_match_conflict` [`00539af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00539/00539af0.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005377c8",
    "005378c8",
    "005399f8",
    "00539af8"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.75,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.75,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0053a188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a188.md) FUN_0053a188

`initial_match_conflict` [`0053c3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c3b8.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00539fc0",
    "0053a190",
    "0053c1f0",
    "0053c3c0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0055ca24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca24.md) FUN_0055ca24

`initial_match_conflict` [`0055ec54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec54.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0055ca20",
    "0055ca40",
    "0055ec50",
    "0055ec70"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 91.8333,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 91.8333,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0055ca2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca2c.md) FUN_0055ca2c

`initial_match_conflict` [`0055ec5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec5c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0055ca20",
    "0055ca40",
    "0055ec50",
    "0055ec70"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 91.8333,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 91.8333,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0055ca38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca38.md) FUN_0055ca38

`initial_match_conflict` [`0055ec68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec68.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0055ca20",
    "0055ca40",
    "0055ec50",
    "0055ec70"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00560f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560f74.md) FUN_00560f74

`initial_match_conflict` [`005631a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/005631a4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00560e78",
    "00560f7c",
    "005630a8",
    "005631ac"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.5789,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.5789,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00560fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560fd4.md) FUN_00560fd4

`initial_match_conflict` [`00563204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563204.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00560fd0",
    "00560fe4",
    "00563200",
    "00563214"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0056c2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c2ac.md) FUN_0056c2ac

`initial_match_conflict` [`0056e4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e4dc.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0056c064",
    "0056c2b4",
    "0056e294",
    "0056e4e4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0056c360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c360.md) FUN_0056c360

`initial_match_conflict` [`0056e590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e590.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0056c350",
    "0056c370",
    "0056e580",
    "0056e5a0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0056c484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c484.md) FUN_0056c484

`initial_match_conflict` [`0056e6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0056e/0056e6b4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0056c40c",
    "0056c4b0",
    "0056e63c",
    "0056e6e0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.1111,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.1111,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00576bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576bbc.md) FUN_00576bbc

`initial_match_conflict` [`00578dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578dec.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00576a70",
    "00576bc4",
    "00578ca0",
    "00578df4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.1111,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.1111,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00576bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576bc4.md) FUN_00576bc4

`initial_match_conflict` [`00578df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578df4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00574450",
    "0057b888",
    "00576680",
    "0057dab8"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 124,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": false,
  "local_unique_shape": false,
  "margin": 95.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 95.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": true,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057d078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d078.md) FUN_0057d078

`initial_match_conflict` [`0057f2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f2a8.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057cfe8",
    "0057d080",
    "0057f218",
    "0057f2b0"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.3846,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.3846,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057d0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d0b8.md) FUN_0057d0b8

`initial_match_conflict` [`0057f2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f2e8.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057d080",
    "0057d0d0",
    "0057f2b0",
    "0057f300"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057d124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d124.md) FUN_0057d124

`initial_match_conflict` [`0057f354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f354.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057d0d0",
    "0057d13c",
    "0057f300",
    "0057f36c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057d494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d494.md) FUN_0057d494

`initial_match_conflict` [`0057f6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f6c4.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057d228",
    "0057d49c",
    "0057f458",
    "0057f6cc"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 98.1111,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 98.1111,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057d634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d634.md) FUN_0057d634

`initial_match_conflict` [`0057f864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f864.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057d5a4",
    "0057d63c",
    "0057f7d4",
    "0057f86c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057d6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d6b8.md) FUN_0057d6b8

`initial_match_conflict` [`0057f8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f8e8.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057d63c",
    "0057d78c",
    "0057f86c",
    "0057f9bc"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 4,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057e844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e844.md) FUN_0057e844

`initial_match_conflict` [`00580a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580a74.md)

呼出元 1件 [`00550f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f94.md) · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057e788",
    "0057e84c",
    "005809b8",
    "00580a7c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057fbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fbbc.md) FUN_0057fbbc

`initial_match_conflict` [`00581dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/00581dec.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057f99c",
    "0057fbdc",
    "00581bcc",
    "00581e0c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.6667,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.6667,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0057fe6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe6c.md) FUN_0057fe6c

`initial_match_conflict` [`0058209c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/0058209c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "0057fbdc",
    "0057fe74",
    "00581e0c",
    "005820a4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`0058229c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058229c.md) FUN_0058229c

`initial_match_conflict` [`005844cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/005844cc.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "00582240",
    "005822a4",
    "00584470",
    "005844d4"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 3,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 97.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 97.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005822d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822d4.md) FUN_005822d4

`initial_match_conflict` [`00584504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584504.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005822a4",
    "005822dc",
    "005844d4",
    "0058450c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 1,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 99.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 99.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`005836fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836fc.md) FUN_005836fc

`initial_match_conflict` [`0058592c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058592c.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005836f4",
    "0058370c",
    "00585924",
    "0058593c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 15.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 15.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

### v16.0.4 [`00583704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583704.md) FUN_00583704

`initial_match_conflict` [`00585934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585934.md)

呼出元 0件  · 呼出先 0件 


~~~json
{
  "anchor_audit": {
    "independent_anchor": false,
    "origin": "initial_estimate",
    "structure_states": [
      "available",
      "available"
    ]
  },
  "audit_reason": "ambiguous_short_function",
  "bounds": [
    "005836f4",
    "0058370c",
    "00585924",
    "0058593c"
  ],
  "call_examples": [],
  "code_sketch": 1.0,
  "data_examples": [],
  "delta": true,
  "exported_bytes": false,
  "initial_reason": "",
  "interval_count": 2,
  "leaf_bytes": true,
  "local_unique_leaf_bytes": true,
  "local_unique_shape": true,
  "margin": 95.0,
  "matched_data": 0,
  "matched_edges": 0,
  "order": true,
  "pseudocode_state": "normalized_equal",
  "rare_strings": 0,
  "reciprocal_best": true,
  "relaxed": true,
  "reverse_margin": 95.0,
  "shape": true,
  "size_ratio": 1.0,
  "string_examples": [],
  "tail_call_examples": [],
  "unique_leaf": false,
  "unique_neighborhood": false,
  "unique_shape": false
}
~~~

