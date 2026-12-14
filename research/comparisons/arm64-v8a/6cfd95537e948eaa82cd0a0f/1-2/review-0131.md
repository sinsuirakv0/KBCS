# v16.0.4 → v16.1.0 · 追加調査 (131)

[一覧の目次](README.md)

<a id="review-928b6edb07fa5885d28ddd579b7b0867"></a>

### v16.1.0 [`00ae5214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae5/00ae5214.md) FUN_00ae5214

`competing_candidates` 

呼出元 1件 [`00adb560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00adb/00adb560.md) · 呼出先 1件 [`009e5424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e5/009e5424.md)

- 1. [`00ae1eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae1/00ae1eec.md) · スコア 58.4 · 採用条件未達 · 順位差 0.0 / 0.0 · instruction_coverage, insufficient_independent_call_anchors
- 2. [`00ae24c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae2/00ae24c4.md) · スコア 58.4 · 採用条件未達 · 順位差 0.0 / 0.0 · instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.64,
          0.64
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00ae1eec",
      "score": 58.4
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.64,
          0.64
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00ae24c4",
      "score": 58.4
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-6ce581718441b1546a622cba0d1f77d5"></a>

### v16.1.0 [`00ae5278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae5/00ae5278.md) FUN_00ae5278

`competing_candidates` 

呼出元 2件 [`0094c294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0094c/0094c294.md) [`00adb560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00adb/00adb560.md) · 呼出先 20件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`006681b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00668/006681b0.md) [`008baa8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa8c.md)

- 1. [`00ae1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae1/00ae1f50.md) · スコア 57.636746 · 採用条件未達 · 順位差 51.029663 / 51.029663 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 2. [`00aedc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc74.md) · スコア 6.607083 · 採用条件未達 · 順位差 -33.570066 / -51.029663 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 3. [`00ad1008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad1008.md) · スコア 5.33995 · 採用条件未達 · 順位差 -29.439574999999998 / -52.296796 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) · スコア 4.076726 · 採用条件未達 · 順位差 -42.955591999999996 / -53.56002 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 5. [`00873d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/00873d7c.md) · スコア 3.741935 · 採用条件未達 · 順位差 0.7857599999999998 / -53.894811000000004 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 6. [`00579e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579e3c.md) · スコア 3.290323 · 採用条件未達 · 順位差 -1.229362 / -54.346423 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 7. [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) · スコア 3.290323 · 採用条件未達 · 順位差 0.8287849999999999 / -54.346423 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 8. [`0066d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066d508.md) · スコア 3.290323 · 採用条件未達 · 順位差 1.2903229999999999 / -54.346423 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6903225806451613,
          0.6903225806451613
        ],
        "cfg_coverage": [
          0.5108695652173914,
          0.6714285714285714
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position"
        ],
        "margin": 51.029663,
        "reverse_margin": 51.029663
      },
      "new": "00ae1f50",
      "score": 57.636746
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.01011804384485666,
          0.01935483870967742
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position"
        ],
        "margin": -33.570066,
        "reverse_margin": -51.029663
      },
      "new": "00aedc74",
      "score": 6.607083
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.022332506203473945,
          0.02903225806451613
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -29.439574999999998,
        "reverse_margin": -52.296796
      },
      "new": "00ad1008",
      "score": 5.33995
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-b49ca3d70b3bc95715d843d42a3fc7be"></a>

### v16.1.0 [`00ae57ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae5/00ae57ec.md) FUN_00ae57ec

`competing_candidates` 

呼出元 1件 [`00adb560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00adb/00adb560.md) · 呼出先 1件 [`009e5424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e5/009e5424.md)

- 1. [`00ae1eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae1/00ae1eec.md) · スコア 58.4 · 採用条件未達 · 順位差 0.0 / 0.0 · instruction_coverage, insufficient_independent_call_anchors
- 2. [`00ae24c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae2/00ae24c4.md) · スコア 58.4 · 採用条件未達 · 順位差 0.0 / 0.0 · instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.64,
          0.64
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00ae1eec",
      "score": 58.4
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.64,
          0.64
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00ae24c4",
      "score": 58.4
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-ce681fe997ce53b42ea8007567c73f51"></a>

### v16.1.0 [`00ae58c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae5/00ae58c8.md) FUN_00ae58c8

`competing_candidates` 

呼出元 1件 [`0085d450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085d/0085d450.md) · 呼出先 110件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0046a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a090.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046a4bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4bc.md)

- 1. [`00ae25a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae2/00ae25a0.md) · スコア 52.235716 · 採用条件未達 · 順位差 41.968005999999995 / 41.99830299999999 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 2. [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · スコア 10.237413 · 採用条件未達 · 順位差 -38.709467000000004 / -41.99830299999999 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 3. [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) · スコア 8.699646 · 採用条件未達 · 順位差 -27.264339999999997 / -43.536069999999995 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 4. [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · スコア 8.130548 · 採用条件未達 · 順位差 -16.077728 / -44.105168 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 5. [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) · スコア 6.254569 · 採用条件未達 · 順位差 -50.373064 / -45.98114699999999 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 6. [`00a94030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a94/00a94030.md) · スコア 6.150131 · 採用条件未達 · 順位差 -66.849869 / -46.085584999999995 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 7. [`00965340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00965/00965340.md) · スコア 6.097676 · 採用条件未達 · 順位差 -32.101154 / -46.13804 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 8. [`0099cdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0099c/0099cdd8.md) · スコア 4.79103 · 採用条件未達 · 順位差 -30.607449000000003 / -47.444686 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5941035683202786,
          0.5941035683202786
        ],
        "cfg_coverage": [
          0.2307171853856563,
          0.2294751009421265
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position"
        ],
        "margin": 41.968005999999995,
        "reverse_margin": 41.99830299999999
      },
      "new": "00ae25a0",
      "score": 52.235716
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0038513265680401028,
          0.00685378590078329
        ],
        "cfg_coverage": [
          0.00031665611146295124,
          0.0006729475100942127
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position"
        ],
        "margin": -38.709467000000004,
        "reverse_margin": -41.99830299999999
      },
      "new": "007e01e4",
      "score": 10.237413
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.02141191435234259,
          0.010987815491731941
        ],
        "cfg_coverage": [
          0.0020891364902506965,
          0.002018842530282638
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position"
        ],
        "margin": -27.264339999999997,
        "reverse_margin": -43.536069999999995
      },
      "new": "009983a4",
      "score": 8.699646
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-3a57560573c5cb6df45954ec60c48605"></a>

### v16.1.0 [`00aeed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aee/00aeed60.md) FUN_00aeed60

`competing_candidates` 

呼出元 2件 [`00ae58c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae5/00ae58c8.md) [`00af5390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af5/00af5390.md) · 呼出先 21件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a090.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046a4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4f4.md)

- 1. [`00aeba38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aeb/00aeba38.md) · スコア 26.512821 · 採用条件未達 · 順位差 23.149185 / 23.769963999999998 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`0080ed30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080ed30.md) · スコア 2.742857 · 採用条件未達 · 順位差 -1.5648350000000004 / -23.769963999999998 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`0080f4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f4e8.md) · スコア 2.742857 · 採用条件未達 · 順位差 -1.5648350000000004 / -23.769963999999998 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`00b0db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0d/00b0db30.md) · スコア 2.742857 · 採用条件未達 · 順位差 -1.5648350000000004 / -23.769963999999998 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`008c597c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c5/008c597c.md) · スコア 2.4 · 採用条件未達 · 順位差 -33.837762 / -24.112821 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 6. [`00af0dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0dec.md) · スコア 2.228571 · 採用条件未達 · 順位差 -1.450573 / -24.28425 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 7. [`006b581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b5/006b581c.md) · スコア 2.068182 · 採用条件未達 · 順位差 -32.32478 / -24.444639 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 8. [`008f7acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f7/008f7acc.md) · スコア 1.371429 · 採用条件未達 · 順位差 -14.71948 / -25.141392 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.4,
          0.4
        ],
        "cfg_coverage": [
          0.02564102564102564,
          0.028169014084507043
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 23.149185,
        "reverse_margin": 23.769963999999998
      },
      "new": "00aeba38",
      "score": 26.512821
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.12213740458015267,
          0.045714285714285714
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": -1.5648350000000004,
        "reverse_margin": -23.769963999999998
      },
      "new": "0080ed30",
      "score": 2.742857
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.12213740458015267,
          0.045714285714285714
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": -1.5648350000000004,
        "reverse_margin": -23.769963999999998
      },
      "new": "0080f4e8",
      "score": 2.742857
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-6f5de7392453f27feeced8757c918602"></a>

### v16.1.0 [`00aef5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aef/00aef5d0.md) FUN_00aef5d0

`competing_candidates` 

