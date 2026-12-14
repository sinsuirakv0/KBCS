# v16.0.4 → v16.1.0 · 最優先の変更候補 (82)

[一覧の目次](README.md)

<a id="compare-f47dc78602708979182dbf42b30047ac"></a>

### [`00c22660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22660.md) → [`00c25f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c25/00c25f9c.md) FUN_00c25f9c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) · 呼出先 5件 [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 2件 [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) · 呼出先 5件 [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.83% / 新版 96.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c25ff4",
      "incomplete_value": true,
      "site": "00c25ff8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c226b8",
      "incomplete_value": true,
      "site": "00c226bc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c25fe8",
      "incomplete_value": false,
      "site": "00c25ff8",
      "value": [
        "leaf",
        "const:c3ac08:8"
      ]
    },
    "old": {
      "definition_site": "00c226ac",
      "incomplete_value": false,
      "site": "00c226bc",
      "value": [
        "leaf",
        "const:c372cc:8"
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c25fc0",
      "READ",
      [
        "storage",
        "00c9d020",
        null,
        "pointer"
      ]
    ],
    [
      "00c25fc4",
      "DATA",
      [
        "storage",
        "01128f08",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c25fc8",
      "READ",
      [
        "storage",
        "01128f08",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c25fc0",
      "READ",
      [
        "storage",
        "00ca0d40",
        null,
        "pointer"
      ]
    ],
    [
      "00c25fc4",
      "DATA",
      [
        "storage",
        "01157d78",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c25fc8",
      "READ",
      [
        "storage",
        "01157d78",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c226bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22660.md#insn-00c226bc) · [`00c22678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22660.md#insn-00c22678) · [`00c22684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22660.md#insn-00c22684)
- 新版 [`00c25ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c25/00c25f9c.md#insn-00c25ff8) · [`00c25fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c25/00c25f9c.md#insn-00c25fb4) · [`00c25fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c25/00c25f9c.md#insn-00c25fc0)

~~~diff
- 00c226bc ["INT_ADD", "register:40f0:8", ["const:c226bc:8", "const:4:8"]]
- 00c226bc ["CALL", null, ["callee:00c62b30:8"]]
+ 00c25ff8 ["INT_ADD", "register:40f0:8", ["const:c25ff8:8", "const:4:8"]]
+ 00c25ff8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c226bc bytes d5f20094
+ 00c25ff8 bytes cef20094
- 00c22678 ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c25fb4 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c22678 bytes d40300f0
+ 00c25fb4 bytes d40300f0
- 00c22684 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:20:8"]]
- 00c22684 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c25fc0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d40:8"]]
+ 00c25fc0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c22684 bytes 941240f9
+ 00c25fc0 bytes 94a246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e17d00252a12bbb94300d18588061ddc"></a>

### [`00c2278c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c2278c.md) → [`00c260c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c260c8.md) FUN_00c260c8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) · 呼出先 5件 [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 2件 [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) · 呼出先 5件 [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c260ec",
      "incomplete_value": true,
      "site": "00c260f0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:348:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c227b0",
      "incomplete_value": true,
      "site": "00c227b4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:628:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c260f8",
      "incomplete_value": true,
      "site": "00c260fc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c227bc",
      "incomplete_value": true,
      "site": "00c227c0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c26120",
      "incomplete_value": true,
      "site": "00c26124",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:348:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c227e4",
      "incomplete_value": true,
      "site": "00c227e8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:628:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c260ec",
      "READ",
      [
        "storage",
        "00c9c628",
        null,
        "pointer"
      ]
    ],
    [
      "00c260f0",
      "DATA",
      [
        "storage",
        "01128f18",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c260f4",
      "READ",
      [
        "storage",
        "01128f18",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c260ec",
      "READ",
      [
        "storage",
        "00ca0348",
        null,
        "pointer"
      ]
    ],
    [
      "00c260f0",
      "DATA",
      [
        "storage",
        "01157d88",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c260f4",
      "READ",
      [
        "storage",
        "01157d88",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c227e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c2278c.md#insn-00c227e8) · [`00c227a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c2278c.md#insn-00c227a4) · [`00c227b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c2278c.md#insn-00c227b0)
- 新版 [`00c26124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c260c8.md#insn-00c26124) · [`00c260e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c260c8.md#insn-00c260e0) · [`00c260ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c260c8.md#insn-00c260ec)

~~~diff
- 00c227e8 ["INT_ADD", "register:40f0:8", ["const:c227e8:8", "const:4:8"]]
- 00c227e8 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c26124 ["INT_ADD", "register:40f0:8", ["const:c26124:8", "const:4:8"]]
+ 00c26124 ["CALL", null, ["callee:00c62b30:8"]]
- 00c227e8 bytes 8af20094
+ 00c26124 bytes 83f20094
- 00c227a4 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c260e0 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c227a4 bytes d40300d0
+ 00c260e0 bytes d40300d0
- 00c227b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00c227b0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c260ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:348:8"]]
+ 00c260ec ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c227b0 bytes 941643f9
+ 00c260ec bytes 94a641f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94dd0f0ddde0c50c8e5d696ecdb42cee"></a>

### [`00c228b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c228b8.md) → [`00c261f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c261f4.md) FUN_00c261f4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) · 呼出先 5件 [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 2件 [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) · 呼出先 5件 [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26218",
      "incomplete_value": true,
      "site": "00c2621c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c228dc",
      "incomplete_value": true,
      "site": "00c228e0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c26224",
      "incomplete_value": true,
      "site": "00c26228",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c228e8",
      "incomplete_value": true,
      "site": "00c228ec",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2624c",
      "incomplete_value": true,
      "site": "00c26250",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22910",
      "incomplete_value": true,
      "site": "00c22914",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c26218",
      "READ",
      [
        "storage",
        "00c9d040",
        null,
        "pointer"
      ]
    ],
    [
      "00c2621c",
      "DATA",
      [
        "storage",
        "01128f28",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c26220",
      "READ",
      [
        "storage",
        "01128f28",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c26218",
      "READ",
      [
        "storage",
        "00ca0d60",
        null,
        "pointer"
      ]
    ],
    [
      "00c2621c",
      "DATA",
      [
        "storage",
        "01157d98",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c26220",
      "READ",
      [
        "storage",
        "01157d98",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c22914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c228b8.md#insn-00c22914) · [`00c228d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c228b8.md#insn-00c228d0) · [`00c228dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c228b8.md#insn-00c228dc)
- 新版 [`00c26250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c261f4.md#insn-00c26250) · [`00c2620c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c261f4.md#insn-00c2620c) · [`00c26218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c261f4.md#insn-00c26218)

~~~diff
- 00c22914 ["INT_ADD", "register:40f0:8", ["const:c22914:8", "const:4:8"]]
- 00c22914 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c26250 ["INT_ADD", "register:40f0:8", ["const:c26250:8", "const:4:8"]]
+ 00c26250 ["CALL", null, ["callee:00c62b30:8"]]
- 00c22914 bytes 3ff20094
+ 00c26250 bytes 38f20094
- 00c228d0 ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c2620c ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c228d0 bytes d40300f0
+ 00c2620c bytes d40300d0
- 00c228dc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
- 00c228dc ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c26218 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d60:8"]]
+ 00c26218 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c228dc bytes 942240f9
+ 00c26218 bytes 94b246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d56157fc2d532caf6f4819f5264fb4f"></a>

### [`00c229e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c229e4.md) → [`00c26320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26320.md) FUN_00c26320

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) · 呼出先 5件 [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 2件 [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) · 呼出先 5件 [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.65% / 新版 93.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26344",
      "incomplete_value": true,
      "site": "00c26348",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22a08",
      "incomplete_value": true,
      "site": "00c22a0c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c26378",
      "incomplete_value": true,
      "site": "00c2637c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22a3c",
      "incomplete_value": true,
      "site": "00c22a40",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2636c",
      "incomplete_value": false,
      "site": "00c2637c",
      "value": [
        "leaf",
        "const:c3ac08:8"
      ]
    },
    "old": {
      "definition_site": "00c22a30",
      "incomplete_value": false,
      "site": "00c22a40",
      "value": [
        "leaf",
        "const:c372cc:8"
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c26344",
      "READ",
      [
        "storage",
        "00c9d050",
        null,
        "pointer"
      ]
    ],
    [
      "00c26348",
      "DATA",
      [
        "storage",
        "01128fb8",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c2634c",
      "READ",
      [
        "storage",
        "01128fb8",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c26344",
      "READ",
      [
        "storage",
        "00ca0d70",
        null,
        "pointer"
      ]
    ],
    [
      "00c26348",
      "DATA",
      [
        "storage",
        "01157e28",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c2634c",
      "READ",
      [
        "storage",
        "01157e28",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c22a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c229e4.md#insn-00c22a40) · [`00c229fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c229e4.md#insn-00c229fc) · [`00c22a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c229e4.md#insn-00c22a08)
- 新版 [`00c2637c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26320.md#insn-00c2637c) · [`00c26338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26320.md#insn-00c26338) · [`00c26344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26320.md#insn-00c26344)

~~~diff
- 00c22a40 ["INT_ADD", "register:40f0:8", ["const:c22a40:8", "const:4:8"]]
- 00c22a40 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c2637c ["INT_ADD", "register:40f0:8", ["const:c2637c:8", "const:4:8"]]
+ 00c2637c ["CALL", null, ["callee:00c62b30:8"]]
- 00c22a40 bytes f4f10094
+ 00c2637c bytes edf10094
- 00c229fc ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c26338 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c229fc bytes d40300f0
+ 00c26338 bytes d40300d0
- 00c22a08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:50:8"]]
- 00c22a08 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c26344 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d70:8"]]
+ 00c26344 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c22a08 bytes 942a40f9
+ 00c26344 bytes 94ba46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07e9c18a0487fbece1a0aba808cb7f25"></a>

### [`00c22b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22b10.md) → [`00c2644c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c2644c.md) FUN_00c2644c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) · 呼出先 5件 [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 2件 [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) · 呼出先 5件 [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26470",
      "incomplete_value": true,
      "site": "00c26474",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22b34",
      "incomplete_value": true,
      "site": "00c22b38",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c2647c",
      "incomplete_value": true,
      "site": "00c26480",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22b40",
      "incomplete_value": true,
      "site": "00c22b44",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c264a4",
      "incomplete_value": true,
      "site": "00c264a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22b68",
      "incomplete_value": true,
      "site": "00c22b6c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c26470",
      "READ",
      [
        "storage",
        "00c9d060",
        null,
        "pointer"
      ]
    ],
    [
      "00c26474",
      "DATA",
      [
        "storage",
        "01128fc8",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c26478",
      "READ",
      [
        "storage",
        "01128fc8",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c26470",
      "READ",
      [
        "storage",
        "00ca0d80",
        null,
        "pointer"
      ]
    ],
    [
      "00c26474",
      "DATA",
      [
        "storage",
        "01157e38",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c26478",
      "READ",
      [
        "storage",
        "01157e38",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c22b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22b10.md#insn-00c22b6c) · [`00c22b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22b10.md#insn-00c22b28) · [`00c22b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22b10.md#insn-00c22b34)
- 新版 [`00c264a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c2644c.md#insn-00c264a8) · [`00c26464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c2644c.md#insn-00c26464) · [`00c26470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c2644c.md#insn-00c26470)

~~~diff
- 00c22b6c ["INT_ADD", "register:40f0:8", ["const:c22b6c:8", "const:4:8"]]
- 00c22b6c ["CALL", null, ["callee:00c62b30:8"]]
+ 00c264a8 ["INT_ADD", "register:40f0:8", ["const:c264a8:8", "const:4:8"]]
+ 00c264a8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c22b6c bytes a9f10094
+ 00c264a8 bytes a2f10094
- 00c22b28 ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c26464 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c22b28 bytes d40300f0
+ 00c26464 bytes d40300d0
- 00c22b34 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
- 00c22b34 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c26470 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00c26470 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c22b34 bytes 943240f9
+ 00c26470 bytes 94c246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9e0ff97d2c0656845e756fe0c742675"></a>

### [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) → [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) FUN_00c26578

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00c263b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md) [`00c26504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md) · 呼出先 40件 [`00c1e874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md) [`00c20ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c20ee4.md) [`00c21010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c21/00c21010.md) [`00c2113c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c21/00c2113c.md) [`00c21268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c21/00c21268.md)
- 新版 呼出元 2件 [`00c29cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29cf0.md) [`00c29e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29e40.md) · 呼出先 40件 [`00c221b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c221b0.md) [`00c24820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c24820.md) [`00c2494c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c2494c.md) [`00c24a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c24a78.md) [`00c24ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c24ba4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.59% / 新版 88.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 13件

アドレスに依存する影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c265ac",
      "incomplete_value": false,
      "site": "00c265ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:710:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22c70",
      "incomplete_value": false,
      "site": "00c22c70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c94000:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2673c",
      "incomplete_value": true,
      "site": "00c2673c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22e00",
      "incomplete_value": true,
      "site": "00c22e00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26774",
      "incomplete_value": true,
      "site": "00c26778",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c22e38",
      "incomplete_value": true,
      "site": "00c22e3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 32,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c265ac",
      "DATA",
      [
        "storage",
        "00c949f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c26734",
      "READ",
      [
        "storage",
        "00c9d068",
        null,
        "pointer"
      ]
    ],
    [
      "00c2673c",
      "DATA",
      [
        "storage",
        "00c96d00",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "00c265ac",
      "DATA",
      [
        "storage",
        "00c98710",
        null,
        "undefined *"
      ]
    ],
    [
      "00c26734",
      "READ",
      [
        "storage",
        "00ca0d88",
        null,
        "pointer"
      ]
    ],
    [
      "00c2673c",
      "DATA",
      [
        "storage",
        "00c9aa20",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c22c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md#insn-00c22c60) · [`00c22c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md#insn-00c22c64) · [`00c22ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md#insn-00c22ce4)
- 新版 [`00c2659c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md#insn-00c2659c) · [`00c265a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md#insn-00c265a0) · [`00c26620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md#insn-00c26620)

~~~diff
- 00c22c60 ["COPY", "register:4048:8", ["const:c94000:8"]]
+ 00c2659c ["COPY", "register:4048:8", ["const:c98000:8"]]
- 00c22c60 bytes 890300d0
+ 00c2659c bytes 890300d0
- 00c22c64 ["COPY", "tmp:0:8", ["const:9f0:8"]]
- 00c22c64 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c22c64 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c22c64 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c265a0 ["COPY", "tmp:0:8", ["const:710:8"]]
+ 00c265a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c265a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c265a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c22c64 bytes 29c12791
+ 00c265a0 bytes 29411c91
- 00c22ce4 ["INT_ADD", "register:40f0:8", ["const:c22ce4:8", "const:4:8"]]
- 00c22ce4 ["CALL", null, ["callee:00c221b0:8"]]
+ 00c26620 ["INT_ADD", "register:40f0:8", ["const:c26620:8", "const:4:8"]]
+ 00c26620 ["CALL", null, ["callee:00c221b0:8"]]
- 00c22ce4 bytes e4eeff97
+ 00c26620 bytes e4eeff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67f86cfb382bcba2c45d22ec0a90fd15"></a>

### [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) → [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) FUN_00c26bc8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c2657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md) · 呼出先 33件 [`00c1e874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md) [`00c235f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c235f0.md) [`00c23734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23734.md) [`00c23878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23878.md) [`00c239bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c239bc.md)
- 新版 呼出元 1件 [`00c29eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29eb8.md) · 呼出先 33件 [`00c221b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c22/00c221b0.md) [`00c26f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26f2c.md) [`00c27070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27070.md) [`00c271b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c271b4.md) [`00c272f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c272f8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.82% / 新版 98.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26bf8",
      "incomplete_value": false,
      "site": "00c26bf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:710:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c232bc",
      "incomplete_value": false,
      "site": "00c232bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c94000:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c26bf8",
      "DATA",
      [
        "storage",
        "00c949f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c26bf8",
      "DATA",
      [
        "storage",
        "00c98710",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c232ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md#insn-00c232ac) · [`00c232b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md#insn-00c232b0) · [`00c23330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md#insn-00c23330)
- 新版 [`00c26be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md#insn-00c26be8) · [`00c26bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md#insn-00c26bec) · [`00c26c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md#insn-00c26c6c)

~~~diff
- 00c232ac ["COPY", "register:4048:8", ["const:c94000:8"]]
+ 00c26be8 ["COPY", "register:4048:8", ["const:c98000:8"]]
- 00c232ac bytes 890300b0
+ 00c26be8 bytes 890300d0
- 00c232b0 ["COPY", "tmp:0:8", ["const:9f0:8"]]
- 00c232b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c232b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c232b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c26bec ["COPY", "tmp:0:8", ["const:710:8"]]
+ 00c26bec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c26bec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c26bec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c232b0 bytes 29c12791
+ 00c26bec bytes 29411c91
- 00c23330 ["INT_ADD", "register:40f0:8", ["const:c23330:8", "const:4:8"]]
- 00c23330 ["CALL", null, ["callee:00c221b0:8"]]
+ 00c26c6c ["INT_ADD", "register:40f0:8", ["const:c26c6c:8", "const:4:8"]]
+ 00c26c6c ["CALL", null, ["callee:00c221b0:8"]]
- 00c23330 bytes 51edff97
+ 00c26c6c bytes 51edff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-540d30400c225777bcc05b46a0fd1a2a"></a>

### [`00c235f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c235f0.md) → [`00c26f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26f2c.md) FUN_00c26f2c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c26f50",
      "incomplete_value": true,
      "site": "00c26f54",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:3c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23614",
      "incomplete_value": true,
      "site": "00c23618",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:6a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c26f5c",
      "incomplete_value": true,
      "site": "00c26f60",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23620",
      "incomplete_value": true,
      "site": "00c23624",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c26f84",
      "incomplete_value": true,
      "site": "00c26f88",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:3c8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23648",
      "incomplete_value": true,
      "site": "00c2364c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:6a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c26f50",
      "READ",
      [
        "storage",
        "00c9c6a8",
        null,
        "pointer"
      ]
    ],
    [
      "00c26f54",
      "DATA",
      [
        "storage",
        "01128e98",
        "_ZNSt6__ndk17collateIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c26f58",
      "READ",
      [
        "storage",
        "01128e98",
        "_ZNSt6__ndk17collateIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c26f50",
      "READ",
      [
        "storage",
        "00ca03c8",
        null,
        "pointer"
      ]
    ],
    [
      "00c26f54",
      "DATA",
      [
        "storage",
        "01157d08",
        "_ZNSt6__ndk17collateIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c26f58",
      "READ",
      [
        "storage",
        "01157d08",
        "_ZNSt6__ndk17collateIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2364c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c235f0.md#insn-00c2364c) · [`00c23608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c235f0.md#insn-00c23608) · [`00c23614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c235f0.md#insn-00c23614)
- 新版 [`00c26f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26f2c.md#insn-00c26f88) · [`00c26f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26f2c.md#insn-00c26f44) · [`00c26f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26f2c.md#insn-00c26f50)

~~~diff
- 00c2364c ["INT_ADD", "register:40f0:8", ["const:c2364c:8", "const:4:8"]]
- 00c2364c ["CALL", null, ["callee:00c62b30:8"]]
+ 00c26f88 ["INT_ADD", "register:40f0:8", ["const:c26f88:8", "const:4:8"]]
+ 00c26f88 ["CALL", null, ["callee:00c62b30:8"]]
- 00c2364c bytes f1ee0094
+ 00c26f88 bytes eaee0094
- 00c23608 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c26f44 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c23608 bytes d40300b0
+ 00c26f44 bytes d40300d0
- 00c23614 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:6a8:8"]]
- 00c23614 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c26f50 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:3c8:8"]]
+ 00c26f50 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c23614 bytes 945643f9
+ 00c26f50 bytes 94e641f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce63e63a1a9af3061ff70726be067867"></a>

### [`00c23734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23734.md) → [`00c27070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27070.md) FUN_00c27070

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27094",
      "incomplete_value": true,
      "site": "00c27098",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:c58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23758",
      "incomplete_value": true,
      "site": "00c2375c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:f38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c270a0",
      "incomplete_value": true,
      "site": "00c270a4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23764",
      "incomplete_value": true,
      "site": "00c23768",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c270c8",
      "incomplete_value": true,
      "site": "00c270cc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2378c",
      "incomplete_value": true,
      "site": "00c23790",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27094",
      "READ",
      [
        "storage",
        "00c9cf38",
        null,
        "pointer"
      ]
    ],
    [
      "00c27098",
      "DATA",
      [
        "storage",
        "01128ea8",
        "_ZNSt6__ndk17collateIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c2709c",
      "READ",
      [
        "storage",
        "01128ea8",
        "_ZNSt6__ndk17collateIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27094",
      "READ",
      [
        "storage",
        "00ca0c58",
        null,
        "pointer"
      ]
    ],
    [
      "00c27098",
      "DATA",
      [
        "storage",
        "01157d18",
        "_ZNSt6__ndk17collateIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c2709c",
      "READ",
      [
        "storage",
        "01157d18",
        "_ZNSt6__ndk17collateIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c23790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23734.md#insn-00c23790) · [`00c2374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23734.md#insn-00c2374c) · [`00c23758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23734.md#insn-00c23758)
- 新版 [`00c270cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27070.md#insn-00c270cc) · [`00c27088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27070.md#insn-00c27088) · [`00c27094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27070.md#insn-00c27094)

~~~diff
- 00c23790 ["INT_ADD", "register:40f0:8", ["const:c23790:8", "const:4:8"]]
- 00c23790 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c270cc ["INT_ADD", "register:40f0:8", ["const:c270cc:8", "const:4:8"]]
+ 00c270cc ["CALL", null, ["callee:00c62b30:8"]]
- 00c23790 bytes a0ee0094
+ 00c270cc bytes 99ee0094
- 00c2374c ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27088 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c2374c bytes d40300b0
+ 00c27088 bytes d40300b0
- 00c23758 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f38:8"]]
- 00c23758 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27094 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c58:8"]]
+ 00c27094 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c23758 bytes 949e47f9
+ 00c27094 bytes 942e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-804db78cdaf0e15b21ea0a5f39facb1f"></a>

### [`00c23878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23878.md) → [`00c271b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c271b4.md) FUN_00c271b4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c271d8",
      "incomplete_value": true,
      "site": "00c271dc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2389c",
      "incomplete_value": true,
      "site": "00c238a0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c271e4",
      "incomplete_value": true,
      "site": "00c271e8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c238a8",
      "incomplete_value": true,
      "site": "00c238ac",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2720c",
      "incomplete_value": true,
      "site": "00c27210",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              [
                "leaf",
                "const:c80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c238d0",
      "incomplete_value": true,
      "site": "00c238d4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              [
                "leaf",
                "const:f60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c271d8",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00c271dc",
      "DATA",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c271e0",
      "READ",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c271d8",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00c271dc",
      "DATA",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c271e0",
      "READ",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c238d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23878.md#insn-00c238d4) · [`00c23890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23878.md#insn-00c23890) · [`00c2389c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23878.md#insn-00c2389c)
- 新版 [`00c27210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c271b4.md#insn-00c27210) · [`00c271cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c271b4.md#insn-00c271cc) · [`00c271d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c271b4.md#insn-00c271d8)

~~~diff
- 00c238d4 ["INT_ADD", "register:40f0:8", ["const:c238d4:8", "const:4:8"]]
- 00c238d4 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27210 ["INT_ADD", "register:40f0:8", ["const:c27210:8", "const:4:8"]]
+ 00c27210 ["CALL", null, ["callee:00c62b30:8"]]
- 00c238d4 bytes 4fee0094
+ 00c27210 bytes 48ee0094
- 00c23890 ["COPY", "register:40a0:8", ["const:c9b000:8"]]
+ 00c271cc ["COPY", "register:40a0:8", ["const:c9f000:8"]]
- 00c23890 bytes d4030090
+ 00c271cc bytes d4030090
- 00c2389c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f60:8"]]
- 00c2389c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c271d8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c80:8"]]
+ 00c271d8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2389c bytes 94b247f9
+ 00c271d8 bytes 944246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3aba04287c461e239ec6d7582531825"></a>

### [`00c239bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c239bc.md) → [`00c272f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c272f8.md) FUN_00c272f8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2731c",
      "incomplete_value": true,
      "site": "00c27320",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c239e0",
      "incomplete_value": true,
      "site": "00c239e4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c27328",
      "incomplete_value": true,
      "site": "00c2732c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c239ec",
      "incomplete_value": true,
      "site": "00c239f0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27350",
      "incomplete_value": true,
      "site": "00c27354",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23a14",
      "incomplete_value": true,
      "site": "00c23a18",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2731c",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c27320",
      "DATA",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27324",
      "READ",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c2731c",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c27320",
      "DATA",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27324",
      "READ",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c23a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c239bc.md#insn-00c23a18) · [`00c239d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c239bc.md#insn-00c239d4) · [`00c239e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c239bc.md#insn-00c239e0)
- 新版 [`00c27354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c272f8.md#insn-00c27354) · [`00c27310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c272f8.md#insn-00c27310) · [`00c2731c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c272f8.md#insn-00c2731c)

~~~diff
- 00c23a18 ["INT_ADD", "register:40f0:8", ["const:c23a18:8", "const:4:8"]]
- 00c23a18 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27354 ["INT_ADD", "register:40f0:8", ["const:c27354:8", "const:4:8"]]
+ 00c27354 ["CALL", null, ["callee:00c62b30:8"]]
- 00c23a18 bytes feed0094
+ 00c27354 bytes f7ed0094
- 00c239d4 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27310 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c239d4 bytes d40300b0
+ 00c27310 bytes d40300b0
- 00c239e0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00c239e0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2731c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b90:8"]]
+ 00c2731c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c239e0 bytes 943a47f9
+ 00c2731c bytes 94ca45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2fedc54c5dd6d00c0b4ef58a55408d9"></a>

### [`00c23b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23b00.md) → [`00c2743c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2743c.md) FUN_00c2743c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27460",
      "incomplete_value": true,
      "site": "00c27464",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:908:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23b24",
      "incomplete_value": true,
      "site": "00c23b28",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:be8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c2746c",
      "incomplete_value": true,
      "site": "00c27470",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23b30",
      "incomplete_value": true,
      "site": "00c23b34",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27494",
      "incomplete_value": true,
      "site": "00c27498",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:908:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23b58",
      "incomplete_value": true,
      "site": "00c23b5c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:be8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27460",
      "READ",
      [
        "storage",
        "00c9cbe8",
        null,
        "pointer"
      ]
    ],
    [
      "00c27464",
      "DATA",
      [
        "storage",
        "01129168",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27468",
      "READ",
      [
        "storage",
        "01129168",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27460",
      "READ",
      [
        "storage",
        "00ca0908",
        null,
        "pointer"
      ]
    ],
    [
      "00c27464",
      "DATA",
      [
        "storage",
        "01157fd8",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27468",
      "READ",
      [
        "storage",
        "01157fd8",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c23b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23b00.md#insn-00c23b5c) · [`00c23b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23b00.md#insn-00c23b18) · [`00c23b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23b00.md#insn-00c23b24)
- 新版 [`00c27498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2743c.md#insn-00c27498) · [`00c27454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2743c.md#insn-00c27454) · [`00c27460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2743c.md#insn-00c27460)

~~~diff
- 00c23b5c ["INT_ADD", "register:40f0:8", ["const:c23b5c:8", "const:4:8"]]
- 00c23b5c ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27498 ["INT_ADD", "register:40f0:8", ["const:c27498:8", "const:4:8"]]
+ 00c27498 ["CALL", null, ["callee:00c62b30:8"]]
- 00c23b5c bytes aded0094
+ 00c27498 bytes a6ed0094
- 00c23b18 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27454 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c23b18 bytes d40300b0
+ 00c27454 bytes d40300b0
- 00c23b24 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:be8:8"]]
- 00c23b24 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27460 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:908:8"]]
+ 00c27460 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c23b24 bytes 94f645f9
+ 00c27460 bytes 948644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6dd76649cd8b5902f38621221fe10c05"></a>

### [`00c23c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23c44.md) → [`00c27580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27580.md) FUN_00c27580

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c275a4",
      "incomplete_value": true,
      "site": "00c275a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23c68",
      "incomplete_value": true,
      "site": "00c23c6c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c275b0",
      "incomplete_value": true,
      "site": "00c275b4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23c74",
      "incomplete_value": true,
      "site": "00c23c78",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c275d8",
      "incomplete_value": true,
      "site": "00c275dc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23c9c",
      "incomplete_value": true,
      "site": "00c23ca0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c275a4",
      "READ",
      [
        "storage",
        "00c9cf58",
        null,
        "pointer"
      ]
    ],
    [
      "00c275a8",
      "DATA",
      [
        "storage",
        "01129188",
        "_ZNSt6__ndk17codecvtIDsc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c275ac",
      "READ",
      [
        "storage",
        "01129188",
        "_ZNSt6__ndk17codecvtIDsc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c275a4",
      "READ",
      [
        "storage",
        "00ca0c78",
        null,
        "pointer"
      ]
    ],
    [
      "00c275a8",
      "DATA",
      [
        "storage",
        "01157ff8",
        "_ZNSt6__ndk17codecvtIDsc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c275ac",
      "READ",
      [
        "storage",
        "01157ff8",
        "_ZNSt6__ndk17codecvtIDsc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c23ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23c44.md#insn-00c23ca0) · [`00c23c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23c44.md#insn-00c23c5c) · [`00c23c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23c44.md#insn-00c23c68)
- 新版 [`00c275dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27580.md#insn-00c275dc) · [`00c27598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27580.md#insn-00c27598) · [`00c275a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27580.md#insn-00c275a4)

~~~diff
- 00c23ca0 ["INT_ADD", "register:40f0:8", ["const:c23ca0:8", "const:4:8"]]
- 00c23ca0 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c275dc ["INT_ADD", "register:40f0:8", ["const:c275dc:8", "const:4:8"]]
+ 00c275dc ["CALL", null, ["callee:00c62b30:8"]]
- 00c23ca0 bytes 5ced0094
+ 00c275dc bytes 55ed0094
- 00c23c5c ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27598 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c23c5c bytes d40300b0
+ 00c27598 bytes d40300b0
- 00c23c68 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f58:8"]]
- 00c23c68 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c275a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c78:8"]]
+ 00c275a4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c23c68 bytes 94ae47f9
+ 00c275a4 bytes 943e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94162d8a448b05401a17c4cadf7c9fb7"></a>

### [`00c23d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23d88.md) → [`00c276c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c276c4.md) FUN_00c276c4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c276e8",
      "incomplete_value": true,
      "site": "00c276ec",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23dac",
      "incomplete_value": true,
      "site": "00c23db0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c276f4",
      "incomplete_value": true,
      "site": "00c276f8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23db8",
      "incomplete_value": true,
      "site": "00c23dbc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2771c",
      "incomplete_value": true,
      "site": "00c27720",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23de0",
      "incomplete_value": true,
      "site": "00c23de4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c276e8",
      "READ",
      [
        "storage",
        "00c9cf68",
        null,
        "pointer"
      ]
    ],
    [
      "00c276ec",
      "DATA",
      [
        "storage",
        "011291a8",
        "_ZNSt6__ndk17codecvtIDic9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c276f0",
      "READ",
      [
        "storage",
        "011291a8",
        "_ZNSt6__ndk17codecvtIDic9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c276e8",
      "READ",
      [
        "storage",
        "00ca0c88",
        null,
        "pointer"
      ]
    ],
    [
      "00c276ec",
      "DATA",
      [
        "storage",
        "01158018",
        "_ZNSt6__ndk17codecvtIDic9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c276f0",
      "READ",
      [
        "storage",
        "01158018",
        "_ZNSt6__ndk17codecvtIDic9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c23de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23d88.md#insn-00c23de4) · [`00c23da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23d88.md#insn-00c23da0) · [`00c23dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23d88.md#insn-00c23dac)
- 新版 [`00c27720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c276c4.md#insn-00c27720) · [`00c276dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c276c4.md#insn-00c276dc) · [`00c276e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c276c4.md#insn-00c276e8)

~~~diff
- 00c23de4 ["INT_ADD", "register:40f0:8", ["const:c23de4:8", "const:4:8"]]
- 00c23de4 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27720 ["INT_ADD", "register:40f0:8", ["const:c27720:8", "const:4:8"]]
+ 00c27720 ["CALL", null, ["callee:00c62b30:8"]]
- 00c23de4 bytes 0bed0094
+ 00c27720 bytes 04ed0094
- 00c23da0 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c276dc ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c23da0 bytes d40300b0
+ 00c276dc bytes d40300b0
- 00c23dac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f68:8"]]
- 00c23dac ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c276e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c88:8"]]
+ 00c276e8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c23dac bytes 94b647f9
+ 00c276e8 bytes 944646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78e73a21ae6cf67ecc25fe16be6ab1d4"></a>

### [`00c23ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23ecc.md) → [`00c27808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27808.md) FUN_00c27808

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2782c",
      "incomplete_value": true,
      "site": "00c27830",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23ef0",
      "incomplete_value": true,
      "site": "00c23ef4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c27838",
      "incomplete_value": true,
      "site": "00c2783c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23efc",
      "incomplete_value": true,
      "site": "00c23f00",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27860",
      "incomplete_value": true,
      "site": "00c27864",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c23f24",
      "incomplete_value": true,
      "site": "00c23f28",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2782c",
      "READ",
      [
        "storage",
        "00c9cf78",
        null,
        "pointer"
      ]
    ],
    [
      "00c27830",
      "DATA",
      [
        "storage",
        "01129198",
        "_ZNSt6__ndk17codecvtIDsDu9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27834",
      "READ",
      [
        "storage",
        "01129198",
        "_ZNSt6__ndk17codecvtIDsDu9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c2782c",
      "READ",
      [
        "storage",
        "00ca0c98",
        null,
        "pointer"
      ]
    ],
    [
      "00c27830",
      "DATA",
      [
        "storage",
        "01158008",
        "_ZNSt6__ndk17codecvtIDsDu9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27834",
      "READ",
      [
        "storage",
        "01158008",
        "_ZNSt6__ndk17codecvtIDsDu9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c23f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23ecc.md#insn-00c23f28) · [`00c23ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23ecc.md#insn-00c23ee4) · [`00c23ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c23ecc.md#insn-00c23ef0)
- 新版 [`00c27864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27808.md#insn-00c27864) · [`00c27820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27808.md#insn-00c27820) · [`00c2782c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27808.md#insn-00c2782c)

~~~diff
- 00c23f28 ["INT_ADD", "register:40f0:8", ["const:c23f28:8", "const:4:8"]]
- 00c23f28 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27864 ["INT_ADD", "register:40f0:8", ["const:c27864:8", "const:4:8"]]
+ 00c27864 ["CALL", null, ["callee:00c62b30:8"]]
- 00c23f28 bytes baec0094
+ 00c27864 bytes b3ec0094
- 00c23ee4 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27820 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c23ee4 bytes d40300b0
+ 00c27820 bytes d40300b0
- 00c23ef0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
- 00c23ef0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2782c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c98:8"]]
+ 00c2782c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c23ef0 bytes 94be47f9
+ 00c2782c bytes 944e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d58638b300b73b69dbc2cd6d0e663b1"></a>

### [`00c24010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24010.md) → [`00c2794c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2794c.md) FUN_00c2794c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27970",
      "incomplete_value": true,
      "site": "00c27974",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:ca8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24034",
      "incomplete_value": true,
      "site": "00c24038",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c2797c",
      "incomplete_value": true,
      "site": "00c27980",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24040",
      "incomplete_value": true,
      "site": "00c24044",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c279a4",
      "incomplete_value": true,
      "site": "00c279a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:ca8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24068",
      "incomplete_value": true,
      "site": "00c2406c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27970",
      "READ",
      [
        "storage",
        "00c9cf88",
        null,
        "pointer"
      ]
    ],
    [
      "00c27974",
      "DATA",
      [
        "storage",
        "011291b8",
        "_ZNSt6__ndk17codecvtIDiDu9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27978",
      "READ",
      [
        "storage",
        "011291b8",
        "_ZNSt6__ndk17codecvtIDiDu9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27970",
      "READ",
      [
        "storage",
        "00ca0ca8",
        null,
        "pointer"
      ]
    ],
    [
      "00c27974",
      "DATA",
      [
        "storage",
        "01158028",
        "_ZNSt6__ndk17codecvtIDiDu9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27978",
      "READ",
      [
        "storage",
        "01158028",
        "_ZNSt6__ndk17codecvtIDiDu9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2406c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24010.md#insn-00c2406c) · [`00c24028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24010.md#insn-00c24028) · [`00c24034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24010.md#insn-00c24034)
- 新版 [`00c279a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2794c.md#insn-00c279a8) · [`00c27964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2794c.md#insn-00c27964) · [`00c27970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c2794c.md#insn-00c27970)

~~~diff
- 00c2406c ["INT_ADD", "register:40f0:8", ["const:c2406c:8", "const:4:8"]]
- 00c2406c ["CALL", null, ["callee:00c62b30:8"]]
+ 00c279a8 ["INT_ADD", "register:40f0:8", ["const:c279a8:8", "const:4:8"]]
+ 00c279a8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c2406c bytes 69ec0094
+ 00c279a8 bytes 62ec0094
- 00c24028 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27964 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24028 bytes d4030090
+ 00c27964 bytes d40300b0
- 00c24034 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f88:8"]]
- 00c24034 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27970 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ca8:8"]]
+ 00c27970 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24034 bytes 94c647f9
+ 00c27970 bytes 945646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e1ae6f856a9c7f52805c8ea92d4e7aa"></a>

### [`00c24154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24154.md) → [`00c27a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27a90.md) FUN_00c27a90

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27ab4",
      "incomplete_value": true,
      "site": "00c27ab8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:bf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24178",
      "incomplete_value": true,
      "site": "00c2417c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ed8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c27ac0",
      "incomplete_value": true,
      "site": "00c27ac4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24184",
      "incomplete_value": true,
      "site": "00c24188",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27ae8",
      "incomplete_value": true,
      "site": "00c27aec",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:bf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c241ac",
      "incomplete_value": true,
      "site": "00c241b0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ed8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27ab4",
      "READ",
      [
        "storage",
        "00c9ced8",
        null,
        "pointer"
      ]
    ],
    [
      "00c27ab8",
      "DATA",
      [
        "storage",
        "01129178",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27abc",
      "READ",
      [
        "storage",
        "01129178",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27ab4",
      "READ",
      [
        "storage",
        "00ca0bf8",
        null,
        "pointer"
      ]
    ],
    [
      "00c27ab8",
      "DATA",
      [
        "storage",
        "01157fe8",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27abc",
      "READ",
      [
        "storage",
        "01157fe8",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c241b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24154.md#insn-00c241b0) · [`00c2416c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24154.md#insn-00c2416c) · [`00c24178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24154.md#insn-00c24178)
- 新版 [`00c27aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27a90.md#insn-00c27aec) · [`00c27aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27a90.md#insn-00c27aa8) · [`00c27ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27a90.md#insn-00c27ab4)

~~~diff
- 00c241b0 ["INT_ADD", "register:40f0:8", ["const:c241b0:8", "const:4:8"]]
- 00c241b0 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27aec ["INT_ADD", "register:40f0:8", ["const:c27aec:8", "const:4:8"]]
+ 00c27aec ["CALL", null, ["callee:00c62b30:8"]]
- 00c241b0 bytes 18ec0094
+ 00c27aec bytes 11ec0094
- 00c2416c ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27aa8 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c2416c bytes d4030090
+ 00c27aa8 bytes d40300b0
- 00c24178 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
- 00c24178 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27ab4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:bf8:8"]]
+ 00c27ab4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24178 bytes 946e47f9
+ 00c27ab4 bytes 94fe45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d96de440dafd63cf2f5fe258a62f9f7"></a>

### [`00c24298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24298.md) → [`00c27bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27bd4.md) FUN_00c27bd4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27bf8",
      "incomplete_value": true,
      "site": "00c27bfc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c242bc",
      "incomplete_value": true,
      "site": "00c242c0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c27c04",
      "incomplete_value": true,
      "site": "00c27c08",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c242c8",
      "incomplete_value": true,
      "site": "00c242cc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27c2c",
      "incomplete_value": true,
      "site": "00c27c30",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c242f0",
      "incomplete_value": true,
      "site": "00c242f4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27bf8",
      "READ",
      [
        "storage",
        "00c9cf10",
        null,
        "pointer"
      ]
    ],
    [
      "00c27bfc",
      "DATA",
      [
        "storage",
        "01128f38",
        "_ZNSt6__ndk110moneypunctIcLb0EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27c00",
      "READ",
      [
        "storage",
        "01128f38",
        "_ZNSt6__ndk110moneypunctIcLb0EE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27bf8",
      "READ",
      [
        "storage",
        "00ca0c30",
        null,
        "pointer"
      ]
    ],
    [
      "00c27bfc",
      "DATA",
      [
        "storage",
        "01157da8",
        "_ZNSt6__ndk110moneypunctIcLb0EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27c00",
      "READ",
      [
        "storage",
        "01157da8",
        "_ZNSt6__ndk110moneypunctIcLb0EE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c242f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24298.md#insn-00c242f4) · [`00c242b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24298.md#insn-00c242b0) · [`00c242bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24298.md#insn-00c242bc)
- 新版 [`00c27c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27bd4.md#insn-00c27c30) · [`00c27bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27bd4.md#insn-00c27bec) · [`00c27bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27bd4.md#insn-00c27bf8)

~~~diff
- 00c242f4 ["INT_ADD", "register:40f0:8", ["const:c242f4:8", "const:4:8"]]
- 00c242f4 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27c30 ["INT_ADD", "register:40f0:8", ["const:c27c30:8", "const:4:8"]]
+ 00c27c30 ["CALL", null, ["callee:00c62b30:8"]]
- 00c242f4 bytes c7eb0094
+ 00c27c30 bytes c0eb0094
- 00c242b0 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27bec ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c242b0 bytes d4030090
+ 00c27bec bytes d40300b0
- 00c242bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f10:8"]]
- 00c242bc ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27bf8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c30:8"]]
+ 00c27bf8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c242bc bytes 948a47f9
+ 00c27bf8 bytes 941a46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-735dd00ca4b992a5ef358de2f17c161d"></a>

### [`00c243dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c243dc.md) → [`00c27d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27d18.md) FUN_00c27d18

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27d3c",
      "incomplete_value": true,
      "site": "00c27d40",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24400",
      "incomplete_value": true,
      "site": "00c24404",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c27d48",
      "incomplete_value": true,
      "site": "00c27d4c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2440c",
      "incomplete_value": true,
      "site": "00c24410",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27d70",
      "incomplete_value": true,
      "site": "00c27d74",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24434",
      "incomplete_value": true,
      "site": "00c24438",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27d3c",
      "READ",
      [
        "storage",
        "00c9cf08",
        null,
        "pointer"
      ]
    ],
    [
      "00c27d40",
      "DATA",
      [
        "storage",
        "01128f48",
        "_ZNSt6__ndk110moneypunctIcLb1EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27d44",
      "READ",
      [
        "storage",
        "01128f48",
        "_ZNSt6__ndk110moneypunctIcLb1EE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27d3c",
      "READ",
      [
        "storage",
        "00ca0c28",
        null,
        "pointer"
      ]
    ],
    [
      "00c27d40",
      "DATA",
      [
        "storage",
        "01157db8",
        "_ZNSt6__ndk110moneypunctIcLb1EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27d44",
      "READ",
      [
        "storage",
        "01157db8",
        "_ZNSt6__ndk110moneypunctIcLb1EE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c243dc.md#insn-00c24438) · [`00c243f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c243dc.md#insn-00c243f4) · [`00c24400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c243dc.md#insn-00c24400)
- 新版 [`00c27d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27d18.md#insn-00c27d74) · [`00c27d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27d18.md#insn-00c27d30) · [`00c27d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27d18.md#insn-00c27d3c)

~~~diff
- 00c24438 ["INT_ADD", "register:40f0:8", ["const:c24438:8", "const:4:8"]]
- 00c24438 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27d74 ["INT_ADD", "register:40f0:8", ["const:c27d74:8", "const:4:8"]]
+ 00c27d74 ["CALL", null, ["callee:00c62b30:8"]]
- 00c24438 bytes 76eb0094
+ 00c27d74 bytes 6feb0094
- 00c243f4 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27d30 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c243f4 bytes d4030090
+ 00c27d30 bytes d40300b0
- 00c24400 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f08:8"]]
- 00c24400 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27d3c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c28:8"]]
+ 00c27d3c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24400 bytes 948647f9
+ 00c27d3c bytes 941646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea8658c58c2a62062ef615cb1d27f410"></a>

### [`00c24520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24520.md) → [`00c27e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27e5c.md) FUN_00c27e5c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27e80",
      "incomplete_value": true,
      "site": "00c27e84",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24544",
      "incomplete_value": true,
      "site": "00c24548",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c27e8c",
      "incomplete_value": true,
      "site": "00c27e90",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24550",
      "incomplete_value": true,
      "site": "00c24554",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27eb4",
      "incomplete_value": true,
      "site": "00c27eb8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24578",
      "incomplete_value": true,
      "site": "00c2457c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27e80",
      "READ",
      [
        "storage",
        "00c9cf20",
        null,
        "pointer"
      ]
    ],
    [
      "00c27e84",
      "DATA",
      [
        "storage",
        "01128f58",
        "_ZNSt6__ndk110moneypunctIwLb0EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27e88",
      "READ",
      [
        "storage",
        "01128f58",
        "_ZNSt6__ndk110moneypunctIwLb0EE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27e80",
      "READ",
      [
        "storage",
        "00ca0c40",
        null,
        "pointer"
      ]
    ],
    [
      "00c27e84",
      "DATA",
      [
        "storage",
        "01157dc8",
        "_ZNSt6__ndk110moneypunctIwLb0EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27e88",
      "READ",
      [
        "storage",
        "01157dc8",
        "_ZNSt6__ndk110moneypunctIwLb0EE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2457c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24520.md#insn-00c2457c) · [`00c24538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24520.md#insn-00c24538) · [`00c24544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24520.md#insn-00c24544)
- 新版 [`00c27eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27e5c.md#insn-00c27eb8) · [`00c27e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27e5c.md#insn-00c27e74) · [`00c27e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27e5c.md#insn-00c27e80)

~~~diff
- 00c2457c ["INT_ADD", "register:40f0:8", ["const:c2457c:8", "const:4:8"]]
- 00c2457c ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27eb8 ["INT_ADD", "register:40f0:8", ["const:c27eb8:8", "const:4:8"]]
+ 00c27eb8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c2457c bytes 25eb0094
+ 00c27eb8 bytes 1eeb0094
- 00c24538 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27e74 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24538 bytes d4030090
+ 00c27e74 bytes d40300b0
- 00c24544 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
- 00c24544 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27e80 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c40:8"]]
+ 00c27e80 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24544 bytes 949247f9
+ 00c27e80 bytes 942246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6ec1987641a148a46e41b102e9dc3bb"></a>

### [`00c24664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24664.md) → [`00c27fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27fa0.md) FUN_00c27fa0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c27fc4",
      "incomplete_value": true,
      "site": "00c27fc8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24688",
      "incomplete_value": true,
      "site": "00c2468c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c27fd0",
      "incomplete_value": true,
      "site": "00c27fd4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24694",
      "incomplete_value": true,
      "site": "00c24698",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c27ff8",
      "incomplete_value": true,
      "site": "00c27ffc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c246bc",
      "incomplete_value": true,
      "site": "00c246c0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:f18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c27fc4",
      "READ",
      [
        "storage",
        "00c9cf18",
        null,
        "pointer"
      ]
    ],
    [
      "00c27fc8",
      "DATA",
      [
        "storage",
        "01128f68",
        "_ZNSt6__ndk110moneypunctIwLb1EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27fcc",
      "READ",
      [
        "storage",
        "01128f68",
        "_ZNSt6__ndk110moneypunctIwLb1EE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c27fc4",
      "READ",
      [
        "storage",
        "00ca0c38",
        null,
        "pointer"
      ]
    ],
    [
      "00c27fc8",
      "DATA",
      [
        "storage",
        "01157dd8",
        "_ZNSt6__ndk110moneypunctIwLb1EE2idE",
        "undefined8"
      ]
    ],
    [
      "00c27fcc",
      "READ",
      [
        "storage",
        "01157dd8",
        "_ZNSt6__ndk110moneypunctIwLb1EE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c246c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24664.md#insn-00c246c0) · [`00c2467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24664.md#insn-00c2467c) · [`00c24688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24664.md#insn-00c24688)
- 新版 [`00c27ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27fa0.md#insn-00c27ffc) · [`00c27fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27fa0.md#insn-00c27fb8) · [`00c27fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c27/00c27fa0.md#insn-00c27fc4)

~~~diff
- 00c246c0 ["INT_ADD", "register:40f0:8", ["const:c246c0:8", "const:4:8"]]
- 00c246c0 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c27ffc ["INT_ADD", "register:40f0:8", ["const:c27ffc:8", "const:4:8"]]
+ 00c27ffc ["CALL", null, ["callee:00c62b30:8"]]
- 00c246c0 bytes d4ea0094
+ 00c27ffc bytes cdea0094
- 00c2467c ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c27fb8 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c2467c bytes d4030090
+ 00c27fb8 bytes d40300b0
- 00c24688 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f18:8"]]
- 00c24688 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c27fc4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c38:8"]]
+ 00c27fc4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24688 bytes 948e47f9
+ 00c27fc4 bytes 941e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d06949bd576e1cc70665aff47d93795"></a>

### [`00c247a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c247a8.md) → [`00c280e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c280e4.md) FUN_00c280e4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28108",
      "incomplete_value": true,
      "site": "00c2810c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:cf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c247cc",
      "incomplete_value": true,
      "site": "00c247d0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c28114",
      "incomplete_value": true,
      "site": "00c28118",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c247d8",
      "incomplete_value": true,
      "site": "00c247dc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2813c",
      "incomplete_value": true,
      "site": "00c28140",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:cf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24800",
      "incomplete_value": true,
      "site": "00c24804",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c28108",
      "READ",
      [
        "storage",
        "00c9cfd8",
        null,
        "pointer"
      ]
    ],
    [
      "00c2810c",
      "DATA",
      [
        "storage",
        "01128f78",
        "_ZNSt6__ndk19money_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28110",
      "READ",
      [
        "storage",
        "01128f78",
        "_ZNSt6__ndk19money_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c28108",
      "READ",
      [
        "storage",
        "00ca0cf8",
        null,
        "pointer"
      ]
    ],
    [
      "00c2810c",
      "DATA",
      [
        "storage",
        "01157de8",
        "_ZNSt6__ndk19money_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28110",
      "READ",
      [
        "storage",
        "01157de8",
        "_ZNSt6__ndk19money_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c247a8.md#insn-00c24804) · [`00c247c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c247a8.md#insn-00c247c0) · [`00c247cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c247a8.md#insn-00c247cc)
- 新版 [`00c28140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c280e4.md#insn-00c28140) · [`00c280fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c280e4.md#insn-00c280fc) · [`00c28108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c280e4.md#insn-00c28108)

~~~diff
- 00c24804 ["INT_ADD", "register:40f0:8", ["const:c24804:8", "const:4:8"]]
- 00c24804 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28140 ["INT_ADD", "register:40f0:8", ["const:c28140:8", "const:4:8"]]
+ 00c28140 ["CALL", null, ["callee:00c62b30:8"]]
- 00c24804 bytes 83ea0094
+ 00c28140 bytes 7cea0094
- 00c247c0 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c280fc ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c247c0 bytes d4030090
+ 00c280fc bytes d4030090
- 00c247cc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fd8:8"]]
- 00c247cc ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28108 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cf8:8"]]
+ 00c28108 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c247cc bytes 94ee47f9
+ 00c28108 bytes 947e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-960d7f0e4e90d6c73f0aca6d96b07ec3"></a>

### [`00c248ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c248ec.md) → [`00c28228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28228.md) FUN_00c28228

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2824c",
      "incomplete_value": true,
      "site": "00c28250",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24910",
      "incomplete_value": true,
      "site": "00c24914",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:fe8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c28258",
      "incomplete_value": true,
      "site": "00c2825c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2491c",
      "incomplete_value": true,
      "site": "00c24920",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28280",
      "incomplete_value": true,
      "site": "00c28284",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24944",
      "incomplete_value": true,
      "site": "00c24948",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:fe8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2824c",
      "READ",
      [
        "storage",
        "00c9cfe8",
        null,
        "pointer"
      ]
    ],
    [
      "00c28250",
      "DATA",
      [
        "storage",
        "01128f88",
        "_ZNSt6__ndk19money_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28254",
      "READ",
      [
        "storage",
        "01128f88",
        "_ZNSt6__ndk19money_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c2824c",
      "READ",
      [
        "storage",
        "00ca0d08",
        null,
        "pointer"
      ]
    ],
    [
      "00c28250",
      "DATA",
      [
        "storage",
        "01157df8",
        "_ZNSt6__ndk19money_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28254",
      "READ",
      [
        "storage",
        "01157df8",
        "_ZNSt6__ndk19money_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c248ec.md#insn-00c24948) · [`00c24904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c248ec.md#insn-00c24904) · [`00c24910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c248ec.md#insn-00c24910)
- 新版 [`00c28284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28228.md#insn-00c28284) · [`00c28240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28228.md#insn-00c28240) · [`00c2824c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28228.md#insn-00c2824c)

~~~diff
- 00c24948 ["INT_ADD", "register:40f0:8", ["const:c24948:8", "const:4:8"]]
- 00c24948 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28284 ["INT_ADD", "register:40f0:8", ["const:c28284:8", "const:4:8"]]
+ 00c28284 ["CALL", null, ["callee:00c62b30:8"]]
- 00c24948 bytes 32ea0094
+ 00c28284 bytes 2bea0094
- 00c24904 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c28240 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24904 bytes d4030090
+ 00c28240 bytes d4030090
- 00c24910 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fe8:8"]]
- 00c24910 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2824c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00c2824c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24910 bytes 94f647f9
+ 00c2824c bytes 948646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6f0c23bfcd26160c16381f0438f25fe"></a>

### [`00c24a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24a30.md) → [`00c2836c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2836c.md) FUN_00c2836c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28390",
      "incomplete_value": true,
      "site": "00c28394",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24a54",
      "incomplete_value": true,
      "site": "00c24a58",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ff8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c2839c",
      "incomplete_value": true,
      "site": "00c283a0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24a60",
      "incomplete_value": true,
      "site": "00c24a64",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c283c4",
      "incomplete_value": true,
      "site": "00c283c8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24a88",
      "incomplete_value": true,
      "site": "00c24a8c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ff8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c28390",
      "READ",
      [
        "storage",
        "00c9cff8",
        null,
        "pointer"
      ]
    ],
    [
      "00c28394",
      "DATA",
      [
        "storage",
        "01128f98",
        "_ZNSt6__ndk19money_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28398",
      "READ",
      [
        "storage",
        "01128f98",
        "_ZNSt6__ndk19money_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c28390",
      "READ",
      [
        "storage",
        "00ca0d18",
        null,
        "pointer"
      ]
    ],
    [
      "00c28394",
      "DATA",
      [
        "storage",
        "01157e08",
        "_ZNSt6__ndk19money_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28398",
      "READ",
      [
        "storage",
        "01157e08",
        "_ZNSt6__ndk19money_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24a30.md#insn-00c24a8c) · [`00c24a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24a30.md#insn-00c24a48) · [`00c24a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24a30.md#insn-00c24a54)
- 新版 [`00c283c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2836c.md#insn-00c283c8) · [`00c28384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2836c.md#insn-00c28384) · [`00c28390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2836c.md#insn-00c28390)

~~~diff
- 00c24a8c ["INT_ADD", "register:40f0:8", ["const:c24a8c:8", "const:4:8"]]
- 00c24a8c ["CALL", null, ["callee:00c62b30:8"]]
+ 00c283c8 ["INT_ADD", "register:40f0:8", ["const:c283c8:8", "const:4:8"]]
+ 00c283c8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c24a8c bytes e1e90094
+ 00c283c8 bytes dae90094
- 00c24a48 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c28384 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24a48 bytes d4030090
+ 00c28384 bytes d4030090
- 00c24a54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ff8:8"]]
- 00c24a54 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28390 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d18:8"]]
+ 00c28390 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24a54 bytes 94fe47f9
+ 00c28390 bytes 948e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7be4abbc1ee43cd0967906707c34a67"></a>

### [`00c24b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24b74.md) → [`00c284b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c284b0.md) FUN_00c284b0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c284d4",
      "incomplete_value": true,
      "site": "00c284d8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24b98",
      "incomplete_value": true,
      "site": "00c24b9c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c284e0",
      "incomplete_value": true,
      "site": "00c284e4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24ba4",
      "incomplete_value": true,
      "site": "00c24ba8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28508",
      "incomplete_value": true,
      "site": "00c2850c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24bcc",
      "incomplete_value": true,
      "site": "00c24bd0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c284d4",
      "READ",
      [
        "storage",
        "00c9d008",
        null,
        "pointer"
      ]
    ],
    [
      "00c284d8",
      "DATA",
      [
        "storage",
        "01128fa8",
        "_ZNSt6__ndk19money_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c284dc",
      "READ",
      [
        "storage",
        "01128fa8",
        "_ZNSt6__ndk19money_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c284d4",
      "READ",
      [
        "storage",
        "00ca0d28",
        null,
        "pointer"
      ]
    ],
    [
      "00c284d8",
      "DATA",
      [
        "storage",
        "01157e18",
        "_ZNSt6__ndk19money_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c284dc",
      "READ",
      [
        "storage",
        "01157e18",
        "_ZNSt6__ndk19money_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24b74.md#insn-00c24bd0) · [`00c24b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24b74.md#insn-00c24b8c) · [`00c24b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24b74.md#insn-00c24b98)
- 新版 [`00c2850c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c284b0.md#insn-00c2850c) · [`00c284c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c284b0.md#insn-00c284c8) · [`00c284d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c284b0.md#insn-00c284d4)

~~~diff
- 00c24bd0 ["INT_ADD", "register:40f0:8", ["const:c24bd0:8", "const:4:8"]]
- 00c24bd0 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c2850c ["INT_ADD", "register:40f0:8", ["const:c2850c:8", "const:4:8"]]
+ 00c2850c ["CALL", null, ["callee:00c62b30:8"]]
- 00c24bd0 bytes 90e90094
+ 00c2850c bytes 89e90094
- 00c24b8c ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c284c8 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24b8c bytes d40300b0
+ 00c284c8 bytes d4030090
- 00c24b98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:8:8"]]
- 00c24b98 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c284d4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d28:8"]]
+ 00c284d4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24b98 bytes 940640f9
+ 00c284d4 bytes 949646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c57d9648f972e677c57649eee1e41af"></a>

### [`00c24cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24cb8.md) → [`00c285f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c285f4.md) FUN_00c285f4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28618",
      "incomplete_value": true,
      "site": "00c2861c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24cdc",
      "incomplete_value": true,
      "site": "00c24ce0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ee8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2864c",
      "incomplete_value": true,
      "site": "00c28650",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24d10",
      "incomplete_value": true,
      "site": "00c24d14",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ee8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28640",
      "incomplete_value": false,
      "site": "00c28650",
      "value": [
        "leaf",
        "const:c3ac08:8"
      ]
    },
    "old": {
      "definition_site": "00c24d04",
      "incomplete_value": false,
      "site": "00c24d14",
      "value": [
        "leaf",
        "const:c372cc:8"
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c28618",
      "READ",
      [
        "storage",
        "00c9cee8",
        null,
        "pointer"
      ]
    ],
    [
      "00c2861c",
      "DATA",
      [
        "storage",
        "011291c8",
        "_ZNSt6__ndk18numpunctIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28620",
      "READ",
      [
        "storage",
        "011291c8",
        "_ZNSt6__ndk18numpunctIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c28618",
      "READ",
      [
        "storage",
        "00ca0c08",
        null,
        "pointer"
      ]
    ],
    [
      "00c2861c",
      "DATA",
      [
        "storage",
        "01158038",
        "_ZNSt6__ndk18numpunctIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28620",
      "READ",
      [
        "storage",
        "01158038",
        "_ZNSt6__ndk18numpunctIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24cb8.md#insn-00c24d14) · [`00c24cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24cb8.md#insn-00c24cd0) · [`00c24cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24cb8.md#insn-00c24cdc)
- 新版 [`00c28650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c285f4.md#insn-00c28650) · [`00c2860c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c285f4.md#insn-00c2860c) · [`00c28618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c285f4.md#insn-00c28618)

~~~diff
- 00c24d14 ["INT_ADD", "register:40f0:8", ["const:c24d14:8", "const:4:8"]]
- 00c24d14 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28650 ["INT_ADD", "register:40f0:8", ["const:c28650:8", "const:4:8"]]
+ 00c28650 ["CALL", null, ["callee:00c62b30:8"]]
- 00c24d14 bytes 3fe90094
+ 00c28650 bytes 38e90094
- 00c24cd0 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c2860c ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24cd0 bytes d4030090
+ 00c2860c bytes d4030090
- 00c24cdc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ee8:8"]]
- 00c24cdc ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28618 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c08:8"]]
+ 00c28618 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24cdc bytes 947647f9
+ 00c28618 bytes 940646f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c61c4bc4d0fa3d855cc7431602814595"></a>

### [`00c24dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24dfc.md) → [`00c28738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28738.md) FUN_00c28738

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2875c",
      "incomplete_value": true,
      "site": "00c28760",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24e20",
      "incomplete_value": true,
      "site": "00c24e24",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:ef8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c28768",
      "incomplete_value": true,
      "site": "00c2876c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24e2c",
      "incomplete_value": true,
      "site": "00c24e30",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28790",
      "incomplete_value": true,
      "site": "00c28794",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              [
                "leaf",
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24e54",
      "incomplete_value": true,
      "site": "00c24e58",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              [
                "leaf",
                "const:ef8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2875c",
      "READ",
      [
        "storage",
        "00c9cef8",
        null,
        "pointer"
      ]
    ],
    [
      "00c28760",
      "DATA",
      [
        "storage",
        "011291d8",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28764",
      "READ",
      [
        "storage",
        "011291d8",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c2875c",
      "READ",
      [
        "storage",
        "00ca0c18",
        null,
        "pointer"
      ]
    ],
    [
      "00c28760",
      "DATA",
      [
        "storage",
        "01158048",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28764",
      "READ",
      [
        "storage",
        "01158048",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24dfc.md#insn-00c24e58) · [`00c24e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24dfc.md#insn-00c24e14) · [`00c24e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24dfc.md#insn-00c24e20)
- 新版 [`00c28794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28738.md#insn-00c28794) · [`00c28750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28738.md#insn-00c28750) · [`00c2875c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28738.md#insn-00c2875c)

~~~diff
- 00c24e58 ["INT_ADD", "register:40f0:8", ["const:c24e58:8", "const:4:8"]]
- 00c24e58 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28794 ["INT_ADD", "register:40f0:8", ["const:c28794:8", "const:4:8"]]
+ 00c28794 ["CALL", null, ["callee:00c62b30:8"]]
- 00c24e58 bytes eee80094
+ 00c28794 bytes e7e80094
- 00c24e14 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c28750 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24e14 bytes d4030090
+ 00c28750 bytes d4030090
- 00c24e20 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
- 00c24e20 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2875c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c18:8"]]
+ 00c2875c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24e20 bytes 947e47f9
+ 00c2875c bytes 940e46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dfaa4edf4a33c5766783092949229f9"></a>

### [`00c24f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24f40.md) → [`00c2887c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2887c.md) FUN_00c2887c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c288a0",
      "incomplete_value": true,
      "site": "00c288a4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24f64",
      "incomplete_value": true,
      "site": "00c24f68",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c288d4",
      "incomplete_value": true,
      "site": "00c288d8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:b60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c24f98",
      "incomplete_value": true,
      "site": "00c24f9c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c288c8",
      "incomplete_value": false,
      "site": "00c288d8",
      "value": [
        "leaf",
        "const:c3ac08:8"
      ]
    },
    "old": {
      "definition_site": "00c24f8c",
      "incomplete_value": false,
      "site": "00c24f9c",
      "value": [
        "leaf",
        "const:c372cc:8"
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c288a0",
      "READ",
      [
        "storage",
        "00c9ce40",
        null,
        "pointer"
      ]
    ],
    [
      "00c288a4",
      "DATA",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c288a8",
      "READ",
      [
        "storage",
        "01128eb8",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c288a0",
      "READ",
      [
        "storage",
        "00ca0b60",
        null,
        "pointer"
      ]
    ],
    [
      "00c288a4",
      "DATA",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c288a8",
      "READ",
      [
        "storage",
        "01157d28",
        "_ZNSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c24f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24f40.md#insn-00c24f9c) · [`00c24f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24f40.md#insn-00c24f58) · [`00c24f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c24/00c24f40.md#insn-00c24f64)
- 新版 [`00c288d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2887c.md#insn-00c288d8) · [`00c28894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2887c.md#insn-00c28894) · [`00c288a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c2887c.md#insn-00c288a0)

~~~diff
- 00c24f9c ["INT_ADD", "register:40f0:8", ["const:c24f9c:8", "const:4:8"]]
- 00c24f9c ["CALL", null, ["callee:00c62b30:8"]]
+ 00c288d8 ["INT_ADD", "register:40f0:8", ["const:c288d8:8", "const:4:8"]]
+ 00c288d8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c24f9c bytes 9de80094
+ 00c288d8 bytes 96e80094
- 00c24f58 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c28894 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c24f58 bytes d4030090
+ 00c28894 bytes d4030090
- 00c24f64 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e40:8"]]
- 00c24f64 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c288a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b60:8"]]
+ 00c288a0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c24f64 bytes 942247f9
+ 00c288a0 bytes 94b245f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b75deaa00c7b5b4fc68f4c012520fec"></a>

### [`00c25084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25084.md) → [`00c289c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c289c0.md) FUN_00c289c0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c289e4",
      "incomplete_value": true,
      "site": "00c289e8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c250a8",
      "incomplete_value": true,
      "site": "00c250ac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c289f0",
      "incomplete_value": true,
      "site": "00c289f4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c250b4",
      "incomplete_value": true,
      "site": "00c250b8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28a18",
      "incomplete_value": true,
      "site": "00c28a1c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c250dc",
      "incomplete_value": true,
      "site": "00c250e0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c289e4",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c289e8",
      "DATA",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c289ec",
      "READ",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c289e4",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c289e8",
      "DATA",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c289ec",
      "READ",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c250e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25084.md#insn-00c250e0) · [`00c2509c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25084.md#insn-00c2509c) · [`00c250a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25084.md#insn-00c250a8)
- 新版 [`00c28a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c289c0.md#insn-00c28a1c) · [`00c289d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c289c0.md#insn-00c289d8) · [`00c289e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c289c0.md#insn-00c289e4)

~~~diff
- 00c250e0 ["INT_ADD", "register:40f0:8", ["const:c250e0:8", "const:4:8"]]
- 00c250e0 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28a1c ["INT_ADD", "register:40f0:8", ["const:c28a1c:8", "const:4:8"]]
+ 00c28a1c ["CALL", null, ["callee:00c62b30:8"]]
- 00c250e0 bytes 4ce80094
+ 00c28a1c bytes 45e80094
- 00c2509c ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c289d8 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c2509c bytes b40300f0
+ 00c289d8 bytes d4030090
- 00c250a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e78:8"]]
- 00c250a8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c289e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b98:8"]]
+ 00c289e4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c250a8 bytes 943e47f9
+ 00c289e4 bytes 94ce45f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-607c6fcf55931d23aa38a2c7aa126373"></a>

### [`00c251c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c251c8.md) → [`00c28b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28b04.md) FUN_00c28b04

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28b28",
      "incomplete_value": true,
      "site": "00c28b2c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c251ec",
      "incomplete_value": true,
      "site": "00c251f0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:b68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c28b34",
      "incomplete_value": true,
      "site": "00c28b38",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c251f8",
      "incomplete_value": true,
      "site": "00c251fc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28b5c",
      "incomplete_value": true,
      "site": "00c28b60",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25220",
      "incomplete_value": true,
      "site": "00c25224",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:b68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c28b28",
      "READ",
      [
        "storage",
        "00c9cb68",
        null,
        "pointer"
      ]
    ],
    [
      "00c28b2c",
      "DATA",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28b30",
      "READ",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c28b28",
      "READ",
      [
        "storage",
        "00ca0888",
        null,
        "pointer"
      ]
    ],
    [
      "00c28b2c",
      "DATA",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28b30",
      "READ",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c25224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c251c8.md#insn-00c25224) · [`00c251e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c251c8.md#insn-00c251e0) · [`00c251ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c251c8.md#insn-00c251ec)
- 新版 [`00c28b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28b04.md#insn-00c28b60) · [`00c28b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28b04.md#insn-00c28b1c) · [`00c28b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28b04.md#insn-00c28b28)

~~~diff
- 00c25224 ["INT_ADD", "register:40f0:8", ["const:c25224:8", "const:4:8"]]
- 00c25224 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28b60 ["INT_ADD", "register:40f0:8", ["const:c28b60:8", "const:4:8"]]
+ 00c28b60 ["CALL", null, ["callee:00c62b30:8"]]
- 00c25224 bytes fbe70094
+ 00c28b60 bytes f4e70094
- 00c251e0 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c28b1c ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c251e0 bytes b40300f0
+ 00c28b1c bytes d4030090
- 00c251ec ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:b68:8"]]
- 00c251ec ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28b28 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:888:8"]]
+ 00c28b28 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c251ec bytes 94b645f9
+ 00c28b28 bytes 944644f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a13af9f5fc88d9ff03288f989090e35a"></a>

### [`00c2530c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2530c.md) → [`00c28c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28c48.md) FUN_00c28c48

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28c6c",
      "incomplete_value": true,
      "site": "00c28c70",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25330",
      "incomplete_value": true,
      "site": "00c25334",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c28c78",
      "incomplete_value": true,
      "site": "00c28c7c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2533c",
      "incomplete_value": true,
      "site": "00c25340",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28ca0",
      "incomplete_value": true,
      "site": "00c28ca4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25364",
      "incomplete_value": true,
      "site": "00c25368",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:e88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c28c6c",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c28c70",
      "DATA",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28c74",
      "READ",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c28c6c",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c28c70",
      "DATA",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28c74",
      "READ",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c25368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2530c.md#insn-00c25368) · [`00c25324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2530c.md#insn-00c25324) · [`00c25330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2530c.md#insn-00c25330)
- 新版 [`00c28ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28c48.md#insn-00c28ca4) · [`00c28c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28c48.md#insn-00c28c60) · [`00c28c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28c48.md#insn-00c28c6c)

~~~diff
- 00c25368 ["INT_ADD", "register:40f0:8", ["const:c25368:8", "const:4:8"]]
- 00c25368 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28ca4 ["INT_ADD", "register:40f0:8", ["const:c28ca4:8", "const:4:8"]]
+ 00c28ca4 ["CALL", null, ["callee:00c62b30:8"]]
- 00c25368 bytes aae70094
+ 00c28ca4 bytes a3e70094
- 00c25324 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c28c60 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c25324 bytes b40300f0
+ 00c28c60 bytes d4030090
- 00c25330 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e88:8"]]
- 00c25330 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28c6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ba8:8"]]
+ 00c28c6c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c25330 bytes 944647f9
+ 00c28c6c bytes 94d645f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5423fcb108cf874625d1668f7e06650f"></a>

### [`00c25450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25450.md) → [`00c28d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28d8c.md) FUN_00c28d8c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28db0",
      "incomplete_value": true,
      "site": "00c28db4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:340:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25474",
      "incomplete_value": true,
      "site": "00c25478",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:620:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c28dbc",
      "incomplete_value": true,
      "site": "00c28dc0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25480",
      "incomplete_value": true,
      "site": "00c25484",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28de4",
      "incomplete_value": true,
      "site": "00c28de8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:340:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c254a8",
      "incomplete_value": true,
      "site": "00c254ac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:620:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c28db0",
      "READ",
      [
        "storage",
        "00c9c620",
        null,
        "pointer"
      ]
    ],
    [
      "00c28db4",
      "DATA",
      [
        "storage",
        "01128ef8",
        "_ZNSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28db8",
      "READ",
      [
        "storage",
        "01128ef8",
        "_ZNSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c28db0",
      "READ",
      [
        "storage",
        "00ca0340",
        null,
        "pointer"
      ]
    ],
    [
      "00c28db4",
      "DATA",
      [
        "storage",
        "01157d68",
        "_ZNSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28db8",
      "READ",
      [
        "storage",
        "01157d68",
        "_ZNSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c254ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25450.md#insn-00c254ac) · [`00c25468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25450.md#insn-00c25468) · [`00c25474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25450.md#insn-00c25474)
- 新版 [`00c28de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28d8c.md#insn-00c28de8) · [`00c28da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28d8c.md#insn-00c28da4) · [`00c28db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28d8c.md#insn-00c28db0)

~~~diff
- 00c254ac ["INT_ADD", "register:40f0:8", ["const:c254ac:8", "const:4:8"]]
- 00c254ac ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28de8 ["INT_ADD", "register:40f0:8", ["const:c28de8:8", "const:4:8"]]
+ 00c28de8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c254ac bytes 59e70094
+ 00c28de8 bytes 52e70094
- 00c25468 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c28da4 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c25468 bytes b40300f0
+ 00c28da4 bytes d4030090
- 00c25474 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:620:8"]]
- 00c25474 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28db0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:340:8"]]
+ 00c28db0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c25474 bytes 941243f9
+ 00c28db0 bytes 94a241f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bb18766f096e666e8f6e533bc27e8da"></a>

### [`00c25594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25594.md) → [`00c28ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28ed0.md) FUN_00c28ed0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c28ef4",
      "incomplete_value": true,
      "site": "00c28ef8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c255b8",
      "incomplete_value": true,
      "site": "00c255bc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c28f00",
      "incomplete_value": true,
      "site": "00c28f04",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c255c4",
      "incomplete_value": true,
      "site": "00c255c8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c28f28",
      "incomplete_value": true,
      "site": "00c28f2c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c255ec",
      "incomplete_value": true,
      "site": "00c255f0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c28ef4",
      "READ",
      [
        "storage",
        "00c9d020",
        null,
        "pointer"
      ]
    ],
    [
      "00c28ef8",
      "DATA",
      [
        "storage",
        "01128f08",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28efc",
      "READ",
      [
        "storage",
        "01128f08",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c28ef4",
      "READ",
      [
        "storage",
        "00ca0d40",
        null,
        "pointer"
      ]
    ],
    [
      "00c28ef8",
      "DATA",
      [
        "storage",
        "01157d78",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c28efc",
      "READ",
      [
        "storage",
        "01157d78",
        "_ZNSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c255f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25594.md#insn-00c255f0) · [`00c255ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25594.md#insn-00c255ac) · [`00c255b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25594.md#insn-00c255b8)
- 新版 [`00c28f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28ed0.md#insn-00c28f2c) · [`00c28ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28ed0.md#insn-00c28ee8) · [`00c28ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c28/00c28ed0.md#insn-00c28ef4)

~~~diff
- 00c255f0 ["INT_ADD", "register:40f0:8", ["const:c255f0:8", "const:4:8"]]
- 00c255f0 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c28f2c ["INT_ADD", "register:40f0:8", ["const:c28f2c:8", "const:4:8"]]
+ 00c28f2c ["CALL", null, ["callee:00c62b30:8"]]
- 00c255f0 bytes 08e70094
+ 00c28f2c bytes 01e70094
- 00c255ac ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c28ee8 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c255ac bytes d4030090
+ 00c28ee8 bytes d4030090
- 00c255b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:20:8"]]
- 00c255b8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c28ef4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d40:8"]]
+ 00c28ef4 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c255b8 bytes 941240f9
+ 00c28ef4 bytes 94a246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-769a43e5906174fecc33f66e5da93cc5"></a>

### [`00c256d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c256d8.md) → [`00c29014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29014.md) FUN_00c29014

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c29038",
      "incomplete_value": true,
      "site": "00c2903c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:348:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c256fc",
      "incomplete_value": true,
      "site": "00c25700",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:628:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c29044",
      "incomplete_value": true,
      "site": "00c29048",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25708",
      "incomplete_value": true,
      "site": "00c2570c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2906c",
      "incomplete_value": true,
      "site": "00c29070",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:348:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25730",
      "incomplete_value": true,
      "site": "00c25734",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9c000:8"
              ],
              [
                "leaf",
                "const:628:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29038",
      "READ",
      [
        "storage",
        "00c9c628",
        null,
        "pointer"
      ]
    ],
    [
      "00c2903c",
      "DATA",
      [
        "storage",
        "01128f18",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c29040",
      "READ",
      [
        "storage",
        "01128f18",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c29038",
      "READ",
      [
        "storage",
        "00ca0348",
        null,
        "pointer"
      ]
    ],
    [
      "00c2903c",
      "DATA",
      [
        "storage",
        "01157d88",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c29040",
      "READ",
      [
        "storage",
        "01157d88",
        "_ZNSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c25734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c256d8.md#insn-00c25734) · [`00c256f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c256d8.md#insn-00c256f0) · [`00c256fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c256d8.md#insn-00c256fc)
- 新版 [`00c29070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29014.md#insn-00c29070) · [`00c2902c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29014.md#insn-00c2902c) · [`00c29038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29014.md#insn-00c29038)

~~~diff
- 00c25734 ["INT_ADD", "register:40f0:8", ["const:c25734:8", "const:4:8"]]
- 00c25734 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c29070 ["INT_ADD", "register:40f0:8", ["const:c29070:8", "const:4:8"]]
+ 00c29070 ["CALL", null, ["callee:00c62b30:8"]]
- 00c25734 bytes b7e60094
+ 00c29070 bytes b0e60094
- 00c256f0 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 00c2902c ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c256f0 bytes b40300f0
+ 00c2902c bytes b40300f0
- 00c256fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:628:8"]]
- 00c256fc ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c29038 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:348:8"]]
+ 00c29038 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c256fc bytes 941643f9
+ 00c29038 bytes 94a641f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96ec2629e3679e95609dd6c0beb38992"></a>

### [`00c2581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2581c.md) → [`00c29158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29158.md) FUN_00c29158

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2917c",
      "incomplete_value": true,
      "site": "00c29180",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25840",
      "incomplete_value": true,
      "site": "00c25844",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c29188",
      "incomplete_value": true,
      "site": "00c2918c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2584c",
      "incomplete_value": true,
      "site": "00c25850",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c291b0",
      "incomplete_value": true,
      "site": "00c291b4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25874",
      "incomplete_value": true,
      "site": "00c25878",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2917c",
      "READ",
      [
        "storage",
        "00c9d040",
        null,
        "pointer"
      ]
    ],
    [
      "00c29180",
      "DATA",
      [
        "storage",
        "01128f28",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c29184",
      "READ",
      [
        "storage",
        "01128f28",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c2917c",
      "READ",
      [
        "storage",
        "00ca0d60",
        null,
        "pointer"
      ]
    ],
    [
      "00c29180",
      "DATA",
      [
        "storage",
        "01157d98",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c29184",
      "READ",
      [
        "storage",
        "01157d98",
        "_ZNSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c25878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2581c.md#insn-00c25878) · [`00c25834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2581c.md#insn-00c25834) · [`00c25840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c2581c.md#insn-00c25840)
- 新版 [`00c291b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29158.md#insn-00c291b4) · [`00c29170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29158.md#insn-00c29170) · [`00c2917c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29158.md#insn-00c2917c)

~~~diff
- 00c25878 ["INT_ADD", "register:40f0:8", ["const:c25878:8", "const:4:8"]]
- 00c25878 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c291b4 ["INT_ADD", "register:40f0:8", ["const:c291b4:8", "const:4:8"]]
+ 00c291b4 ["CALL", null, ["callee:00c62b30:8"]]
- 00c25878 bytes 66e60094
+ 00c291b4 bytes 5fe60094
- 00c25834 ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c29170 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c25834 bytes d4030090
+ 00c29170 bytes b40300f0
- 00c25840 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:40:8"]]
- 00c25840 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2917c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d60:8"]]
+ 00c2917c ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c25840 bytes 942240f9
+ 00c2917c bytes 94b246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13ce5b3496bb61497725b55fe93d04ce"></a>

### [`00c25960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25960.md) → [`00c2929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2929c.md) FUN_00c2929c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c292c0",
      "incomplete_value": true,
      "site": "00c292c4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25984",
      "incomplete_value": true,
      "site": "00c25988",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c292cc",
      "incomplete_value": true,
      "site": "00c292d0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25990",
      "incomplete_value": true,
      "site": "00c25994",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c292f4",
      "incomplete_value": true,
      "site": "00c292f8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c259b8",
      "incomplete_value": true,
      "site": "00c259bc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c292c0",
      "READ",
      [
        "storage",
        "00c9d050",
        null,
        "pointer"
      ]
    ],
    [
      "00c292c4",
      "DATA",
      [
        "storage",
        "01128fb8",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c292c8",
      "READ",
      [
        "storage",
        "01128fb8",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c292c0",
      "READ",
      [
        "storage",
        "00ca0d70",
        null,
        "pointer"
      ]
    ],
    [
      "00c292c4",
      "DATA",
      [
        "storage",
        "01157e28",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c292c8",
      "READ",
      [
        "storage",
        "01157e28",
        "_ZNSt6__ndk18messagesIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c259bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25960.md#insn-00c259bc) · [`00c25978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25960.md#insn-00c25978) · [`00c25984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25960.md#insn-00c25984)
- 新版 [`00c292f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2929c.md#insn-00c292f8) · [`00c292b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2929c.md#insn-00c292b4) · [`00c292c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2929c.md#insn-00c292c0)

~~~diff
- 00c259bc ["INT_ADD", "register:40f0:8", ["const:c259bc:8", "const:4:8"]]
- 00c259bc ["CALL", null, ["callee:00c62b30:8"]]
+ 00c292f8 ["INT_ADD", "register:40f0:8", ["const:c292f8:8", "const:4:8"]]
+ 00c292f8 ["CALL", null, ["callee:00c62b30:8"]]
- 00c259bc bytes 15e60094
+ 00c292f8 bytes 0ee60094
- 00c25978 ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c292b4 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c25978 bytes d4030090
+ 00c292b4 bytes b40300f0
- 00c25984 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:50:8"]]
- 00c25984 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c292c0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d70:8"]]
+ 00c292c0 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c25984 bytes 942a40f9
+ 00c292c0 bytes 94ba46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e1b669635f971ed62812fe01b87a361"></a>

### [`00c25aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25aa4.md) → [`00c293e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c293e0.md) FUN_00c293e0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c26bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26bc8.md) · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c29404",
      "incomplete_value": true,
      "site": "00c29408",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25ac8",
      "incomplete_value": true,
      "site": "00c25acc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c29438",
      "incomplete_value": true,
      "site": "00c2943c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca0000:8"
              ],
              [
                "leaf",
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25afc",
      "incomplete_value": true,
      "site": "00c25b00",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9d000:8"
              ],
              [
                "leaf",
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2942c",
      "incomplete_value": false,
      "site": "00c2943c",
      "value": [
        "leaf",
        "const:c3ac08:8"
      ]
    },
    "old": {
      "definition_site": "00c25af0",
      "incomplete_value": false,
      "site": "00c25b00",
      "value": [
        "leaf",
        "const:c372cc:8"
      ]
    },
    "ordinal": 0,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29404",
      "READ",
      [
        "storage",
        "00c9d060",
        null,
        "pointer"
      ]
    ],
    [
      "00c29408",
      "DATA",
      [
        "storage",
        "01128fc8",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c2940c",
      "READ",
      [
        "storage",
        "01128fc8",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c29404",
      "READ",
      [
        "storage",
        "00ca0d80",
        null,
        "pointer"
      ]
    ],
    [
      "00c29408",
      "DATA",
      [
        "storage",
        "01157e38",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c2940c",
      "READ",
      [
        "storage",
        "01157e38",
        "_ZNSt6__ndk18messagesIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c25b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25aa4.md#insn-00c25b00) · [`00c25abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25aa4.md#insn-00c25abc) · [`00c25ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25aa4.md#insn-00c25ac8)
- 新版 [`00c2943c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c293e0.md#insn-00c2943c) · [`00c293f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c293e0.md#insn-00c293f8) · [`00c29404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c293e0.md#insn-00c29404)

~~~diff
- 00c25b00 ["INT_ADD", "register:40f0:8", ["const:c25b00:8", "const:4:8"]]
- 00c25b00 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c2943c ["INT_ADD", "register:40f0:8", ["const:c2943c:8", "const:4:8"]]
+ 00c2943c ["CALL", null, ["callee:00c62b30:8"]]
- 00c25b00 bytes c4e50094
+ 00c2943c bytes bde50094
- 00c25abc ["COPY", "register:40a0:8", ["const:c9d000:8"]]
+ 00c293f8 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 00c25abc bytes d4030090
+ 00c293f8 bytes b40300f0
- 00c25ac8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:60:8"]]
- 00c25ac8 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c29404 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d80:8"]]
+ 00c29404 ["LOAD", "register:40a0:8", ["const:1b1:8", "tmp:0:8"]]
- 00c25ac8 bytes 943240f9
+ 00c29404 bytes 94c246f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-051e1688bd45b23f7ef57c2b67c3e3c1"></a>

### [`00c25be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md) → [`00c29524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29524.md) FUN_00c29524

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c26624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md) · 呼出先 10件 [`00c36be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36be4.md) [`00c36bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36bfc.md) [`00c36d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36d58.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c29f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29f60.md) · 呼出先 10件 [`00c3a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a520.md) [`00c3a538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a538.md) [`00c3a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a694.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 98.25% / 新版 98.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c29554",
      "incomplete_value": false,
      "site": "00c29554",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:710:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25c18",
      "incomplete_value": false,
      "site": "00c25c18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c94000:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29554",
      "DATA",
      [
        "storage",
        "00c949f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c29554",
      "DATA",
      [
        "storage",
        "00c98710",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c25c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md#insn-00c25c0c) · [`00c25c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md#insn-00c25c10) · [`00c25c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md#insn-00c25c14)
- 新版 [`00c29548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29524.md#insn-00c29548) · [`00c2954c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29524.md#insn-00c2954c)

~~~diff
- 00c25c0c ["COPY", "register:4058:8", ["const:c94000:8"]]
+ 00c29548 ["COPY", "register:4058:8", ["const:c98000:8"]]
- 00c25c0c bytes 6b0300f0
+ 00c29548 bytes 6b0300f0
- 00c25c10 ["COPY", "tmp:0:8", ["const:9f0:8"]]
- 00c25c10 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
- 00c25c10 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
- 00c25c10 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
+ 00c2954c ["COPY", "tmp:0:8", ["const:710:8"]]
+ 00c2954c ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
+ 00c2954c ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
+ 00c2954c ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
- 00c25c10 bytes 6bc12791
+ 00c2954c bytes 6b411c91
- 00c25c14 ["COPY", "register:4098:8", ["register:4000:8"]]
- 00c25c14 bytes f30300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20230acbe4a367b1bc5562fde2abe787"></a>

### [`00c25ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25ebc.md) → [`00c297f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c297f8.md) FUN_00c297f8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c25f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25f90.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 1件 [`00c298cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c298cc.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.23% / 新版 96.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c29818",
      "incomplete_value": false,
      "site": "00c29820",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c98000:8"
          ],
          [
            "leaf",
            "const:710:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c25edc",
      "incomplete_value": false,
      "site": "00c25ee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c94000:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29820",
      "DATA",
      [
        "storage",
        "00c949f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c29820",
      "DATA",
      [
        "storage",
        "00c98710",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c25ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25ebc.md#insn-00c25ed8) · [`00c25edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25ebc.md#insn-00c25edc) · [`00c25f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25ebc.md#insn-00c25f28)
- 新版 [`00c29814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c297f8.md#insn-00c29814) · [`00c29818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c297f8.md#insn-00c29818) · [`00c29864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c297f8.md#insn-00c29864)

~~~diff
- 00c25ed8 ["COPY", "register:4040:8", ["const:c94000:8"]]
+ 00c29814 ["COPY", "register:4040:8", ["const:c98000:8"]]
- 00c25ed8 bytes 680300f0
+ 00c29814 bytes 680300f0
- 00c25edc ["COPY", "tmp:0:8", ["const:9f0:8"]]
- 00c25edc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c25edc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c25edc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c29818 ["COPY", "tmp:0:8", ["const:710:8"]]
+ 00c29818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c29818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c29818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c25edc bytes 08c12791
+ 00c29818 bytes 08411c91
- 00c25f28 ["INT_ADD", "register:40f0:8", ["const:c25f28:8", "const:4:8"]]
- 00c25f28 ["CALL", null, ["callee:00c58950:8"]]
+ 00c29864 ["INT_ADD", "register:40f0:8", ["const:c29864:8", "const:4:8"]]
+ 00c29864 ["CALL", null, ["callee:00c58950:8"]]
- 00c25f28 bytes 3ebc0094
+ 00c29864 bytes 3bbc0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00078e815f39e2d14051c20f6d5d6f12"></a>

### [`00c25fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25fbc.md) → [`00c298f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c298f8.md) _ZNSt6__ndk16locale8__globalEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5fbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbf0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c63510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63510.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 74.07% / 新版 74.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2994c",
      "incomplete_value": false,
      "site": "00c29950",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26010",
      "incomplete_value": false,
      "site": "00c26014",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c29958",
      "incomplete_value": false,
      "site": "00c2995c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2601c",
      "incomplete_value": false,
      "site": "00c26020",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:138:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29910",
      "READ",
      [
        "storage",
        "01129138",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2991c",
      "DATA",
      [
        "storage",
        "01129130",
        null,
        "undefined8"
      ]
    ],
    [
      "00c29934",
      "PARAM",
      [
        "storage",
        "01129138",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c29910",
      "READ",
      [
        "storage",
        "01157fa8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2991c",
      "DATA",
      [
        "storage",
        "01157fa0",
        null,
        "undefined8"
      ]
    ],
    [
      "00c29934",
      "PARAM",
      [
        "storage",
        "01157fa8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25fbc.md#insn-00c26014) · [`00c26020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25fbc.md#insn-00c26020) · [`00c25fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25fbc.md#insn-00c25fcc)
- 新版 [`00c29950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c298f8.md#insn-00c29950) · [`00c2995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c298f8.md#insn-00c2995c) · [`00c29908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c298f8.md#insn-00c29908)

~~~diff
- 00c26014 ["INT_ADD", "register:40f0:8", ["const:c26014:8", "const:4:8"]]
- 00c26014 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c29950 ["INT_ADD", "register:40f0:8", ["const:c29950:8", "const:4:8"]]
+ 00c29950 ["CALL", null, ["callee:00c5f420:8"]]
- 00c26014 bytes bbd60094
+ 00c29950 bytes b4d60094
- 00c26020 ["INT_ADD", "register:40f0:8", ["const:c26020:8", "const:4:8"]]
- 00c26020 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c2995c ["INT_ADD", "register:40f0:8", ["const:c2995c:8", "const:4:8"]]
+ 00c2995c ["CALL", null, ["callee:00c5cac0:8"]]
- 00c26020 bytes 60cc0094
+ 00c2995c bytes 59cc0094
- 00c25fcc ["COPY", "register:4040:8", ["const:1129000:8"]]
+ 00c29908 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00c25fcc bytes 28280090
+ 00c29908 bytes 682900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71e0d87c5faebaf6680c1ae728a410c6"></a>

### [`00c26040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26040.md) → [`00c2997c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2997c.md) _ZNSt6__ndk16localeC2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bad0.md) · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5fbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbf0.md)
- 新版 呼出元 1件 [`00c5f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3f0.md) · 呼出先 5件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c63510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63510.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 63.89% / 新版 63.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c299ac",
      "incomplete_value": true,
      "site": "00c299b4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1157000:8"
              ],
              [
                "leaf",
                "const:fa0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26070",
      "incomplete_value": true,
      "site": "00c26078",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1129000:8"
              ],
              [
                "leaf",
                "const:130:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c299b0",
      "incomplete_value": true,
      "site": "00c299b8",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26074",
      "incomplete_value": true,
      "site": "00c2607c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c299dc",
      "incomplete_value": false,
      "site": "00c299e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:fa8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c260a0",
      "incomplete_value": false,
      "site": "00c260a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:138:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29998",
      "READ",
      [
        "storage",
        "01129138",
        null,
        "undefined1"
      ]
    ],
    [
      "00c299ac",
      "READ",
      [
        "storage",
        "01129130",
        null,
        "undefined8"
      ]
    ],
    [
      "00c299dc",
      "PARAM",
      [
        "storage",
        "01129138",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c29998",
      "READ",
      [
        "storage",
        "01157fa8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c299ac",
      "READ",
      [
        "storage",
        "01157fa0",
        null,
        "undefined8"
      ]
    ],
    [
      "00c299dc",
      "PARAM",
      [
        "storage",
        "01157fa8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c260a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26040.md#insn-00c260a4) · [`00c260bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26040.md#insn-00c260bc) · [`00c260c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26040.md#insn-00c260c8)
- 新版 [`00c299e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2997c.md#insn-00c299e0) · [`00c299f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2997c.md#insn-00c299f8) · [`00c29a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c2997c.md#insn-00c29a04)

~~~diff
- 00c260a4 ["INT_ADD", "register:40f0:8", ["const:c260a4:8", "const:4:8"]]
- 00c260a4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c299e0 ["INT_ADD", "register:40f0:8", ["const:c299e0:8", "const:4:8"]]
+ 00c299e0 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c260a4 bytes 37cc0094
+ 00c299e0 bytes 30cc0094
- 00c260bc ["INT_ADD", "register:40f0:8", ["const:c260bc:8", "const:4:8"]]
- 00c260bc ["CALL", null, ["callee:00c5f420:8"]]
+ 00c299f8 ["INT_ADD", "register:40f0:8", ["const:c299f8:8", "const:4:8"]]
+ 00c299f8 ["CALL", null, ["callee:00c5f420:8"]]
- 00c260bc bytes 91d60094
+ 00c299f8 bytes 8ad60094
- 00c260c8 ["INT_ADD", "register:40f0:8", ["const:c260c8:8", "const:4:8"]]
- 00c260c8 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c29a04 ["INT_ADD", "register:40f0:8", ["const:c29a04:8", "const:4:8"]]
+ 00c29a04 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c260c8 bytes 36cc0094
+ 00c29a04 bytes 2fcc0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc893c7ef06836fb9acb605de5e03f1a"></a>

### [`00c260e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c260e8.md) → [`00c29a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a24.md) _ZNSt6__ndk16localeC1ERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c29a34",
      "incomplete_value": true,
      "site": "00c29a3c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c260f8",
      "incomplete_value": true,
      "site": "00c26100",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00c26100"
      ],
      [
        "FALL_THROUGH",
        "00c29a3c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00c29a34",
      "incomplete_value": true,
      "site": "00c29a44",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c260f8",
      "incomplete_value": true,
      "site": "00c26108",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "00c26100"
      ],
      [
        "FALL_THROUGH",
        "00c29a3c"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "00c29a34",
      "incomplete_value": true,
      "site": "00c29a44",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c260f8",
      "incomplete_value": true,
      "site": "00c26108",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c260f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c260e8.md#insn-00c260f0) · [`00c260f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c260e8.md#insn-00c260f4) · [`00c26118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c260e8.md#insn-00c26118)
- 新版 [`00c29a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a24.md#insn-00c29a2c) · [`00c29a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a24.md#insn-00c29a30) · [`00c29a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a24.md#insn-00c29a54)

~~~diff
- 00c260f0 ["COPY", "register:4048:8", ["const:1128000:8"]]
+ 00c29a2c ["COPY", "register:4048:8", ["const:1157000:8"]]
- 00c260f0 bytes 092800d0
+ 00c29a2c bytes 692900d0
- 00c260f4 ["COPY", "tmp:0:8", ["const:fe8:8"]]
- 00c260f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c260f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c260f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c29a30 ["COPY", "tmp:0:8", ["const:e58:8"]]
+ 00c29a30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c29a30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c29a30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c260f4 bytes 29a13f91
+ 00c29a30 bytes 29613991
- 00c26118 ["INT_ADD", "register:40f0:8", ["const:c26118:8", "const:4:8"]]
- 00c26118 ["CALL", null, ["callee:00c58920:8"]]
+ 00c29a54 ["INT_ADD", "register:40f0:8", ["const:c29a54:8", "const:4:8"]]
+ 00c29a54 ["CALL", null, ["callee:00c58920:8"]]
- 00c26118 bytes b6bb0094
+ 00c29a54 bytes b3bb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e152b5b952e2b88667e7408f66a1026e"></a>

### [`00c26128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26128.md) → [`00c29a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a64.md) _ZNSt6__ndk16localeD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) · 呼出先 1件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c29a80",
      "incomplete_value": true,
      "site": "00c29a84",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26144",
      "incomplete_value": true,
      "site": "00c26148",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c2613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26128.md#insn-00c2613c) · [`00c26140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26128.md#insn-00c26140) · [`00c26154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26128.md#insn-00c26154)
- 新版 [`00c29a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a64.md#insn-00c29a78) · [`00c29a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a64.md#insn-00c29a7c) · [`00c29a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29a64.md#insn-00c29a90)

~~~diff
- 00c2613c ["COPY", "register:4040:8", ["const:1128000:8"]]
+ 00c29a78 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00c2613c bytes 082800d0
+ 00c29a78 bytes 682900d0
- 00c26140 ["COPY", "tmp:0:8", ["const:fe8:8"]]
- 00c26140 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c26140 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c26140 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c29a7c ["COPY", "tmp:0:8", ["const:e58:8"]]
+ 00c29a7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c29a7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c29a7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c26140 bytes 08a13f91
+ 00c29a7c bytes 08613991
- 00c26154 ["INT_ADD", "register:40f0:8", ["const:c26154:8", "const:4:8"]]
- 00c26154 ["CALL", null, ["callee:00c58950:8"]]
+ 00c29a90 ["INT_ADD", "register:40f0:8", ["const:c29a90:8", "const:4:8"]]
+ 00c29a90 ["CALL", null, ["callee:00c58950:8"]]
- 00c26154 bytes b3bb0094
+ 00c29a90 bytes b0bb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c42f775951cd22df929c5ebf573dbb1"></a>

### [`00c26188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26188.md) → [`00c29ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ac4.md) _ZNSt6__ndk16localeaSERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md) · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md) · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 91.18% / 新版 91.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c29aec",
      "incomplete_value": true,
      "site": "00c29af0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c261b0",
      "incomplete_value": true,
      "site": "00c261b4",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c261a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26188.md#insn-00c261a0) · [`00c261a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26188.md#insn-00c261a4) · [`00c261c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26188.md#insn-00c261c0)
- 新版 [`00c29adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ac4.md#insn-00c29adc) · [`00c29ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ac4.md#insn-00c29ae0) · [`00c29afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ac4.md#insn-00c29afc)

~~~diff
- 00c261a0 ["COPY", "register:40b0:8", ["const:1128000:8"]]
+ 00c29adc ["COPY", "register:40b0:8", ["const:1157000:8"]]
- 00c261a0 bytes 162800d0
+ 00c29adc bytes 762900d0
- 00c261a4 ["COPY", "tmp:0:8", ["const:fe8:8"]]
- 00c261a4 ["INT_CARRY", "register:105:1", ["register:40b0:8", "tmp:0:8"]]
- 00c261a4 ["INT_SCARRY", "register:106:1", ["register:40b0:8", "tmp:0:8"]]
- 00c261a4 ["INT_ADD", "tmp:1:8", ["register:40b0:8", "tmp:0:8"]]
+ 00c29ae0 ["COPY", "tmp:0:8", ["const:e58:8"]]
+ 00c29ae0 ["INT_CARRY", "register:105:1", ["register:40b0:8", "tmp:0:8"]]
+ 00c29ae0 ["INT_SCARRY", "register:106:1", ["register:40b0:8", "tmp:0:8"]]
+ 00c29ae0 ["INT_ADD", "tmp:1:8", ["register:40b0:8", "tmp:0:8"]]
- 00c261a4 bytes d6a23f91
+ 00c29ae0 bytes d6623991
- 00c261c0 ["INT_ADD", "register:40f0:8", ["const:c261c0:8", "const:4:8"]]
- 00c261c0 ["CALL", null, ["callee:00c58920:8"]]
+ 00c29afc ["INT_ADD", "register:40f0:8", ["const:c29afc:8", "const:4:8"]]
+ 00c29afc ["CALL", null, ["callee:00c58920:8"]]
- 00c261c0 bytes 8cbb0094
+ 00c29afc bytes 89bb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8eeb8f5b055cf84f9f3808e082dbe29d"></a>

### [`00c26210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26210.md) → [`00c29b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29b4c.md) _ZNSt6__ndk16localeC1EPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c240dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c24/00c240dc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c29c48",
      "incomplete_value": false,
      "site": "00c29c4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:b2d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2630c",
      "incomplete_value": false,
      "site": "00c26310",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d4d:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29c48",
      "PARAM",
      [
        "storage",
        "002b5d4d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c29c48",
      "PARAM",
      [
        "storage",
        "002b6b2d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26210.md#insn-00c26310) · [`00c2623c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26210.md#insn-00c2623c) · [`00c26248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26210.md#insn-00c26248)
- 新版 [`00c29c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29b4c.md#insn-00c29c4c) · [`00c29b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29b4c.md#insn-00c29b78) · [`00c29b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29b4c.md#insn-00c29b84)

~~~diff
- 00c26310 ["INT_ADD", "register:40f0:8", ["const:c26310:8", "const:4:8"]]
- 00c26310 ["CALL", null, ["callee:00c62c00:8"]]
+ 00c29c4c ["INT_ADD", "register:40f0:8", ["const:c29c4c:8", "const:4:8"]]
+ 00c29c4c ["CALL", null, ["callee:00c62c00:8"]]
- 00c26310 bytes f4e30094
+ 00c29c4c bytes ede30094
- 00c2623c ["INT_ADD", "register:40f0:8", ["const:c2623c:8", "const:4:8"]]
- 00c2623c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c29b78 ["INT_ADD", "register:40f0:8", ["const:c29b78:8", "const:4:8"]]
+ 00c29b78 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c2623c bytes e1cb0094
+ 00c29b78 bytes dacb0094
- 00c26248 ["INT_ADD", "register:40f0:8", ["const:c26248:8", "const:4:8"]]
- 00c26248 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c29b84 ["INT_ADD", "register:40f0:8", ["const:c29b84:8", "const:4:8"]]
+ 00c29b84 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c26248 bytes 32cc0094
+ 00c29b84 bytes 2bcc0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca7c6558578dbcd2b1485efa676910ed"></a>

### [`00c263b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md) → [`00c29cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29cf0.md) _ZNSt6__ndk16localeC1ERKS0_PKci

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c26578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c26/00c26578.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c29e04",
      "incomplete_value": false,
      "site": "00c29e08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:b2d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c264c8",
      "incomplete_value": false,
      "site": "00c264cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:d4d:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c29e04",
      "PARAM",
      [
        "storage",
        "002b5d4d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c29e04",
      "PARAM",
      [
        "storage",
        "002b6b2d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c264cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md#insn-00c264cc) · [`00c263ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md#insn-00c263ec) · [`00c263fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c263b4.md#insn-00c263fc)
- 新版 [`00c29e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29cf0.md#insn-00c29e08) · [`00c29d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29cf0.md#insn-00c29d28) · [`00c29d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29cf0.md#insn-00c29d38)

~~~diff
- 00c264cc ["INT_ADD", "register:40f0:8", ["const:c264cc:8", "const:4:8"]]
- 00c264cc ["CALL", null, ["callee:00c62c00:8"]]
+ 00c29e08 ["INT_ADD", "register:40f0:8", ["const:c29e08:8", "const:4:8"]]
+ 00c29e08 ["CALL", null, ["callee:00c62c00:8"]]
- 00c264cc bytes 85e30094
+ 00c29e08 bytes 7ee30094
- 00c263ec ["INT_ADD", "register:40f0:8", ["const:c263ec:8", "const:4:8"]]
- 00c263ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c29d28 ["INT_ADD", "register:40f0:8", ["const:c29d28:8", "const:4:8"]]
+ 00c29d28 ["CALL", null, ["callee:00c5cae0:8"]]
- 00c263ec bytes 75cb0094
+ 00c29d28 bytes 6ecb0094
- 00c263fc ["INT_ADD", "register:40f0:8", ["const:c263fc:8", "const:4:8"]]
- 00c263fc ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c29d38 ["INT_ADD", "register:40f0:8", ["const:c29d38:8", "const:4:8"]]
+ 00c29d38 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c263fc bytes c5cb0094
+ 00c29d38 bytes becb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d951f30fcb2abcd95939fb85a1c543b"></a>

### [`00c26624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md) → [`00c29f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29f60.md) _ZNSt6__ndk16locale14__install_ctorERKS0_PNS0_5facetEl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c25be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25be8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c29524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29524.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c29fb8",
      "incomplete_value": true,
      "site": "00c29fc0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:4098:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2667c",
      "incomplete_value": true,
      "site": "00c26684",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              [
                "live",
                "register:4098:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c26650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md#insn-00c26650) · [`00c26664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md#insn-00c26664) · [`00c26674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26624.md#insn-00c26674)
- 新版 [`00c29f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29f60.md#insn-00c29f8c) · [`00c29fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29f60.md#insn-00c29fa0) · [`00c29fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29f60.md#insn-00c29fb0)

~~~diff
- 00c26650 ["INT_ADD", "register:40f0:8", ["const:c26650:8", "const:4:8"]]
- 00c26650 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c29f8c ["INT_ADD", "register:40f0:8", ["const:c29f8c:8", "const:4:8"]]
+ 00c29f8c ["CALL", null, ["callee:00c5cae0:8"]]
- 00c26650 bytes dcca0094
+ 00c29f8c bytes d5ca0094
- 00c26664 ["INT_ADD", "register:40f0:8", ["const:c26664:8", "const:4:8"]]
- 00c26664 ["CALL", null, ["callee:00c29524:8"]]
+ 00c29fa0 ["INT_ADD", "register:40f0:8", ["const:c29fa0:8", "const:4:8"]]
+ 00c29fa0 ["CALL", null, ["callee:00c29524:8"]]
- 00c26664 bytes 61fdff97
+ 00c29fa0 bytes 61fdff97
- 00c26674 ["COPY", "register:4040:8", ["const:1128000:8"]]
+ 00c29fb0 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00c26674 bytes 082800d0
+ 00c29fb0 bytes 682900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b94a2ace0a43ae87f252d0fc494e1c7d"></a>

### [`00c266bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md) → [`00c29ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ff8.md) _ZNSt6__ndk16locale6globalERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2a094",
      "incomplete_value": true,
      "site": "00c2a094",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26758",
      "incomplete_value": true,
      "site": "00c26758",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c2a064",
      "incomplete_value": true,
      "site": "00c2a068",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              [
                "live",
                "register:40b8:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26728",
      "incomplete_value": true,
      "site": "00c2672c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
              [
                "live",
                "register:40b8:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2a030",
      "incomplete_value": false,
      "site": "00c2a038",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c266f4",
      "incomplete_value": false,
      "site": "00c266fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2a020",
      "READ",
      [
        "storage",
        "01129138",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2a030",
      "PARAM",
      [
        "storage",
        "01129130",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2a060",
      "READ",
      [
        "storage",
        "01129130",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c2a020",
      "READ",
      [
        "storage",
        "01157fa8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2a030",
      "PARAM",
      [
        "storage",
        "01157fa0",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2a060",
      "READ",
      [
        "storage",
        "01157fa0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c266fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md#insn-00c266fc) · [`00c26758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md#insn-00c26758) · [`00c26850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c266bc.md#insn-00c26850)
- 新版 [`00c2a038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ff8.md#insn-00c2a038) · [`00c2a094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ff8.md#insn-00c2a094) · [`00c2a18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c29/00c29ff8.md#insn-00c2a18c)

~~~diff
- 00c266fc ["INT_ADD", "register:40f0:8", ["const:c266fc:8", "const:4:8"]]
- 00c266fc ["CALL", null, ["callee:00c5f420:8"]]
+ 00c2a038 ["INT_ADD", "register:40f0:8", ["const:c2a038:8", "const:4:8"]]
+ 00c2a038 ["CALL", null, ["callee:00c5f420:8"]]
- 00c266fc bytes 01d50094
+ 00c2a038 bytes fad40094
- 00c26758 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:130:8"]]
- 00c26758 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c2a094 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fa0:8"]]
+ 00c2a094 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c26758 bytes c89a00f9
+ 00c2a094 bytes c8d207f9
- 00c26850 ["INT_ADD", "register:40f0:8", ["const:c26850:8", "const:4:8"]]
- 00c26850 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c2a18c ["INT_ADD", "register:40f0:8", ["const:c2a18c:8", "const:4:8"]]
+ 00c2a18c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c26850 bytes 4cca0094
+ 00c2a18c bytes 45ca0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-035d9df8648a5705a77d86011a58d2f7"></a>

### [`00c26b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md) → [`00c2a4ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a4ac.md) _ZNSt6__ndk114collate_bynameIcEC1EPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.16% / 新版 92.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2a4d8",
      "incomplete_value": true,
      "site": "00c2a4d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26b9c",
      "incomplete_value": true,
      "site": "00c26b9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2a514",
      "incomplete_value": false,
      "site": "00c2a524",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:733:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26bd8",
      "incomplete_value": false,
      "site": "00c26be8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:ab3:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2a4cc",
      "READ",
      [
        "storage",
        "00c9d0e8",
        null,
        "pointer"
      ]
    ],
    [
      "00c2a4d8",
      "DATA",
      [
        "storage",
        "00c94a18",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2a514",
      "PARAM",
      [
        "storage",
        "002aaab3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2a4cc",
      "READ",
      [
        "storage",
        "00ca0e08",
        null,
        "pointer"
      ]
    ],
    [
      "00c2a4d8",
      "DATA",
      [
        "storage",
        "00c98738",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2a514",
      "PARAM",
      [
        "storage",
        "002ab733",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md#insn-00c26be8) · [`00c26b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md#insn-00c26b84) · [`00c26b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md#insn-00c26b90)
- 新版 [`00c2a524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a4ac.md#insn-00c2a524) · [`00c2a4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a4ac.md#insn-00c2a4c0) · [`00c2a4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a4ac.md#insn-00c2a4cc)

~~~diff
- 00c26be8 ["INT_ADD", "register:40f0:8", ["const:c26be8:8", "const:4:8"]]
- 00c26be8 ["CALL", null, ["callee:00c2a584:8"]]
+ 00c2a524 ["INT_ADD", "register:40f0:8", ["const:c2a524:8", "const:4:8"]]
+ 00c2a524 ["CALL", null, ["callee:00c2a584:8"]]
- 00c26be8 bytes 18000094
+ 00c2a524 bytes 18000094
- 00c26b84 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2a4c0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c26b84 bytes a80300f0
+ 00c2a4c0 bytes a80300d0
- 00c26b90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e8:8"]]
- 00c26b90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2a4cc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e08:8"]]
+ 00c2a4cc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c26b90 bytes 087540f9
+ 00c2a4cc bytes 080547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6aae020f74f89114958c7b9ae8a1fde"></a>

### [`00c26cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md) → [`00c2a5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a5e8.md) _ZNSt6__ndk114collate_bynameIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb50.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 1件 [`00c63470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63470.md) · 呼出先 6件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2a614",
      "incomplete_value": true,
      "site": "00c2a614",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26cd8",
      "incomplete_value": true,
      "site": "00c26cd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2a654",
      "incomplete_value": false,
      "site": "00c2a664",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ab000:8"
          ],
          [
            "leaf",
            "const:733:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26d18",
      "incomplete_value": false,
      "site": "00c26d28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:ab3:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2a608",
      "READ",
      [
        "storage",
        "00c9d0e8",
        null,
        "pointer"
      ]
    ],
    [
      "00c2a614",
      "DATA",
      [
        "storage",
        "00c94a18",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2a654",
      "PARAM",
      [
        "storage",
        "002aaab3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2a608",
      "READ",
      [
        "storage",
        "00ca0e08",
        null,
        "pointer"
      ]
    ],
    [
      "00c2a614",
      "DATA",
      [
        "storage",
        "00c98738",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2a654",
      "PARAM",
      [
        "storage",
        "002ab733",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md#insn-00c26d28) · [`00c26cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md#insn-00c26cc0) · [`00c26ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26cac.md#insn-00c26ccc)
- 新版 [`00c2a664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a5e8.md#insn-00c2a664) · [`00c2a5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a5e8.md#insn-00c2a5fc) · [`00c2a608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a5e8.md#insn-00c2a608)

~~~diff
- 00c26d28 ["INT_ADD", "register:40f0:8", ["const:c26d28:8", "const:4:8"]]
- 00c26d28 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00c2a664 ["INT_ADD", "register:40f0:8", ["const:c2a664:8", "const:4:8"]]
+ 00c2a664 ["CALL", null, ["callee:00c5cd00:8"]]
- 00c26d28 bytes aec90094
+ 00c2a664 bytes a7c90094
- 00c26cc0 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2a5fc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c26cc0 bytes a80300f0
+ 00c2a5fc bytes a80300d0
- 00c26ccc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e8:8"]]
- 00c26ccc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2a608 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e08:8"]]
+ 00c2a608 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c26ccc bytes 087540f9
+ 00c2a608 bytes 080547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e5e4978cc616af7970833cf37236e12"></a>

### [`00c26d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md) → [`00c2a6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a6ac.md) _ZNSt6__ndk114collate_bynameIcED2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc50.md) · 呼出先 2件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 1件 [`00c63570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63570.md) · 呼出先 2件 [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2a6cc",
      "incomplete_value": true,
      "site": "00c2a6d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c26d90",
      "incomplete_value": true,
      "site": "00c26d94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2a6c4",
      "READ",
      [
        "storage",
        "00c9d0e8",
        null,
        "pointer"
      ]
    ],
    [
      "00c2a6d0",
      "DATA",
      [
        "storage",
        "00c94a18",
        null,
        "undefined1[64]"
      ]
    ]
  ],
  "added": [
    [
      "00c2a6c4",
      "READ",
      [
        "storage",
        "00ca0e08",
        null,
        "pointer"
      ]
    ],
    [
      "00c2a6d0",
      "DATA",
      [
        "storage",
        "00c98738",
        null,
        "undefined1[64]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c26d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md#insn-00c26d80) · [`00c26d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md#insn-00c26d88) · [`00c26d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26d70.md#insn-00c26d98)
- 新版 [`00c2a6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a6ac.md#insn-00c2a6bc) · [`00c2a6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a6ac.md#insn-00c2a6c4) · [`00c2a6d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a6ac.md#insn-00c2a6d4)

~~~diff
- 00c26d80 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2a6bc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c26d80 bytes a80300f0
+ 00c2a6bc bytes a80300d0
- 00c26d88 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e8:8"]]
- 00c26d88 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2a6c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e08:8"]]
+ 00c2a6c4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c26d88 bytes 087540f9
+ 00c2a6c4 bytes 080547f9
- 00c26d98 ["INT_ADD", "register:40f0:8", ["const:c26d98:8", "const:4:8"]]
- 00c26d98 ["CALL", null, ["callee:00c61e20:8"]]
+ 00c2a6d4 ["INT_ADD", "register:40f0:8", ["const:c2a6d4:8", "const:4:8"]]
+ 00c2a6d4 ["CALL", null, ["callee:00c61e20:8"]]
- 00c26d98 bytes dadd0094
+ 00c2a6d4 bytes d3dd0094
~~~


<a id="compare-b4b98f80d6633f314861d7f89fc298da"></a>

### [`00c271b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c271b4.md) → [`00c2aaf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2aaf0.md) _ZNSt6__ndk114collate_bynameIwEC1EPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2ab58",
      "incomplete_value": false,
      "site": "00c2ab68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a0000:8"
          ],
          [
            "leaf",
            "const:a0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2721c",
      "incomplete_value": false,
      "site": "00c2722c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29f000:8"
          ],
          [
            "leaf",
            "const:d8a:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2ab10",
      "READ",
      [
        "storage",
        "00c9d0f0",
        null,
        "pointer"
      ]
    ],
    [
      "00c2ab1c",
      "DATA",
      [
        "storage",
        "00c94a58",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2ab58",
      "PARAM",
      [
        "storage",
        "0029fd8a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2ab10",
      "READ",
      [
        "storage",
        "00ca0e10",
        null,
        "pointer"
      ]
    ],
    [
      "00c2ab1c",
      "DATA",
      [
        "storage",
        "00c98778",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2ab58",
      "PARAM",
      [
        "storage",
        "002a0a0a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2722c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c271b4.md#insn-00c2722c) · [`00c271c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c271b4.md#insn-00c271c8) · [`00c271d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c271b4.md#insn-00c271d4)
- 新版 [`00c2ab68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2aaf0.md#insn-00c2ab68) · [`00c2ab04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2aaf0.md#insn-00c2ab04) · [`00c2ab10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2aaf0.md#insn-00c2ab10)

~~~diff
- 00c2722c ["INT_ADD", "register:40f0:8", ["const:c2722c:8", "const:4:8"]]
- 00c2722c ["CALL", null, ["callee:00c2a584:8"]]
+ 00c2ab68 ["INT_ADD", "register:40f0:8", ["const:c2ab68:8", "const:4:8"]]
+ 00c2ab68 ["CALL", null, ["callee:00c2a584:8"]]
- 00c2722c bytes 87feff97
+ 00c2ab68 bytes 87feff97
- 00c271c8 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2ab04 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c271c8 bytes a80300d0
+ 00c2ab04 bytes a80300d0
- 00c271d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f0:8"]]
- 00c271d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2ab10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e10:8"]]
+ 00c2ab10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c271d4 bytes 087940f9
+ 00c2ab10 bytes 080947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d1677dca4cdc5e175eb7474fa77f2fa"></a>

### [`00c2728c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md) → [`00c2abc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2abc8.md) _ZNSt6__ndk114collate_bynameIwEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb60.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 1件 [`00c63480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63480.md) · 呼出先 6件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2abf4",
      "incomplete_value": true,
      "site": "00c2abf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c272b8",
      "incomplete_value": true,
      "site": "00c272b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2ac34",
      "incomplete_value": true,
      "site": "00c2ac44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:a0a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c272f8",
      "incomplete_value": true,
      "site": "00c27308",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:d8a:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2abe8",
      "READ",
      [
        "storage",
        "00c9d0f0",
        null,
        "pointer"
      ]
    ],
    [
      "00c2abf4",
      "DATA",
      [
        "storage",
        "00c94a58",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2ac34",
      "PARAM",
      [
        "storage",
        "0029fd8a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2abe8",
      "READ",
      [
        "storage",
        "00ca0e10",
        null,
        "pointer"
      ]
    ],
    [
      "00c2abf4",
      "DATA",
      [
        "storage",
        "00c98778",
        null,
        "undefined1[64]"
      ]
    ],
    [
      "00c2ac34",
      "PARAM",
      [
        "storage",
        "002a0a0a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md#insn-00c27308) · [`00c272a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md#insn-00c272a0) · [`00c272ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2728c.md#insn-00c272ac)
- 新版 [`00c2ac44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2abc8.md#insn-00c2ac44) · [`00c2abdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2abc8.md#insn-00c2abdc) · [`00c2abe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2abc8.md#insn-00c2abe8)

~~~diff
- 00c27308 ["INT_ADD", "register:40f0:8", ["const:c27308:8", "const:4:8"]]
- 00c27308 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00c2ac44 ["INT_ADD", "register:40f0:8", ["const:c2ac44:8", "const:4:8"]]
+ 00c2ac44 ["CALL", null, ["callee:00c5cd00:8"]]
- 00c27308 bytes 36c80094
+ 00c2ac44 bytes 2fc80094
- 00c272a0 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2abdc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c272a0 bytes a80300d0
+ 00c2abdc bytes a80300d0
- 00c272ac ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f0:8"]]
- 00c272ac ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2abe8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e10:8"]]
+ 00c2abe8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c272ac bytes 087940f9
+ 00c2abe8 bytes 080947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0924e7d756a6ab1cdcb09570e720929a"></a>

### [`00c27350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md) → [`00c2ac8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2ac8c.md) _ZNSt6__ndk114collate_bynameIwED2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc80.md) · 呼出先 2件 [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md) [`00c5e500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e500.md)
- 新版 呼出元 1件 [`00c635a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c635a0.md) · 呼出先 2件 [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md) [`00c61e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e20.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2acac",
      "incomplete_value": true,
      "site": "00c2acb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27370",
      "incomplete_value": true,
      "site": "00c27374",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2aca4",
      "READ",
      [
        "storage",
        "00c9d0f0",
        null,
        "pointer"
      ]
    ],
    [
      "00c2acb0",
      "DATA",
      [
        "storage",
        "00c94a58",
        null,
        "undefined1[64]"
      ]
    ]
  ],
  "added": [
    [
      "00c2aca4",
      "READ",
      [
        "storage",
        "00ca0e10",
        null,
        "pointer"
      ]
    ],
    [
      "00c2acb0",
      "DATA",
      [
        "storage",
        "00c98778",
        null,
        "undefined1[64]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md#insn-00c27360) · [`00c27368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md#insn-00c27368) · [`00c27378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27350.md#insn-00c27378)
- 新版 [`00c2ac9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2ac8c.md#insn-00c2ac9c) · [`00c2aca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2ac8c.md#insn-00c2aca4) · [`00c2acb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2ac8c.md#insn-00c2acb4)

~~~diff
- 00c27360 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2ac9c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c27360 bytes a80300d0
+ 00c2ac9c bytes a80300d0
- 00c27368 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f0:8"]]
- 00c27368 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2aca4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e10:8"]]
+ 00c2aca4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c27368 bytes 087940f9
+ 00c2aca4 bytes 080947f9
- 00c27378 ["INT_ADD", "register:40f0:8", ["const:c27378:8", "const:4:8"]]
- 00c27378 ["CALL", null, ["callee:00c61e20:8"]]
+ 00c2acb4 ["INT_ADD", "register:40f0:8", ["const:c2acb4:8", "const:4:8"]]
+ 00c2acb4 ["CALL", null, ["callee:00c61e20:8"]]
- 00c27378 bytes 62dc0094
+ 00c2acb4 bytes 5bdc0094
~~~


<a id="compare-eca3145eff47a1105ef9b6185b15d47c"></a>

### [`00c273c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md) → [`00c2acfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2acfc.md) _ZNKSt6__ndk114collate_bynameIwE10do_compareEPKwS3_S3_S3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 6件 [`006d9b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006d9/006d9b98.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 99.25% / 新版 99.25%

CFGの説明率　旧版 82.05% / 新版 80.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c2750c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00c2ae48"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00c2752c",
      "incomplete_value": true,
      "site": "00c27530",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "ordinal": 4,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c2750c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md#insn-00c2750c) · [`00c27530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md#insn-00c27530)
- 新版 [`00c2ae6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2acfc.md#insn-00c2ae6c) · [`00c2ae48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2acfc.md#insn-00c2ae48)

~~~diff
- 00c2750c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00c2750c ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c2750c ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c2750c ["COPY", "register:4000:8", ["tmp:0:8"]]
- 00c2750c bytes 0001949a
- 00c27530 ["INT_ADD", "register:40f0:8", ["const:c27530:8", "const:4:8"]]
- 00c27530 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00c2ae6c ["INT_ADD", "register:40f0:8", ["const:c2ae6c:8", "const:4:8"]]
+ 00c2ae6c ["CALL", null, ["callee:00c5cb00:8"]]
- 00c27530 bytes 2cc70094
+ 00c2ae6c bytes 25c70094
+ 00c2ae48 ["COPY", "tmp:0:8", ["register:4040:8"]]
+ 00c2ae48 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
+ 00c2ae48 ["COPY", "tmp:0:8", ["register:40a0:8"]]
+ 00c2ae48 ["COPY", "register:4000:8", ["tmp:0:8"]]
+ 00c2ae48 bytes 0001949a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d45453f7521c24f018a537bc74b2ead"></a>

### [`00c27838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27838.md) → [`00c2b174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b174.md) _ZNKSt6__ndk15ctypeIwE5do_isEmw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 63.64% / 新版 63.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c2b198",
      "incomplete_value": true,
      "site": "00c2b19c",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "BOOL_NEGATE",
            "1",
            [
              "INT_EQUAL"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2785c",
      "incomplete_value": true,
      "site": "00c27860",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "BOOL_NEGATE",
            "1",
            [
              "INT_EQUAL"
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2b190",
      "DATA",
      [
        "storage",
        "00311018",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2b190",
      "DATA",
      [
        "storage",
        "00312570",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2784c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27838.md#insn-00c2784c) · [`00c27850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27838.md#insn-00c27850)
- 新版 [`00c2b188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b174.md#insn-00c2b188) · [`00c2b18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b174.md#insn-00c2b18c)

~~~diff
- 00c2784c ["COPY", "register:4040:8", ["const:311000:8"]]
+ 00c2b188 ["COPY", "register:4040:8", ["const:312000:8"]]
- 00c2784c bytes 48b7ffd0
+ 00c2b188 bytes 28b7fff0
- 00c27850 ["COPY", "tmp:0:8", ["const:18:8"]]
- 00c27850 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c27850 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c27850 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c2b18c ["COPY", "tmp:0:8", ["const:570:8"]]
+ 00c2b18c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2b18c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2b18c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c27850 bytes 08610091
+ 00c2b18c bytes 08c11591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c248032bbecbd108b7c8cd9ce74068d3"></a>

### [`00c27950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md) → [`00c2b28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b28c.md) _ZNKSt6__ndk15ctypeIwE10do_toupperEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md) [`00c635e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c635e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 81.08% / 新版 81.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2b30c",
      "incomplete_value": true,
      "site": "00c2b30c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c279d0",
      "incomplete_value": true,
      "site": "00c279d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2b2ec",
      "incomplete_value": false,
      "site": "00c2b2f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c279b0",
      "incomplete_value": false,
      "site": "00c279b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2b2fc",
      "incomplete_value": false,
      "site": "00c2b308",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c279c0",
      "incomplete_value": false,
      "site": "00c279cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:16c:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2b2b4",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b2bc",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2b2ec",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2b2b4",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b2bc",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c2b2ec",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c279b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md#insn-00c279b4) · [`00c279cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md#insn-00c279cc) · [`00c279d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27950.md#insn-00c279d0)
- 新版 [`00c2b2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b28c.md#insn-00c2b2f0) · [`00c2b308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b28c.md#insn-00c2b308) · [`00c2b30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b28c.md#insn-00c2b30c)

~~~diff
- 00c279b4 ["INT_ADD", "register:40f0:8", ["const:c279b4:8", "const:4:8"]]
- 00c279b4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c2b2f0 ["INT_ADD", "register:40f0:8", ["const:c2b2f0:8", "const:4:8"]]
+ 00c2b2f0 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c279b4 bytes f3c50094
+ 00c2b2f0 bytes ecc50094
- 00c279cc ["INT_ADD", "register:40f0:8", ["const:c279cc:8", "const:4:8"]]
- 00c279cc ["CALL", null, ["callee:00c61e70:8"]]
+ 00c2b308 ["INT_ADD", "register:40f0:8", ["const:c2b308:8", "const:4:8"]]
+ 00c2b308 ["CALL", null, ["callee:00c61e70:8"]]
- 00c279cc bytes e1da0094
+ 00c2b308 bytes dada0094
- 00c279d0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fd8:8"]]
- 00c279d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2b30c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
+ 00c2b30c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c279d0 bytes 80ee07f9
+ 00c2b30c bytes 802607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-375461446a3cc3abd5235fe2e978fc8e"></a>

### [`00c279fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md) → [`00c2b338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b338.md) _ZNKSt6__ndk15ctypeIwE10do_toupperEPwPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2b3c4",
      "incomplete_value": true,
      "site": "00c2b3c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27a88",
      "incomplete_value": true,
      "site": "00c27a88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2b39c",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b3a4",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b3b0",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2b39c",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b3a4",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b3b0",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md#insn-00c27a88) · [`00c27a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md#insn-00c27a24) · [`00c27a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c279fc.md#insn-00c27a28)
- 新版 [`00c2b3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b338.md#insn-00c2b3c4) · [`00c2b360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b338.md#insn-00c2b360) · [`00c2b364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b338.md#insn-00c2b364)

~~~diff
- 00c27a88 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
- 00c27a88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2b3c4 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:e48:8"]]
+ 00c2b3c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27a88 bytes c0ee07f9
+ 00c2b3c4 bytes c02607f9
- 00c27a24 ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00c2b360 ["COPY", "register:40a8:8", ["const:1157000:8"]]
- 00c27a24 bytes 152800b0
+ 00c2b360 bytes 75290090
- 00c27a28 ["COPY", "tmp:0:8", ["const:fe0:8"]]
- 00c27a28 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27a28 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27a28 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b364 ["COPY", "tmp:0:8", ["const:e50:8"]]
+ 00c2b364 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b364 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b364 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c27a28 bytes b5823f91
+ 00c2b364 bytes b5423991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b547a02dac0eae321f835d5531ee1205"></a>

### [`00c27ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md) → [`00c2b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b40c.md) _ZNKSt6__ndk15ctypeIwE10do_tolowerEw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2b484",
      "incomplete_value": false,
      "site": "00c2b484",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27b48",
      "incomplete_value": false,
      "site": "00c27b48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2b460",
      "incomplete_value": false,
      "site": "00c2b464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27b24",
      "incomplete_value": false,
      "site": "00c27b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2b470",
      "incomplete_value": false,
      "site": "00c2b47c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27b34",
      "incomplete_value": false,
      "site": "00c27b40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:16c:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2b430",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b460",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b470",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2b430",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b460",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b470",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md#insn-00c27b28) · [`00c27b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md#insn-00c27b40) · [`00c27b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27ad0.md#insn-00c27b48)
- 新版 [`00c2b464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b40c.md#insn-00c2b464) · [`00c2b47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b40c.md#insn-00c2b47c) · [`00c2b484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b40c.md#insn-00c2b484)

~~~diff
- 00c27b28 ["INT_ADD", "register:40f0:8", ["const:c27b28:8", "const:4:8"]]
- 00c27b28 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c2b464 ["INT_ADD", "register:40f0:8", ["const:c2b464:8", "const:4:8"]]
+ 00c2b464 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c27b28 bytes 96c50094
+ 00c2b464 bytes 8fc50094
- 00c27b40 ["INT_ADD", "register:40f0:8", ["const:c27b40:8", "const:4:8"]]
- 00c27b40 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c2b47c ["INT_ADD", "register:40f0:8", ["const:c2b47c:8", "const:4:8"]]
+ 00c2b47c ["CALL", null, ["callee:00c61e70:8"]]
- 00c27b40 bytes 84da0094
+ 00c2b47c bytes 7dda0094
- 00c27b48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 00c27b48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2b484 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
+ 00c2b484 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27b48 bytes 00ed07f9
+ 00c2b484 bytes 002507f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e039879368f1bb8bae7d75e746124b2"></a>

### [`00c27b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md) → [`00c2b4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b4b0.md) _ZNKSt6__ndk15ctypeIwE10do_tolowerEPwPKw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2b53c",
      "incomplete_value": true,
      "site": "00c2b53c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27c00",
      "incomplete_value": true,
      "site": "00c27c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2b514",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b51c",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b528",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2b514",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b51c",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b528",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md#insn-00c27c00) · [`00c27b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md#insn-00c27b9c) · [`00c27ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27b74.md#insn-00c27ba0)
- 新版 [`00c2b53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b4b0.md#insn-00c2b53c) · [`00c2b4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b4b0.md#insn-00c2b4d8) · [`00c2b4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b4b0.md#insn-00c2b4dc)

~~~diff
- 00c27c00 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
- 00c27c00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2b53c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:e48:8"]]
+ 00c2b53c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c27c00 bytes c0ee07f9
+ 00c2b53c bytes c02607f9
- 00c27b9c ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00c2b4d8 ["COPY", "register:40a8:8", ["const:1157000:8"]]
- 00c27b9c bytes 152800b0
+ 00c2b4d8 bytes 75290090
- 00c27ba0 ["COPY", "tmp:0:8", ["const:fe0:8"]]
- 00c27ba0 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27ba0 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c27ba0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b4dc ["COPY", "tmp:0:8", ["const:e50:8"]]
+ 00c2b4dc ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b4dc ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b4dc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c27ba0 bytes b5823f91
+ 00c2b4dc bytes b5423991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-188df620453ae6b44825d1431d52fc37"></a>

### [`00c27f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27f1c.md) → [`00c2b858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b858.md) _ZNSt6__ndk15ctypeIcEC1EPKmbm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb10.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c63430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63430.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 64.29% / 新版 64.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2b870",
      "incomplete_value": true,
      "site": "00c2b874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27f34",
      "incomplete_value": true,
      "site": "00c27f38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2b884",
      "incomplete_value": true,
      "site": "00c2b888",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:570:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c27f48",
      "incomplete_value": true,
      "site": "00c27f4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2b864",
      "READ",
      [
        "storage",
        "00c9d0f8",
        null,
        "pointer"
      ]
    ],
    [
      "00c2b874",
      "DATA",
      [
        "storage",
        "00c94a98",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c2b888",
      "DATA",
      [
        "storage",
        "00311018",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2b864",
      "READ",
      [
        "storage",
        "00ca0e18",
        null,
        "pointer"
      ]
    ],
    [
      "00c2b874",
      "DATA",
      [
        "storage",
        "00c987b8",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "00c2b888",
      "DATA",
      [
        "storage",
        "00312570",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c27f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27f1c.md#insn-00c27f20) · [`00c27f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27f1c.md#insn-00c27f28) · [`00c27f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27f1c.md#insn-00c27f44)
- 新版 [`00c2b85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b858.md#insn-00c2b85c) · [`00c2b864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b858.md#insn-00c2b864) · [`00c2b880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b858.md#insn-00c2b880)

~~~diff
- 00c27f20 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2b85c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c27f20 bytes a80300d0
+ 00c2b85c bytes a80300b0
- 00c27f28 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f8:8"]]
- 00c27f28 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2b864 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e18:8"]]
+ 00c2b864 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c27f28 bytes 087d40f9
+ 00c2b864 bytes 080d47f9
- 00c27f44 ["COPY", "register:4040:8", ["const:311000:8"]]
+ 00c2b880 ["COPY", "register:4040:8", ["const:312000:8"]]
- 00c27f44 bytes 48b7ffd0
+ 00c2b880 bytes 28b7fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1732c67a14d508463044aeb720715734"></a>

### [`00c27fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md) → [`00c2b910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b910.md) _ZNKSt6__ndk15ctypeIcE10do_toupperEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2b988",
      "incomplete_value": false,
      "site": "00c2b988",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2804c",
      "incomplete_value": false,
      "site": "00c2804c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2b964",
      "incomplete_value": false,
      "site": "00c2b968",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28028",
      "incomplete_value": false,
      "site": "00c2802c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2b974",
      "incomplete_value": false,
      "site": "00c2b980",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28038",
      "incomplete_value": false,
      "site": "00c28044",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:16c:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2b930",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b964",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b974",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2b930",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b964",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2b974",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2802c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md#insn-00c2802c) · [`00c28044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md#insn-00c28044) · [`00c2804c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fd4.md#insn-00c2804c)
- 新版 [`00c2b968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b910.md#insn-00c2b968) · [`00c2b980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b910.md#insn-00c2b980) · [`00c2b988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b910.md#insn-00c2b988)

~~~diff
- 00c2802c ["INT_ADD", "register:40f0:8", ["const:c2802c:8", "const:4:8"]]
- 00c2802c ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c2b968 ["INT_ADD", "register:40f0:8", ["const:c2b968:8", "const:4:8"]]
+ 00c2b968 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2802c bytes 55c40094
+ 00c2b968 bytes 4ec40094
- 00c28044 ["INT_ADD", "register:40f0:8", ["const:c28044:8", "const:4:8"]]
- 00c28044 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c2b980 ["INT_ADD", "register:40f0:8", ["const:c2b980:8", "const:4:8"]]
+ 00c2b980 ["CALL", null, ["callee:00c61e70:8"]]
- 00c28044 bytes 43d90094
+ 00c2b980 bytes 3cd90094
- 00c2804c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 00c2804c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2b988 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
+ 00c2b988 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c2804c bytes 00ed07f9
+ 00c2b988 bytes 002507f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-487ce365f58018426355f4798c2aa10b"></a>

### [`00c28078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md) → [`00c2b9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b9b4.md) _ZNKSt6__ndk15ctypeIcE10do_toupperEPcPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2ba40",
      "incomplete_value": true,
      "site": "00c2ba40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28104",
      "incomplete_value": true,
      "site": "00c28104",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2ba18",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2ba20",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2ba2c",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2ba18",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2ba20",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2ba2c",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c28104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md#insn-00c28104) · [`00c280a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md#insn-00c280a0) · [`00c280a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28078.md#insn-00c280a4)
- 新版 [`00c2ba40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b9b4.md#insn-00c2ba40) · [`00c2b9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b9b4.md#insn-00c2b9dc) · [`00c2b9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2b9b4.md#insn-00c2b9e0)

~~~diff
- 00c28104 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
- 00c28104 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2ba40 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:e48:8"]]
+ 00c2ba40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c28104 bytes c0ee07f9
+ 00c2ba40 bytes c02607f9
- 00c280a0 ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00c2b9dc ["COPY", "register:40a8:8", ["const:1157000:8"]]
- 00c280a0 bytes 15280090
+ 00c2b9dc bytes 75290090
- 00c280a4 ["COPY", "tmp:0:8", ["const:fe0:8"]]
- 00c280a4 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c280a4 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c280a4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b9e0 ["COPY", "tmp:0:8", ["const:e50:8"]]
+ 00c2b9e0 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b9e0 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2b9e0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c280a4 bytes b5823f91
+ 00c2b9e0 bytes b5423991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21c0860043cfe2726182727e0eacb731"></a>

### [`00c2814c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md) → [`00c2ba88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2ba88.md) _ZNKSt6__ndk15ctypeIcE10do_tolowerEc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2bb00",
      "incomplete_value": false,
      "site": "00c2bb00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c281c4",
      "incomplete_value": false,
      "site": "00c281c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2badc",
      "incomplete_value": false,
      "site": "00c2bae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c281a0",
      "incomplete_value": false,
      "site": "00c281a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2baec",
      "incomplete_value": true,
      "site": "00c2baf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4008:8"
          ],
          [
            "leaf",
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c281b0",
      "incomplete_value": true,
      "site": "00c281bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4008:8"
          ],
          [
            "leaf",
            "const:16c:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2baa8",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2badc",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2baec",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2baa8",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2badc",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2baec",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c281a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md#insn-00c281a4) · [`00c281bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md#insn-00c281bc) · [`00c281c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c2814c.md#insn-00c281c4)
- 新版 [`00c2bae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2ba88.md#insn-00c2bae0) · [`00c2baf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2ba88.md#insn-00c2baf8) · [`00c2bb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2ba88.md#insn-00c2bb00)

~~~diff
- 00c281a4 ["INT_ADD", "register:40f0:8", ["const:c281a4:8", "const:4:8"]]
- 00c281a4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c2bae0 ["INT_ADD", "register:40f0:8", ["const:c2bae0:8", "const:4:8"]]
+ 00c2bae0 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c281a4 bytes f7c30094
+ 00c2bae0 bytes f0c30094
- 00c281bc ["INT_ADD", "register:40f0:8", ["const:c281bc:8", "const:4:8"]]
- 00c281bc ["CALL", null, ["callee:00c61e70:8"]]
+ 00c2baf8 ["INT_ADD", "register:40f0:8", ["const:c2baf8:8", "const:4:8"]]
+ 00c2baf8 ["CALL", null, ["callee:00c61e70:8"]]
- 00c281bc bytes e5d80094
+ 00c2baf8 bytes ded80094
- 00c281c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fd8:8"]]
- 00c281c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2bb00 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
+ 00c2bb00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c281c4 bytes 00ed07f9
+ 00c2bb00 bytes 002507f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ca3931b172278bb093175e011bc26a8"></a>

### [`00c281f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md) → [`00c2bb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bb2c.md) _ZNKSt6__ndk15ctypeIcE10do_tolowerEPcPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2bbb8",
      "incomplete_value": true,
      "site": "00c2bbb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2827c",
      "incomplete_value": true,
      "site": "00c2827c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2bb90",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2bb98",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2bba4",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c2bb90",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2bb98",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c2bba4",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md#insn-00c2827c) · [`00c28218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md#insn-00c28218) · [`00c2821c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c281f0.md#insn-00c2821c)
- 新版 [`00c2bbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bb2c.md#insn-00c2bbb8) · [`00c2bb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bb2c.md#insn-00c2bb54) · [`00c2bb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bb2c.md#insn-00c2bb58)

~~~diff
- 00c2827c ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:fd8:8"]]
- 00c2827c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2bbb8 ["INT_ADD", "tmp:0:8", ["register:40b0:8", "const:e48:8"]]
+ 00c2bbb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c2827c bytes c0ee07f9
+ 00c2bbb8 bytes c02607f9
- 00c28218 ["COPY", "register:40a8:8", ["const:1128000:8"]]
+ 00c2bb54 ["COPY", "register:40a8:8", ["const:1157000:8"]]
- 00c28218 bytes 15280090
+ 00c2bb54 bytes 75290090
- 00c2821c ["COPY", "tmp:0:8", ["const:fe0:8"]]
- 00c2821c ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 00c2821c ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 00c2821c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 00c2bb58 ["COPY", "tmp:0:8", ["const:e50:8"]]
+ 00c2bb58 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2bb58 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 00c2bb58 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 00c2821c bytes b5823f91
+ 00c2bb58 bytes b5423991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6400ea9a4f738b736d2b1c54c9e68f89"></a>

### [`00c284ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md) → [`00c2bde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bde8.md) _ZNSt6__ndk112ctype_bynameIcEC1EPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcf0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 1件 [`00c63610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63610.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.73% / 新版 92.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2be20",
      "incomplete_value": false,
      "site": "00c2be20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:312000:8"
          ],
          [
            "leaf",
            "const:570:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c284e4",
      "incomplete_value": false,
      "site": "00c284e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:311000:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2be60",
      "incomplete_value": false,
      "site": "00c2be70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:7cf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28524",
      "incomplete_value": false,
      "site": "00c28534",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b4000:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2be08",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c2be20",
      "DATA",
      [
        "storage",
        "00311018",
        null,
        null
      ]
    ],
    [
      "00c2be24",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ]
  ],
  "added": [
    [
      "00c2be08",
      "READ",
      [
        "storage",
        "00ca0e20",
        null,
        "pointer"
      ]
    ],
    [
      "00c2be20",
      "DATA",
      [
        "storage",
        "00312570",
        null,
        null
      ]
    ],
    [
      "00c2be24",
      "DATA",
      [
        "storage",
        "00c98820",
        null,
        "undefined1[104]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c28534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md#insn-00c28534) · [`00c284c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md#insn-00c284c4) · [`00c284cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md#insn-00c284cc)
- 新版 [`00c2be70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bde8.md#insn-00c2be70) · [`00c2be00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bde8.md#insn-00c2be00) · [`00c2be08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bde8.md#insn-00c2be08)

~~~diff
- 00c28534 ["INT_ADD", "register:40f0:8", ["const:c28534:8", "const:4:8"]]
- 00c28534 ["CALL", null, ["callee:00c2a584:8"]]
+ 00c2be70 ["INT_ADD", "register:40f0:8", ["const:c2be70:8", "const:4:8"]]
+ 00c2be70 ["CALL", null, ["callee:00c2a584:8"]]
- 00c28534 bytes c5f9ff97
+ 00c2be70 bytes c5f9ff97
- 00c284c4 ["COPY", "register:4048:8", ["const:c9d000:8"]]
+ 00c2be00 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00c284c4 bytes a90300b0
+ 00c2be00 bytes a90300b0
- 00c284cc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:100:8"]]
- 00c284cc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2be08 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e20:8"]]
+ 00c2be08 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00c284cc bytes 298140f9
+ 00c2be08 bytes 291147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-438fa4d25cf162c508ea83d69e8e7dd0"></a>

### [`00c28594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md) → [`00c2bed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bed0.md) _ZNSt6__ndk112ctype_bynameIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5fb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb70.md) [`00c5fd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd00.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 2件 [`00c63490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63490.md) [`00c63620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63620.md) · 呼出先 6件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2bee8",
      "incomplete_value": true,
      "site": "00c2bef0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:570:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c285ac",
      "incomplete_value": true,
      "site": "00c285b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2bf0c",
      "incomplete_value": true,
      "site": "00c2bf0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c285d0",
      "incomplete_value": true,
      "site": "00c285d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2bf4c",
      "incomplete_value": false,
      "site": "00c2bf5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b5000:8"
          ],
          [
            "leaf",
            "const:7cf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28610",
      "incomplete_value": false,
      "site": "00c28620",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b4000:8"
          ],
          [
            "leaf",
            "const:a10:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2bef0",
      "DATA",
      [
        "storage",
        "00311018",
        null,
        null
      ]
    ],
    [
      "00c2befc",
      "READ",
      [
        "storage",
        "00c9d100",
        null,
        "pointer"
      ]
    ],
    [
      "00c2bf0c",
      "DATA",
      [
        "storage",
        "00c94b00",
        null,
        "undefined1[104]"
      ]
    ]
  ],
  "added": [
    [
      "00c2bef0",
      "DATA",
      [
        "storage",
        "00312570",
        null,
        null
      ]
    ],
    [
      "00c2befc",
      "READ",
      [
        "storage",
        "00ca0e20",
        null,
        "pointer"
      ]
    ],
    [
      "00c2bf0c",
      "DATA",
      [
        "storage",
        "00c98820",
        null,
        "undefined1[104]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c28620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md#insn-00c28620) · [`00c285a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md#insn-00c285a8) · [`00c285ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28594.md#insn-00c285ac)
- 新版 [`00c2bf5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bed0.md#insn-00c2bf5c) · [`00c2bee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bed0.md#insn-00c2bee4) · [`00c2bee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2b/00c2bed0.md#insn-00c2bee8)

~~~diff
- 00c28620 ["INT_ADD", "register:40f0:8", ["const:c28620:8", "const:4:8"]]
- 00c28620 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00c2bf5c ["INT_ADD", "register:40f0:8", ["const:c2bf5c:8", "const:4:8"]]
+ 00c2bf5c ["CALL", null, ["callee:00c5cd00:8"]]
- 00c28620 bytes 70c30094
+ 00c2bf5c bytes 69c30094
- 00c285a8 ["COPY", "register:4040:8", ["const:311000:8"]]
+ 00c2bee4 ["COPY", "register:4040:8", ["const:312000:8"]]
- 00c285a8 bytes 48b7ffb0
+ 00c2bee4 bytes 28b7fff0
- 00c285ac ["COPY", "tmp:0:8", ["const:18:8"]]
- 00c285ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c285ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c285ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c2bee8 ["COPY", "tmp:0:8", ["const:570:8"]]
+ 00c2bee8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2bee8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c2bee8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c285ac bytes 08610091
+ 00c2bee8 bytes 08c11591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddb27b5f0ce810907c232f7a9a22ce72"></a>

### [`00c28a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md) → [`00c2c360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c360.md) _ZNSt6__ndk112ctype_bynameIwEC2EPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd20.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 1件 [`00c63640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63640.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.16% / 新版 92.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2c38c",
      "incomplete_value": true,
      "site": "00c2c38c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28a50",
      "incomplete_value": true,
      "site": "00c28a50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2c3c8",
      "incomplete_value": false,
      "site": "00c2c3d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c0000:8"
          ],
          [
            "leaf",
            "const:857:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28a8c",
      "incomplete_value": false,
      "site": "00c28a9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:b6a:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2c380",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c2c38c",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ],
    [
      "00c2c3c8",
      "PARAM",
      [
        "storage",
        "002bfb6a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2c380",
      "READ",
      [
        "storage",
        "00ca0e28",
        null,
        "pointer"
      ]
    ],
    [
      "00c2c38c",
      "DATA",
      [
        "storage",
        "00c98888",
        null,
        "undefined1[136]"
      ]
    ],
    [
      "00c2c3c8",
      "PARAM",
      [
        "storage",
        "002c0857",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c28a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md#insn-00c28a9c) · [`00c28a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md#insn-00c28a38) · [`00c28a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md#insn-00c28a44)
- 新版 [`00c2c3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c360.md#insn-00c2c3d8) · [`00c2c374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c360.md#insn-00c2c374) · [`00c2c380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c360.md#insn-00c2c380)

~~~diff
- 00c28a9c ["INT_ADD", "register:40f0:8", ["const:c28a9c:8", "const:4:8"]]
- 00c28a9c ["CALL", null, ["callee:00c2a584:8"]]
+ 00c2c3d8 ["INT_ADD", "register:40f0:8", ["const:c2c3d8:8", "const:4:8"]]
+ 00c2c3d8 ["CALL", null, ["callee:00c2a584:8"]]
- 00c28a9c bytes 6bf8ff97
+ 00c2c3d8 bytes 6bf8ff97
- 00c28a38 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2c374 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c28a38 bytes a80300b0
+ 00c2c374 bytes a8030090
- 00c28a44 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
- 00c28a44 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2c380 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e28:8"]]
+ 00c2c380 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c28a44 bytes 088540f9
+ 00c2c380 bytes 081547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a492c5947b72eebe263ae34ed1c978bf"></a>

### [`00c28afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md) → [`00c2c438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c438.md) _ZNSt6__ndk112ctype_bynameIwEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb80.md) [`00c5fd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd40.md) · 呼出先 6件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 2件 [`00c634a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c634a0.md) [`00c63660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63660.md) · 呼出先 6件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2c464",
      "incomplete_value": true,
      "site": "00c2c464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28b28",
      "incomplete_value": true,
      "site": "00c28b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2c4a4",
      "incomplete_value": false,
      "site": "00c2c4b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c0000:8"
          ],
          [
            "leaf",
            "const:857:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c28b68",
      "incomplete_value": false,
      "site": "00c28b78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bf000:8"
          ],
          [
            "leaf",
            "const:b6a:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2c458",
      "READ",
      [
        "storage",
        "00c9d108",
        null,
        "pointer"
      ]
    ],
    [
      "00c2c464",
      "DATA",
      [
        "storage",
        "00c94b68",
        null,
        "undefined1[136]"
      ]
    ],
    [
      "00c2c4a4",
      "PARAM",
      [
        "storage",
        "002bfb6a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c2c458",
      "READ",
      [
        "storage",
        "00ca0e28",
        null,
        "pointer"
      ]
    ],
    [
      "00c2c464",
      "DATA",
      [
        "storage",
        "00c98888",
        null,
        "undefined1[136]"
      ]
    ],
    [
      "00c2c4a4",
      "PARAM",
      [
        "storage",
        "002c0857",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c28b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md#insn-00c28b78) · [`00c28b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md#insn-00c28b10) · [`00c28b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28afc.md#insn-00c28b1c)
- 新版 [`00c2c4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c438.md#insn-00c2c4b4) · [`00c2c44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c438.md#insn-00c2c44c) · [`00c2c458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2c438.md#insn-00c2c458)

~~~diff
- 00c28b78 ["INT_ADD", "register:40f0:8", ["const:c28b78:8", "const:4:8"]]
- 00c28b78 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00c2c4b4 ["INT_ADD", "register:40f0:8", ["const:c2c4b4:8", "const:4:8"]]
+ 00c2c4b4 ["CALL", null, ["callee:00c5cd00:8"]]
- 00c28b78 bytes 1ac20094
+ 00c2c4b4 bytes 13c20094
- 00c28b10 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2c44c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c28b10 bytes a80300b0
+ 00c2c44c bytes a8030090
- 00c28b1c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:108:8"]]
- 00c28b1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c2c458 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e28:8"]]
+ 00c2c458 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c28b1c bytes 088540f9
+ 00c2c458 bytes 081547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-086c9e38bdd1a9cce82e08335935ea77"></a>

### [`00c29514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md) → [`00c2ce50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ce50.md) _ZNSt6__ndk17codecvtIwc9mbstate_tEC1Em

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c5bba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bba0.md) [`00c5fb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb20.md) · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 2件 [`00c5f4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f4c0.md) [`00c63440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63440.md) · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 74.29% / 新版 74.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c2ce8c",
      "incomplete_value": true,
      "site": "00c2ce90",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c29550",
      "incomplete_value": true,
      "site": "00c29554",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:40a0:8"
              ],
              [
                "leaf",
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c2cec8",
      "incomplete_value": true,
      "site": "00c2cec8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2958c",
      "incomplete_value": true,
      "site": "00c2958c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c2cea8",
      "incomplete_value": false,
      "site": "00c2ceac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2956c",
      "incomplete_value": false,
      "site": "00c29570",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c2ce6c",
      "READ",
      [
        "storage",
        "00c9d110",
        null,
        "pointer"
      ]
    ],
    [
      "00c2ce78",
      "DATA",
      [
        "storage",
        "00c94bf0",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c2ce84",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c2ce6c",
      "READ",
      [
        "storage",
        "00ca0e30",
        null,
        "pointer"
      ]
    ],
    [
      "00c2ce78",
      "DATA",
      [
        "storage",
        "00c98910",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00c2ce84",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c29570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md#insn-00c29570) · [`00c2958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md#insn-00c2958c) · [`00c29524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29514.md#insn-00c29524)
- 新版 [`00c2ceac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ce50.md#insn-00c2ceac) · [`00c2cec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ce50.md#insn-00c2cec8) · [`00c2ce60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2c/00c2ce50.md#insn-00c2ce60)

~~~diff
- 00c29570 ["INT_ADD", "register:40f0:8", ["const:c29570:8", "const:4:8"]]
- 00c29570 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c2ceac ["INT_ADD", "register:40f0:8", ["const:c2ceac:8", "const:4:8"]]
+ 00c2ceac ["CALL", null, ["callee:00c5caa0:8"]]
- 00c29570 bytes 04bf0094
+ 00c2ceac bytes fdbe0094
- 00c2958c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fd8:8"]]
- 00c2958c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c2cec8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e48:8"]]
+ 00c2cec8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c2958c bytes 80ee07f9
+ 00c2cec8 bytes 802607f9
- 00c29524 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c2ce60 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c29524 bytes a8030090
+ 00c2ce60 bytes a8030090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64a075146691249347a54892c37d2a63"></a>

### [`00c2d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d180.md) → [`00c30abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30abc.md) _ZNSt6__ndk18numpunctIcEC2Em

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb30.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c63450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63450.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 72.73% / 新版 72.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c30ae0",
      "incomplete_value": true,
      "site": "00c30ae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d1a4",
      "incomplete_value": true,
      "site": "00c2d1a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c30ac8",
      "READ",
      [
        "storage",
        "00c9d118",
        null,
        "pointer"
      ]
    ],
    [
      "00c30ae0",
      "DATA",
      [
        "storage",
        "00c94c50",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c30ac8",
      "READ",
      [
        "storage",
        "00ca0e38",
        null,
        "pointer"
      ]
    ],
    [
      "00c30ae0",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d180.md#insn-00c2d184) · [`00c2d18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d180.md#insn-00c2d18c)
- 新版 [`00c30ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30abc.md#insn-00c30ac0) · [`00c30ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30abc.md#insn-00c30ac8)

~~~diff
- 00c2d184 ["COPY", "register:4048:8", ["const:c9d000:8"]]
+ 00c30ac0 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00c2d184 bytes 89030090
+ 00c30ac0 bytes 89030090
- 00c2d18c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:118:8"]]
- 00c2d18c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c30ac8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e38:8"]]
+ 00c30ac8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2d18c bytes 298d40f9
+ 00c30ac8 bytes 291d47f9
~~~


<a id="compare-d27cd600b9c68dda96d970255770e082"></a>

### [`00c2d1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d1ac.md) → [`00c30ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ae8.md) _ZNSt6__ndk18numpunctIwEC1Em

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb40.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c63460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63460.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 58.33% / 新版 58.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c30afc",
      "incomplete_value": true,
      "site": "00c30b0c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c5000:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d1c0",
      "incomplete_value": true,
      "site": "00c2d1d0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c4000:8"
              ],
              [
                "leaf",
                "const:378:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c30b10",
      "incomplete_value": true,
      "site": "00c30b10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d1d4",
      "incomplete_value": true,
      "site": "00c2d1d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c30af8",
      "READ",
      [
        "storage",
        "00c9d120",
        null,
        "pointer"
      ]
    ],
    [
      "00c30afc",
      "READ",
      [
        "storage",
        "002c4378",
        null,
        "undefined8"
      ]
    ],
    [
      "00c30b10",
      "DATA",
      [
        "storage",
        "00c94ca0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c30af8",
      "READ",
      [
        "storage",
        "00ca0e40",
        null,
        "pointer"
      ]
    ],
    [
      "00c30afc",
      "READ",
      [
        "storage",
        "002c5020",
        null,
        "undefined8"
      ]
    ],
    [
      "00c30b10",
      "DATA",
      [
        "storage",
        "00c989c0",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d1ac.md#insn-00c2d1b0) · [`00c2d1b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d1ac.md#insn-00c2d1b4) · [`00c2d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d1ac.md#insn-00c2d1bc)
- 新版 [`00c30aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ae8.md#insn-00c30aec) · [`00c30af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ae8.md#insn-00c30af0) · [`00c30af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ae8.md#insn-00c30af8)

~~~diff
- 00c2d1b0 ["COPY", "register:4048:8", ["const:c9d000:8"]]
+ 00c30aec ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00c2d1b0 bytes 89030090
+ 00c30aec bytes 89030090
- 00c2d1b4 ["COPY", "register:4040:8", ["const:2c4000:8"]]
+ 00c30af0 ["COPY", "register:4040:8", ["const:2c5000:8"]]
- 00c2d1b4 bytes a8b4fff0
+ 00c30af0 bytes a8b4ffb0
- 00c2d1bc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:120:8"]]
- 00c2d1bc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c30af8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e40:8"]]
+ 00c30af8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2d1bc bytes 299140f9
+ 00c30af8 bytes 292147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c40c862bc91424d0017d347d028807e2"></a>

### [`00c2d384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d384.md) → [`00c30cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30cc0.md) _ZNKSt6__ndk18numpunctIwE11do_truenameEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c30cd0",
      "incomplete_value": true,
      "site": "00c30cdc",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:311000:8"
              ],
              [
                "leaf",
                "const:d10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d394",
      "incomplete_value": true,
      "site": "00c2d3a0",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:310000:8"
              ],
              [
                "leaf",
                "const:7b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c30cd0",
      "READ",
      [
        "storage",
        "003107b8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c30cd0",
      "READ",
      [
        "storage",
        "00311d10",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d384.md#insn-00c2d388) · [`00c2d38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d384.md#insn-00c2d38c)
- 新版 [`00c30cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30cc0.md#insn-00c30cc4) · [`00c30cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30cc0.md#insn-00c30cc8)

~~~diff
- 00c2d388 ["COPY", "register:4050:8", ["const:310000:8"]]
+ 00c30cc4 ["COPY", "register:4050:8", ["const:311000:8"]]
- 00c2d388 bytes 0ab7fff0
+ 00c30cc4 bytes 0ab7ffb0
- 00c2d38c ["COPY", "tmp:0:8", ["const:7b8:8"]]
- 00c2d38c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c2d38c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c2d38c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c30cc8 ["COPY", "tmp:0:8", ["const:d10:8"]]
+ 00c30cc8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c30cc8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c30cc8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c2d38c bytes 4ae11e91
+ 00c30cc8 bytes 4a413491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-682af8c8951f0f0f8d28994930ddc838"></a>

### [`00c2d488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d488.md) → [`00c30dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30dc4.md) _ZNKSt6__ndk18numpunctIwE12do_falsenameEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c30dec",
      "incomplete_value": true,
      "site": "00c30e00",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:270:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d4b0",
      "incomplete_value": true,
      "site": "00c2d4c4",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c2000:8"
              ],
              [
                "leaf",
                "const:5c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c30df8",
      "incomplete_value": true,
      "site": "00c30e04",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:311000:8"
              ],
              [
                "leaf",
                "const:d8c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d4bc",
      "incomplete_value": true,
      "site": "00c2d4c8",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:310000:8"
              ],
              [
                "leaf",
                "const:834:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c30dec",
      "READ",
      [
        "storage",
        "002c25c0",
        null,
        null
      ]
    ],
    [
      "00c30df8",
      "READ",
      [
        "storage",
        "00310834",
        null,
        "unicode32"
      ]
    ]
  ],
  "added": [
    [
      "00c30dec",
      "READ",
      [
        "storage",
        "002c3270",
        null,
        null
      ]
    ],
    [
      "00c30df8",
      "READ",
      [
        "storage",
        "00311d8c",
        null,
        "unicode32"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d488.md#insn-00c2d4a0) · [`00c2d4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d488.md#insn-00c2d4a4) · [`00c2d4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d488.md#insn-00c2d4b0)
- 新版 [`00c30ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30dc4.md#insn-00c30ddc) · [`00c30de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30dc4.md#insn-00c30de0) · [`00c30dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30dc4.md#insn-00c30dec)

~~~diff
- 00c2d4a0 ["INT_ADD", "register:40f0:8", ["const:c2d4a0:8", "const:4:8"]]
- 00c2d4a0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00c30ddc ["INT_ADD", "register:40f0:8", ["const:c30ddc:8", "const:4:8"]]
+ 00c30ddc ["CALL", null, ["callee:00c5cae0:8"]]
- 00c2d4a0 bytes 48af0094
+ 00c30ddc bytes 41af0094
- 00c2d4a4 ["COPY", "register:4040:8", ["const:2c2000:8"]]
+ 00c30de0 ["COPY", "register:4040:8", ["const:2c3000:8"]]
- 00c2d4a4 bytes a8b4ffb0
+ 00c30de0 bytes 88b4fff0
- 00c2d4b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5c0:8"]]
- 00c2d4b0 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
- 00c2d4b0 ["COPY", "register:5010:8", ["const:0:8"]]
- 00c2d4b0 ["COPY", "register:5018:8", ["const:0:8"]]
+ 00c30dec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:270:8"]]
+ 00c30dec ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
+ 00c30dec ["COPY", "register:5010:8", ["const:0:8"]]
+ 00c30dec ["COPY", "register:5018:8", ["const:0:8"]]
- 00c2d4b0 bytes 0071c13d
+ 00c30dec bytes 009dc03d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1b54c87fd6979506b2e92aa0ae25ffb"></a>

### [`00c2d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md) → [`00c30e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e18.md) _ZNSt6__ndk115numpunct_bynameIcEC1EPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c638a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638a0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.21% / 新版 84.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c30e4c",
      "incomplete_value": true,
      "site": "00c30e4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d510",
      "incomplete_value": true,
      "site": "00c2d510",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c30e40",
      "READ",
      [
        "storage",
        "00c9d128",
        null,
        "pointer"
      ]
    ],
    [
      "00c30e4c",
      "DATA",
      [
        "storage",
        "00c94cf0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c30e40",
      "READ",
      [
        "storage",
        "00ca0e48",
        null,
        "pointer"
      ]
    ],
    [
      "00c30e4c",
      "DATA",
      [
        "storage",
        "00c98a10",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md#insn-00c2d4fc) · [`00c2d504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md#insn-00c2d504) · [`00c2d514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d4dc.md#insn-00c2d514)
- 新版 [`00c30e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e18.md#insn-00c30e38) · [`00c30e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e18.md#insn-00c30e40) · [`00c30e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e18.md#insn-00c30e50)

~~~diff
- 00c2d4fc ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c30e38 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c2d4fc bytes 88030090
+ 00c30e38 bytes 88030090
- 00c2d504 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:128:8"]]
- 00c2d504 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c30e40 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
+ 00c30e40 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2d504 bytes 089540f9
+ 00c30e40 bytes 082547f9
- 00c2d514 ["INT_ADD", "register:40f0:8", ["const:c2d514:8", "const:4:8"]]
- 00c2d514 ["CALL", null, ["callee:00c638a0:8"]]
+ 00c30e50 ["INT_ADD", "register:40f0:8", ["const:c30e50:8", "const:4:8"]]
+ 00c30e50 ["CALL", null, ["callee:00c638a0:8"]]
- 00c2d514 bytes 9bca0094
+ 00c30e50 bytes 94ca0094
~~~


<a id="compare-07a99c9324a10fdbacdabe2903d3501a"></a>

### [`00c2d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md) → [`00c30e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e78.md) _ZNSt6__ndk115numpunct_bynameIcE6__initEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff80.md) · 呼出先 13件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 1件 [`00c638a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638a0.md) · 呼出先 13件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.67% / 新版 98.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c310a4",
      "incomplete_value": false,
      "site": "00c310b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2aa000:8"
          ],
          [
            "leaf",
            "const:610:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d768",
      "incomplete_value": false,
      "site": "00c2d778",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a9000:8"
          ],
          [
            "leaf",
            "const:9b1:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c30ea0",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ],
    [
      "00c310a4",
      "PARAM",
      [
        "storage",
        "002a99b1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c30ea0",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ],
    [
      "00c310a4",
      "PARAM",
      [
        "storage",
        "002aa610",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md#insn-00c2d778) · [`00c2d564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md#insn-00c2d564) · [`00c2d56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d53c.md#insn-00c2d56c)
- 新版 [`00c310b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e78.md#insn-00c310b4) · [`00c30ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e78.md#insn-00c30ea0) · [`00c30ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30e78.md#insn-00c30ea8)

~~~diff
- 00c2d778 ["INT_ADD", "register:40f0:8", ["const:c2d778:8", "const:4:8"]]
- 00c2d778 ["CALL", null, ["callee:00c2a584:8"]]
+ 00c310b4 ["INT_ADD", "register:40f0:8", ["const:c310b4:8", "const:4:8"]]
+ 00c310b4 ["CALL", null, ["callee:00c2a584:8"]]
- 00c2d778 bytes 34e5ff97
+ 00c310b4 bytes 34e5ff97
- 00c2d564 ["COPY", "tmp:0:8", ["const:16c:8"]]
- 00c2d564 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d564 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d564 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00c30ea0 ["COPY", "tmp:0:8", ["const:f4c:8"]]
+ 00c30ea0 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00c30ea0 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00c30ea0 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00c2d564 bytes 21b00591
+ 00c30ea0 bytes 21303d91
- 00c2d56c ["INT_ADD", "register:40f0:8", ["const:c2d56c:8", "const:4:8"]]
- 00c2d56c ["CALL", null, ["callee:00c604a0:8"]]
+ 00c30ea8 ["INT_ADD", "register:40f0:8", ["const:c30ea8:8", "const:4:8"]]
+ 00c30ea8 ["CALL", null, ["callee:00c604a0:8"]]
- 00c2d56c bytes 85bd0094
+ 00c30ea8 bytes 7ebd0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ea01c6eedafa663e0f4a3962dc3eccd"></a>

### [`00c2d810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md) → [`00c3114c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3114c.md) _ZNSt6__ndk115numpunct_bynameIcEC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fba0.md) · 呼出先 1件 [`00c5ff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ff80.md)
- 新版 呼出元 1件 [`00c634c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c634c0.md) · 呼出先 1件 [`00c638a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638a0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c31180",
      "incomplete_value": true,
      "site": "00c31180",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d844",
      "incomplete_value": true,
      "site": "00c2d844",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c31174",
      "READ",
      [
        "storage",
        "00c9d128",
        null,
        "pointer"
      ]
    ],
    [
      "00c31180",
      "DATA",
      [
        "storage",
        "00c94cf0",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c31174",
      "READ",
      [
        "storage",
        "00ca0e48",
        null,
        "pointer"
      ]
    ],
    [
      "00c31180",
      "DATA",
      [
        "storage",
        "00c98a10",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md#insn-00c2d830) · [`00c2d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md#insn-00c2d838) · [`00c2d858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d810.md#insn-00c2d858)
- 新版 [`00c3116c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3114c.md#insn-00c3116c) · [`00c31174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3114c.md#insn-00c31174) · [`00c31194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3114c.md#insn-00c31194)

~~~diff
- 00c2d830 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c3116c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c2d830 bytes 88030090
+ 00c3116c bytes 680300f0
- 00c2d838 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:128:8"]]
- 00c2d838 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c31174 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e48:8"]]
+ 00c31174 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2d838 bytes 089540f9
+ 00c31174 bytes 082547f9
- 00c2d858 ["INT_ADD", "register:40f0:8", ["const:c2d858:8", "const:4:8"]]
- 00c2d858 ["CALL", null, ["callee:00c638a0:8"]]
+ 00c31194 ["INT_ADD", "register:40f0:8", ["const:c31194:8", "const:4:8"]]
+ 00c31194 ["CALL", null, ["callee:00c638a0:8"]]
- 00c2d858 bytes cac90094
+ 00c31194 bytes c3c90094
~~~


<a id="compare-6d79500a21c8abdffde95cf89ae08a13"></a>

### [`00c2d8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8d4.md) → [`00c31210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31210.md) _ZNSt6__ndk115numpunct_bynameIwEC1EPKcm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffb0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c638d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638d0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3122c",
      "incomplete_value": true,
      "site": "00c31240",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c5000:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d8f0",
      "incomplete_value": true,
      "site": "00c2d904",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c4000:8"
              ],
              [
                "leaf",
                "const:378:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c31248",
      "incomplete_value": true,
      "site": "00c31248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d90c",
      "incomplete_value": true,
      "site": "00c2d90c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3122c",
      "READ",
      [
        "storage",
        "002c4378",
        null,
        "undefined8"
      ]
    ],
    [
      "00c31238",
      "READ",
      [
        "storage",
        "00c9d130",
        null,
        "pointer"
      ]
    ],
    [
      "00c31248",
      "DATA",
      [
        "storage",
        "00c94d40",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c3122c",
      "READ",
      [
        "storage",
        "002c5020",
        null,
        "undefined8"
      ]
    ],
    [
      "00c31238",
      "READ",
      [
        "storage",
        "00ca0e50",
        null,
        "pointer"
      ]
    ],
    [
      "00c31248",
      "DATA",
      [
        "storage",
        "00c98a60",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8d4.md#insn-00c2d8e4) · [`00c2d8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8d4.md#insn-00c2d8f0) · [`00c2d8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8d4.md#insn-00c2d8f8)
- 新版 [`00c31220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31210.md#insn-00c31220) · [`00c3122c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31210.md#insn-00c3122c) · [`00c31234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31210.md#insn-00c31234)

~~~diff
- 00c2d8e4 ["COPY", "register:4040:8", ["const:2c4000:8"]]
+ 00c31220 ["COPY", "register:4040:8", ["const:2c5000:8"]]
- 00c2d8e4 bytes a8b4fff0
+ 00c31220 bytes a8b4ff90
- 00c2d8f0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:378:8"]]
- 00c2d8f0 ["LOAD", "register:5000:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2d8f0 ["COPY", "register:5008:8", ["const:0:8"]]
- 00c2d8f0 ["COPY", "register:5010:8", ["const:0:8"]]
+ 00c3122c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:20:8"]]
+ 00c3122c ["LOAD", "register:5000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3122c ["COPY", "register:5008:8", ["const:0:8"]]
+ 00c3122c ["COPY", "register:5010:8", ["const:0:8"]]
- 00c2d8f0 bytes 00bd41fd
+ 00c3122c bytes 001140fd
- 00c2d8f8 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c31234 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c2d8f8 bytes 88030090
+ 00c31234 bytes 680300f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e182db18991882f44b858968ac34fab6"></a>

### [`00c2d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md) → [`00c31274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31274.md) _ZNSt6__ndk115numpunct_bynameIwE6__initEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffb0.md) · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00bf32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf32ac.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c2d8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d8ac.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`00c638d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638d0.md) · 呼出先 14件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00bf6be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6be8.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c311e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c311e8.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.31% / 新版 98.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3129c",
      "incomplete_value": false,
      "site": "00c312a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2d960",
      "incomplete_value": false,
      "site": "00c2d968",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:16c:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c313e8",
      "incomplete_value": false,
      "site": "00c313f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b2000:8"
          ],
          [
            "leaf",
            "const:468:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2daac",
      "incomplete_value": false,
      "site": "00c2dabc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b1000:8"
          ],
          [
            "leaf",
            "const:7a6:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3129c",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ],
    [
      "00c313e8",
      "PARAM",
      [
        "storage",
        "002b17a6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3129c",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ],
    [
      "00c313e8",
      "PARAM",
      [
        "storage",
        "002b2468",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2d968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md#insn-00c2d968) · [`00c2dabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md#insn-00c2dabc) · [`00c2d960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d938.md#insn-00c2d960)
- 新版 [`00c312a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31274.md#insn-00c312a4) · [`00c313f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31274.md#insn-00c313f8) · [`00c3129c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31274.md#insn-00c3129c)

~~~diff
- 00c2d968 ["INT_ADD", "register:40f0:8", ["const:c2d968:8", "const:4:8"]]
- 00c2d968 ["CALL", null, ["callee:00c604a0:8"]]
+ 00c312a4 ["INT_ADD", "register:40f0:8", ["const:c312a4:8", "const:4:8"]]
+ 00c312a4 ["CALL", null, ["callee:00c604a0:8"]]
- 00c2d968 bytes 86bc0094
+ 00c312a4 bytes 7fbc0094
- 00c2dabc ["INT_ADD", "register:40f0:8", ["const:c2dabc:8", "const:4:8"]]
- 00c2dabc ["CALL", null, ["callee:00c2a584:8"]]
+ 00c313f8 ["INT_ADD", "register:40f0:8", ["const:c313f8:8", "const:4:8"]]
+ 00c313f8 ["CALL", null, ["callee:00c2a584:8"]]
- 00c2dabc bytes 63e4ff97
+ 00c313f8 bytes 63e4ff97
- 00c2d960 ["COPY", "tmp:0:8", ["const:16c:8"]]
- 00c2d960 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d960 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 00c2d960 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 00c3129c ["COPY", "tmp:0:8", ["const:f4c:8"]]
+ 00c3129c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 00c3129c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 00c3129c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 00c2d960 bytes 21b00591
+ 00c3129c bytes 21303d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6493bd83d20a6ecaee460c519013207b"></a>

### [`00c2db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2db44.md) → [`00c31480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31480.md) _ZNSt6__ndk115numpunct_bynameIwEC2ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5fbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fbb0.md) · 呼出先 1件 [`00c5ffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffb0.md)
- 新版 呼出元 1件 [`00c634d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c634d0.md) · 呼出先 1件 [`00c638d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638d0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3149c",
      "incomplete_value": true,
      "site": "00c314b0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c5000:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2db60",
      "incomplete_value": true,
      "site": "00c2db74",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2c4000:8"
              ],
              [
                "leaf",
                "const:378:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c314b8",
      "incomplete_value": true,
      "site": "00c314b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2db7c",
      "incomplete_value": true,
      "site": "00c2db7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3149c",
      "READ",
      [
        "storage",
        "002c4378",
        null,
        "undefined8"
      ]
    ],
    [
      "00c314a8",
      "READ",
      [
        "storage",
        "00c9d130",
        null,
        "pointer"
      ]
    ],
    [
      "00c314b8",
      "DATA",
      [
        "storage",
        "00c94d40",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c3149c",
      "READ",
      [
        "storage",
        "002c5020",
        null,
        "undefined8"
      ]
    ],
    [
      "00c314a8",
      "READ",
      [
        "storage",
        "00ca0e50",
        null,
        "pointer"
      ]
    ],
    [
      "00c314b8",
      "DATA",
      [
        "storage",
        "00c98a60",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2db54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2db44.md#insn-00c2db54) · [`00c2db60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2db44.md#insn-00c2db60) · [`00c2db68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2db44.md#insn-00c2db68)
- 新版 [`00c31490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31480.md#insn-00c31490) · [`00c3149c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31480.md#insn-00c3149c) · [`00c314a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31480.md#insn-00c314a4)

~~~diff
- 00c2db54 ["COPY", "register:4040:8", ["const:2c4000:8"]]
+ 00c31490 ["COPY", "register:4040:8", ["const:2c5000:8"]]
- 00c2db54 bytes a8b4fff0
+ 00c31490 bytes a8b4ff90
- 00c2db60 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:378:8"]]
- 00c2db60 ["LOAD", "register:5000:8", ["const:1b1:8", "tmp:0:8"]]
- 00c2db60 ["COPY", "register:5008:8", ["const:0:8"]]
- 00c2db60 ["COPY", "register:5010:8", ["const:0:8"]]
+ 00c3149c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:20:8"]]
+ 00c3149c ["LOAD", "register:5000:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c3149c ["COPY", "register:5008:8", ["const:0:8"]]
+ 00c3149c ["COPY", "register:5010:8", ["const:0:8"]]
- 00c2db60 bytes 00bd41fd
+ 00c3149c bytes 001140fd
- 00c2db68 ["COPY", "register:4040:8", ["const:c9d000:8"]]
+ 00c314a4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c2db68 bytes 88030090
+ 00c314a4 bytes 680300f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed480ff386f7d5b375d578366179ef90"></a>

### [`00c2dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md) → [`00c316c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c316c0.md) _ZNKSt6__ndk120__time_get_c_storageIcE7__weeksEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c3172c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3172c.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c3171c",
      "incomplete_value": false,
      "site": "00c3171c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:58:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2dde0",
      "incomplete_value": false,
      "site": "00c2dde0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:1e8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c3170c",
      "incomplete_value": false,
      "site": "00c3171c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ddd0",
      "incomplete_value": false,
      "site": "00c2dde0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c316f4",
      "incomplete_value": false,
      "site": "00c316f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ddb8",
      "incomplete_value": false,
      "site": "00c2ddbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:1f0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c316d4",
      "READ",
      [
        "storage",
        "011291f0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c316e0",
      "READ",
      [
        "storage",
        "011291e8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c316e0",
      "DATA",
      [
        "storage",
        "011292e8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c316d4",
      "READ",
      [
        "storage",
        "01158060",
        null,
        "undefined1"
      ]
    ],
    [
      "00c316e0",
      "READ",
      [
        "storage",
        "01158058",
        null,
        "undefined8"
      ]
    ],
    [
      "00c316e0",
      "DATA",
      [
        "storage",
        "01158158",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2ddbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md#insn-00c2ddbc) · [`00c2dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md#insn-00c2dde0) · [`00c2dde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md#insn-00c2dde4)
- 新版 [`00c316f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c316c0.md#insn-00c316f8) · [`00c3171c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c316c0.md#insn-00c3171c) · [`00c31720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c316c0.md#insn-00c31720)

~~~diff
- 00c2ddbc ["INT_ADD", "register:40f0:8", ["const:c2ddbc:8", "const:4:8"]]
- 00c2ddbc ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c316f8 ["INT_ADD", "register:40f0:8", ["const:c316f8:8", "const:4:8"]]
+ 00c316f8 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2ddbc bytes f1ac0094
+ 00c316f8 bytes eaac0094
- 00c2dde0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1e8:8"]]
- 00c2dde0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c3171c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:58:8"]]
+ 00c3171c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2dde0 bytes 09f500f9
+ 00c3171c bytes 092d00f9
- 00c2dde4 ["INT_ADD", "register:40f0:8", ["const:c2dde4:8", "const:4:8"]]
- 00c2dde4 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c31720 ["INT_ADD", "register:40f0:8", ["const:c31720:8", "const:4:8"]]
+ 00c31720 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2dde4 bytes efac0094
+ 00c31720 bytes e8ac0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aee50a385274c89b15c8b38e580215f4"></a>

### [`00c2ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md) → [`00c3172c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3172c.md) FUN_00c3172c

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2dd84.md) · 呼出先 4件 [`00c36eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c36/00c36eb4.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c316c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c316c0.md) · 呼出先 4件 [`00c3a7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3a7f0.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 71.48% / 新版 71.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 21件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c31760",
      "incomplete_value": false,
      "site": "00c31760",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:158:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2de24",
      "incomplete_value": false,
      "site": "00c2de24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c31778",
      "incomplete_value": false,
      "site": "00c31778",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:160:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2de3c",
      "incomplete_value": false,
      "site": "00c2de3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c317ac",
      "incomplete_value": false,
      "site": "00c317ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:170:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2de70",
      "incomplete_value": false,
      "site": "00c2de70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c31740",
      "READ",
      [
        "storage",
        "01129438",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3174c",
      "READ",
      [
        "storage",
        "011292e8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31760",
      "WRITE",
      [
        "storage",
        "011292e8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c31740",
      "READ",
      [
        "storage",
        "011582a8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3174c",
      "READ",
      [
        "storage",
        "01158158",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31760",
      "WRITE",
      [
        "storage",
        "01158158",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2e1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md#insn-00c2e1f8) · [`00c2e214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md#insn-00c2e214) · [`00c2e220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2ddf0.md#insn-00c2e220)
- 新版 [`00c31b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3172c.md#insn-00c31b34) · [`00c31b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3172c.md#insn-00c31b50) · [`00c31b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c3172c.md#insn-00c31b5c)

~~~diff
- 00c2e1f8 ["INT_ADD", "register:40f0:8", ["const:c2e1f8:8", "const:4:8"]]
- 00c2e1f8 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c31b34 ["INT_ADD", "register:40f0:8", ["const:c31b34:8", "const:4:8"]]
+ 00c31b34 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2e1f8 bytes e2ab0094
+ 00c31b34 bytes dbab0094
- 00c2e214 ["INT_ADD", "register:40f0:8", ["const:c2e214:8", "const:4:8"]]
- 00c2e214 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c31b50 ["INT_ADD", "register:40f0:8", ["const:c31b50:8", "const:4:8"]]
+ 00c31b50 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2e214 bytes d3ab0094
+ 00c31b50 bytes ccab0094
- 00c2e220 ["INT_ADD", "register:40f0:8", ["const:c2e220:8", "const:4:8"]]
- 00c2e220 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c31b5c ["INT_ADD", "register:40f0:8", ["const:c31b5c:8", "const:4:8"]]
+ 00c31b5c ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2e220 bytes e0ab0094
+ 00c31b5c bytes d9ab0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af10d96849ac70818b71a84618cfbec3"></a>

### [`00c2e228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md) → [`00c31b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31b64.md) _ZNKSt6__ndk120__time_get_c_storageIwE7__weeksEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e2a8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c31be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31be4.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 65.38% / 新版 65.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c31bc0",
      "incomplete_value": true,
      "site": "00c31bc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e284",
      "incomplete_value": true,
      "site": "00c2e284",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:1f8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c31bb4",
      "incomplete_value": false,
      "site": "00c31bc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:2b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e278",
      "incomplete_value": false,
      "site": "00c2e284",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:440:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c31ba0",
      "incomplete_value": false,
      "site": "00c31ba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e264",
      "incomplete_value": false,
      "site": "00c2e268",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:200:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c31b80",
      "READ",
      [
        "storage",
        "01129200",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31b88",
      "READ",
      [
        "storage",
        "011291f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c31b88",
      "DATA",
      [
        "storage",
        "01129440",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c31b80",
      "READ",
      [
        "storage",
        "01158070",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31b88",
      "READ",
      [
        "storage",
        "01158068",
        null,
        "undefined8"
      ]
    ],
    [
      "00c31b88",
      "DATA",
      [
        "storage",
        "011582b0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2e268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md#insn-00c2e268) · [`00c2e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md#insn-00c2e270) · [`00c2e284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e228.md#insn-00c2e284)
- 新版 [`00c31ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31b64.md#insn-00c31ba4) · [`00c31bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31b64.md#insn-00c31bac) · [`00c31bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31b64.md#insn-00c31bc0)

~~~diff
- 00c2e268 ["INT_ADD", "register:40f0:8", ["const:c2e268:8", "const:4:8"]]
- 00c2e268 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c31ba4 ["INT_ADD", "register:40f0:8", ["const:c31ba4:8", "const:4:8"]]
+ 00c31ba4 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2e268 bytes c6ab0094
+ 00c31ba4 bytes bfab0094
- 00c2e270 ["INT_ADD", "register:40f0:8", ["const:c2e270:8", "const:4:8"]]
- 00c2e270 ["CALL", null, ["ram:c2e2a8:8"]]
+ 00c31bac ["INT_ADD", "register:40f0:8", ["const:c31bac:8", "const:4:8"]]
+ 00c31bac ["CALL", null, ["ram:c31be4:8"]]
- 00c2e270 bytes 0e000094
+ 00c31bac bytes 0e000094
- 00c2e284 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:1f8:8"]]
- 00c2e284 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c31bc0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:68:8"]]
+ 00c31bc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c2e284 bytes 68fe00f9
+ 00c31bc0 bytes 683600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35abfb96ff61b354c23e6d2bd13cc294"></a>

### [`00c2e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md) → [`00c31eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31eb8.md) _ZNKSt6__ndk120__time_get_c_storageIcE8__monthsEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2e5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c31f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31f24.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c31f14",
      "incomplete_value": false,
      "site": "00c31f14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e5d8",
      "incomplete_value": false,
      "site": "00c2e5d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:208:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c31f04",
      "incomplete_value": false,
      "site": "00c31f14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:408:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e5c8",
      "incomplete_value": false,
      "site": "00c2e5d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:598:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c31eec",
      "incomplete_value": false,
      "site": "00c31ef0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e5b0",
      "incomplete_value": false,
      "site": "00c2e5b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:210:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c31ecc",
      "READ",
      [
        "storage",
        "01129210",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31ed8",
      "READ",
      [
        "storage",
        "01129208",
        null,
        "undefined8"
      ]
    ],
    [
      "00c31ed8",
      "DATA",
      [
        "storage",
        "01129598",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c31ecc",
      "READ",
      [
        "storage",
        "01158080",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31ed8",
      "READ",
      [
        "storage",
        "01158078",
        null,
        "undefined8"
      ]
    ],
    [
      "00c31ed8",
      "DATA",
      [
        "storage",
        "01158408",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2e5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md#insn-00c2e5b4) · [`00c2e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md#insn-00c2e5d8) · [`00c2e5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md#insn-00c2e5dc)
- 新版 [`00c31ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31eb8.md#insn-00c31ef0) · [`00c31f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31eb8.md#insn-00c31f14) · [`00c31f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31eb8.md#insn-00c31f18)

~~~diff
- 00c2e5b4 ["INT_ADD", "register:40f0:8", ["const:c2e5b4:8", "const:4:8"]]
- 00c2e5b4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c31ef0 ["INT_ADD", "register:40f0:8", ["const:c31ef0:8", "const:4:8"]]
+ 00c31ef0 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2e5b4 bytes f3aa0094
+ 00c31ef0 bytes ecaa0094
- 00c2e5d8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:208:8"]]
- 00c2e5d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c31f14 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:78:8"]]
+ 00c31f14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2e5d8 bytes 090501f9
+ 00c31f14 bytes 093d00f9
- 00c2e5dc ["INT_ADD", "register:40f0:8", ["const:c2e5dc:8", "const:4:8"]]
- 00c2e5dc ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c31f18 ["INT_ADD", "register:40f0:8", ["const:c31f18:8", "const:4:8"]]
+ 00c31f18 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2e5dc bytes f1aa0094
+ 00c31f18 bytes eaaa0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1abf6a8e19967450899c8b2b551ac57d"></a>

### [`00c2e5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md) → [`00c31f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31f24.md) FUN_00c31f24

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e57c.md) · 呼出先 4件 [`00c37194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37194.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c31eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31eb8.md) · 呼出先 4件 [`00c3aad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3aad0.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 70.48% / 新版 70.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 45件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c31f58",
      "incomplete_value": false,
      "site": "00c31f58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:408:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e61c",
      "incomplete_value": false,
      "site": "00c2e61c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:598:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c31f70",
      "incomplete_value": false,
      "site": "00c31f70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e634",
      "incomplete_value": false,
      "site": "00c2e634",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:5a0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c31fa8",
      "incomplete_value": false,
      "site": "00c31fa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2e66c",
      "incomplete_value": false,
      "site": "00c2e66c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c31f38",
      "READ",
      [
        "storage",
        "011297d8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31f44",
      "READ",
      [
        "storage",
        "01129598",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31f58",
      "WRITE",
      [
        "storage",
        "01129598",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c31f38",
      "READ",
      [
        "storage",
        "01158648",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31f44",
      "READ",
      [
        "storage",
        "01158408",
        null,
        "undefined1"
      ]
    ],
    [
      "00c31f58",
      "WRITE",
      [
        "storage",
        "01158408",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2e5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md#insn-00c2e5f4) · [`00c2e5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md#insn-00c2e5f8) · [`00c2e604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2e5e8.md#insn-00c2e604)
- 新版 [`00c31f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31f24.md#insn-00c31f30) · [`00c31f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31f24.md#insn-00c31f34) · [`00c31f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c31/00c31f24.md#insn-00c31f40)

~~~diff
- 00c2e5f4 ["COPY", "register:4040:8", ["const:1129000:8"]]
+ 00c31f30 ["COPY", "register:4040:8", ["const:1158000:8"]]
- 00c2e5f4 bytes c82700f0
+ 00c31f30 bytes 282900f0
- 00c2e5f8 ["COPY", "tmp:0:8", ["const:7d8:8"]]
- 00c2e5f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c2e5f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c2e5f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c31f34 ["COPY", "tmp:0:8", ["const:648:8"]]
+ 00c31f34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c31f34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c31f34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c2e5f8 bytes 08611f91
+ 00c31f34 bytes 08211991
- 00c2e604 ["COPY", "register:4040:8", ["const:1129000:8"]]
+ 00c31f40 ["COPY", "register:4040:8", ["const:1158000:8"]]
- 00c2e604 bytes c82700f0
+ 00c31f40 bytes 282900f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f0d1a95bcb9df1b2fa01ebd4461e133"></a>

### [`00c2ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md) → [`00c325f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c325f8.md) _ZNKSt6__ndk120__time_get_c_storageIwE8__monthsEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2ed3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ed3c.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c32678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32678.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 65.38% / 新版 65.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32654",
      "incomplete_value": true,
      "site": "00c32654",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ed18",
      "incomplete_value": true,
      "site": "00c2ed18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:218:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c32648",
      "incomplete_value": false,
      "site": "00c32654",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ed0c",
      "incomplete_value": false,
      "site": "00c2ed18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:7e0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32634",
      "incomplete_value": true,
      "site": "00c32638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2ecf8",
      "incomplete_value": true,
      "site": "00c2ecfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:220:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32614",
      "READ",
      [
        "storage",
        "01129220",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3261c",
      "READ",
      [
        "storage",
        "01129218",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3261c",
      "DATA",
      [
        "storage",
        "011297e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c32614",
      "READ",
      [
        "storage",
        "01158090",
        null,
        "undefined1"
      ]
    ],
    [
      "00c3261c",
      "READ",
      [
        "storage",
        "01158088",
        null,
        "undefined8"
      ]
    ],
    [
      "00c3261c",
      "DATA",
      [
        "storage",
        "01158650",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2ecfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md#insn-00c2ecfc) · [`00c2ed04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md#insn-00c2ed04) · [`00c2ed18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2e/00c2ecbc.md#insn-00c2ed18)
- 新版 [`00c32638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c325f8.md#insn-00c32638) · [`00c32640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c325f8.md#insn-00c32640) · [`00c32654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c325f8.md#insn-00c32654)

~~~diff
- 00c2ecfc ["INT_ADD", "register:40f0:8", ["const:c2ecfc:8", "const:4:8"]]
- 00c2ecfc ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32638 ["INT_ADD", "register:40f0:8", ["const:c32638:8", "const:4:8"]]
+ 00c32638 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2ecfc bytes 21a90094
+ 00c32638 bytes 1aa90094
- 00c2ed04 ["INT_ADD", "register:40f0:8", ["const:c2ed04:8", "const:4:8"]]
- 00c2ed04 ["CALL", null, ["ram:c2ed3c:8"]]
+ 00c32640 ["INT_ADD", "register:40f0:8", ["const:c32640:8", "const:4:8"]]
+ 00c32640 ["CALL", null, ["ram:c32678:8"]]
- 00c2ed04 bytes 0e000094
+ 00c32640 bytes 0e000094
- 00c2ed18 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:218:8"]]
- 00c2ed18 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00c32654 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:88:8"]]
+ 00c32654 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c2ed18 bytes 680e01f9
+ 00c32654 bytes 684600f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d10bea107fcb265e96fd22493920fb95"></a>

### [`00c2f264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md) → [`00c32ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ba0.md) _ZNKSt6__ndk120__time_get_c_storageIcE7__am_pmEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c32c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32c0c.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32bfc",
      "incomplete_value": true,
      "site": "00c32bfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f2c0",
      "incomplete_value": true,
      "site": "00c2f2c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4040:8"
          ],
          [
            "leaf",
            "const:228:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32bd4",
      "incomplete_value": false,
      "site": "00c32bd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f298",
      "incomplete_value": false,
      "site": "00c2f29c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32bf8",
      "incomplete_value": true,
      "site": "00c32c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f2bc",
      "incomplete_value": true,
      "site": "00c2f2c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32bb4",
      "READ",
      [
        "storage",
        "01129230",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32bc0",
      "READ",
      [
        "storage",
        "01129228",
        null,
        "undefined8"
      ]
    ],
    [
      "00c32bc0",
      "DATA",
      [
        "storage",
        "01129a28",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32bb4",
      "READ",
      [
        "storage",
        "011580a0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32bc0",
      "READ",
      [
        "storage",
        "01158098",
        null,
        "undefined8"
      ]
    ],
    [
      "00c32bc0",
      "DATA",
      [
        "storage",
        "01158898",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md#insn-00c2f29c) · [`00c2f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md#insn-00c2f2c0) · [`00c2f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md#insn-00c2f2c4)
- 新版 [`00c32bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ba0.md#insn-00c32bd8) · [`00c32bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ba0.md#insn-00c32bfc) · [`00c32c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ba0.md#insn-00c32c00)

~~~diff
- 00c2f29c ["INT_ADD", "register:40f0:8", ["const:c2f29c:8", "const:4:8"]]
- 00c2f29c ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32bd8 ["INT_ADD", "register:40f0:8", ["const:c32bd8:8", "const:4:8"]]
+ 00c32bd8 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f29c bytes b9a70094
+ 00c32bd8 bytes b2a70094
- 00c2f2c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:228:8"]]
- 00c2f2c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c32bfc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:98:8"]]
+ 00c32bfc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2f2c0 bytes 091501f9
+ 00c32bfc bytes 094d00f9
- 00c2f2c4 ["INT_ADD", "register:40f0:8", ["const:c2f2c4:8", "const:4:8"]]
- 00c2f2c4 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c32c00 ["INT_ADD", "register:40f0:8", ["const:c32c00:8", "const:4:8"]]
+ 00c32c00 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2f2c4 bytes b7a70094
+ 00c32c00 bytes b0a70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02203306549b44ad01a05eb58fef6c1e"></a>

### [`00c2f2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md) → [`00c32c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32c0c.md) FUN_00c32c0c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2f264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f264.md) · 呼出先 4件 [`00c37234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37234.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c32ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ba0.md) · 呼出先 4件 [`00c3ab70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ab70.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32c40",
      "incomplete_value": false,
      "site": "00c32c40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:898:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f304",
      "incomplete_value": false,
      "site": "00c2f304",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a28:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32c58",
      "incomplete_value": false,
      "site": "00c32c58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f31c",
      "incomplete_value": false,
      "site": "00c2f31c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a30:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32c80",
      "incomplete_value": false,
      "site": "00c32c80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f344",
      "incomplete_value": false,
      "site": "00c2f344",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a40:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32c20",
      "READ",
      [
        "storage",
        "01129a58",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32c2c",
      "READ",
      [
        "storage",
        "01129a28",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32c40",
      "WRITE",
      [
        "storage",
        "01129a28",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32c20",
      "READ",
      [
        "storage",
        "011588c8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32c2c",
      "READ",
      [
        "storage",
        "01158898",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32c40",
      "WRITE",
      [
        "storage",
        "01158898",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md#insn-00c2f380) · [`00c2f39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md#insn-00c2f39c) · [`00c2f3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f2d0.md#insn-00c2f3a8)
- 新版 [`00c32cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32c0c.md#insn-00c32cbc) · [`00c32cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32c0c.md#insn-00c32cd8) · [`00c32ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32c0c.md#insn-00c32ce4)

~~~diff
- 00c2f380 ["INT_ADD", "register:40f0:8", ["const:c2f380:8", "const:4:8"]]
- 00c2f380 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32cbc ["INT_ADD", "register:40f0:8", ["const:c32cbc:8", "const:4:8"]]
+ 00c32cbc ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f380 bytes 80a70094
+ 00c32cbc bytes 79a70094
- 00c2f39c ["INT_ADD", "register:40f0:8", ["const:c2f39c:8", "const:4:8"]]
- 00c2f39c ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c32cd8 ["INT_ADD", "register:40f0:8", ["const:c32cd8:8", "const:4:8"]]
+ 00c32cd8 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f39c bytes 71a70094
+ 00c32cd8 bytes 6aa70094
- 00c2f3a8 ["INT_ADD", "register:40f0:8", ["const:c2f3a8:8", "const:4:8"]]
- 00c2f3a8 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c32ce4 ["INT_ADD", "register:40f0:8", ["const:c32ce4:8", "const:4:8"]]
+ 00c32ce4 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2f3a8 bytes 7ea70094
+ 00c32ce4 bytes 77a70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d99c11267c696f89f437651a3f3cee69"></a>

### [`00c2f3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md) → [`00c32cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32cec.md) _ZNKSt6__ndk120__time_get_c_storageIwE7__am_pmEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c32d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32d58.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination, store_value

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32d48",
      "incomplete_value": false,
      "site": "00c32d48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f40c",
      "incomplete_value": false,
      "site": "00c2f40c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:238:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c32d38",
      "incomplete_value": false,
      "site": "00c32d48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:8d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f3fc",
      "incomplete_value": false,
      "site": "00c2f40c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a60:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32d20",
      "incomplete_value": false,
      "site": "00c32d24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f3e4",
      "incomplete_value": false,
      "site": "00c2f3e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:240:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32d00",
      "READ",
      [
        "storage",
        "01129240",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32d0c",
      "READ",
      [
        "storage",
        "01129238",
        null,
        "undefined8"
      ]
    ],
    [
      "00c32d0c",
      "DATA",
      [
        "storage",
        "01129a60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32d00",
      "READ",
      [
        "storage",
        "011580b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32d0c",
      "READ",
      [
        "storage",
        "011580a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c32d0c",
      "DATA",
      [
        "storage",
        "011588d0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md#insn-00c2f3e8) · [`00c2f40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md#insn-00c2f40c) · [`00c2f410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md#insn-00c2f410)
- 新版 [`00c32d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32cec.md#insn-00c32d24) · [`00c32d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32cec.md#insn-00c32d48) · [`00c32d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32cec.md#insn-00c32d4c)

~~~diff
- 00c2f3e8 ["INT_ADD", "register:40f0:8", ["const:c2f3e8:8", "const:4:8"]]
- 00c2f3e8 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32d24 ["INT_ADD", "register:40f0:8", ["const:c32d24:8", "const:4:8"]]
+ 00c32d24 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f3e8 bytes 66a70094
+ 00c32d24 bytes 5fa70094
- 00c2f40c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:238:8"]]
- 00c2f40c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
+ 00c32d48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a8:8"]]
+ 00c32d48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00c2f40c bytes 091d01f9
+ 00c32d48 bytes 095500f9
- 00c2f410 ["INT_ADD", "register:40f0:8", ["const:c2f410:8", "const:4:8"]]
- 00c2f410 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c32d4c ["INT_ADD", "register:40f0:8", ["const:c32d4c:8", "const:4:8"]]
+ 00c32d4c ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2f410 bytes 64a70094
+ 00c32d4c bytes 5da70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0283c1578c6c9355b0d3cb765814347c"></a>

### [`00c2f41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md) → [`00c32d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32d58.md) FUN_00c32d58

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c2f3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f3b0.md) · 呼出先 4件 [`00c37280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37280.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c32cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32cec.md) · 呼出先 4件 [`00c3abbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3abbc.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 71.93% / 新版 71.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32d8c",
      "incomplete_value": true,
      "site": "00c32d8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4048:8"
          ],
          [
            "leaf",
            "const:8d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f450",
      "incomplete_value": true,
      "site": "00c2f450",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4048:8"
          ],
          [
            "leaf",
            "const:a60:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32da4",
      "incomplete_value": false,
      "site": "00c32da4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:8d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f468",
      "incomplete_value": false,
      "site": "00c2f468",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a68:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c32dd0",
      "incomplete_value": false,
      "site": "00c32dd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:8e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f494",
      "incomplete_value": false,
      "site": "00c2f494",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:a78:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32d6c",
      "READ",
      [
        "storage",
        "01129a90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32d78",
      "READ",
      [
        "storage",
        "01129a60",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32d8c",
      "WRITE",
      [
        "storage",
        "01129a60",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32d6c",
      "READ",
      [
        "storage",
        "01158900",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32d78",
      "READ",
      [
        "storage",
        "011588d0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32d8c",
      "WRITE",
      [
        "storage",
        "011588d0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md#insn-00c2f4d0) · [`00c2f4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md#insn-00c2f4ec) · [`00c2f4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f41c.md#insn-00c2f4f8)
- 新版 [`00c32e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32d58.md#insn-00c32e0c) · [`00c32e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32d58.md#insn-00c32e28) · [`00c32e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32d58.md#insn-00c32e34)

~~~diff
- 00c2f4d0 ["INT_ADD", "register:40f0:8", ["const:c2f4d0:8", "const:4:8"]]
- 00c2f4d0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32e0c ["INT_ADD", "register:40f0:8", ["const:c32e0c:8", "const:4:8"]]
+ 00c32e0c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f4d0 bytes 2ca70094
+ 00c32e0c bytes 25a70094
- 00c2f4ec ["INT_ADD", "register:40f0:8", ["const:c2f4ec:8", "const:4:8"]]
- 00c2f4ec ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c32e28 ["INT_ADD", "register:40f0:8", ["const:c32e28:8", "const:4:8"]]
+ 00c32e28 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f4ec bytes 1da70094
+ 00c32e28 bytes 16a70094
- 00c2f4f8 ["INT_ADD", "register:40f0:8", ["const:c2f4f8:8", "const:4:8"]]
- 00c2f4f8 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c32e34 ["INT_ADD", "register:40f0:8", ["const:c32e34:8", "const:4:8"]]
+ 00c32e34 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2f4f8 bytes 2aa70094
+ 00c32e34 bytes 23a70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e139f986e889f1d374ef1ae554360f5a"></a>

### [`00c2f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md) → [`00c32e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32e3c.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__xEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32e70",
      "incomplete_value": false,
      "site": "00c32e74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f534",
      "incomplete_value": false,
      "site": "00c2f538",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:248:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32e88",
      "incomplete_value": true,
      "site": "00c32e94",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f54c",
      "incomplete_value": true,
      "site": "00c2f558",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32e84",
      "incomplete_value": false,
      "site": "00c32e94",
      "value": [
        "leaf",
        "const:ca9860:8"
      ]
    },
    "old": {
      "definition_site": "00c2f548",
      "incomplete_value": false,
      "site": "00c2f558",
      "value": [
        "leaf",
        "const:ca5b40:8"
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32e50",
      "READ",
      [
        "storage",
        "01129248",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32e5c",
      "DATA",
      [
        "storage",
        "00ca5b40",
        null,
        null
      ]
    ],
    [
      "00c32e70",
      "PARAM",
      [
        "storage",
        "01129248",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32e50",
      "READ",
      [
        "storage",
        "011580b8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32e5c",
      "DATA",
      [
        "storage",
        "00ca9860",
        null,
        null
      ]
    ],
    [
      "00c32e70",
      "PARAM",
      [
        "storage",
        "011580b8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md#insn-00c2f538) · [`00c2f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md#insn-00c2f558) · [`00c2f564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f500.md#insn-00c2f564)
- 新版 [`00c32e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32e3c.md#insn-00c32e74) · [`00c32e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32e3c.md#insn-00c32e94) · [`00c32ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32e3c.md#insn-00c32ea0)

~~~diff
- 00c2f538 ["INT_ADD", "register:40f0:8", ["const:c2f538:8", "const:4:8"]]
- 00c2f538 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32e74 ["INT_ADD", "register:40f0:8", ["const:c32e74:8", "const:4:8"]]
+ 00c32e74 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f538 bytes 12a70094
+ 00c32e74 bytes 0ba70094
- 00c2f558 ["INT_ADD", "register:40f0:8", ["const:c2f558:8", "const:4:8"]]
- 00c2f558 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c32e94 ["INT_ADD", "register:40f0:8", ["const:c32e94:8", "const:4:8"]]
+ 00c32e94 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f558 bytes 02a70094
+ 00c32e94 bytes fba60094
- 00c2f564 ["INT_ADD", "register:40f0:8", ["const:c2f564:8", "const:4:8"]]
- 00c2f564 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c32ea0 ["INT_ADD", "register:40f0:8", ["const:c32ea0:8", "const:4:8"]]
+ 00c32ea0 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2f564 bytes 0fa70094
+ 00c32ea0 bytes 08a70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f2407a44217faac1940b481f9bb1011"></a>

### [`00c2f56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md) → [`00c32ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ea8.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__xEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf7978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7978.md) [`00c30ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 67.65% / 新版 67.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32ee4",
      "incomplete_value": false,
      "site": "00c32ee8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f5a8",
      "incomplete_value": false,
      "site": "00c2f5ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:268:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32ef4",
      "incomplete_value": false,
      "site": "00c32f00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f5b8",
      "incomplete_value": false,
      "site": "00c2f5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:250:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32efc",
      "incomplete_value": false,
      "site": "00c32f00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:311000:8"
          ],
          [
            "leaf",
            "const:d40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f5c0",
      "incomplete_value": false,
      "site": "00c2f5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:310000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32ec0",
      "READ",
      [
        "storage",
        "01129268",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32ecc",
      "DATA",
      [
        "storage",
        "01129250",
        null,
        null
      ]
    ],
    [
      "00c32ee4",
      "PARAM",
      [
        "storage",
        "01129268",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32ec0",
      "READ",
      [
        "storage",
        "011580d8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32ecc",
      "DATA",
      [
        "storage",
        "011580c0",
        null,
        null
      ]
    ],
    [
      "00c32ee4",
      "PARAM",
      [
        "storage",
        "011580d8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md#insn-00c2f5ac) · [`00c2f5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md#insn-00c2f5c4) · [`00c2f5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f56c.md#insn-00c2f5e0)
- 新版 [`00c32ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ea8.md#insn-00c32ee8) · [`00c32f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ea8.md#insn-00c32f00) · [`00c32f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32ea8.md#insn-00c32f1c)

~~~diff
- 00c2f5ac ["INT_ADD", "register:40f0:8", ["const:c2f5ac:8", "const:4:8"]]
- 00c2f5ac ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32ee8 ["INT_ADD", "register:40f0:8", ["const:c32ee8:8", "const:4:8"]]
+ 00c32ee8 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f5ac bytes f5a60094
+ 00c32ee8 bytes eea60094
- 00c2f5c4 ["INT_ADD", "register:40f0:8", ["const:c2f5c4:8", "const:4:8"]]
- 00c2f5c4 ["CALL", null, ["callee:00c30ce4:8"]]
+ 00c32f00 ["INT_ADD", "register:40f0:8", ["const:c32f00:8", "const:4:8"]]
+ 00c32f00 ["CALL", null, ["callee:00c30ce4:8"]]
- 00c2f5c4 bytes 79f7ff97
+ 00c32f00 bytes 79f7ff97
- 00c2f5e0 ["INT_ADD", "register:40f0:8", ["const:c2f5e0:8", "const:4:8"]]
- 00c2f5e0 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c32f1c ["INT_ADD", "register:40f0:8", ["const:c32f1c:8", "const:4:8"]]
+ 00c32f1c ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f5e0 bytes e0a60094
+ 00c32f1c bytes d9a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04db9de4cad5ac8838d86a232cfe2d30"></a>

### [`00c2f60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md) → [`00c32f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32f48.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__XEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32f7c",
      "incomplete_value": false,
      "site": "00c32f80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f640",
      "incomplete_value": false,
      "site": "00c2f644",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:270:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32f94",
      "incomplete_value": true,
      "site": "00c32fa0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f658",
      "incomplete_value": true,
      "site": "00c2f664",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32f90",
      "incomplete_value": false,
      "site": "00c32fa0",
      "value": [
        "leaf",
        "const:ca9878:8"
      ]
    },
    "old": {
      "definition_site": "00c2f654",
      "incomplete_value": false,
      "site": "00c2f664",
      "value": [
        "leaf",
        "const:ca5b58:8"
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32f5c",
      "READ",
      [
        "storage",
        "01129270",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32f68",
      "DATA",
      [
        "storage",
        "00ca5b58",
        null,
        null
      ]
    ],
    [
      "00c32f7c",
      "PARAM",
      [
        "storage",
        "01129270",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32f5c",
      "READ",
      [
        "storage",
        "011580e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32f68",
      "DATA",
      [
        "storage",
        "00ca9878",
        null,
        null
      ]
    ],
    [
      "00c32f7c",
      "PARAM",
      [
        "storage",
        "011580e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md#insn-00c2f644) · [`00c2f664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md#insn-00c2f664) · [`00c2f670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f60c.md#insn-00c2f670)
- 新版 [`00c32f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32f48.md#insn-00c32f80) · [`00c32fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32f48.md#insn-00c32fa0) · [`00c32fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32f48.md#insn-00c32fac)

~~~diff
- 00c2f644 ["INT_ADD", "register:40f0:8", ["const:c2f644:8", "const:4:8"]]
- 00c2f644 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32f80 ["INT_ADD", "register:40f0:8", ["const:c32f80:8", "const:4:8"]]
+ 00c32f80 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f644 bytes cfa60094
+ 00c32f80 bytes c8a60094
- 00c2f664 ["INT_ADD", "register:40f0:8", ["const:c2f664:8", "const:4:8"]]
- 00c2f664 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c32fa0 ["INT_ADD", "register:40f0:8", ["const:c32fa0:8", "const:4:8"]]
+ 00c32fa0 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f664 bytes bfa60094
+ 00c32fa0 bytes b8a60094
- 00c2f670 ["INT_ADD", "register:40f0:8", ["const:c2f670:8", "const:4:8"]]
- 00c2f670 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c32fac ["INT_ADD", "register:40f0:8", ["const:c32fac:8", "const:4:8"]]
+ 00c32fac ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2f670 bytes cca60094
+ 00c32fac bytes c5a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-228d9a9b36f9f51f98324b43f5089441"></a>

### [`00c2f678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md) → [`00c32fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32fb4.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__XEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf7978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7978.md) [`00c30ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 67.65% / 新版 67.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c32ff0",
      "incomplete_value": false,
      "site": "00c32ff4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f6b4",
      "incomplete_value": false,
      "site": "00c2f6b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:290:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33000",
      "incomplete_value": false,
      "site": "00c3300c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f6c4",
      "incomplete_value": false,
      "site": "00c2f6d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:278:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33008",
      "incomplete_value": false,
      "site": "00c3300c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:311000:8"
          ],
          [
            "leaf",
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f6cc",
      "incomplete_value": false,
      "site": "00c2f6d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:310000:8"
          ],
          [
            "leaf",
            "const:658:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c32fcc",
      "READ",
      [
        "storage",
        "01129290",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32fd8",
      "DATA",
      [
        "storage",
        "01129278",
        null,
        null
      ]
    ],
    [
      "00c32ff0",
      "PARAM",
      [
        "storage",
        "01129290",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c32fcc",
      "READ",
      [
        "storage",
        "01158100",
        null,
        "undefined1"
      ]
    ],
    [
      "00c32fd8",
      "DATA",
      [
        "storage",
        "011580e8",
        null,
        null
      ]
    ],
    [
      "00c32ff0",
      "PARAM",
      [
        "storage",
        "01158100",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md#insn-00c2f6b8) · [`00c2f6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md#insn-00c2f6d0) · [`00c2f6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f678.md#insn-00c2f6ec)
- 新版 [`00c32ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32fb4.md#insn-00c32ff4) · [`00c3300c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32fb4.md#insn-00c3300c) · [`00c33028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c32/00c32fb4.md#insn-00c33028)

~~~diff
- 00c2f6b8 ["INT_ADD", "register:40f0:8", ["const:c2f6b8:8", "const:4:8"]]
- 00c2f6b8 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c32ff4 ["INT_ADD", "register:40f0:8", ["const:c32ff4:8", "const:4:8"]]
+ 00c32ff4 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f6b8 bytes b2a60094
+ 00c32ff4 bytes aba60094
- 00c2f6d0 ["INT_ADD", "register:40f0:8", ["const:c2f6d0:8", "const:4:8"]]
- 00c2f6d0 ["CALL", null, ["callee:00c30ce4:8"]]
+ 00c3300c ["INT_ADD", "register:40f0:8", ["const:c3300c:8", "const:4:8"]]
+ 00c3300c ["CALL", null, ["callee:00c30ce4:8"]]
- 00c2f6d0 bytes 36f7ff97
+ 00c3300c bytes 36f7ff97
- 00c2f6ec ["INT_ADD", "register:40f0:8", ["const:c2f6ec:8", "const:4:8"]]
- 00c2f6ec ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c33028 ["INT_ADD", "register:40f0:8", ["const:c33028:8", "const:4:8"]]
+ 00c33028 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f6ec bytes 9da60094
+ 00c33028 bytes 96a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db2cd54fe893bda51b7b6e0ad9c2d191"></a>

### [`00c2f718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md) → [`00c33054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33054.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__cEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33088",
      "incomplete_value": false,
      "site": "00c3308c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:108:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f74c",
      "incomplete_value": false,
      "site": "00c2f750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:298:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c330a0",
      "incomplete_value": true,
      "site": "00c330ac",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f764",
      "incomplete_value": true,
      "site": "00c2f770",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3309c",
      "incomplete_value": false,
      "site": "00c330ac",
      "value": [
        "leaf",
        "const:ca9890:8"
      ]
    },
    "old": {
      "definition_site": "00c2f760",
      "incomplete_value": false,
      "site": "00c2f770",
      "value": [
        "leaf",
        "const:ca5b70:8"
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c33068",
      "READ",
      [
        "storage",
        "01129298",
        null,
        "undefined1"
      ]
    ],
    [
      "00c33074",
      "DATA",
      [
        "storage",
        "00ca5b70",
        null,
        "string"
      ]
    ],
    [
      "00c33088",
      "PARAM",
      [
        "storage",
        "01129298",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c33068",
      "READ",
      [
        "storage",
        "01158108",
        null,
        "undefined1"
      ]
    ],
    [
      "00c33074",
      "DATA",
      [
        "storage",
        "00ca9890",
        null,
        "string"
      ]
    ],
    [
      "00c33088",
      "PARAM",
      [
        "storage",
        "01158108",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md#insn-00c2f750) · [`00c2f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md#insn-00c2f770) · [`00c2f724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f718.md#insn-00c2f724)
- 新版 [`00c3308c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33054.md#insn-00c3308c) · [`00c330ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33054.md#insn-00c330ac) · [`00c33060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33054.md#insn-00c33060)

~~~diff
- 00c2f750 ["INT_ADD", "register:40f0:8", ["const:c2f750:8", "const:4:8"]]
- 00c2f750 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3308c ["INT_ADD", "register:40f0:8", ["const:c3308c:8", "const:4:8"]]
+ 00c3308c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f750 bytes 8ca60094
+ 00c3308c bytes 85a60094
- 00c2f770 ["INT_ADD", "register:40f0:8", ["const:c2f770:8", "const:4:8"]]
- 00c2f770 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c330ac ["INT_ADD", "register:40f0:8", ["const:c330ac:8", "const:4:8"]]
+ 00c330ac ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f770 bytes 7ca60094
+ 00c330ac bytes 75a60094
- 00c2f724 ["COPY", "register:4040:8", ["const:1129000:8"]]
+ 00c33060 ["COPY", "register:4040:8", ["const:1158000:8"]]
- 00c2f724 bytes c82700d0
+ 00c33060 bytes 282900b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7a2d145bd5b6ac9459adef51bbc653f"></a>

### [`00c2f784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md) → [`00c330c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c330c0.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__cEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf7978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7978.md) [`00c30ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 67.65% / 新版 67.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c330fc",
      "incomplete_value": false,
      "site": "00c33100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:128:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f7c0",
      "incomplete_value": false,
      "site": "00c2f7c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3310c",
      "incomplete_value": false,
      "site": "00c33118",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:110:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f7d0",
      "incomplete_value": false,
      "site": "00c2f7dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2a0:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33114",
      "incomplete_value": false,
      "site": "00c33118",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:311000:8"
          ],
          [
            "leaf",
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f7d8",
      "incomplete_value": false,
      "site": "00c2f7dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:310000:8"
          ],
          [
            "leaf",
            "const:6d8:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c330d8",
      "READ",
      [
        "storage",
        "011292b8",
        null,
        "undefined1"
      ]
    ],
    [
      "00c330e4",
      "DATA",
      [
        "storage",
        "011292a0",
        null,
        null
      ]
    ],
    [
      "00c330fc",
      "PARAM",
      [
        "storage",
        "011292b8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c330d8",
      "READ",
      [
        "storage",
        "01158128",
        null,
        "undefined1"
      ]
    ],
    [
      "00c330e4",
      "DATA",
      [
        "storage",
        "01158110",
        null,
        null
      ]
    ],
    [
      "00c330fc",
      "PARAM",
      [
        "storage",
        "01158128",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md#insn-00c2f7c4) · [`00c2f7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md#insn-00c2f7dc) · [`00c2f7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f784.md#insn-00c2f7f8)
- 新版 [`00c33100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c330c0.md#insn-00c33100) · [`00c33118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c330c0.md#insn-00c33118) · [`00c33134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c330c0.md#insn-00c33134)

~~~diff
- 00c2f7c4 ["INT_ADD", "register:40f0:8", ["const:c2f7c4:8", "const:4:8"]]
- 00c2f7c4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c33100 ["INT_ADD", "register:40f0:8", ["const:c33100:8", "const:4:8"]]
+ 00c33100 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f7c4 bytes 6fa60094
+ 00c33100 bytes 68a60094
- 00c2f7dc ["INT_ADD", "register:40f0:8", ["const:c2f7dc:8", "const:4:8"]]
- 00c2f7dc ["CALL", null, ["callee:00c30ce4:8"]]
+ 00c33118 ["INT_ADD", "register:40f0:8", ["const:c33118:8", "const:4:8"]]
+ 00c33118 ["CALL", null, ["callee:00c30ce4:8"]]
- 00c2f7dc bytes f3f6ff97
+ 00c33118 bytes f3f6ff97
- 00c2f7f8 ["INT_ADD", "register:40f0:8", ["const:c2f7f8:8", "const:4:8"]]
- 00c2f7f8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c33134 ["INT_ADD", "register:40f0:8", ["const:c33134:8", "const:4:8"]]
+ 00c33134 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f7f8 bytes 5aa60094
+ 00c33134 bytes 53a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b2a68f71c806d459d13ddeeb11eb330"></a>

### [`00c2f824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md) → [`00c33160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33160.md) _ZNKSt6__ndk120__time_get_c_storageIcE3__rEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 81.48% / 新版 81.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33194",
      "incomplete_value": false,
      "site": "00c33198",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f858",
      "incomplete_value": false,
      "site": "00c2f85c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2c0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c331ac",
      "incomplete_value": true,
      "site": "00c331b8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9f000:8"
              ],
              [
                "leaf",
                "const:c48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f870",
      "incomplete_value": true,
      "site": "00c2f87c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c9b000:8"
              ],
              [
                "leaf",
                "const:f28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c331a8",
      "incomplete_value": false,
      "site": "00c331b8",
      "value": [
        "leaf",
        "const:ca98a8:8"
      ]
    },
    "old": {
      "definition_site": "00c2f86c",
      "incomplete_value": false,
      "site": "00c2f87c",
      "value": [
        "leaf",
        "const:ca5b88:8"
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c33174",
      "READ",
      [
        "storage",
        "011292c0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c33180",
      "DATA",
      [
        "storage",
        "00ca5b88",
        null,
        null
      ]
    ],
    [
      "00c33194",
      "PARAM",
      [
        "storage",
        "011292c0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c33174",
      "READ",
      [
        "storage",
        "01158130",
        null,
        "undefined1"
      ]
    ],
    [
      "00c33180",
      "DATA",
      [
        "storage",
        "00ca98a8",
        null,
        null
      ]
    ],
    [
      "00c33194",
      "PARAM",
      [
        "storage",
        "01158130",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md#insn-00c2f85c) · [`00c2f87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md#insn-00c2f87c) · [`00c2f888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f824.md#insn-00c2f888)
- 新版 [`00c33198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33160.md#insn-00c33198) · [`00c331b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33160.md#insn-00c331b8) · [`00c331c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33160.md#insn-00c331c4)

~~~diff
- 00c2f85c ["INT_ADD", "register:40f0:8", ["const:c2f85c:8", "const:4:8"]]
- 00c2f85c ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c33198 ["INT_ADD", "register:40f0:8", ["const:c33198:8", "const:4:8"]]
+ 00c33198 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f85c bytes 49a60094
+ 00c33198 bytes 42a60094
- 00c2f87c ["INT_ADD", "register:40f0:8", ["const:c2f87c:8", "const:4:8"]]
- 00c2f87c ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c331b8 ["INT_ADD", "register:40f0:8", ["const:c331b8:8", "const:4:8"]]
+ 00c331b8 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f87c bytes 39a60094
+ 00c331b8 bytes 32a60094
- 00c2f888 ["INT_ADD", "register:40f0:8", ["const:c2f888:8", "const:4:8"]]
- 00c2f888 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00c331c4 ["INT_ADD", "register:40f0:8", ["const:c331c4:8", "const:4:8"]]
+ 00c331c4 ["CALL", null, ["callee:00c5cac0:8"]]
- 00c2f888 bytes 46a60094
+ 00c331c4 bytes 3fa60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-966f1c9d231362136913dc2fd9b55cce"></a>

### [`00c2f890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md) → [`00c331cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c331cc.md) _ZNKSt6__ndk120__time_get_c_storageIwE3__rEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00bf403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf4/00bf403c.md) [`00c2d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2d/00c2d3a8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00bf7978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf7/00bf7978.md) [`00c30ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c30/00c30ce4.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 67.65% / 新版 67.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33208",
      "incomplete_value": false,
      "site": "00c3320c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:150:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f8cc",
      "incomplete_value": false,
      "site": "00c2f8d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2e0:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33218",
      "incomplete_value": false,
      "site": "00c33224",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1158000:8"
          ],
          [
            "leaf",
            "const:138:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f8dc",
      "incomplete_value": false,
      "site": "00c2f8e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1129000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c33220",
      "incomplete_value": false,
      "site": "00c33224",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:311000:8"
          ],
          [
            "leaf",
            "const:ad8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f8e4",
      "incomplete_value": false,
      "site": "00c2f8e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:310000:8"
          ],
          [
            "leaf",
            "const:580:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c331e4",
      "READ",
      [
        "storage",
        "011292e0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c331f0",
      "DATA",
      [
        "storage",
        "011292c8",
        null,
        null
      ]
    ],
    [
      "00c33208",
      "PARAM",
      [
        "storage",
        "011292e0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c331e4",
      "READ",
      [
        "storage",
        "01158150",
        null,
        "undefined1"
      ]
    ],
    [
      "00c331f0",
      "DATA",
      [
        "storage",
        "01158138",
        null,
        null
      ]
    ],
    [
      "00c33208",
      "PARAM",
      [
        "storage",
        "01158150",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md#insn-00c2f8d0) · [`00c2f8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md#insn-00c2f8e8) · [`00c2f904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f890.md#insn-00c2f904)
- 新版 [`00c3320c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c331cc.md#insn-00c3320c) · [`00c33224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c331cc.md#insn-00c33224) · [`00c33240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c331cc.md#insn-00c33240)

~~~diff
- 00c2f8d0 ["INT_ADD", "register:40f0:8", ["const:c2f8d0:8", "const:4:8"]]
- 00c2f8d0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c3320c ["INT_ADD", "register:40f0:8", ["const:c3320c:8", "const:4:8"]]
+ 00c3320c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c2f8d0 bytes 2ca60094
+ 00c3320c bytes 25a60094
- 00c2f8e8 ["INT_ADD", "register:40f0:8", ["const:c2f8e8:8", "const:4:8"]]
- 00c2f8e8 ["CALL", null, ["callee:00c30ce4:8"]]
+ 00c33224 ["INT_ADD", "register:40f0:8", ["const:c33224:8", "const:4:8"]]
+ 00c33224 ["CALL", null, ["callee:00c30ce4:8"]]
- 00c2f8e8 bytes b0f6ff97
+ 00c33224 bytes b0f6ff97
- 00c2f904 ["INT_ADD", "register:40f0:8", ["const:c2f904:8", "const:4:8"]]
- 00c2f904 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c33240 ["INT_ADD", "register:40f0:8", ["const:c33240:8", "const:4:8"]]
+ 00c33240 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c2f904 bytes 17a60094
+ 00c33240 bytes 10a60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dbb62a2f832f45aa194a634644efdd9"></a>

### [`00c2f930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md) → [`00c3326c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c3326c.md) _ZNSt6__ndk110__time_getC1EPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffd0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 1件 [`00c638f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c638f0.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00c2a584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c2a/00c2a584.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c332c0",
      "incomplete_value": false,
      "site": "00c332d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:da2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2f984",
      "incomplete_value": false,
      "site": "00c2f994",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:fc2:8"
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c332c0",
      "PARAM",
      [
        "storage",
        "002b6fc2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c332c0",
      "PARAM",
      [
        "storage",
        "002b7da2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2f994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md#insn-00c2f994) · [`00c2f954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md#insn-00c2f954) · [`00c2f97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f930.md#insn-00c2f97c)
- 新版 [`00c332d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c3326c.md#insn-00c332d0) · [`00c33290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c3326c.md#insn-00c33290) · [`00c332b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c3326c.md#insn-00c332b8)

~~~diff
- 00c2f994 ["INT_ADD", "register:40f0:8", ["const:c2f994:8", "const:4:8"]]
- 00c2f994 ["CALL", null, ["callee:00c2a584:8"]]
+ 00c332d0 ["INT_ADD", "register:40f0:8", ["const:c332d0:8", "const:4:8"]]
+ 00c332d0 ["CALL", null, ["callee:00c2a584:8"]]
- 00c2f994 bytes addcff97
+ 00c332d0 bytes addcff97
- 00c2f954 ["INT_ADD", "register:40f0:8", ["const:c2f954:8", "const:4:8"]]
- 00c2f954 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c33290 ["INT_ADD", "register:40f0:8", ["const:c33290:8", "const:4:8"]]
+ 00c33290 ["CALL", null, ["callee:00c61e70:8"]]
- 00c2f954 bytes ffba0094
+ 00c33290 bytes f8ba0094
- 00c2f97c ["INT_ADD", "register:40f0:8", ["const:c2f97c:8", "const:4:8"]]
- 00c2f97c ["CALL", null, ["callee:00440378:8"]]
+ 00c332b8 ["INT_ADD", "register:40f0:8", ["const:c332b8:8", "const:4:8"]]
+ 00c332b8 ["CALL", null, ["callee:00440378:8"]]
- 00c2f97c bytes f339e097
+ 00c332b8 bytes 3034e097
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20d01037bccb4c1f0610c277612dc7f6"></a>

### [`00c2f9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md) → [`00c33334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33334.md) _ZNSt6__ndk110__time_getC2ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ffe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5ffe0.md) · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 1件 [`00c63900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63900.md) · 呼出先 5件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.44% / 新版 97.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c3338c",
      "incomplete_value": false,
      "site": "00c3339c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b7000:8"
          ],
          [
            "leaf",
            "const:da2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c2fa50",
      "incomplete_value": false,
      "site": "00c2fa60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b6000:8"
          ],
          [
            "leaf",
            "const:fc2:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c3338c",
      "PARAM",
      [
        "storage",
        "002b6fc2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c3338c",
      "PARAM",
      [
        "storage",
        "002b7da2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c2fa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md#insn-00c2fa60) · [`00c2fa2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md#insn-00c2fa2c) · [`00c2fa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2f/00c2f9f8.md#insn-00c2fa4c)
- 新版 [`00c3339c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33334.md#insn-00c3339c) · [`00c33368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33334.md#insn-00c33368) · [`00c33388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c33/00c33334.md#insn-00c33388)

~~~diff
- 00c2fa60 ["INT_ADD", "register:40f0:8", ["const:c2fa60:8", "const:4:8"]]
- 00c2fa60 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00c3339c ["INT_ADD", "register:40f0:8", ["const:c3339c:8", "const:4:8"]]
+ 00c3339c ["CALL", null, ["callee:00c5cd00:8"]]
- 00c2fa60 bytes 60a60094
+ 00c3339c bytes 59a60094
- 00c2fa2c ["INT_ADD", "register:40f0:8", ["const:c2fa2c:8", "const:4:8"]]
- 00c2fa2c ["CALL", null, ["callee:00c61e70:8"]]
+ 00c33368 ["INT_ADD", "register:40f0:8", ["const:c33368:8", "const:4:8"]]
+ 00c33368 ["CALL", null, ["callee:00c61e70:8"]]
- 00c2fa2c bytes c9ba0094
+ 00c33368 bytes c2ba0094
- 00c2fa4c ["COPY", "register:4000:8", ["const:2b6000:8"]]
+ 00c33388 ["COPY", "register:4000:8", ["const:2b7000:8"]]
- 00c2fa4c bytes 20b4fff0
+ 00c33388 bytes 20b4ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