呼出元 2件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) · 呼出先 18件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00664838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664838.md) [`006648dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/006648dc.md)

- 1. [`00aec2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aec/00aec2a8.md) · スコア 51.521942 · 採用条件未達 · 順位差 45.912800000000004 / 47.243853 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`007f6368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f6/007f6368.md) · スコア 4.278089 · 採用条件未達 · 順位差 -27.150215000000003 / -47.243853 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`006691f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00669/006691f0.md) · スコア 3.145038 · 採用条件未達 · 順位差 -4.366412 / -48.376904 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`006a52e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a5/006a52e0.md) · スコア 2.705882 · 採用条件未達 · 順位差 -2.3342229999999997 / -48.81606 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00938e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00938/00938e28.md) · スコア 2.504202 · 採用条件未達 · 順位差 -2.491773 / -49.01774 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 6. [`0093bc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md) · スコア 2.504202 · 採用条件未達 · 順位差 -10.691064 / -49.01774 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 7. [`00ae0500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae0/00ae0500.md) · スコア 2.348837 · 採用条件未達 · 順位差 -40.336347999999994 / -49.173105 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 8. [`004a6c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6c0c.md) · スコア 1.714286 · 採用条件未達 · 順位差 -4.4732140000000005 / -49.807656 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.7327731092436974,
          0.7327731092436974
        ],
        "cfg_coverage": [
          0.2898550724637681,
          0.2777777777777778
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 45.912800000000004,
        "reverse_margin": 47.243853
      },
      "new": "00aec2a8",
      "score": 51.521942
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.07003891050583658,
          0.030252100840336135
        ],
        "cfg_coverage": [
          0.04854368932038835,
          0.023148148148148147
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -27.150215000000003,
        "reverse_margin": -47.243853
      },
      "new": "007f6368",
      "score": 4.278089
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.019083969465648856,
          0.04201680672268908
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": -4.366412,
        "reverse_margin": -48.376904
      },
      "new": "006691f0",
      "score": 3.145038
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-e98ccf2c3b4138f15a720306f0658dca"></a>

### v16.1.0 [`00af0b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0b8c.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aed864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed864.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aed8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed8b0.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aed89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed89c.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aed868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed868.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aed864",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aed8b0",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aed89c",
      "score": 1.1846
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-a497a9a65c7aec9f7c92ba62012efaca"></a>

### v16.1.0 [`00af0b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0b90.md) FUN_00af0b90

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`0070e5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e5a4.md) · スコア 75.384615 · 採用条件未達 · 順位差 75.384615 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`008d9890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d9890.md) · スコア 75.384615 · 採用条件未達 · 順位差 75.384615 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`00aed868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed868.md) · スコア 66.153846 · 採用条件未達 · 順位差 41.538461 / -9.230768999999995 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 4. [`006d9eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d9/006d9eac.md) · スコア 50.769231 · 採用条件未達 · 順位差 50.769231 / -24.615384 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00aed89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed89c.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -75.384615 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.9230769230769231,
          0.9230769230769231
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 75.384615,
        "reverse_margin": 0.0
      },
      "new": "0070e5a4",
      "score": 75.384615
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.9230769230769231,
          0.9230769230769231
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 75.384615,
        "reverse_margin": 0.0
      },
      "new": "008d9890",
      "score": 75.384615
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.7692307692307693,
          0.7692307692307693
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 41.538461,
        "reverse_margin": -9.230768999999995
      },
      "new": "00aed868",
      "score": 66.153846
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-6a653df688aecf78ccc9e4be344a772d"></a>

### v16.1.0 [`00af0bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0bc4.md) FUN_00af0bc4

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`006d9ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d9/006d9ee0.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`0070e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e5d8.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 3. [`008d98c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d9/008d98c4.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`00aed868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed868.md) · スコア 24.615385 · 採用条件未達 · 順位差 -41.538461 / -55.384615 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`00aed89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed89c.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -80.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "006d9ee0",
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
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "0070e5d8",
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
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "008d98c4",
      "score": 80.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-88f41d560f9343458e27efe9fe4ffbe6"></a>

### v16.1.0 [`00af0bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0bd8.md) FUN_00af0bd8

`competing_candidates` 

呼出元 1件 [`00ad4a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4a54.md) · 呼出先 0件 

- 1. [`00aed8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed8b0.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aed864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed864.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aed8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed8b4.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aed89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed89c.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aedbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedbf8.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aed868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed868.md) · スコア 0.3077 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aed8b0",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aed864",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aed8b4",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-768d85742fac89b29a55615fdbe78414"></a>

### v16.1.0 [`00af0bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0bdc.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00ad4a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4a54.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aed8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed8b4.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9808 / 78.9808 · 
- 2. [`00aed8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed8b0.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aedc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc14.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aed89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed89c.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aed868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed868.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aedbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedbf8.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9808,
        "reverse_margin": 78.9808
      },
      "new": "00aed8b4",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aed8b0",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedc14",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-ccb6253145b5da126cc877f8af8f3830"></a>

### v16.1.0 [`00af0be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0be0.md) FUN_00af0be0

`competing_candidates` 

呼出元 0件  · 呼出先 10件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`005c2b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c2/005c2b1c.md)

- 1. [`00aed8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed8b8.md) · スコア 37.725464 · 採用条件未達 · 順位差 34.552387 / 34.840849000000006 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`008047f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00804/008047f4.md) · スコア 2.884615 · 採用条件未達 · 順位差 -14.056560999999999 / -34.840849000000006 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`00a61598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a61/00a61598.md) · スコア 2.884615 · 採用条件未達 · 順位差 -38.479021 / -34.840849000000006 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`0072b6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b6b8.md) · スコア 2.596154 · 採用条件未達 · 順位差 -33.775275 / -35.129310000000004 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`00aeb668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aeb/00aeb668.md) · スコア 2.596154 · 採用条件未達 · 順位差 2.596154 / -35.129310000000004 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 6. [`0077b3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0077b/0077b3a8.md) · スコア 2.019231 · 採用条件未達 · 順位差 -9.695055 / -35.706233000000005 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 7. [`008ca174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ca/008ca174.md) · スコア 1.066667 · 採用条件未達 · 順位差 -32.904157999999995 / -36.658797 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 8. [`006162e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md) · スコア 0.288462 · 採用条件未達 · 順位差 0.288462 / -37.437002 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6057692307692307,
          0.6057692307692307
        ],
        "cfg_coverage": [
          0.07272727272727272,
          0.06896551724137931
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 34.552387,
        "reverse_margin": 34.840849000000006
      },
      "new": "00aed8b8",
      "score": 37.725464
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.058823529411764705,
          0.04807692307692308
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -14.056560999999999,
        "reverse_margin": -34.840849000000006
      },
      "new": "008047f4",
      "score": 2.884615
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.09523809523809523,
          0.04807692307692308
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -38.479021,
        "reverse_margin": -34.840849000000006
      },
      "new": "00a61598",
      "score": 2.884615
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-d59d5402d1e0dda6a00d27fabe2a052e"></a>

### v16.1.0 [`00af0f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f20.md) FUN_00af0f20

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aedbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedbf8.md) · スコア 54.285714 · 採用条件未達 · 順位差 54.285714 / 29.670329 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 2. [`00aedc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc24.md) · スコア 24.615385 · 採用条件未達 · 順位差 -50.76922999999999 / -29.670329 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 54.285714,
        "reverse_margin": 29.670329
      },
      "new": "00aedbf8",
      "score": 54.285714
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.07692307692307693,
          0.14285714285714285
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -50.76922999999999,
        "reverse_margin": -29.670329
      },
      "new": "00aedc24",
      "score": 24.615385
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-ac4a769b2a4f9b249fd883b5aabf08f5"></a>

### v16.1.0 [`00af0f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f3c.md) FUN_00af0f3c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aedc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc14.md) · スコア 79.0 · 採用条件未達 · 順位差 76.6 / 76.6 · 
- 2. [`00aedc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc58.md) · スコア 2.4 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aedbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedbf8.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aed8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aed8b4.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aedc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc20.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aedc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc24.md) · スコア 0.9231 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 76.6,
        "reverse_margin": 76.6
      },
      "new": "00aedc14",
      "score": 79.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedc58",
      "score": 2.4
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedbf8",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-6d0b9092d01edbefb26417a18234b729"></a>

### v16.1.0 [`00af0f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f48.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aedc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc20.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9808 / 78.9808 · 
- 2. [`00aedc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc6c.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aedc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc14.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aedc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc58.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aedc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc24.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aedbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedbf8.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9808,
        "reverse_margin": 78.9808
      },
      "new": "00aedc20",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedc6c",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedc14",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-729b74b3022fb012c4048760efb93d86"></a>

### v16.1.0 [`00af0f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f4c.md) FUN_00af0f4c

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`0070e680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e680.md) · スコア 55.384615 · 採用条件未達 · 順位差 55.384615 / 32.307691999999996 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`00aedc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc24.md) · スコア 23.076923 · 採用条件未達 · 順位差 -52.307691999999996 / -32.307691999999996 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`00aedbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedbf8.md) · スコア 0.0 · 採用条件未達 · 順位差 -54.285714 / -55.384615 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`00aedc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc58.md) · スコア 0.0 · 採用条件未達 · 順位差 -80.0 / -55.384615 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.9230769230769231,
          0.9230769230769231
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 55.384615,
        "reverse_margin": 32.307691999999996
      },
      "new": "0070e680",
      "score": 55.384615
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.38461538461538464,
          0.38461538461538464
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -52.307691999999996,
        "reverse_margin": -32.307691999999996
      },
      "new": "00aedc24",
      "score": 23.076923
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -54.285714,
        "reverse_margin": -55.384615
      },
      "new": "00aedbf8",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-ddbed491a0042f2b392eda81e11997b3"></a>

### v16.1.0 [`00af0f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f80.md) FUN_00af0f80

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`0070e6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e6b4.md) · スコア 80.0 · 採用条件未達 · 順位差 24.0 / 24.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`00aedc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc58.md) · スコア 56.0 · 採用条件未達 · 順位差 -24.0 / -24.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 3. [`00aedc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc24.md) · スコア 24.615385 · 採用条件未達 · 順位差 -50.76922999999999 / -55.384615 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 24.0,
        "reverse_margin": 24.0
      },
      "new": "0070e6b4",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": -24.0,
        "reverse_margin": -24.0
      },
      "new": "00aedc58",
      "score": 56.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.07692307692307693,
          0.2
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -50.76922999999999,
        "reverse_margin": -55.384615
      },
      "new": "00aedc24",
      "score": 24.615385
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-fba1c6266c6b3fb2ecccdabd922f71e0"></a>

### v16.1.0 [`00af0f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f94.md) FUN_00af0f94

`competing_candidates` 

呼出元 1件 [`00ad4d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4d20.md) · 呼出先 0件 

- 1. [`00aedc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc6c.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aedc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc20.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aedc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc70.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aedc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc58.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aee654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee654.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aedc6c",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedc20",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedc70",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-cc6896696b0ef9188458292d40bfcc23"></a>

### v16.1.0 [`00af0f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f98.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00ad4d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4d20.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aedc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc70.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9933 / 78.9933 · 
- 2. [`00aedc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc6c.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee670.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aedc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc58.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aedc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc24.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aee654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee654.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9933,
        "reverse_margin": 78.9933
      },
      "new": "00aedc70",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aedc6c",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee670",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-0fe3283cfc2913b45b3dafc098652057"></a>

### v16.1.0 [`00af0f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af0/00af0f9c.md) FUN_00af0f9c

`competing_candidates` 

呼出元 0件  · 呼出先 29件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

- 1. [`00aedc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc74.md) · スコア 40.177149 · 採用条件未達 · 順位差 33.570066 / 33.570066 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 2. [`00ae1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae1/00ae1f50.md) · スコア 6.607083 · 採用条件未達 · 順位差 -51.029663 / -33.570066 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 3. [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) · スコア 4.358744 · 採用条件未達 · 順位差 -35.021387 / -35.818405 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`00ad1008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad1008.md) · スコア 4.10118 · 採用条件未達 · 順位差 -30.678345 / -36.075969 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) · スコア 4.076726 · 採用条件未達 · 順位差 -42.955591999999996 / -36.100423 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position
- 6. [`008c710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c7/008c710c.md) · スコア 2.432173 · 採用条件未達 · 順位差 -29.496625 / -37.744976 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 7. [`0066fc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066f/0066fc38.md) · スコア 2.404722 · 採用条件未達 · 順位差 -63.217727000000004 / -37.772427 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 8. [`006718ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00671/006718ac.md) · スコア 2.0 · 採用条件未達 · 順位差 -1.461039 / -38.177149 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5177065767284992,
          0.5177065767284992
        ],
        "cfg_coverage": [
          0.1557377049180328,
          0.16521739130434782
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position"
        ],
        "margin": 33.570066,
        "reverse_margin": 33.570066
      },
      "new": "00aedc74",
      "score": 40.177149
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.01935483870967742,
          0.01011804384485666
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position"
        ],
        "margin": -51.029663,
        "reverse_margin": -33.570066
      },
      "new": "00ae1f50",
      "score": 6.607083
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.005979073243647235,
          0.006745362563237774
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 1,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -35.021387,
        "reverse_margin": -35.818405
      },
      "new": "0061344c",
      "score": 4.358744
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-8d5361d508a6bf08a7b6c178370521ab"></a>

### v16.1.0 [`00af197c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af197c.md) FUN_00af197c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00932c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00932/00932c2c.md) · スコア 80.0 · 採用条件未達 · 順位差 25.714286 / 55.384615 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`00aee680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee680.md) · スコア 24.615385 · 採用条件未達 · 順位差 -50.76922999999999 / -55.384615 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`00aee654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee654.md) · スコア 0.0 · 採用条件未達 · 順位差 -51.428571 / -80.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 25.714286,
        "reverse_margin": 55.384615
      },
      "new": "00932c2c",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.07692307692307693,
          0.14285714285714285
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -50.76922999999999,
        "reverse_margin": -55.384615
      },
      "new": "00aee680",
      "score": 24.615385
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -51.428571,
        "reverse_margin": -80.0
      },
      "new": "00aee654",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-0e6419c68f365fd9985b501c0c09091c"></a>

### v16.1.0 [`00af1998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1998.md) FUN_00af1998

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aee670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee670.md) · スコア 79.0 · 採用条件未達 · 順位差 76.6 / 76.6 · 
- 2. [`00aee6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6b4.md) · スコア 2.4 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee654.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aedc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc70.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aee67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee67c.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aee680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee680.md) · スコア 0.9231 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 76.6,
        "reverse_margin": 76.6
      },
      "new": "00aee670",
      "score": 79.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee6b4",
      "score": 2.4
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee654",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-6b233732f29df3dfcb6f472ada885260"></a>

### v16.1.0 [`00af19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af19a4.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aee67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee67c.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9933 / 78.9933 · 
- 2. [`00aee6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6c8.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee670.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aee6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6b4.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aee680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee680.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aee654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee654.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9933,
        "reverse_margin": 78.9933
      },
      "new": "00aee67c",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee6c8",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee670",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-34314216f7342848e5424d67ebd03e56"></a>

### v16.1.0 [`00af19a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af19a8.md) FUN_00af19a8

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`00aee654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee654.md) · スコア 4.615385 · 採用条件未達 · 順位差 -46.813186 / 4.615385 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00aee680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee680.md) · スコア 0.0 · 採用条件未達 · 順位差 -75.384615 / -4.615385 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`00aee6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6b4.md) · スコア 0.0 · 採用条件未達 · 順位差 -80.0 / -4.615385 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.14285714285714285,
          0.07692307692307693
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -46.813186,
        "reverse_margin": 4.615385
      },
      "new": "00aee654",
      "score": 4.615385
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -75.384615,
        "reverse_margin": -4.615385
      },
      "new": "00aee680",
      "score": 0.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -80.0,
        "reverse_margin": -4.615385
      },
      "new": "00aee6b4",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-de176217ef6555b7105ff9e0b388411e"></a>

### v16.1.0 [`00af19dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af19dc.md) FUN_00af19dc

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aee6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6b4.md) · スコア 56.0 · 採用条件未達 · 順位差 -24.0 / 31.384615 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 2. [`00aee680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee680.md) · スコア 24.615385 · 採用条件未達 · 順位差 -50.76922999999999 / -31.384615 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": -24.0,
        "reverse_margin": 31.384615
      },
      "new": "00aee6b4",
      "score": 56.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.07692307692307693,
          0.2
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -50.76922999999999,
        "reverse_margin": -31.384615
      },
      "new": "00aee680",
      "score": 24.615385
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-755bcad45cb6e1e5f9bd3df013331714"></a>

### v16.1.0 [`00af19f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af19f0.md) FUN_00af19f0

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 0件 

- 1. [`00aee6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6c8.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aee67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee67c.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6cc.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aee6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6b4.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aee8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8d0.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aee6c8",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee67c",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee6cc",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-ac42ea6d65259cea57b17df364560d24"></a>

### v16.1.0 [`00af19f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af19f4.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aee6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6cc.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aee6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6c8.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8ec.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aee6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6b4.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aee680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee680.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aee8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8d0.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aee6cc",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee6c8",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee8ec",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-f7ba29ebe1e4fa6cc3b1220020e22163"></a>

### v16.1.0 [`00af19f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af19f8.md) FUN_00af19f8

`competing_candidates` 

呼出元 0件  · 呼出先 11件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0068ea60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068e/0068ea60.md) [`006d44dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d4/006d44dc.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

- 1. [`00aee6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6d0.md) · スコア 38.956214 · 採用条件未達 · 順位差 24.213567000000005 / 26.329058000000003 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`005b9250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md) · スコア 12.627156 · 採用条件未達 · 順位差 12.627156 / -26.329058000000003 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`006d9efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d9/006d9efc.md) · スコア 12.627156 · 採用条件未達 · 順位差 -5.600692000000002 / -26.329058000000003 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`0057e5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e5c4.md) · スコア 9.579832 · 採用条件未達 · 順位差 4.593838 / -29.376382000000003 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00a888f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a888f4.md) · スコア 9.579832 · 採用条件未達 · 順位差 -60.07534 / -29.376382000000003 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 6. [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) · スコア 8.571429 · 採用条件未達 · 順位差 8.571429 / -30.384785 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 7. [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) · スコア 8.571429 · 採用条件未達 · 順位差 8.571429 / -30.384785 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 8. [`004da920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004da920.md) · スコア 8.571429 · 採用条件未達 · 順位差 8.571429 / -30.384785 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5966386554621849,
          0.5966386554621849
        ],
        "cfg_coverage": [
          0.1875,
          0.15789473684210525
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 24.213567000000005,
        "reverse_margin": 26.329058000000003
      },
      "new": "00aee6d0",
      "score": 38.956214
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.48,
          0.20168067226890757
        ],
        "cfg_coverage": [
          0.058823529411764705,
          0.02631578947368421
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 12.627156,
        "reverse_margin": -26.329058000000003
      },
      "new": "005b9250",
      "score": 12.627156
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.32,
          0.20168067226890757
        ],
        "cfg_coverage": [
          0.041666666666666664,
          0.02631578947368421
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": -5.600692000000002,
        "reverse_margin": -26.329058000000003
      },
      "new": "006d9efc",
      "score": 12.627156
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-e6c56ca6d6cc93c73a644b93d6055b92"></a>

### v16.1.0 [`00af1bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1bf8.md) FUN_00af1bf8

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00836e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836e9c.md) · スコア 80.0 · 採用条件未達 · 順位差 25.714286 / 80.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`00aee8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8d0.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -80.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`00aee8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8fc.md) · スコア 0.0 · 採用条件未達 · 順位差 -65.0 / -80.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 25.714286,
        "reverse_margin": 80.0
      },
      "new": "00836e9c",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": -80.0
      },
      "new": "00aee8d0",
      "score": 0.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -65.0,
        "reverse_margin": -80.0
      },
      "new": "00aee8fc",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-fb47f09dc4b48fceaf9ecc158f25f83c"></a>

### v16.1.0 [`00af1c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1c14.md) FUN_00af1c14

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aee8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8ec.md) · スコア 79.0 · 採用条件未達 · 順位差 77.2857 / 77.2857 · 
- 2. [`00aee8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8d0.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6cc.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aee8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8f8.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aee8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8fc.md) · スコア 0.75 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 77.2857,
        "reverse_margin": 77.2857
      },
      "new": "00aee8ec",
      "score": 79.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee8d0",
      "score": 1.7143
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee6cc",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-1f9e073df1a8c4696793d0f35bd39c1a"></a>

### v16.1.0 [`00af1c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1c20.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aee8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8f8.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aee95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee95c.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8ec.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aee8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8d0.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aee8f8",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee95c",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee8ec",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-244a41684a229ffeb2bb3553de200280"></a>

### v16.1.0 [`00af1c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1c24.md) FUN_00af1c24

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`006274a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00627/006274a4.md) · スコア 57.5 · 採用条件未達 · 順位差 -7.5 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00aee8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8fc.md) · スコア 57.5 · 採用条件未達 · 順位差 -7.5 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`007f5bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f5/007f5bc8.md) · スコア 37.5 · 採用条件未達 · 順位差 -31.25 / -20.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`006da6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006da/006da6dc.md) · スコア 30.0 · 採用条件未達 · 順位差 30.0 / -27.5 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`007afa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007afa64.md) · スコア 30.0 · 採用条件未達 · 順位差 30.0 / -27.5 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 6. [`00aee8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8d0.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -57.5 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.625,
          0.625
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -7.5,
        "reverse_margin": 0.0
      },
      "new": "006274a4",
      "score": 57.5
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.625,
          0.625
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -7.5,
        "reverse_margin": 0.0
      },
      "new": "00aee8fc",
      "score": 57.5
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.625,
          0.625
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -31.25,
        "reverse_margin": -20.0
      },
      "new": "007f5bc8",
      "score": 37.5
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-c6b058eaf7170d5261c7759ec24b55e9"></a>

### v16.1.0 [`00af1c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1c64.md) FUN_00af1c64

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aee93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee93c.md) · スコア 65.0 · 採用条件未達 · 順位差 0.0 / 65.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 2. [`00aee8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8fc.md) · スコア 0.0 · 採用条件未達 · 順位差 -65.0 / -65.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.75,
          0.75
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 65.0
      },
      "new": "00aee93c",
      "score": 65.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -65.0,
        "reverse_margin": -65.0
      },
      "new": "00aee8fc",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-c28dd0afbce4e83db59678097e69a390"></a>

### v16.1.0 [`00af1c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1c84.md) FUN_00af1c84

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 0件 

- 1. [`00aee95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee95c.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aee8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee8f8.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aee960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee960.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea10.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aee95c",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee8f8",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee960",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-0a7b8cb5be9be71fd3d06f9b08391f25"></a>

### v16.1.0 [`00af1c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1c88.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aee960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee960.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aee95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee95c.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeea2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea2c.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea10.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aee960",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aee95c",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea2c",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-14a1e02691baf466819119d203224fcb"></a>

### v16.1.0 [`00af1c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1c8c.md) FUN_00af1c8c

`competing_candidates` 

呼出元 0件  · 呼出先 5件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008ba9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba9f0.md) [`00a4ae48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ae48.md) [`00a4b110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b110.md)

- 1. [`00aee964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee964.md) · スコア 27.973422 · 採用条件未達 · 順位差 -5.681063000000002 / 12.624585 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`009a4914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4914.md) · スコア 15.348837 · 採用条件未達 · 順位差 2.724252 / -12.624585 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`009fefb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fefb8.md) · スコア 14.767442 · 採用条件未達 · 順位差 -34.121446999999996 / -13.205979999999998 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`006174ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006174ac.md) · スコア 13.888889 · 採用条件未達 · 順位差 -28.666667000000004 / -14.084532999999999 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`009360c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009360c0.md) · スコア 13.770492 · 採用条件未達 · 順位差 -8.061716 / -14.202929999999999 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 6. [`00aeea8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea8c.md) · スコア 13.324138 · 採用条件未達 · 順位差 -28.797074000000002 / -14.649284 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 7. [`00aefd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefd64.md) · スコア 12.829457 · 採用条件未達 · 順位差 -4.145332999999999 / -15.143965 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 8. [`00928484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928484.md) · スコア 12.412791 · 採用条件未達 · 順位差 -2.5872089999999996 / -15.560630999999999 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.4186046511627907,
          0.4186046511627907
        ],
        "cfg_coverage": [
          0.14285714285714285,
          0.16666666666666666
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -5.681063000000002,
        "reverse_margin": 12.624585
      },
      "new": "00aee964",
      "score": 27.973422
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.2558139534883721,
          0.2558139534883721
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 2.724252,
        "reverse_margin": -12.624585
      },
      "new": "009a4914",
      "score": 15.348837
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.3333333333333333,
          0.16279069767441862
        ],
        "cfg_coverage": [
          0.3333333333333333,
          0.25
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -34.121446999999996,
        "reverse_margin": -13.205979999999998
      },
      "new": "009fefb8",
      "score": 14.767442
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-b3cedaba0d78c6f1f71bb25cc72cabb7"></a>

### v16.1.0 [`00af1d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1d38.md) FUN_00af1d38

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aeea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea10.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00aeea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea3c.md) · スコア 0.0 · 採用条件未達 · 順位差 -70.769231 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00aeea10",
      "score": 0.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -70.769231,
        "reverse_margin": 0.0
      },
      "new": "00aeea3c",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-ccafdd4d7aeffa03a95f2f114776d716"></a>

### v16.1.0 [`00af1d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1d54.md) FUN_00af1d54

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aeea2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea2c.md) · スコア 79.0 · 採用条件未達 · 順位差 76.6 / 76.6 · 
- 2. [`00aeea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea70.md) · スコア 2.4 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea10.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aee960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee960.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aeea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea38.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aeea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea3c.md) · スコア 0.9231 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 76.6,
        "reverse_margin": 76.6
      },
      "new": "00aeea2c",
      "score": 79.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea70",
      "score": 2.4
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea10",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-1e8ec18b9969c32c4a354103bbc675b9"></a>

### v16.1.0 [`00af1d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1d60.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aeea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea38.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aeea84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea84.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeea2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea2c.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea70.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aeea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea3c.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aeea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea10.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aeea38",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea84",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea2c",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-2ff9ed0a2316d3e1bd5ca2e527990219"></a>

### v16.1.0 [`00af1d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1d64.md) FUN_00af1d64

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`00982b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982b90.md) · スコア 66.153846 · 採用条件未達 · 順位差 4.615383999999999 / 33.846154 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`0061e948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061e/0061e948.md) · スコア 32.307692 · 採用条件未達 · 順位差 9.230769000000002 / -33.846154 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`007f792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f7/007f792c.md) · スコア 23.076923 · 採用条件未達 · 順位差 -43.076923 / -43.076923 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`0088ce64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ce64.md) · スコア 23.076923 · 採用条件未達 · 順位差 -43.076923 / -43.076923 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00aeea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea3c.md) · スコア 23.076923 · 採用条件未達 · 順位差 -47.692308000000004 / -43.076923 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 6. [`00aeea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea10.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -66.153846 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 7. [`00aeea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea70.md) · スコア 0.0 · 採用条件未達 · 順位差 -56.0 / -66.153846 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.7692307692307693,
          0.7692307692307693
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 4.615383999999999,
        "reverse_margin": 33.846154
      },
      "new": "00982b90",
      "score": 66.153846
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5384615384615384,
          0.5384615384615384
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 9.230769000000002,
        "reverse_margin": -33.846154
      },
      "new": "0061e948",
      "score": 32.307692
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.38461538461538464,
          0.38461538461538464
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": -43.076923,
        "reverse_margin": -43.076923
      },
      "new": "007f792c",
      "score": 23.076923
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-5181cbc9a3836f21795d7d8df30a4d31"></a>

### v16.1.0 [`00af1d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1d98.md) FUN_00af1d98

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aeea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea70.md) · スコア 56.0 · 採用条件未達 · 順位差 56.0 / 56.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 2. [`00aeea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea3c.md) · スコア 0.0 · 採用条件未達 · 順位差 -70.769231 / -56.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 56.0,
        "reverse_margin": 56.0
      },
      "new": "00aeea70",
      "score": 56.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -70.769231,
        "reverse_margin": -56.0
      },
      "new": "00aeea3c",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-8e62434a011b77feb1f79e58f7f47151"></a>

### v16.1.0 [`00af1dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1dac.md) FUN_00af1dac

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 0件 

- 1. [`00aeea84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea84.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aeea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea38.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea88.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea70.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aeebe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeebe8.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aeea84",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea38",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea88",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-2a0416c949218609ab266d32bbdd60ea"></a>

### v16.1.0 [`00af1db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1db0.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aeea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea88.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aeea84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea84.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec04.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea70.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aeea3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea3c.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aeebe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeebe8.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aeea88",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeea84",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeec04",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-872cc6424af183b03d41b66e7409668c"></a>

### v16.1.0 [`00af1db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1db4.md) FUN_00af1db4

`competing_candidates` 

呼出元 0件  · 呼出先 7件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`009e5424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e5/009e5424.md) [`009e7550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e7550.md) [`00ae4e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ae4/00ae4e6c.md)

- 1. [`00aeea8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea8c.md) · スコア 42.121212 · 採用条件未達 · 順位差 28.797074000000002 / 26.515151 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00aee964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee964.md) · スコア 15.606061 · 採用条件未達 · 順位差 -18.048424 / -26.515151 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`009360c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/009360c0.md) · スコア 11.575758 · 採用条件未達 · 順位差 -10.256450000000001 / -30.545454 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`006174ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00617/006174ac.md) · スコア 10.181818 · 採用条件未達 · 順位差 -32.373738 / -31.939394 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`00ae1e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae1/00ae1e7c.md) · スコア 6.136364 · 採用条件未達 · 順位差 -4.577921999999999 / -35.984848 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 6. [`00ae1f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae1/00ae1f50.md) · スコア 0.774194 · 採用条件未達 · 順位差 -56.862552 / -41.347018 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5977011494252874,
          0.5909090909090909
        ],
        "cfg_coverage": [
          0.4,
          0.3333333333333333
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 28.797074000000002,
        "reverse_margin": 26.515151
      },
      "new": "00aeea8c",
      "score": 42.121212
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.4186046511627907,
          0.20454545454545456
        ],
        "cfg_coverage": [
          0.35714285714285715,
          0.16666666666666666
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -18.048424,
        "reverse_margin": -26.515151
      },
      "new": "00aee964",
      "score": 15.606061
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.26229508196721313,
          0.18181818181818182
        ],
        "cfg_coverage": [
          0.07142857142857142,
          0.03333333333333333
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -10.256450000000001,
        "reverse_margin": -30.545454
      },
      "new": "009360c0",
      "score": 11.575758
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-1aa690c02c2b1750f3aa8935defa3650"></a>

### v16.1.0 [`00af1f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f14.md) FUN_00af1f14

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aeebe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeebe8.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00aeec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec14.md) · スコア 0.0 · 採用条件未達 · 順位差 -23.076923 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00aeebe8",
      "score": 0.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -23.076923,
        "reverse_margin": 0.0
      },
      "new": "00aeec14",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-0b170544608ed8a267739d8055e96b70"></a>

### v16.1.0 [`00af1f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f30.md) FUN_00af1f30

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aeec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec04.md) · スコア 79.0 · 採用条件未達 · 順位差 76.6 / 76.6 · 
- 2. [`00aeec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec48.md) · スコア 2.4 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeebe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeebe8.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeea88.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aeec10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec10.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aeec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec14.md) · スコア 0.9231 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 76.6,
        "reverse_margin": 76.6
      },
      "new": "00aeec04",
      "score": 79.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeec48",
      "score": 2.4
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeebe8",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-f417ad0ce2b58aee9c2fea1409c57dad"></a>

### v16.1.0 [`00af1f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f3c.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aeec10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec10.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aeec5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec5c.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec04.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec48.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aeec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec14.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aeebe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeebe8.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aeec10",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeec5c",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeec04",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

### v16.1.0 [`00af1f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f40.md) FUN_00af1f40

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`0070e964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070e964.md) · スコア 27.692308 · 採用条件未達 · 順位差 27.692308 / 4.615385 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`00aeec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec14.md) · スコア 23.076923 · 採用条件未達 · 順位差 23.076923 / -4.615385 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`006fa304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa304.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -27.692308 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`00aeebe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeebe8.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -27.692308 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`00aeec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec48.md) · スコア 0.0 · 採用条件未達 · 順位差 -56.0 / -27.692308 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.46153846153846156,
          0.46153846153846156
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 27.692308,
        "reverse_margin": 4.615385
      },
      "new": "0070e964",
      "score": 27.692308
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.38461538461538464,
          0.38461538461538464
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 23.076923,
        "reverse_margin": -4.615385
      },
      "new": "00aeec14",
      "score": 23.076923
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 0.0,
        "reverse_margin": -27.692308
      },
      "new": "006fa304",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-a6fcade72cbcb47f8c3cb306d00c8d27"></a>

### v16.1.0 [`00af1f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f74.md) FUN_00af1f74

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`006fa338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006fa/006fa338.md) · スコア 80.0 · 採用条件未達 · 順位差 80.0 / 24.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`00aeec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec48.md) · スコア 56.0 · 採用条件未達 · 順位差 56.0 / -24.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 3. [`00aeec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec14.md) · スコア 0.0 · 採用条件未達 · 順位差 -23.076923 / -80.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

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
        "reverse_margin": 24.0
      },
      "new": "006fa338",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 56.0,
        "reverse_margin": -24.0
      },
      "new": "00aeec48",
      "score": 56.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -23.076923,
        "reverse_margin": -80.0
      },
      "new": "00aeec14",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-c9bc4a8dcc561a5163fef6358b829b7f"></a>

### v16.1.0 [`00af1f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f88.md) FUN_00af1f88

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 0件 

- 1. [`00aeec5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec5c.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aeec10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec10.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aeec60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec60.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec48.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aef078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef078.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aeec5c",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeec10",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeec60",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-e7e94d51f5d6e657742082e7dde22366"></a>

### v16.1.0 [`00af1f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f8c.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aeec60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec60.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9801 / 78.9801 · 
- 2. [`00aeec5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec5c.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aef094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef094.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeec48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec48.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aeec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec14.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aef078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef078.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9801,
        "reverse_margin": 78.9801
      },
      "new": "00aeec60",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aeec5c",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef094",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-a5e3d4c6c61d8e8f272af014415f3f89"></a>

### v16.1.0 [`00af1f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f90.md) FUN_00af1f90

`competing_candidates` 

呼出元 0件  · 呼出先 19件 [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md)

- 1. [`00aeec64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec64.md) · スコア 32.443263 · 採用条件未達 · 順位差 19.431609 / 15.217324000000001 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`009231c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00923/009231c8.md) · スコア 17.225939 · 採用条件未達 · 順位差 5.513921 / -15.217324000000001 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`007f8de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8de8.md) · スコア 11.024189 · 採用条件未達 · 順位差 8.32756 / -21.419074000000002 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`009bbcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009bb/009bbcc4.md) · スコア 10.818322 · 採用条件未達 · 順位差 2.5866629999999997 / -21.624941 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`007f8a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f8/007f8a88.md) · スコア 10.725682 · 採用条件未達 · 順位差 -1.0390239999999995 / -21.717581000000003 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 6. [`00ad19c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad19c0.md) · スコア 9.783839 · 採用条件未達 · 順位差 -28.966161 / -22.659424 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 7. [`0097e630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0097e/0097e630.md) · スコア 8.497169 · 採用条件未達 · 順位差 -9.110674 / -23.946094000000002 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 8. [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) · スコア 6.845085 · 採用条件未達 · 順位差 3.455254 / -25.598178 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.46766169154228854,
          0.46766169154228854
        ],
        "cfg_coverage": [
          0.2191780821917808,
          0.27586206896551724
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 19.431609,
        "reverse_margin": 15.217324000000001
      },
      "new": "00aeec64",
      "score": 32.443263
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.24725274725274726,
          0.22388059701492538
        ],
        "cfg_coverage": [
          0.24444444444444444,
          0.1896551724137931
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 5.513921,
        "reverse_margin": -15.217324000000001
      },
      "new": "009231c8",
      "score": 17.225939
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.33707865168539325,
          0.14925373134328357
        ],
        "cfg_coverage": [
          0.25,
          0.10344827586206896
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 8.32756,
        "reverse_margin": -21.419074000000002
      },
      "new": "007f8de8",
      "score": 11.024189
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-e744aa77f533e474170c6c380617c1e1"></a>

### v16.1.0 [`00af23a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af23a4.md) FUN_00af23a4

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aef078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef078.md) · スコア 0.0 · 採用条件未達 · 順位差 -24.615385 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00aef0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a4.md) · スコア 0.0 · 採用条件未達 · 順位差 -75.384615 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -24.615385,
        "reverse_margin": 0.0
      },
      "new": "00aef078",
      "score": 0.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -75.384615,
        "reverse_margin": 0.0
      },
      "new": "00aef0a4",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-e3c057db58214517a9cdf75d3f9469ff"></a>

### v16.1.0 [`00af23c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af23c0.md) FUN_00af23c0

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aef094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef094.md) · スコア 79.0 · 採用条件未達 · 順位差 76.6 / 76.6 · 
- 2. [`00aef0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0d8.md) · スコア 2.4 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aef078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef078.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aeec60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec60.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aef0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a0.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aef0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a4.md) · スコア 0.9231 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 76.6,
        "reverse_margin": 76.6
      },
      "new": "00aef094",
      "score": 79.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef0d8",
      "score": 2.4
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef078",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-96c201eaa24e4de2a371bea6df490fef"></a>

### v16.1.0 [`00af23cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af23cc.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aef0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a0.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9801 / 78.9801 · 
- 2. [`00aef0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0ec.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aef094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef094.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aef0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0d8.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aef0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a4.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aef078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef078.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9801,
        "reverse_margin": 78.9801
      },
      "new": "00aef0a0",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef0ec",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef094",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-c7aefda17f33a48b0ffac3e929d01b53"></a>

### v16.1.0 [`00af23d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af23d0.md) FUN_00af23d0

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`00aef0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a4.md) · スコア 66.153846 · 採用条件未達 · 順位差 -9.230768999999995 / 41.538461 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 2. [`00aef078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef078.md) · スコア 24.615385 · 採用条件未達 · 順位差 24.615385 / -41.538461 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`00aef0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0d8.md) · スコア 24.615385 · 採用条件未達 · 順位差 -55.384615 / -41.538461 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.7692307692307693,
          0.7692307692307693
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": -9.230768999999995,
        "reverse_margin": 41.538461
      },
      "new": "00aef0a4",
      "score": 66.153846
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.14285714285714285,
          0.07692307692307693
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 24.615385,
        "reverse_margin": -41.538461
      },
      "new": "00aef078",
      "score": 24.615385
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.2,
          0.07692307692307693
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -55.384615,
        "reverse_margin": -41.538461
      },
      "new": "00aef0d8",
      "score": 24.615385
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-61abcb6af9f5a371e76590dfb8e7168c"></a>

### v16.1.0 [`00af2404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2404.md) FUN_00af2404

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aef0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0d8.md) · スコア 56.0 · 採用条件未達 · 順位差 -24.0 / 31.384615 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 2. [`00aef0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a4.md) · スコア 24.615385 · 採用条件未達 · 順位差 -50.76922999999999 / -31.384615 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": -24.0,
        "reverse_margin": 31.384615
      },
      "new": "00aef0d8",
      "score": 56.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.07692307692307693,
          0.2
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -50.76922999999999,
        "reverse_margin": -31.384615
      },
      "new": "00aef0a4",
      "score": 24.615385
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-2034c1ef90175a7a029f093b93ef347b"></a>

### v16.1.0 [`00af2418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2418.md) FUN_00af2418

`competing_candidates` 

呼出元 1件 [`00af1f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f90.md) · 呼出先 0件 

- 1. [`00aef0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0ec.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aef0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a0.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aef0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0f0.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aef0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0d8.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aefb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb00.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aef0ec",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef0a0",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef0f0",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-b05736cf27589bab0bc32399c8bb6027"></a>

### v16.1.0 [`00af241c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af241c.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00af1f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f90.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aef0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0f0.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9926 / 78.9926 · 
- 2. [`00aef0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0ec.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aefb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb1c.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aef0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0d8.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aef0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0a4.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aefb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb00.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9926,
        "reverse_margin": 78.9926
      },
      "new": "00aef0f0",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aef0ec",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb1c",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-e38ef78acd8f8cd5ba23827f39a1e766"></a>

### v16.1.0 [`00af2420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2420.md) FUN_00af2420

`competing_candidates` 

呼出元 0件  · 呼出先 36件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md)

- 1. [`00aef0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0f4.md) · スコア 38.877014 · 採用条件未達 · 順位差 34.140904000000006 / 33.801689 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`009f9148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f9/009f9148.md) · スコア 5.075325 · 採用条件未達 · 順位差 -48.165369 / -33.801689 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`008f6f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008f6/008f6f4c.md) · スコア 4.184787 · 採用条件未達 · 順位差 -43.612719 / -34.692227 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`00aeec64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec64.md) · スコア 3.361534 · 採用条件未達 · 順位差 -29.081729000000003 / -35.515480000000004 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`007f4b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f4/007f4b70.md) · スコア 3.360297 · 採用条件未達 · 順位差 -38.065042 / -35.516717 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 6. [`00aeff04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aeff04.md) · スコア 3.001855 · 採用条件未達 · 順位差 -43.318366 / -35.875159000000004 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 7. [`00929b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00929/00929b3c.md) · スコア 2.894249 · 採用条件未達 · 順位差 -21.327574000000002 / -35.982765 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 8. [`009fb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb248.md) · スコア 2.828571 · 採用条件未達 · 順位差 -47.901701 / -36.048443000000006 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5510204081632653,
          0.5510204081632653
        ],
        "cfg_coverage": [
          0.19078947368421054,
          0.19333333333333333
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 34.140904000000006,
        "reverse_margin": 33.801689
      },
      "new": "00aef0f4",
      "score": 38.877014
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.09523809523809523,
          0.07792207792207792
        ],
        "cfg_coverage": [
          0.030612244897959183,
          0.02
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -48.165369,
        "reverse_margin": -33.801689
      },
      "new": "009f9148",
      "score": 5.075325
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.08542713567839195,
          0.06307977736549165
        ],
        "cfg_coverage": [
          0.022727272727272728,
          0.02
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -43.612719,
        "reverse_margin": -34.692227
      },
      "new": "008f6f4c",
      "score": 4.184787
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-69deb32594fe07e6bd4d5395367bffac"></a>

### v16.1.0 [`00af2e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2e2c.md) FUN_00af2e2c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb00.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00aefb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb2c.md) · スコア 0.0 · 採用条件未達 · 順位差 -24.615385 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00aefb00",
      "score": 0.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -24.615385,
        "reverse_margin": 0.0
      },
      "new": "00aefb2c",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-df131c8b6c26a66fa003de1cd6efd179"></a>

### v16.1.0 [`00af2e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2e48.md) FUN_00af2e48

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb1c.md) · スコア 79.0 · 採用条件未達 · 順位差 76.6 / 76.6 · 
- 2. [`00aefb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb60.md) · スコア 2.4 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aefb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb00.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aef0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aef0f0.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aefb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb28.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aefb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb2c.md) · スコア 0.9231 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 76.6,
        "reverse_margin": 76.6
      },
      "new": "00aefb1c",
      "score": 79.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb60",
      "score": 2.4
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb00",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-af9202dd965d56c7865a1491e99736dd"></a>

### v16.1.0 [`00af2e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2e54.md) _ZdlPv

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aefb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb28.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9926 / 78.9926 · 
- 2. [`00aefb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb74.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aefb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb1c.md) · スコア 1.3333 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aefb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb60.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 5. [`00aefb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb2c.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 
- 6. [`00aefb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb00.md) · スコア 0.5714 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9926,
        "reverse_margin": 78.9926
      },
      "new": "00aefb28",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb74",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb1c",
      "score": 1.3333
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-845e42a6fed026dfd96567784465111d"></a>

### v16.1.0 [`00af2e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2e58.md) FUN_00af2e58

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

- 1. [`007f792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f7/007f792c.md) · スコア 66.153846 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors, already_matched_elsewhere
- 2. [`0088ce64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ce64.md) · スコア 66.153846 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`0061e948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061e/0061e948.md) · スコア 23.076923 · 採用条件未達 · 順位差 -9.230769000000002 / -43.076923 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 4. [`00982b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982b90.md) · スコア 23.076923 · 採用条件未達 · 順位差 -43.076923 / -43.076923 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00aefb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb2c.md) · スコア 23.076923 · 採用条件未達 · 順位差 -1.538461999999999 / -43.076923 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 6. [`00aefb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb00.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / -66.153846 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 7. [`00aefb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb60.md) · スコア 0.0 · 採用条件未達 · 順位差 -56.0 / -66.153846 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.7692307692307693,
          0.7692307692307693
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "007f792c",
      "score": 66.153846
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.7692307692307693,
          0.7692307692307693
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "0088ce64",
      "score": 66.153846
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.38461538461538464,
          0.38461538461538464
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": -9.230769000000002,
        "reverse_margin": -43.076923
      },
      "new": "0061e948",
      "score": 23.076923
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-2dd1385fdffa30f010934d26a19180c3"></a>

### v16.1.0 [`00af2e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2e8c.md) FUN_00af2e8c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aedc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc58.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 24.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`00aefb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb60.md) · スコア 56.0 · 採用条件未達 · 順位差 56.0 / -24.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 3. [`00aefb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb2c.md) · スコア 24.615385 · 採用条件未達 · 順位差 1.538461999999999 / -55.384615 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 24.0
      },
      "new": "00aedc58",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 56.0,
        "reverse_margin": -24.0
      },
      "new": "00aefb60",
      "score": 56.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.07692307692307693,
          0.2
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 1.538461999999999,
        "reverse_margin": -55.384615
      },
      "new": "00aefb2c",
      "score": 24.615385
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-ea2ef9ba35e2197f985da991f9e7bf9b"></a>

### v16.1.0 [`00af2ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2ea0.md) FUN_00af2ea0

`competing_candidates` 

呼出元 1件 [`00af2420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2420.md) · 呼出先 0件 

- 1. [`00aefb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb74.md) · スコア 64.0 · 採用条件未達 · 順位差 60.0 / 60.0 · 
- 2. [`00aefb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb28.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aefb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb78.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aefb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb60.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00aefb74",
      "score": 64.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb28",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb78",
      "score": 4.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-428e52271811f1408299225b02a6df58"></a>

### v16.1.0 [`00af2ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2ea4.md) _ZdlPv

`competing_candidates` 

呼出元 1件 [`00af2420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2420.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

- 1. [`00aefb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb78.md) · スコア 83.0 · 採用条件未達 · 順位差 78.9959 / 79.0 · 
- 2. [`00aefb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb74.md) · スコア 4.0 · 採用条件未達 · 順位差 — / — · 
- 3. [`00aefb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb60.md) · スコア 1.1846 · 採用条件未達 · 順位差 — / — · 
- 4. [`00aefb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefb2c.md) · スコア 0.5907 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 78.9959,
        "reverse_margin": 79.0
      },
      "new": "00aefb78",
      "score": 83.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb74",
      "score": 4.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefb60",
      "score": 1.1846
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-8374f1a925cf3b670f3ae48906be55f7"></a>

### v16.1.0 [`00af3014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3014.md) FUN_00af3014

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefce8.md) · スコア 54.285714 · 採用条件未達 · 順位差 54.285714 / 54.285714 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 54.285714,
        "reverse_margin": 54.285714
      },
      "new": "00aefce8",
      "score": 54.285714
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-77d8ba8fadc41d5c02f935e26043bc86"></a>

### v16.1.0 [`00af3030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3030.md) FUN_00af3030

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefd04.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00aefce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefce8.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00aefd04",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefce8",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-99ceb575953803de295c68052b039d77"></a>

### v16.1.0 [`00af3074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3074.md) FUN_00af3074

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aee6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aee6b4.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 24.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`00aefd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefd48.md) · スコア 56.0 · 採用条件未達 · 順位差 56.0 / -24.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 24.0
      },
      "new": "00aee6b4",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 56.0,
        "reverse_margin": -24.0
      },
      "new": "00aefd48",
      "score": 56.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-59cddf52ff48741009f9199367ed5ff8"></a>

### v16.1.0 [`00af3088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3088.md) FUN_00af3088

`competing_candidates` 

呼出元 1件 [`00af2420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2420.md) · 呼出先 0件 

- 1. [`00aefd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefd5c.md) · スコア 69.0 · 採用条件未達 · 順位差 68.2 / 68.2 · 
- 2. [`00aefd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefd48.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 68.2,
        "reverse_margin": 68.2
      },
      "new": "00aefd5c",
      "score": 69.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefd48",
      "score": 0.8
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-4fb3f413a079f5bce5671c02cc1771b6"></a>

### v16.1.0 [`00af310c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af310c.md) FUN_00af310c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefde0.md) · スコア 54.285714 · 採用条件未達 · 順位差 -25.714286 / 54.285714 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": -25.714286,
        "reverse_margin": 54.285714
      },
      "new": "00aefde0",
      "score": 54.285714
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-4015ba3362bd57bd95db7330705b2a6d"></a>

### v16.1.0 [`00af3128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3128.md) FUN_00af3128

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefdfc.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00aefde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefde0.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00aefdfc",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefde0",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-1d9772d81ad0845805ed23b3b50cd257"></a>

### v16.1.0 [`00af315c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af315c.md) FUN_00af315c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af29a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af2/00af29a8.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 30.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`00aefe30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefe30.md) · スコア 50.0 · 採用条件未達 · 順位差 -30.0 / -30.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 30.0
      },
      "new": "00af29a8",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5,
          0.5
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": -30.0,
        "reverse_margin": -30.0
      },
      "new": "00aefe30",
      "score": 50.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-17ef35686521cb6390ec0515e1f1d2fc"></a>

### v16.1.0 [`00af316c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af316c.md) FUN_00af316c

`competing_candidates` 

呼出元 1件 [`00af2420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af2/00af2420.md) · 呼出先 0件 

- 1. [`00aefe40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefe40.md) · スコア 69.0 · 採用条件未達 · 順位差 68.0 / 68.0 · 
- 2. [`00aefe30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefe30.md) · スコア 1.0 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 68.0,
        "reverse_margin": 68.0
      },
      "new": "00aefe40",
      "score": 69.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefe30",
      "score": 1.0
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-d3a424545c08fccf77d4b07b9014c690"></a>

### v16.1.0 [`00af31b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af31b4.md) FUN_00af31b4

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefe88.md) · スコア 54.285714 · 採用条件未達 · 順位差 54.285714 / 54.285714 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 54.285714,
        "reverse_margin": 54.285714
      },
      "new": "00aefe88",
      "score": 54.285714
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-c2971286bc10d9a1be43beba0f2bdd31"></a>

### v16.1.0 [`00af31d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af31d0.md) FUN_00af31d0

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefea4.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00aefe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefe88.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00aefea4",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefe88",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-a57e2ec491b1413eaeb54783a69b0401"></a>

### v16.1.0 [`00af3214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3214.md) FUN_00af3214

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00aefee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefee8.md) · スコア 56.0 · 採用条件未達 · 順位差 56.0 / 56.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6,
          0.6
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 56.0,
        "reverse_margin": 56.0
      },
      "new": "00aefee8",
      "score": 56.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-f6af1e62bfae3aa5b11881e0763be23b"></a>

### v16.1.0 [`00af3228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3228.md) FUN_00af3228

`competing_candidates` 

呼出元 1件 [`00af1f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af1/00af1f90.md) · 呼出先 0件 

- 1. [`00aefefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefefc.md) · スコア 69.0 · 採用条件未達 · 順位差 68.2 / 68.2 · 
- 2. [`00aefee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aefee8.md) · スコア 0.8 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 68.2,
        "reverse_margin": 68.2
      },
      "new": "00aefefc",
      "score": 69.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00aefee8",
      "score": 0.8
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-46eb81638c91884acf672b43f620b0ab"></a>

### v16.1.0 [`00af3230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3230.md) FUN_00af3230

`competing_candidates` 

呼出元 0件  · 呼出先 12件 [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046c1a4.md) [`0047008c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/0047008c.md) [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

- 1. [`00aeff04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aef/00aeff04.md) · スコア 46.320221 · 採用条件未達 · 順位差 41.565118999999996 / 37.012653 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`005464b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00546/005464b8.md) · スコア 9.307568 · 採用条件未達 · 順位差 2.4783 / -37.012653 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 3. [`00a01ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a01ae4.md) · スコア 4.117647 · 採用条件未達 · 順位差 -27.047702 / -42.202574 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`005853d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/005853d0.md) · スコア 4.099379 · 採用条件未達 · 順位差 -5.258419000000001 / -42.220842 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 5. [`00a051d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a051d0.md) · スコア 3.985816 · 採用条件未達 · 順位差 -0.7414570000000005 / -42.334405 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 6. [`00af0dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0dec.md) · スコア 3.530612 · 採用条件未達 · 順位差 -0.1485319999999999 / -42.789609 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 7. [`00699694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00699/00699694.md) · スコア 3.395349 · 採用条件未達 · 順位差 0.8620160000000001 / -42.92487199999999 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors, already_matched_elsewhere
- 8. [`00aeec64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aee/00aeec64.md) · スコア 2.985075 · 採用条件未達 · 順位差 -29.458188 / -43.335145999999995 · instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6645962732919255,
          0.6645962732919255
        ],
        "cfg_coverage": [
          0.2222222222222222,
          0.2222222222222222
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 41.565118999999996,
        "reverse_margin": 37.012653
      },
      "new": "00aeff04",
      "score": 46.320221
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.1891891891891892,
          0.13043478260869565
        ],
        "cfg_coverage": [
          0.08333333333333333,
          0.07407407407407407
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors",
          "already_matched_elsewhere"
        ],
        "margin": 2.4783,
        "reverse_margin": -37.012653
      },
      "new": "005464b8",
      "score": 9.307568
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.03529411764705882,
          0.09316770186335403
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -27.047702,
        "reverse_margin": -42.202574
      },
      "new": "00a01ae4",
      "score": 4.117647
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-db222cbd44b80b1156b20e060afb83f0"></a>

### v16.1.0 [`00af34b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af34b4.md) FUN_00af34b4

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af0188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0188.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00af0188",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-8eb9f1f15eaa0fbe844a2f8f211dd51d"></a>

### v16.1.0 [`00af34d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af34d0.md) FUN_00af34d0

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af01a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af01a4.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00af0188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0188.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00af01a4",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af0188",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-785d343e344293c56332c73e0b8da31d"></a>

### v16.1.0 [`00af3518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3518.md) FUN_00af3518

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af01ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af01ec.md) · スコア 60.0 · 採用条件未達 · 順位差 60.0 / 60.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.6666666666666666,
          0.6666666666666666
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 60.0,
        "reverse_margin": 60.0
      },
      "new": "00af01ec",
      "score": 60.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-5ae4c215f3497c7cfa4491167877f699"></a>

### v16.1.0 [`00af3530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3530.md) FUN_00af3530

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 0件 

- 1. [`00af0204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0204.md) · スコア 69.0 · 採用条件未達 · 順位差 68.3333 / 68.3333 · 
- 2. [`00af01ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af01ec.md) · スコア 0.6667 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 68.3333,
        "reverse_margin": 68.3333
      },
      "new": "00af0204",
      "score": 69.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af01ec",
      "score": 0.6667
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-bd87ebeaae397408317d142eac50c3ec"></a>

### v16.1.0 [`00af367c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af367c.md) FUN_00af367c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af0350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0350.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00af0350",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-3d2cffa798d57bcd3d8ed83e499e8a70"></a>

### v16.1.0 [`00af3698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3698.md) FUN_00af3698

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af036c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af036c.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00af0350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0350.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00af036c",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af0350",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-9ebb9c108a9e09239099a0aa91551c46"></a>

### v16.1.0 [`00af3700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3700.md) FUN_00af3700

`competing_candidates` 

呼出元 0件  · 呼出先 1件 [`00ad3e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad3/00ad3e40.md)

- 1. [`00af03d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af03d4.md) · スコア 84.0 · 採用条件未達 · 順位差 81.3333 / 81.3333 · 
- 2. [`00af03f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af03f8.md) · スコア 2.6667 · 採用条件未達 · 順位差 — / — · 
- 3. [`00af03dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af03dc.md) · スコア 1.1429 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 81.3333,
        "reverse_margin": 81.3333
      },
      "new": "00af03d4",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af03f8",
      "score": 2.6667
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af03dc",
      "score": 1.1429
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-3855151e2f391524075359974e043973"></a>

### v16.1.0 [`00af3708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3708.md) FUN_00af3708

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af03dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af03dc.md) · スコア 54.285714 · 採用条件未達 · 順位差 54.285714 / 20.0 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors
- 2. [`009a4e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4e04.md) · スコア 34.285714 · 採用条件未達 · 順位差 34.285714 / -20.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": 54.285714,
        "reverse_margin": 20.0
      },
      "new": "00af03dc",
      "score": 54.285714
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 34.285714,
        "reverse_margin": -20.0
      },
      "new": "009a4e04",
      "score": 34.285714
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-665a7bdca95e8a30c3301abd9c67bc33"></a>

### v16.1.0 [`00af3724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3724.md) FUN_00af3724

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af03f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af03f8.md) · スコア 84.0 · 採用条件未達 · 順位差 81.3333 / 81.3333 · 
- 2. [`00af03d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af03d4.md) · スコア 2.6667 · 採用条件未達 · 順位差 — / — · 
- 3. [`00af03dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af03dc.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 81.3333,
        "reverse_margin": 81.3333
      },
      "new": "00af03f8",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af03d4",
      "score": 2.6667
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af03dc",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-5738f8dd87f471292eb5392dccea6380"></a>

### v16.1.0 [`00af376c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af376c.md) FUN_00af376c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af0440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0440.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00af0440",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-e8a91f9d4b62dd370264d3295f459f70"></a>

### v16.1.0 [`00af3784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3784.md) FUN_00af3784

`competing_candidates` 

呼出元 1件 [`00ad4fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ad4/00ad4fa0.md) · 呼出先 0件 

- 1. [`00af0458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0458.md) · スコア 69.0 · 採用条件未達 · 順位差 68.3333 / 68.3333 · 
- 2. [`00af0440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0440.md) · スコア 0.6667 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 68.3333,
        "reverse_margin": 68.3333
      },
      "new": "00af0458",
      "score": 69.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af0440",
      "score": 0.6667
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-4ddac49c2a54d7fc1bdf1ecdce511794"></a>

### v16.1.0 [`00af3e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3e90.md) FUN_00af3e90

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`0087124c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00871/0087124c.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 2. [`00a025e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a02/00a025e0.md) · スコア 80.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, insufficient_independent_call_anchors
- 3. [`00af0b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0b64.md) · スコア 54.285714 · 採用条件未達 · 順位差 -25.714286 / -25.714286 · short_function_requires_other_identity_evidence, instruction_coverage, insufficient_independent_call_anchors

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
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "0087124c",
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
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00a025e0",
      "score": 80.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "insufficient_independent_call_anchors"
        ],
        "margin": -25.714286,
        "reverse_margin": -25.714286
      },
      "new": "00af0b64",
      "score": 54.285714
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-5dec95c5781b5b8aebbfeb1e0e83e600"></a>

### v16.1.0 [`00af3eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3eac.md) FUN_00af3eac

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af0b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0b80.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00af0b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0b64.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00af0b80",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af0b64",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-b90cffe2965a5276dc75040e0dcdcf83"></a>

### v16.1.0 [`00af3ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af3/00af3ff0.md) FUN_00af3ff0

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af0cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0cc4.md) · スコア 0.0 · 採用条件未達 · 順位差 0.0 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 0.0,
        "reverse_margin": 0.0
      },
      "new": "00af0cc4",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-edc8e69a1fbb94306c5b0b6fe45e0dfa"></a>

### v16.1.0 [`00af400c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af4/00af400c.md) FUN_00af400c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af0ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0ce0.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00af0cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0cc4.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00af0ce0",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af0cc4",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-8b503f4ea60c99eb1363b25e3c19b386"></a>

### v16.1.0 [`00af406c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af4/00af406c.md) FUN_00af406c

`competing_candidates` 

呼出元 0件  · 呼出先 3件 [`008ba5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008ba5a8.md) [`008baa5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ba/008baa5c.md) [`008bb514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bb/008bb514.md)

- 1. [`00af0d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0d70.md) · スコア 20.0 · 採用条件未達 · 順位差 20.0 / 18.0 · short_function_requires_other_identity_evidence, instruction_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00631664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/00631664.md) · スコア 2.0 · 採用条件未達 · 順位差 -56.666667 / -18.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`006316ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316ac.md) · スコア 2.0 · 採用条件未達 · 順位差 -6.666667 / -18.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`00698db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00698/00698db0.md) · スコア 2.0 · 採用条件未達 · 順位差 -12.631579 / -18.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`00af0d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0d40.md) · スコア 2.0 · 採用条件未達 · 順位差 0.0 / -18.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          1.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": 20.0,
        "reverse_margin": 18.0
      },
      "new": "00af0d70",
      "score": 20.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -56.666667,
        "reverse_margin": -18.0
      },
      "new": "00631664",
      "score": 2.0
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -6.666667,
        "reverse_margin": -18.0
      },
      "new": "006316ac",
      "score": 2.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-cd76a1b568cb8c289073d1d01e17e519"></a>

### v16.1.0 [`00af409c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af4/00af409c.md) FUN_00af409c

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`005d9e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d9/005d9e4c.md) · スコア 34.285714 · 採用条件未達 · 順位差 -15.238095999999999 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 2. [`00628048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00628/00628048.md) · スコア 34.285714 · 採用条件未達 · 順位差 -37.14285700000001 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 3. [`00783888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/00783888.md) · スコア 34.285714 · 採用条件未達 · 順位差 -28.571429000000002 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 4. [`009a49c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a49c0.md) · スコア 34.285714 · 採用条件未達 · 順位差 -8.571429000000002 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 5. [`00af10fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af1/00af10fc.md) · スコア 34.285714 · 採用条件未達 · 順位差 -15.238095999999999 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors
- 6. [`00af0d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0d70.md) · スコア 0.0 · 採用条件未達 · 順位差 -20.0 / -34.285714 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -15.238095999999999,
        "reverse_margin": 0.0
      },
      "new": "005d9e4c",
      "score": 34.285714
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -37.14285700000001,
        "reverse_margin": 0.0
      },
      "new": "00628048",
      "score": 34.285714
    },
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.5714285714285714,
          0.5714285714285714
        ],
        "cfg_coverage": [
          0.0,
          0.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -28.571429000000002,
        "reverse_margin": 0.0
      },
      "new": "00783888",
      "score": 34.285714
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-de2c26b0821f509a1e6898cf732f1469"></a>

### v16.1.0 [`00af40b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af4/00af40b8.md) FUN_00af40b8

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af0d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0d8c.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00af0d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af0/00af0d70.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00af0d8c",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af0d70",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

<a id="review-800b9d239f986319676417ea159ad057"></a>

### v16.1.0 [`00af4428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af4/00af4428.md) FUN_00af4428

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af10fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af1/00af10fc.md) · スコア 0.0 · 採用条件未達 · 順位差 -49.52381 / 0.0 · short_function_requires_other_identity_evidence, instruction_coverage, cfg_coverage, unexplained_entry_return_or_effect_position, insufficient_independent_call_anchors

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": false,
      "evidence": {
        "coverage": [
          0.0,
          0.0
        ],
        "cfg_coverage": [
          0.0,
          1.0
        ],
        "mapped_data": 0,
        "held": [
          "short_function_requires_other_identity_evidence",
          "instruction_coverage",
          "cfg_coverage",
          "unexplained_entry_return_or_effect_position",
          "insufficient_independent_call_anchors"
        ],
        "margin": -49.52381,
        "reverse_margin": 0.0
      },
      "new": "00af10fc",
      "score": 0.0
    }
  ],
  "ranking_method": "instruction_blocks"
}
~~~

<a id="review-35bb8cff3e8e7853f60fd19e6cd8e744"></a>

### v16.1.0 [`00af4444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00af4/00af4444.md) FUN_00af4444

`competing_candidates` 

呼出元 0件  · 呼出先 0件 

- 1. [`00af1118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af1/00af1118.md) · スコア 84.0 · 採用条件未達 · 順位差 82.2857 / 82.2857 · 
- 2. [`00af10fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00af1/00af10fc.md) · スコア 1.7143 · 採用条件未達 · 順位差 — / — · 

~~~json
{
  "initial_reason": "candidate_for_unmatched_old_function",
  "order": "score_descending_then_address",
  "ranked_candidates": [
    {
      "eligible": "",
      "evidence": {
        "margin": 82.2857,
        "reverse_margin": 82.2857
      },
      "new": "00af1118",
      "score": 84.0
    },
    {
      "eligible": "",
      "evidence": {},
      "new": "00af10fc",
      "score": 1.7143
    }
  ],
  "ranking_method": "initial_matcher"
}
~~~

