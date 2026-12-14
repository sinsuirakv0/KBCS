# v16.0.4 → v16.1.0 · 最優先の変更候補 (3)

[一覧の目次](README.md)

<a id="compare-8e0097cda45fc52a75513b049577aa22"></a>

### [`0045ae0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md) → [`0045d03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d03c.md) FUN_0045d03c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045213c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/0045213c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045436c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/0045436c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045d054",
      "incomplete_value": false,
      "site": "0045d054",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ae24",
      "incomplete_value": false,
      "site": "0045ae24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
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
      "0045d054",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d054",
      "DATA",
      [
        "storage",
        "00c685d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ae18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md#insn-0045ae18) · [`0045ae1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md#insn-0045ae1c) · [`0045ae28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae0c.md#insn-0045ae28)
- 新版 [`0045d048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d03c.md#insn-0045d048) · [`0045d04c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d03c.md#insn-0045d04c) · [`0045d058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d03c.md#insn-0045d058)

~~~diff
- 0045ae18 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045d048 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045ae18 bytes 484000d0
+ 0045d048 bytes 484000f0
- 0045ae1c ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0045ae1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045d04c ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0045d04c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d04c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d04c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ae1c bytes 08c13291
+ 0045d04c bytes 08411791
- 0045ae28 ["INT_ADD", "register:40f0:8", ["const:45ae28:8", "const:4:8"]]
- 0045ae28 ["CALL", null, ["callee:0045436c:8"]]
+ 0045d058 ["INT_ADD", "register:40f0:8", ["const:45d058:8", "const:4:8"]]
+ 0045d058 ["CALL", null, ["callee:0045436c:8"]]
- 0045ae28 bytes c5dcff97
+ 0045d058 bytes c5dcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9783e647cf287b62e3cf784c9357621"></a>

### [`0045ae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md) → [`0045d06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d06c.md) FUN_0045d06c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045d890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d890.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045d090",
      "incomplete_value": false,
      "site": "0045d090",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ae60",
      "incomplete_value": false,
      "site": "0045ae60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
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
      "0045d090",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d090",
      "DATA",
      [
        "storage",
        "00c685d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ae50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md#insn-0045ae50) · [`0045ae58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md#insn-0045ae58) · [`0045ae5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae3c.md#insn-0045ae5c)
- 新版 [`0045d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d06c.md#insn-0045d080) · [`0045d088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d06c.md#insn-0045d088) · [`0045d08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d06c.md#insn-0045d08c)

~~~diff
- 0045ae50 ["INT_ADD", "register:40f0:8", ["const:45ae50:8", "const:4:8"]]
- 0045ae50 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045d080 ["INT_ADD", "register:40f0:8", ["const:45d080:8", "const:4:8"]]
+ 0045d080 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045ae50 bytes dcf81f94
+ 0045d080 bytes 98fe1f94
- 0045ae58 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045d088 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045ae58 bytes 484000d0
+ 0045d088 bytes 484000f0
- 0045ae5c ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0045ae5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ae5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045d08c ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0045d08c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d08c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045d08c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ae5c bytes 08c13291
+ 0045d08c bytes 08411791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-378d0e4095acb83f952b2f6290cdaa49"></a>

### [`0045ae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae90.md) → [`0045d0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d0c0.md) FUN_0045d0c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b660.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045d890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d890.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045d0cc",
      "incomplete_value": false,
      "site": "0045d0cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ae9c",
      "incomplete_value": false,
      "site": "0045ae9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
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
      "0045d0cc",
      "DATA",
      [
        "storage",
        "00c64cb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045d0cc",
      "DATA",
      [
        "storage",
        "00c685d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ae94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae90.md#insn-0045ae94) · [`0045ae98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045ae90.md#insn-0045ae98)
- 新版 [`0045d0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d0c0.md#insn-0045d0c4) · [`0045d0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d0c0.md#insn-0045d0c8)

~~~diff
- 0045ae94 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045d0c4 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045ae94 bytes 494000d0
+ 0045d0c4 bytes 494000f0
- 0045ae98 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0045ae98 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045ae98 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045ae98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045d0c8 ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0045d0c8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045d0c8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045d0c8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045ae98 bytes 29c13291
+ 0045d0c8 bytes 29411791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61d2124319b41f75cba5ea8cb51f8d38"></a>

### [`0045aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md) → [`0045d10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d10c.md) FUN_0045d10c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 18件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0045bc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc1c.md)
- 新版 呼出元 0件  · 呼出先 18件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00452cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md) [`004551f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00455/004551f4.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0045de4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de4c.md)

変更の種類 call, call_argument_candidate, call_count, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 95.22% / 新版 95.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 3件, `store_destination` 1件, `store_value` 1件, `unresolved_call_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045d240",
      "incomplete_value": true,
      "site": "0045d240",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045b010",
      "incomplete_value": true,
      "site": "0045b010",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045d3f4",
      "incomplete_value": false,
      "site": "0045d3f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045b1c4",
      "incomplete_value": false,
      "site": "0045b1c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:d20:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045d22c",
      "value": [
        "leaf",
        "ram:76b5b0:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045affc",
      "value": [
        "leaf",
        "ram:769504:8"
      ]
    },
    "ordinal": 6,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045d22c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00769504"
      ]
    ],
    [
      "unmatched:0045b000",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "0045d28c",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "0045d22c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076b5b0"
      ]
    ],
    [
      "0045d230",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "0045d28c",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045affc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md#insn-0045affc) · [`0045b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md#insn-0045b000) · [`0045b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aedc.md#insn-0045b064)
- 新版 [`0045d22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045d10c.md#insn-0045d22c)

~~~diff
- 0045affc ["INT_ADD", "register:40f0:8", ["const:45affc:8", "const:4:8"]]
- 0045affc ["CALL", null, ["ram:769504:8"]]
+ 0045d22c ["INT_ADD", "register:40f0:8", ["const:45d22c:8", "const:4:8"]]
+ 0045d22c ["CALL", null, ["ram:76b5b0:8"]]
- 0045affc bytes 42390c94
+ 0045d22c bytes e1380c94
- 0045b000 ["INT_ADD", "register:40f0:8", ["const:45b000:8", "const:4:8"]]
- 0045b000 ["CALL", null, ["callee:00854db4:8"]]
- 0045b000 bytes 95dd0f94
- 0045b064 ["INT_ADD", "register:40f0:8", ["const:45b064:8", "const:4:8"]]
- 0045b064 ["CALL", null, ["callee:00854db4:8"]]
- 0045b064 bytes 7cdd0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc84f2644ebdfc10f6ccb0791d8e470e"></a>

### [`0045b9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md) → [`0045dc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dc00.md) FUN_0045dc00

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.61% / 新版 96.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045dc18",
      "incomplete_value": false,
      "site": "0045dc24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045b9e8",
      "incomplete_value": false,
      "site": "0045b9f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:d20:8"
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
      "0045dc24",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045dc24",
      "DATA",
      [
        "storage",
        "00c68640",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045b9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md#insn-0045b9e4) · [`0045b9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md#insn-0045b9e8) · [`0045ba18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b9d0.md#insn-0045ba18)
- 新版 [`0045dc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dc00.md#insn-0045dc14) · [`0045dc18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dc00.md#insn-0045dc18) · [`0045dc48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dc00.md#insn-0045dc48)

~~~diff
- 0045b9e4 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045dc14 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045b9e4 bytes 484000b0
+ 0045dc14 bytes 484000f0
- 0045b9e8 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 0045b9e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045b9e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045b9e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045dc18 ["COPY", "tmp:0:8", ["const:640:8"]]
+ 0045dc18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045dc18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045dc18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045b9e8 bytes 08813491
+ 0045dc18 bytes 08011991
- 0045ba18 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ba18 ["INT_ADD", "register:40f0:8", ["const:45ba18:8", "const:4:8"]]
- 0045ba18 ["CALLIND", null, ["register:0:8"]]
+ 0045dc48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045dc48 ["INT_ADD", "register:40f0:8", ["const:45dc48:8", "const:4:8"]]
+ 0045dc48 ["CALLIND", null, ["register:0:8"]]
- 0045ba18 bytes 00013fd6
+ 0045dc48 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86c1444be85894409c82175d98df9ae9"></a>

### [`0045babc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md) → [`0045dcec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dcec.md) FUN_0045dcec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045dd04",
      "incomplete_value": false,
      "site": "0045dd10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bad4",
      "incomplete_value": false,
      "site": "0045bae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:d20:8"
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
      "0045dd10",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045dd10",
      "DATA",
      [
        "storage",
        "00c68640",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md#insn-0045bad0) · [`0045bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md#insn-0045bad4) · [`0045bb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045babc.md#insn-0045bb04)
- 新版 [`0045dd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dcec.md#insn-0045dd00) · [`0045dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dcec.md#insn-0045dd04) · [`0045dd34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dcec.md#insn-0045dd34)

~~~diff
- 0045bad0 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045dd00 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045bad0 bytes 484000b0
+ 0045dd00 bytes 484000f0
- 0045bad4 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 0045bad4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045bad4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045bad4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045dd04 ["COPY", "tmp:0:8", ["const:640:8"]]
+ 0045dd04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045dd04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045dd04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045bad4 bytes 08813491
+ 0045dd04 bytes 08011991
- 0045bb04 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045bb04 ["INT_ADD", "register:40f0:8", ["const:45bb04:8", "const:4:8"]]
- 0045bb04 ["CALLIND", null, ["register:0:8"]]
+ 0045dd34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045dd34 ["INT_ADD", "register:40f0:8", ["const:45dd34:8", "const:4:8"]]
+ 0045dd34 ["CALLIND", null, ["register:0:8"]]
- 0045bb04 bytes 00013fd6
+ 0045dd34 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce8d6dae8bc6d319688a7d09cc90e497"></a>

### [`0045bba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md) → [`0045ddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045ddd4.md) FUN_0045ddd4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045be6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045e09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e09c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ddf8",
      "incomplete_value": false,
      "site": "0045ddf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bbc8",
      "incomplete_value": false,
      "site": "0045bbc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:d20:8"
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
      "0045ddf8",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ddf8",
      "DATA",
      [
        "storage",
        "00c68640",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md#insn-0045bbb8) · [`0045bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md#insn-0045bbc0) · [`0045bbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bba4.md#insn-0045bbc4)
- 新版 [`0045dde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045ddd4.md#insn-0045dde8) · [`0045ddf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045ddd4.md#insn-0045ddf0) · [`0045ddf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045ddd4.md#insn-0045ddf4)

~~~diff
- 0045bbb8 ["INT_ADD", "register:40f0:8", ["const:45bbb8:8", "const:4:8"]]
- 0045bbb8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045dde8 ["INT_ADD", "register:40f0:8", ["const:45dde8:8", "const:4:8"]]
+ 0045dde8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045bbb8 bytes 82f51f94
+ 0045dde8 bytes 3efb1f94
- 0045bbc0 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045ddf0 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045bbc0 bytes 484000b0
+ 0045ddf0 bytes 484000f0
- 0045bbc4 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 0045bbc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045bbc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045bbc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ddf4 ["COPY", "tmp:0:8", ["const:640:8"]]
+ 0045ddf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ddf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ddf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045bbc4 bytes 08813491
+ 0045ddf4 bytes 08011991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5128fd544eb30715f08a9b22bb33c447"></a>

### [`0045bbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bbf8.md) → [`0045de28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de28.md) FUN_0045de28

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045be6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045be6c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045e09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e09c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045de34",
      "incomplete_value": false,
      "site": "0045de34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bc04",
      "incomplete_value": false,
      "site": "0045bc04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:d20:8"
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
      "0045de34",
      "DATA",
      [
        "storage",
        "00c64d20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045de34",
      "DATA",
      [
        "storage",
        "00c68640",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bbf8.md#insn-0045bbfc) · [`0045bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bbf8.md#insn-0045bc00)
- 新版 [`0045de2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de28.md#insn-0045de2c) · [`0045de30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de28.md#insn-0045de30)

~~~diff
- 0045bbfc ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045de2c ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045bbfc bytes 494000b0
+ 0045de2c bytes 494000f0
- 0045bc00 ["COPY", "tmp:0:8", ["const:d20:8"]]
- 0045bc00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045bc00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045bc00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045de30 ["COPY", "tmp:0:8", ["const:640:8"]]
+ 0045de30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045de30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045de30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045bc00 bytes 29813491
+ 0045de30 bytes 29011991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfd02053be00a7700e069a803ca4ffb9"></a>

### [`0045bc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md) → [`0045de74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de74.md) FUN_0045de74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md) [`007692d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007692d0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00766870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766870.md) [`0076b37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b37c.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.17% / 新版 94.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045deb0",
      "value": [
        "leaf",
        "ram:76b37c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045bc80",
      "value": [
        "leaf",
        "ram:7692d0:8"
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045df28",
      "value": [
        "leaf",
        "ram:766870:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0045bcf8",
      "value": [
        "leaf",
        "ram:7647c4:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045dfdc",
      "incomplete_value": false,
      "site": "0045dfe0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:b20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045bdac",
      "incomplete_value": false,
      "site": "0045bdb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:de0:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0045deb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007692d0"
      ]
    ],
    [
      "0045debc",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "0045df28",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647c4"
      ]
    ]
  ],
  "added": [
    [
      "0045deb0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076b37c"
      ]
    ],
    [
      "0045debc",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ],
    [
      "0045df28",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00766870"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045bc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md#insn-0045bc80) · [`0045bcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md#insn-0045bcf8) · [`0045bdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045bc44.md#insn-0045bdb0)
- 新版 [`0045deb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de74.md#insn-0045deb0) · [`0045df28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de74.md#insn-0045df28) · [`0045dfe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045de74.md#insn-0045dfe0)

~~~diff
- 0045bc80 ["INT_ADD", "register:40f0:8", ["const:45bc80:8", "const:4:8"]]
- 0045bc80 ["CALL", null, ["ram:7692d0:8"]]
+ 0045deb0 ["INT_ADD", "register:40f0:8", ["const:45deb0:8", "const:4:8"]]
+ 0045deb0 ["CALL", null, ["ram:76b37c:8"]]
- 0045bc80 bytes 94350c94
+ 0045deb0 bytes 33350c94
- 0045bcf8 ["INT_ADD", "register:40f0:8", ["const:45bcf8:8", "const:4:8"]]
- 0045bcf8 ["CALL", null, ["ram:7647c4:8"]]
+ 0045df28 ["INT_ADD", "register:40f0:8", ["const:45df28:8", "const:4:8"]]
+ 0045df28 ["CALL", null, ["ram:766870:8"]]
- 0045bcf8 bytes b3220c94
+ 0045df28 bytes 52220c94
- 0045bdb0 ["INT_ADD", "register:40f0:8", ["const:45bdb0:8", "const:4:8"]]
- 0045bdb0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 0045dfe0 ["INT_ADD", "register:40f0:8", ["const:45dfe0:8", "const:4:8"]]
+ 0045dfe0 ["CALL", null, ["callee:00c5caa0:8"]]
- 0045bdb0 bytes f4f41f94
+ 0045dfe0 bytes b0fa1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d7b5498d5d5f6646aaac0bab09e9dcd"></a>

### [`0045c0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c0fc.md) → [`0045e32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e32c.md) FUN_0045e32c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e330",
      "incomplete_value": false,
      "site": "0045e334",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c100",
      "incomplete_value": false,
      "site": "0045c104",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "0045e334",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045e334",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c0fc.md#insn-0045c0fc) · [`0045c100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c0fc.md#insn-0045c100)
- 新版 [`0045e32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e32c.md#insn-0045e32c) · [`0045e330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e32c.md#insn-0045e330)

~~~diff
- 0045c0fc ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045e32c ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045c0fc bytes 48400090
+ 0045e32c bytes 484000d0
- 0045c100 ["COPY", "tmp:0:8", ["const:dc0:8"]]
- 0045c100 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c100 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c100 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045e330 ["COPY", "tmp:0:8", ["const:6e0:8"]]
+ 0045e330 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e330 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e330 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c100 bytes 08013791
+ 0045e330 bytes 08811b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da61a21c41f99a93a7cb3d87047d1e26"></a>

### [`0045c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c10c.md) → [`0045e33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e33c.md) FUN_0045e33c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e34c",
      "incomplete_value": false,
      "site": "0045e354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:6e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c11c",
      "incomplete_value": false,
      "site": "0045c124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:dc0:8"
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
      "0045e354",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045e354",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c10c.md#insn-0045c118) · [`0045c11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c10c.md#insn-0045c11c) · [`0045c128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c10c.md#insn-0045c128)
- 新版 [`0045e348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e33c.md#insn-0045e348) · [`0045e34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e33c.md#insn-0045e34c) · [`0045e358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e33c.md#insn-0045e358)

~~~diff
- 0045c118 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045e348 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045c118 bytes 48400090
+ 0045e348 bytes 484000d0
- 0045c11c ["COPY", "tmp:0:8", ["const:dc0:8"]]
- 0045c11c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c11c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c11c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045e34c ["COPY", "tmp:0:8", ["const:6e0:8"]]
+ 0045e34c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e34c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e34c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c11c bytes 08013791
+ 0045e34c bytes 08811b91
- 0045c128 ["INT_ADD", "register:40f0:8", ["const:45c128:8", "const:4:8"]]
- 0045c128 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0045e358 ["INT_ADD", "register:40f0:8", ["const:45e358:8", "const:4:8"]]
+ 0045e358 ["CALL", null, ["callee:00c5caf0:8"]]
- 0045c128 bytes 2af41f94
+ 0045e358 bytes e6f91f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d59e0f20a94e1a61c39ccc877b7a8a0"></a>

### [`0045c14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c14c.md) → [`0045e37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e37c.md) FUN_0045e37c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045e3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e3cc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e38c",
      "incomplete_value": false,
      "site": "0045e390",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c15c",
      "incomplete_value": false,
      "site": "0045c160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "0045e390",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045e390",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c14c.md#insn-0045c158) · [`0045c15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c14c.md#insn-0045c15c)
- 新版 [`0045e388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e37c.md#insn-0045e388) · [`0045e38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e37c.md#insn-0045e38c)

~~~diff
- 0045c158 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045e388 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045c158 bytes 49400090
+ 0045e388 bytes 494000d0
- 0045c15c ["COPY", "tmp:0:8", ["const:e10:8"]]
- 0045c15c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045c15c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045c15c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045e38c ["COPY", "tmp:0:8", ["const:730:8"]]
+ 0045e38c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e38c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e38c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045c15c bytes 29413891
+ 0045e38c bytes 29c11c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb2501d55a0e76eef1fb2e39f85c8b42"></a>

### [`0045c168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md) → [`0045e398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e398.md) FUN_0045e398

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 7件 [`00595d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00595/00595d4c.md) [`0059608c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00596/0059608c.md) [`00767588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00767/00767588.md) [`0079930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00799/0079930c.md) [`007ac1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md) · 呼出先 2件 [`0045c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c19c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 7件 [`00597f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00597/00597f7c.md) [`005982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00598/005982bc.md) [`00769634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00769/00769634.md) [`0079b564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079b/0079b564.md) [`007ae5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007ae5f0.md) · 呼出先 2件 [`0045e3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e3cc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e3b4",
      "incomplete_value": false,
      "site": "0045e3b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:730:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c184",
      "incomplete_value": false,
      "site": "0045c184",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e10:8"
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
      "0045e3b4",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0045e3b4",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md#insn-0045c178) · [`0045c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md#insn-0045c17c) · [`0045c188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c168.md#insn-0045c188)
- 新版 [`0045e3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e398.md#insn-0045e3a8) · [`0045e3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e398.md#insn-0045e3ac) · [`0045e3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e398.md#insn-0045e3b8)

~~~diff
- 0045c178 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045e3a8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045c178 bytes 48400090
+ 0045e3a8 bytes 484000d0
- 0045c17c ["COPY", "tmp:0:8", ["const:e10:8"]]
- 0045c17c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c17c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c17c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045e3ac ["COPY", "tmp:0:8", ["const:730:8"]]
+ 0045e3ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e3ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e3ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c17c bytes 08413891
+ 0045e3ac bytes 08c11c91
- 0045c188 ["INT_ADD", "register:40f0:8", ["const:45c188:8", "const:4:8"]]
- 0045c188 ["CALL", null, ["callee:0045e3cc:8"]]
+ 0045e3b8 ["INT_ADD", "register:40f0:8", ["const:45e3b8:8", "const:4:8"]]
+ 0045e3b8 ["CALL", null, ["callee:0045e3cc:8"]]
- 0045c188 bytes 05000094
+ 0045e3b8 bytes 05000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a814ef89f0ba32107bb078369670f6d"></a>

### [`0045c204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c204.md) → [`0045e434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e434.md) FUN_0045e434

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e440",
      "incomplete_value": false,
      "site": "0045e44c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:790:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c210",
      "incomplete_value": false,
      "site": "0045c21c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e70:8"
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
      "0045e44c",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e44c",
      "DATA",
      [
        "storage",
        "00c68790",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c204.md#insn-0045c20c) · [`0045c210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c204.md#insn-0045c210)
- 新版 [`0045e43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e434.md#insn-0045e43c) · [`0045e440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e434.md#insn-0045e440)

~~~diff
- 0045c20c ["COPY", "register:4050:8", ["const:c64000:8"]]
+ 0045e43c ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045c20c bytes 4a400090
+ 0045e43c bytes 4a4000d0
- 0045c210 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 0045c210 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045c210 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045c210 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045e440 ["COPY", "tmp:0:8", ["const:790:8"]]
+ 0045e440 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045e440 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045e440 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045c210 bytes 4ac13991
+ 0045e440 bytes 4a411e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ce2ec22416cee40978907f0da2de9e9"></a>

### [`0045c248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c248.md) → [`0045e478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e478.md) FUN_0045e478

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e490",
      "incomplete_value": false,
      "site": "0045e49c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:790:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c260",
      "incomplete_value": false,
      "site": "0045c26c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e70:8"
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
      "0045e49c",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e49c",
      "DATA",
      [
        "storage",
        "00c68790",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c248.md#insn-0045c25c) · [`0045c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c248.md#insn-0045c260) · [`0045c290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c248.md#insn-0045c290)
- 新版 [`0045e48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e478.md#insn-0045e48c) · [`0045e490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e478.md#insn-0045e490) · [`0045e4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e478.md#insn-0045e4c0)

~~~diff
- 0045c25c ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045e48c ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045c25c bytes 48400090
+ 0045e48c bytes 484000d0
- 0045c260 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 0045c260 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c260 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c260 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045e490 ["COPY", "tmp:0:8", ["const:790:8"]]
+ 0045e490 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e490 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e490 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c260 bytes 08c13991
+ 0045e490 bytes 08411e91
- 0045c290 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c290 ["INT_ADD", "register:40f0:8", ["const:45c290:8", "const:4:8"]]
- 0045c290 ["CALLIND", null, ["register:0:8"]]
+ 0045e4c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045e4c0 ["INT_ADD", "register:40f0:8", ["const:45e4c0:8", "const:4:8"]]
+ 0045e4c0 ["CALLIND", null, ["register:0:8"]]
- 0045c290 bytes 00013fd6
+ 0045e4c0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42e80df21b45f3107c43f65efcc6c3f9"></a>

### [`0045c2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md) → [`0045e4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e4d4.md) FUN_0045e4d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e500",
      "incomplete_value": false,
      "site": "0045e500",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:790:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c2d0",
      "incomplete_value": false,
      "site": "0045c2d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e70:8"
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
      "0045e500",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e500",
      "DATA",
      [
        "storage",
        "00c68790",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md#insn-0045c2b8) · [`0045c2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md#insn-0045c2c4) · [`0045c2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c2a4.md#insn-0045c2c8)
- 新版 [`0045e4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e4d4.md#insn-0045e4e8) · [`0045e4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e4d4.md#insn-0045e4f4) · [`0045e4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e4d4.md#insn-0045e4f8)

~~~diff
- 0045c2b8 ["INT_ADD", "register:40f0:8", ["const:45c2b8:8", "const:4:8"]]
- 0045c2b8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045e4e8 ["INT_ADD", "register:40f0:8", ["const:45e4e8:8", "const:4:8"]]
+ 0045e4e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045c2b8 bytes c2f31f94
+ 0045e4e8 bytes 7ef91f94
- 0045c2c4 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045e4f4 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045c2c4 bytes 48400090
+ 0045e4f4 bytes 484000d0
- 0045c2c8 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 0045c2c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045c2c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045c2c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045e4f8 ["COPY", "tmp:0:8", ["const:790:8"]]
+ 0045e4f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e4f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045e4f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045c2c8 bytes 08c13991
+ 0045e4f8 bytes 08411e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7863f41db0c788c4b1e5a89a6a4da3d4"></a>

### [`0045c32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c32c.md) → [`0045e55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e55c.md) FUN_0045e55c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e578",
      "incomplete_value": false,
      "site": "0045e578",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:790:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c348",
      "incomplete_value": false,
      "site": "0045c348",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:e70:8"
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
      "0045e578",
      "DATA",
      [
        "storage",
        "00c64e70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045e578",
      "DATA",
      [
        "storage",
        "00c68790",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c32c.md#insn-0045c340) · [`0045c344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c32c.md#insn-0045c344) · [`0045c368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c32c.md#insn-0045c368)
- 新版 [`0045e570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e55c.md#insn-0045e570) · [`0045e574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e55c.md#insn-0045e574) · [`0045e598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e55c.md#insn-0045e598)

~~~diff
- 0045c340 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045e570 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045c340 bytes 49400090
+ 0045e570 bytes 494000d0
- 0045c344 ["COPY", "tmp:0:8", ["const:e70:8"]]
- 0045c344 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045c344 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045c344 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045e574 ["COPY", "tmp:0:8", ["const:790:8"]]
+ 0045e574 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e574 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045e574 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045c344 bytes 29c13991
+ 0045e574 bytes 29411e91
- 0045c368 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045c368 ["INT_ADD", "register:40f0:8", ["const:45c368:8", "const:4:8"]]
- 0045c368 ["CALLIND", null, ["register:0:8"]]
+ 0045e598 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045e598 ["INT_ADD", "register:40f0:8", ["const:45e598:8", "const:4:8"]]
+ 0045e598 ["CALLIND", null, ["register:0:8"]]
- 0045c368 bytes 20013fd6
+ 0045e598 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0606b980142f44826228087ad4de4036"></a>

### [`0045c428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md) → [`0045e658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e658.md) FUN_0045e658

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.26% / 新版 97.26%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e6a0",
      "incomplete_value": true,
      "site": "0045e6a0",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:f75:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c470",
      "incomplete_value": true,
      "site": "0045c470",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:195:8"
              ]
            ]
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
      "definition_site": "0045e824",
      "incomplete_value": true,
      "site": "0045e838",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:a8e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c5f4",
      "incomplete_value": true,
      "site": "0045c608",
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
                "const:2a1000:8"
              ],
              [
                "leaf",
                "const:e0e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0045e904",
      "incomplete_value": true,
      "site": "0045e904",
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
                "const:2a0000:8"
              ],
              [
                "leaf",
                "const:ba0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045c6d4",
      "incomplete_value": true,
      "site": "0045c6d4",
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
                "const:29f000:8"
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
      "0045e67c",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "0045e824",
      "READ",
      [
        "storage",
        "002a1e0e",
        null,
        "string"
      ]
    ],
    [
      "0045e8f0",
      "READ",
      [
        "storage",
        "0029ff20",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0045e67c",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "0045e824",
      "READ",
      [
        "storage",
        "002a2a8e",
        null,
        "string"
      ]
    ],
    [
      "0045e8f0",
      "READ",
      [
        "storage",
        "002a0ba0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045c444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md#insn-0045c444) · [`0045c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md#insn-0045c480) · [`0045c49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045c428.md#insn-0045c49c)
- 新版 [`0045e674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e658.md#insn-0045e674) · [`0045e6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e658.md#insn-0045e6b0) · [`0045e6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045e658.md#insn-0045e6cc)

~~~diff
- 0045c444 ["COPY", "tmp:0:8", ["const:195:8"]]
- 0045c444 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045c444 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045c444 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045e674 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 0045e674 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045e674 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045e674 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045c444 bytes 4a550691
+ 0045e674 bytes 4ad53d91
- 0045c480 ["INT_ADD", "register:40f0:8", ["const:45c480:8", "const:4:8"]]
- 0045c480 ["CALL", null, ["callee:0044362c:8"]]
+ 0045e6b0 ["INT_ADD", "register:40f0:8", ["const:45e6b0:8", "const:4:8"]]
+ 0045e6b0 ["CALL", null, ["callee:0044362c:8"]]
- 0045c480 bytes df93ff97
+ 0045e6b0 bytes df93ff97
- 0045c49c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045c49c ["INT_ADD", "register:40f0:8", ["const:45c49c:8", "const:4:8"]]
- 0045c49c ["CALLIND", null, ["register:0:8"]]
+ 0045e6cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045e6cc ["INT_ADD", "register:40f0:8", ["const:45e6cc:8", "const:4:8"]]
+ 0045e6cc ["CALLIND", null, ["register:0:8"]]
- 0045c49c bytes 00013fd6
+ 0045e6cc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcf35b3565754e1e501544914dbe04a8"></a>

### [`0045ca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca54.md) → [`0045ec84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ec84.md) FUN_0045ec84

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ec90",
      "incomplete_value": false,
      "site": "0045ec9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:820:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ca60",
      "incomplete_value": false,
      "site": "0045ca6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f00:8"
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
      "0045ec9c",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ec9c",
      "DATA",
      [
        "storage",
        "00c68820",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ca5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca54.md#insn-0045ca5c) · [`0045ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca54.md#insn-0045ca60)
- 新版 [`0045ec8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ec84.md#insn-0045ec8c) · [`0045ec90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ec84.md#insn-0045ec90)

~~~diff
- 0045ca5c ["COPY", "register:4050:8", ["const:c64000:8"]]
+ 0045ec8c ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045ca5c bytes 4a400090
+ 0045ec8c bytes 4a4000d0
- 0045ca60 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 0045ca60 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045ca60 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045ca60 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045ec90 ["COPY", "tmp:0:8", ["const:820:8"]]
+ 0045ec90 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045ec90 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045ec90 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045ca60 bytes 4a013c91
+ 0045ec90 bytes 4a812091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cf983a97fc18359535c05e057c39d82"></a>

### [`0045ca98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca98.md) → [`0045ecc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ecc8.md) FUN_0045ecc8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ece0",
      "incomplete_value": false,
      "site": "0045ecec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:820:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045cab0",
      "incomplete_value": false,
      "site": "0045cabc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f00:8"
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
      "0045ecec",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ecec",
      "DATA",
      [
        "storage",
        "00c68820",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045caac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca98.md#insn-0045caac) · [`0045cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca98.md#insn-0045cab0) · [`0045cae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ca98.md#insn-0045cae0)
- 新版 [`0045ecdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ecc8.md#insn-0045ecdc) · [`0045ece0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ecc8.md#insn-0045ece0) · [`0045ed10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ecc8.md#insn-0045ed10)

~~~diff
- 0045caac ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045ecdc ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045caac bytes 48400090
+ 0045ecdc bytes 484000d0
- 0045cab0 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 0045cab0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045cab0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045cab0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ece0 ["COPY", "tmp:0:8", ["const:820:8"]]
+ 0045ece0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ece0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ece0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045cab0 bytes 08013c91
+ 0045ece0 bytes 08812091
- 0045cae0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045cae0 ["INT_ADD", "register:40f0:8", ["const:45cae0:8", "const:4:8"]]
- 0045cae0 ["CALLIND", null, ["register:0:8"]]
+ 0045ed10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045ed10 ["INT_ADD", "register:40f0:8", ["const:45ed10:8", "const:4:8"]]
+ 0045ed10 ["CALLIND", null, ["register:0:8"]]
- 0045cae0 bytes 00013fd6
+ 0045ed10 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c057343543eec2990654a31e9bc1af9"></a>

### [`0045caf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md) → [`0045ed24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ed24.md) FUN_0045ed24

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045ed50",
      "incomplete_value": false,
      "site": "0045ed50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:820:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045cb20",
      "incomplete_value": false,
      "site": "0045cb20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f00:8"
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
      "0045ed50",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045ed50",
      "DATA",
      [
        "storage",
        "00c68820",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045cb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md#insn-0045cb08) · [`0045cb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md#insn-0045cb14) · [`0045cb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045caf4.md#insn-0045cb18)
- 新版 [`0045ed38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ed24.md#insn-0045ed38) · [`0045ed44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ed24.md#insn-0045ed44) · [`0045ed48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045ed24.md#insn-0045ed48)

~~~diff
- 0045cb08 ["INT_ADD", "register:40f0:8", ["const:45cb08:8", "const:4:8"]]
- 0045cb08 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045ed38 ["INT_ADD", "register:40f0:8", ["const:45ed38:8", "const:4:8"]]
+ 0045ed38 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045cb08 bytes aef11f94
+ 0045ed38 bytes 6af71f94
- 0045cb14 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045ed44 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045cb14 bytes 48400090
+ 0045ed44 bytes 484000d0
- 0045cb18 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 0045cb18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045cb18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045cb18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045ed48 ["COPY", "tmp:0:8", ["const:820:8"]]
+ 0045ed48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ed48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045ed48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045cb18 bytes 08013c91
+ 0045ed48 bytes 08812091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae888ac3b012156cbaa9b3eab35d47e8"></a>

### [`0045cb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cb7c.md) → [`0045edac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045edac.md) FUN_0045edac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045edc8",
      "incomplete_value": false,
      "site": "0045edc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:820:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045cb98",
      "incomplete_value": false,
      "site": "0045cb98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f00:8"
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
      "0045edc8",
      "DATA",
      [
        "storage",
        "00c64f00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045edc8",
      "DATA",
      [
        "storage",
        "00c68820",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045cb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cb7c.md#insn-0045cb90) · [`0045cb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cb7c.md#insn-0045cb94) · [`0045cbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cb7c.md#insn-0045cbb8)
- 新版 [`0045edc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045edac.md#insn-0045edc0) · [`0045edc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045edac.md#insn-0045edc4) · [`0045ede8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045edac.md#insn-0045ede8)

~~~diff
- 0045cb90 ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045edc0 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045cb90 bytes 49400090
+ 0045edc0 bytes 494000d0
- 0045cb94 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 0045cb94 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045cb94 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045cb94 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045edc4 ["COPY", "tmp:0:8", ["const:820:8"]]
+ 0045edc4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045edc4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045edc4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045cb94 bytes 29013c91
+ 0045edc4 bytes 29812091
- 0045cbb8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045cbb8 ["INT_ADD", "register:40f0:8", ["const:45cbb8:8", "const:4:8"]]
- 0045cbb8 ["CALLIND", null, ["register:0:8"]]
+ 0045ede8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045ede8 ["INT_ADD", "register:40f0:8", ["const:45ede8:8", "const:4:8"]]
+ 0045ede8 ["CALLIND", null, ["register:0:8"]]
- 0045cbb8 bytes 20013fd6
+ 0045ede8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c06ff547aa476d60e4e26ec65d1fc49"></a>

### [`0045cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md) → [`0045eea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045eea8.md) FUN_0045eea8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045eef0",
      "incomplete_value": true,
      "site": "0045eef0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ccc0",
      "incomplete_value": true,
      "site": "0045ccc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`0045ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md#insn-0045ccb0) · [`0045ccb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md#insn-0045ccb4) · [`0045ccbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045cc78.md#insn-0045ccbc)
- 新版 [`0045eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045eea8.md#insn-0045eee0) · [`0045eee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045eea8.md#insn-0045eee4) · [`0045eeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045e/0045eea8.md#insn-0045eeec)

~~~diff
- 0045ccb0 ["INT_ADD", "register:40f0:8", ["const:45ccb0:8", "const:4:8"]]
- 0045ccb0 ["CALL", null, ["callee:00854db4:8"]]
+ 0045eee0 ["INT_ADD", "register:40f0:8", ["const:45eee0:8", "const:4:8"]]
+ 0045eee0 ["CALL", null, ["callee:00854db4:8"]]
- 0045ccb0 bytes 69d60f94
+ 0045eee0 bytes b5d70f94
- 0045ccb4 ["COPY", "register:4040:8", ["const:e37a:8"]]
+ 0045eee4 ["COPY", "register:4040:8", ["const:916a:8"]]
- 0045ccb4 bytes 486f9c52
+ 0045eee4 bytes 482d9252
- 0045ccbc ["INT_AND", "tmp:0:4", ["register:4040:4", "const:ffff:4"]]
- 0045ccbc ["INT_OR", "tmp:0:4", ["tmp:0:4", "const:440000:4"]]
- 0045ccbc ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
+ 0045eeec ["INT_AND", "tmp:0:4", ["register:4040:4", "const:ffff:4"]]
+ 0045eeec ["INT_OR", "tmp:0:4", ["tmp:0:4", "const:470000:4"]]
+ 0045eeec ["INT_ZEXT", "register:4040:8", ["tmp:0:4"]]
- 0045ccbc bytes 8808a072
+ 0045eeec bytes e808a072
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36f627bd4dd35f2a5c97fe53091be617"></a>

### [`0045d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md) → [`0045f32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f32c.md) FUN_0045f32c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0045ce08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045c/0045ce08.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0045f038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f038.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0045f338",
      "incomplete_value": false,
      "site": "0045f33c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d108",
      "incomplete_value": false,
      "site": "0045d10c",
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
            "const:fc7:8"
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
      "0045f338",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0045f338",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md#insn-0045d10c) · [`0045d104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md#insn-0045d104) · [`0045d108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d0fc.md#insn-0045d108)
- 新版 [`0045f33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f32c.md#insn-0045f33c) · [`0045f334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f32c.md#insn-0045f334) · [`0045f338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f32c.md#insn-0045f338)

~~~diff
- 0045d10c ["INT_ADD", "register:40f0:8", ["const:45d10c:8", "const:4:8"]]
- 0045d10c ["CALL", null, ["callee:0043dd18:8"]]
+ 0045f33c ["INT_ADD", "register:40f0:8", ["const:45f33c:8", "const:4:8"]]
+ 0045f33c ["CALL", null, ["callee:0043dd18:8"]]
- 0045d10c bytes 777aff97
+ 0045f33c bytes 777aff97
- 0045d104 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0045f334 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0045d104 bytes c0f2ffd0
+ 0045f334 bytes c0f2ffb0
- 0045d108 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0045d108 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0045d108 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0045d108 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0045f338 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0045f338 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0045f338 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0045f338 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0045d108 bytes 001c3f91
+ 0045f338 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b013521c12e70271fda011eb1a591c0e"></a>

### [`0045d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d110.md) → [`0045f340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f340.md) FUN_0045f340

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045f34c",
      "incomplete_value": false,
      "site": "0045f358",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d11c",
      "incomplete_value": false,
      "site": "0045d128",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f90:8"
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
      "0045f358",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f358",
      "DATA",
      [
        "storage",
        "00c688b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d110.md#insn-0045d118) · [`0045d11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d110.md#insn-0045d11c)
- 新版 [`0045f348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f340.md#insn-0045f348) · [`0045f34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f340.md#insn-0045f34c)

~~~diff
- 0045d118 ["COPY", "register:4050:8", ["const:c64000:8"]]
+ 0045f348 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045d118 bytes 2a4000f0
+ 0045f348 bytes 4a4000b0
- 0045d11c ["COPY", "tmp:0:8", ["const:f90:8"]]
- 0045d11c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045d11c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045d11c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045f34c ["COPY", "tmp:0:8", ["const:8b0:8"]]
+ 0045f34c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045f34c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045f34c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045d11c bytes 4a413e91
+ 0045f34c bytes 4ac12291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94fd6a9a056a90d435d48cd8b586d6e9"></a>

### [`0045d154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d154.md) → [`0045f384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f384.md) FUN_0045f384

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045f39c",
      "incomplete_value": false,
      "site": "0045f3a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d16c",
      "incomplete_value": false,
      "site": "0045d178",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f90:8"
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
      "0045f3a8",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f3a8",
      "DATA",
      [
        "storage",
        "00c688b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d154.md#insn-0045d168) · [`0045d16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d154.md#insn-0045d16c) · [`0045d19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d154.md#insn-0045d19c)
- 新版 [`0045f398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f384.md#insn-0045f398) · [`0045f39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f384.md#insn-0045f39c) · [`0045f3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f384.md#insn-0045f3cc)

~~~diff
- 0045d168 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045f398 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045d168 bytes 284000f0
+ 0045f398 bytes 484000b0
- 0045d16c ["COPY", "tmp:0:8", ["const:f90:8"]]
- 0045d16c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045d16c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045d16c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f39c ["COPY", "tmp:0:8", ["const:8b0:8"]]
+ 0045f39c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f39c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f39c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045d16c bytes 08413e91
+ 0045f39c bytes 08c12291
- 0045d19c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045d19c ["INT_ADD", "register:40f0:8", ["const:45d19c:8", "const:4:8"]]
- 0045d19c ["CALLIND", null, ["register:0:8"]]
+ 0045f3cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045f3cc ["INT_ADD", "register:40f0:8", ["const:45f3cc:8", "const:4:8"]]
+ 0045f3cc ["CALLIND", null, ["register:0:8"]]
- 0045d19c bytes 00013fd6
+ 0045f3cc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8e14fbc04952c2fa530a60577e0d485"></a>

### [`0045d1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md) → [`0045f3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f3e0.md) FUN_0045f3e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045f40c",
      "incomplete_value": false,
      "site": "0045f40c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d1dc",
      "incomplete_value": false,
      "site": "0045d1dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f90:8"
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
      "0045f40c",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f40c",
      "DATA",
      [
        "storage",
        "00c688b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md#insn-0045d1c4) · [`0045d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md#insn-0045d1d0) · [`0045d1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d1b0.md#insn-0045d1d4)
- 新版 [`0045f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f3e0.md#insn-0045f3f4) · [`0045f400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f3e0.md#insn-0045f400) · [`0045f404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f3e0.md#insn-0045f404)

~~~diff
- 0045d1c4 ["INT_ADD", "register:40f0:8", ["const:45d1c4:8", "const:4:8"]]
- 0045d1c4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045f3f4 ["INT_ADD", "register:40f0:8", ["const:45f3f4:8", "const:4:8"]]
+ 0045f3f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045d1c4 bytes ffef1f94
+ 0045f3f4 bytes bbf51f94
- 0045d1d0 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0045f400 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045d1d0 bytes 284000f0
+ 0045f400 bytes 484000b0
- 0045d1d4 ["COPY", "tmp:0:8", ["const:f90:8"]]
- 0045d1d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045d1d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045d1d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045f404 ["COPY", "tmp:0:8", ["const:8b0:8"]]
+ 0045f404 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f404 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045f404 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045d1d4 bytes 08413e91
+ 0045f404 bytes 08c12291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4a31060cfbc0cf64b6ff9cf099d90f0"></a>

### [`0045d238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d238.md) → [`0045f468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f468.md) FUN_0045f468

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045f484",
      "incomplete_value": false,
      "site": "0045f484",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045d254",
      "incomplete_value": false,
      "site": "0045d254",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c64000:8"
          ],
          [
            "leaf",
            "const:f90:8"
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
      "0045f484",
      "DATA",
      [
        "storage",
        "00c64f90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045f484",
      "DATA",
      [
        "storage",
        "00c688b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045d24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d238.md#insn-0045d24c) · [`0045d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d238.md#insn-0045d250) · [`0045d274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045d238.md#insn-0045d274)
- 新版 [`0045f47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f468.md#insn-0045f47c) · [`0045f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f468.md#insn-0045f480) · [`0045f4a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045f468.md#insn-0045f4a4)

~~~diff
- 0045d24c ["COPY", "register:4048:8", ["const:c64000:8"]]
+ 0045f47c ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045d24c bytes 294000f0
+ 0045f47c bytes 494000b0
- 0045d250 ["COPY", "tmp:0:8", ["const:f90:8"]]
- 0045d250 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045d250 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045d250 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045f480 ["COPY", "tmp:0:8", ["const:8b0:8"]]
+ 0045f480 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045f480 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045f480 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045d250 bytes 29413e91
+ 0045f480 bytes 29c12291
- 0045d274 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045d274 ["INT_ADD", "register:40f0:8", ["const:45d274:8", "const:4:8"]]
- 0045d274 ["CALLIND", null, ["register:0:8"]]
+ 0045f4a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045f4a4 ["INT_ADD", "register:40f0:8", ["const:45f4a4:8", "const:4:8"]]
+ 0045f4a4 ["CALLIND", null, ["register:0:8"]]
- 0045d274 bytes 20013fd6
+ 0045f4a4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31ef57d7984194cf640c41b4b61eb5d9"></a>

### [`0045db00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db00.md) → [`0045fd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fd30.md) FUN_0045fd30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045fd3c",
      "incomplete_value": false,
      "site": "0045fd48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045db0c",
      "incomplete_value": false,
      "site": "0045db18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:10:8"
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
      "0045fd48",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fd48",
      "DATA",
      [
        "storage",
        "00c68930",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045db08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db00.md#insn-0045db08) · [`0045db0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db00.md#insn-0045db0c)
- 新版 [`0045fd38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fd30.md#insn-0045fd38) · [`0045fd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fd30.md#insn-0045fd3c)

~~~diff
- 0045db08 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 0045fd38 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045db08 bytes 4a400090
+ 0045fd38 bytes 4a4000b0
- 0045db0c ["COPY", "tmp:0:8", ["const:10:8"]]
- 0045db0c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045db0c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045db0c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0045fd3c ["COPY", "tmp:0:8", ["const:930:8"]]
+ 0045fd3c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0045fd3c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0045fd3c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045db0c bytes 4a410091
+ 0045fd3c bytes 4ac12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8dac71775fa0b860938bfb9606f03cc2"></a>

### [`0045db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md) → [`0045fd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fd74.md) FUN_0045fd74

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045fd8c",
      "incomplete_value": false,
      "site": "0045fd98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045db5c",
      "incomplete_value": false,
      "site": "0045db68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045fd98",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fd98",
      "DATA",
      [
        "storage",
        "00c68930",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045db58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md#insn-0045db58) · [`0045db5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md#insn-0045db5c) · [`0045db8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045db44.md#insn-0045db8c)
- 新版 [`0045fd88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fd74.md#insn-0045fd88) · [`0045fd8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fd74.md#insn-0045fd8c) · [`0045fdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fd74.md#insn-0045fdbc)

~~~diff
- 0045db58 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 0045fd88 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045db58 bytes 48400090
+ 0045fd88 bytes 484000b0
- 0045db5c ["COPY", "tmp:0:8", ["const:10:8"]]
- 0045db5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045db5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045db5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045fd8c ["COPY", "tmp:0:8", ["const:930:8"]]
+ 0045fd8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fd8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fd8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045db5c bytes 08410091
+ 0045fd8c bytes 08c12491
- 0045db8c ["COPY", "register:0:8", ["register:4040:8"]]
- 0045db8c ["INT_ADD", "register:40f0:8", ["const:45db8c:8", "const:4:8"]]
- 0045db8c ["CALLIND", null, ["register:0:8"]]
+ 0045fdbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0045fdbc ["INT_ADD", "register:40f0:8", ["const:45fdbc:8", "const:4:8"]]
+ 0045fdbc ["CALLIND", null, ["register:0:8"]]
- 0045db8c bytes 00013fd6
+ 0045fdbc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d97651d39cf974d3bf68171752e8d844"></a>

### [`0045dba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md) → [`0045fdd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fdd0.md) FUN_0045fdd0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045fdfc",
      "incomplete_value": false,
      "site": "0045fdfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045dbcc",
      "incomplete_value": false,
      "site": "0045dbcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045fdfc",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fdfc",
      "DATA",
      [
        "storage",
        "00c68930",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045dbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md#insn-0045dbb4) · [`0045dbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md#insn-0045dbc0) · [`0045dbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dba0.md#insn-0045dbc4)
- 新版 [`0045fde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fdd0.md#insn-0045fde4) · [`0045fdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fdd0.md#insn-0045fdf0) · [`0045fdf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fdd0.md#insn-0045fdf4)

~~~diff
- 0045dbb4 ["INT_ADD", "register:40f0:8", ["const:45dbb4:8", "const:4:8"]]
- 0045dbb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0045fde4 ["INT_ADD", "register:40f0:8", ["const:45fde4:8", "const:4:8"]]
+ 0045fde4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045dbb4 bytes 83ed1f94
+ 0045fde4 bytes 3ff31f94
- 0045dbc0 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 0045fdf0 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045dbc0 bytes 48400090
+ 0045fdf0 bytes 484000b0
- 0045dbc4 ["COPY", "tmp:0:8", ["const:10:8"]]
- 0045dbc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045dbc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045dbc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0045fdf4 ["COPY", "tmp:0:8", ["const:930:8"]]
+ 0045fdf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fdf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0045fdf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045dbc4 bytes 08410091
+ 0045fdf4 bytes 08c12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae33b98533f802d948e3d15e43ba27f2"></a>

### [`0045dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md) → [`0045fe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fe58.md) FUN_0045fe58

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0045fe74",
      "incomplete_value": false,
      "site": "0045fe74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:930:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045dc44",
      "incomplete_value": false,
      "site": "0045dc44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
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
      "0045fe74",
      "DATA",
      [
        "storage",
        "00c65010",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0045fe74",
      "DATA",
      [
        "storage",
        "00c68930",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045dc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md#insn-0045dc3c) · [`0045dc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md#insn-0045dc40) · [`0045dc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dc28.md#insn-0045dc64)
- 新版 [`0045fe6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fe58.md#insn-0045fe6c) · [`0045fe70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fe58.md#insn-0045fe70) · [`0045fe94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045fe58.md#insn-0045fe94)

~~~diff
- 0045dc3c ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 0045fe6c ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045dc3c bytes 49400090
+ 0045fe6c bytes 494000b0
- 0045dc40 ["COPY", "tmp:0:8", ["const:10:8"]]
- 0045dc40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045dc40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045dc40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0045fe70 ["COPY", "tmp:0:8", ["const:930:8"]]
+ 0045fe70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fe70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0045fe70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045dc40 bytes 29410091
+ 0045fe70 bytes 29c12491
- 0045dc64 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045dc64 ["INT_ADD", "register:40f0:8", ["const:45dc64:8", "const:4:8"]]
- 0045dc64 ["CALLIND", null, ["register:0:8"]]
+ 0045fe94 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0045fe94 ["INT_ADD", "register:40f0:8", ["const:45fe94:8", "const:4:8"]]
+ 0045fe94 ["CALLIND", null, ["register:0:8"]]
- 0045dc64 bytes 20013fd6
+ 0045fe94 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81813392e5c0794adc65521ea71ea908"></a>

### [`0045dd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md) → [`0045ff54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045ff54.md) FUN_0045ff54

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_value, call, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 88.51% / 新版 88.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 3件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0045ff94",
      "incomplete_value": true,
      "site": "0045ff94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045dd64",
      "incomplete_value": true,
      "site": "0045dd64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00460068",
      "incomplete_value": false,
      "site": "00460068",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045de38",
      "incomplete_value": false,
      "site": "0045de38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:e58:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0046006c",
      "incomplete_value": false,
      "site": "0046006c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045de3c",
      "incomplete_value": false,
      "site": "0045de3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0045dd68",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "0045ffa8",
      "READ",
      [
        "storage",
        "00ca5e50",
        null,
        "undefined8"
      ]
    ],
    [
      "0045ffa8",
      "READ",
      [
        "storage",
        "00ca5e58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0045ff98",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "0045ffa8",
      "READ",
      [
        "storage",
        "00ca9b90",
        null,
        "undefined8"
      ]
    ],
    [
      "0045ffa8",
      "READ",
      [
        "storage",
        "00ca9b98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045dd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md#insn-0045dd68) · [`0045de38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md#insn-0045de38) · [`0045de3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dd24.md#insn-0045de3c)
- 新版 [`00460068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045ff54.md#insn-00460068) · [`0046006c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045f/0045ff54.md#insn-0046006c)

~~~diff
- 0045dd68 ["INT_ADD", "register:40f0:8", ["const:45dd68:8", "const:4:8"]]
- 0045dd68 ["CALL", null, ["callee:00854db4:8"]]
- 0045dd68 bytes 3bd20f94
- 0045de38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e58:8"]]
- 0045de38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
+ 00460068 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b98:8"]]
+ 00460068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 0045de38 bytes 132d07f9
+ 00460068 bytes 13cd05f9
- 0045de3c ["COPY", "tmp:0:4", ["const:0:4"]]
- 0045de3c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 0045de3c ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:e70:8"]]
- 0045de3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 0046006c ["COPY", "tmp:0:4", ["const:0:4"]]
+ 0046006c ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 0046006c ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:bb0:8"]]
+ 0046006c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 0045de3c bytes 3fc13939
+ 0046006c bytes 3fc12e39
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5538dbcd0b0cf446d0b2cde58de0bf0"></a>

### [`0045e1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md) → [`0046040c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/0046040c.md) FUN_0046040c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0045dee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045d/0045dee8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00460118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460118.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00460418",
      "incomplete_value": false,
      "site": "0046041c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e1e8",
      "incomplete_value": false,
      "site": "0045e1ec",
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
            "const:fc7:8"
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
      "00460418",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00460418",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md#insn-0045e1ec) · [`0045e1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md#insn-0045e1e4) · [`0045e1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1dc.md#insn-0045e1e8)
- 新版 [`0046041c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/0046040c.md#insn-0046041c) · [`00460414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/0046040c.md#insn-00460414) · [`00460418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/0046040c.md#insn-00460418)

~~~diff
- 0045e1ec ["INT_ADD", "register:40f0:8", ["const:45e1ec:8", "const:4:8"]]
- 0045e1ec ["CALL", null, ["callee:0043dd18:8"]]
+ 0046041c ["INT_ADD", "register:40f0:8", ["const:46041c:8", "const:4:8"]]
+ 0046041c ["CALL", null, ["callee:0043dd18:8"]]
- 0045e1ec bytes 3f76ff97
+ 0046041c bytes 3f76ff97
- 0045e1e4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00460414 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0045e1e4 bytes c0f2ffb0
+ 00460414 bytes c0f2ff90
- 0045e1e8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0045e1e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0045e1e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0045e1e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00460418 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00460418 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00460418 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00460418 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0045e1e8 bytes 001c3f91
+ 00460418 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc6662d75388d79d25a54c5f9b68d180"></a>

### [`0045e1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md) → [`00460424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460424.md) FUN_00460424

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460448",
      "incomplete_value": false,
      "site": "00460448",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e218",
      "incomplete_value": false,
      "site": "0045e218",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:a0:8"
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
      "00460448",
      "DATA",
      [
        "storage",
        "00c650a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460448",
      "DATA",
      [
        "storage",
        "00c689c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md#insn-0045e208) · [`0045e210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md#insn-0045e210) · [`0045e214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e1f4.md#insn-0045e214)
- 新版 [`00460438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460424.md#insn-00460438) · [`00460440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460424.md#insn-00460440) · [`00460444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460424.md#insn-00460444)

~~~diff
- 0045e208 ["INT_ADD", "register:40f0:8", ["const:45e208:8", "const:4:8"]]
- 0045e208 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00460438 ["INT_ADD", "register:40f0:8", ["const:460438:8", "const:4:8"]]
+ 00460438 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045e208 bytes eeeb1f94
+ 00460438 bytes aaf11f94
- 0045e210 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00460440 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045e210 bytes 284000f0
+ 00460440 bytes 48400090
- 0045e214 ["COPY", "tmp:0:8", ["const:a0:8"]]
- 0045e214 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045e214 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045e214 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00460444 ["COPY", "tmp:0:8", ["const:9c0:8"]]
+ 00460444 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00460444 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00460444 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045e214 bytes 08810291
+ 00460444 bytes 08012791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9f9df3187cce0f05843cc3f10aab97c"></a>

### [`0045e228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e228.md) → [`00460458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460458.md) FUN_00460458

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460464",
      "incomplete_value": false,
      "site": "00460464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:9c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e234",
      "incomplete_value": false,
      "site": "0045e234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:a0:8"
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
      "00460464",
      "DATA",
      [
        "storage",
        "00c650a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460464",
      "DATA",
      [
        "storage",
        "00c689c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e228.md#insn-0045e22c) · [`0045e230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e228.md#insn-0045e230)
- 新版 [`0046045c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460458.md#insn-0046045c) · [`00460460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460458.md#insn-00460460)

~~~diff
- 0045e22c ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 0046045c ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045e22c bytes 294000f0
+ 0046045c bytes 49400090
- 0045e230 ["COPY", "tmp:0:8", ["const:a0:8"]]
- 0045e230 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045e230 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045e230 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00460460 ["COPY", "tmp:0:8", ["const:9c0:8"]]
+ 00460460 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00460460 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00460460 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045e230 bytes 29810291
+ 00460460 bytes 29012791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5aff2e6ec63313da8455d347a459a666"></a>

### [`0045e7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md) → [`00460a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a10.md) FUN_00460a10

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460a34",
      "incomplete_value": false,
      "site": "00460a34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:a40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e804",
      "incomplete_value": false,
      "site": "0045e804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:120:8"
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
      "00460a34",
      "DATA",
      [
        "storage",
        "00c65120",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460a34",
      "DATA",
      [
        "storage",
        "00c68a40",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md#insn-0045e7f4) · [`0045e7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md#insn-0045e7fc) · [`0045e800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e7e0.md#insn-0045e800)
- 新版 [`00460a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a10.md#insn-00460a24) · [`00460a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a10.md#insn-00460a2c) · [`00460a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a10.md#insn-00460a30)

~~~diff
- 0045e7f4 ["INT_ADD", "register:40f0:8", ["const:45e7f4:8", "const:4:8"]]
- 0045e7f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00460a24 ["INT_ADD", "register:40f0:8", ["const:460a24:8", "const:4:8"]]
+ 00460a24 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045e7f4 bytes 73ea1f94
+ 00460a24 bytes 2ff01f94
- 0045e7fc ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00460a2c ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045e7fc bytes 284000f0
+ 00460a2c bytes 48400090
- 0045e800 ["COPY", "tmp:0:8", ["const:120:8"]]
- 0045e800 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045e800 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045e800 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00460a30 ["COPY", "tmp:0:8", ["const:a40:8"]]
+ 00460a30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00460a30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00460a30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045e800 bytes 08810491
+ 00460a30 bytes 08012991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-688b2c3d833757844cf062204fd78f77"></a>

### [`0045e814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e814.md) → [`00460a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a44.md) FUN_00460a44

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00460a50",
      "incomplete_value": false,
      "site": "00460a50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:a40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e820",
      "incomplete_value": false,
      "site": "0045e820",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:120:8"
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
      "00460a50",
      "DATA",
      [
        "storage",
        "00c65120",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00460a50",
      "DATA",
      [
        "storage",
        "00c68a40",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e814.md#insn-0045e818) · [`0045e81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e814.md#insn-0045e81c)
- 新版 [`00460a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a44.md#insn-00460a48) · [`00460a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a44.md#insn-00460a4c)

~~~diff
- 0045e818 ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00460a48 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045e818 bytes 294000f0
+ 00460a48 bytes 49400090
- 0045e81c ["COPY", "tmp:0:8", ["const:120:8"]]
- 0045e81c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045e81c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045e81c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00460a4c ["COPY", "tmp:0:8", ["const:a40:8"]]
+ 00460a4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00460a4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00460a4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045e81c bytes 29810491
+ 00460a4c bytes 29012991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31ccca53a1a58f22cc243a3a0361e552"></a>

### [`0045e830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e830.md) → [`00460a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a60.md) FUN_00460a60

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00768e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/00768e68.md) [`00769504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/00769504.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0076af14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076a/0076af14.md) [`0076b5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b5b0.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_value, call, call_count, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment

命令の説明率　旧版 84.52% / 新版 84.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_target` 2件, `store_destination` 3件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00460ab4",
      "incomplete_value": true,
      "site": "00460ab4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e884",
      "incomplete_value": true,
      "site": "0045e884",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:4000:8"
          ],
          [
            "INT_LEFT",
            "8",
            [
              "INT_ZEXT",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00460b68",
      "incomplete_value": false,
      "site": "00460b68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e938",
      "incomplete_value": false,
      "site": "0045e938",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:eb0:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00460b6c",
      "incomplete_value": false,
      "site": "00460b6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca9000:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045e93c",
      "incomplete_value": false,
      "site": "0045e93c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca5000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00460a9c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00768e68"
      ]
    ],
    [
      "unmatched:0045e870",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "00460aa4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00769504"
      ]
    ]
  ],
  "added": [
    [
      "00460a9c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076af14"
      ]
    ],
    [
      "00460aa0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ],
    [
      "00460aa4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076b5b0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045e86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e830.md#insn-0045e86c) · [`0045e870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e830.md#insn-0045e870) · [`0045e874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e830.md#insn-0045e874)
- 新版 [`00460a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a60.md#insn-00460a9c) · [`00460aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460a60.md#insn-00460aa4)

~~~diff
- 0045e86c ["INT_ADD", "register:40f0:8", ["const:45e86c:8", "const:4:8"]]
- 0045e86c ["CALL", null, ["ram:768e68:8"]]
+ 00460a9c ["INT_ADD", "register:40f0:8", ["const:460a9c:8", "const:4:8"]]
+ 00460a9c ["CALL", null, ["ram:76af14:8"]]
- 0045e86c bytes 7f290c94
+ 00460a9c bytes 1e290c94
- 0045e870 ["INT_ADD", "register:40f0:8", ["const:45e870:8", "const:4:8"]]
- 0045e870 ["CALL", null, ["callee:00854db4:8"]]
- 0045e870 bytes 79cf0f94
- 0045e874 ["INT_ADD", "register:40f0:8", ["const:45e874:8", "const:4:8"]]
- 0045e874 ["CALL", null, ["ram:769504:8"]]
+ 00460aa4 ["INT_ADD", "register:40f0:8", ["const:460aa4:8", "const:4:8"]]
+ 00460aa4 ["CALL", null, ["ram:76b5b0:8"]]
- 0045e874 bytes 242b0c94
+ 00460aa4 bytes c32a0c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dea9a37eab19c939873e1177082c370c"></a>

### [`0045e9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md) → [`00460c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460c08.md) FUN_00460c08

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0045f6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md) · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045ef54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md) [`0059823c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059823c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00461908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461908.md) · 呼出先 6件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`00461184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461184.md) [`0059a46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a46c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.64% / 新版 88.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00460cb4",
      "incomplete_value": true,
      "site": "00460cc4",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:c69:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ea84",
      "incomplete_value": true,
      "site": "0045ea94",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:e89:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00460d2c",
      "incomplete_value": true,
      "site": "00460d2c",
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
                "const:2a1000:8"
              ],
              [
                "leaf",
                "const:c19:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045eafc",
      "incomplete_value": true,
      "site": "0045eafc",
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
                "const:2a0000:8"
              ],
              [
                "leaf",
                "const:f99:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00460dc8",
      "incomplete_value": true,
      "site": "00460de0",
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
                "const:3a0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045eb98",
      "incomplete_value": true,
      "site": "0045ebb0",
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
                "const:6f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00460cb4",
      "READ",
      [
        "storage",
        "002b5e89",
        null,
        "string"
      ]
    ],
    [
      "00460d18",
      "READ",
      [
        "storage",
        "002a0f99",
        null,
        "string"
      ]
    ],
    [
      "00460dc8",
      "READ",
      [
        "storage",
        "002c26f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00460cb4",
      "READ",
      [
        "storage",
        "002b6c69",
        null,
        "string"
      ]
    ],
    [
      "00460d18",
      "READ",
      [
        "storage",
        "002a1c19",
        null,
        "string"
      ]
    ],
    [
      "00460dc8",
      "READ",
      [
        "storage",
        "002c33a0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ea38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md#insn-0045ea38) · [`0045ea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md#insn-0045ea58) · [`0045ea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md#insn-0045ea6c)
- 新版 [`00460c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460c08.md#insn-00460c68) · [`00460c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460c08.md#insn-00460c88) · [`00460c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460c08.md#insn-00460c9c)

~~~diff
- 0045ea38 ["INT_ADD", "register:40f0:8", ["const:45ea38:8", "const:4:8"]]
- 0045ea38 ["CALL", null, ["callee:0044362c:8"]]
+ 00460c68 ["INT_ADD", "register:40f0:8", ["const:460c68:8", "const:4:8"]]
+ 00460c68 ["CALL", null, ["callee:0044362c:8"]]
- 0045ea38 bytes 718aff97
+ 00460c68 bytes 718aff97
- 0045ea58 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ea58 ["INT_ADD", "register:40f0:8", ["const:45ea58:8", "const:4:8"]]
- 0045ea58 ["CALLIND", null, ["register:0:8"]]
+ 00460c88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00460c88 ["INT_ADD", "register:40f0:8", ["const:460c88:8", "const:4:8"]]
+ 00460c88 ["CALLIND", null, ["register:0:8"]]
- 0045ea58 bytes 00013fd6
+ 00460c88 bytes 00013fd6
- 0045ea6c ["INT_ADD", "register:40f0:8", ["const:45ea6c:8", "const:4:8"]]
- 0045ea6c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00460c9c ["INT_ADD", "register:40f0:8", ["const:460c9c:8", "const:4:8"]]
+ 00460c9c ["CALL", null, ["callee:00c5cb00:8"]]
- 0045ea6c bytes dde91f94
+ 00460c9c bytes 99ef1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1436d48c76293e10c486d29d09b98455"></a>

### [`0045ef54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md) → [`00461184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461184.md) FUN_00461184

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0045e9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md) · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059823c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059823c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00460c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460c08.md) · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059a46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a46c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.03% / 新版 82.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004611d0",
      "incomplete_value": true,
      "site": "004611d0",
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
                "const:2a9000:8"
              ],
              [
                "leaf",
                "const:79a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045efa0",
      "incomplete_value": true,
      "site": "0045efa0",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:b3b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004611d4",
      "incomplete_value": true,
      "site": "004611d4",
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
              "INT_ADD",
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045efa4",
      "incomplete_value": true,
      "site": "0045efa4",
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
              "INT_ADD",
              [
                "leaf",
                "const:6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0046123c",
      "incomplete_value": true,
      "site": "0046123c",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:c7b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f00c",
      "incomplete_value": true,
      "site": "0045f00c",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:e9b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004611c0",
      "READ",
      [
        "storage",
        "002a8b3b",
        null,
        "string"
      ]
    ],
    [
      "004611c4",
      "READ",
      [
        "storage",
        "002a8b41",
        null,
        "string"
      ]
    ],
    [
      "00461228",
      "READ",
      [
        "storage",
        "002b5e9b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004611c0",
      "READ",
      [
        "storage",
        "002a979a",
        null,
        "string"
      ]
    ],
    [
      "004611c4",
      "READ",
      [
        "storage",
        "002a97a0",
        null,
        "string"
      ]
    ],
    [
      "00461228",
      "READ",
      [
        "storage",
        "002b6c7b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ef84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md#insn-0045ef84) · [`0045ef88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md#insn-0045ef88) · [`0045ef8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045ef54.md#insn-0045ef8c)
- 新版 [`004611b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461184.md#insn-004611b4) · [`004611b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461184.md#insn-004611b8)

~~~diff
- 0045ef84 ["COPY", "register:4048:8", ["const:2a8000:8"]]
+ 004611b4 ["COPY", "register:4048:8", ["const:2a9000:8"]]
- 0045ef84 bytes 49f2ffd0
+ 004611b4 bytes 49f2ff90
- 0045ef88 ["COPY", "tmp:0:8", ["const:b3b:8"]]
- 0045ef88 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045ef88 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045ef88 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004611b8 ["COPY", "tmp:0:8", ["const:79a:8"]]
+ 004611b8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004611b8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004611b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045ef88 bytes 29ed2c91
+ 004611b8 bytes 29691e91
- 0045ef8c ["COPY", "register:40b0:8", ["register:4000:8"]]
- 0045ef8c bytes f60300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-341c6fcb6e7ef05557534e53ad644cde"></a>

### [`0045f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f18c.md) → [`004613bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613bc.md) FUN_004613bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004613c0",
      "incomplete_value": false,
      "site": "004613c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f190",
      "incomplete_value": false,
      "site": "0045f194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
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
      "004613c4",
      "DATA",
      [
        "storage",
        "00c651a0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004613c4",
      "DATA",
      [
        "storage",
        "00c68ac0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f18c.md#insn-0045f18c) · [`0045f190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f18c.md#insn-0045f190)
- 新版 [`004613bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613bc.md#insn-004613bc) · [`004613c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613bc.md#insn-004613c0)

~~~diff
- 0045f18c ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 004613bc ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045f18c bytes 284000d0
+ 004613bc bytes 284000f0
- 0045f190 ["COPY", "tmp:0:8", ["const:1a0:8"]]
- 0045f190 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f190 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f190 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004613c0 ["COPY", "tmp:0:8", ["const:ac0:8"]]
+ 004613c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004613c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004613c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f190 bytes 08810691
+ 004613c0 bytes 08012b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd8c6d57ee74c74d37423990f10b8662"></a>

### [`0045f19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md) → [`004613cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613cc.md) FUN_004613cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004613dc",
      "incomplete_value": false,
      "site": "004613e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f1ac",
      "incomplete_value": false,
      "site": "0045f1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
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
      "004613e4",
      "DATA",
      [
        "storage",
        "00c651a0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004613e4",
      "DATA",
      [
        "storage",
        "00c68ac0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md#insn-0045f1a8) · [`0045f1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md#insn-0045f1ac) · [`0045f1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f19c.md#insn-0045f1b8)
- 新版 [`004613d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613cc.md#insn-004613d8) · [`004613dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613cc.md#insn-004613dc) · [`004613e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613cc.md#insn-004613e8)

~~~diff
- 0045f1a8 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 004613d8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045f1a8 bytes 284000d0
+ 004613d8 bytes 284000f0
- 0045f1ac ["COPY", "tmp:0:8", ["const:1a0:8"]]
- 0045f1ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f1ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f1ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004613dc ["COPY", "tmp:0:8", ["const:ac0:8"]]
+ 004613dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004613dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004613dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f1ac bytes 08810691
+ 004613dc bytes 08012b91
- 0045f1b8 ["INT_ADD", "register:40f0:8", ["const:45f1b8:8", "const:4:8"]]
- 0045f1b8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 004613e8 ["INT_ADD", "register:40f0:8", ["const:4613e8:8", "const:4:8"]]
+ 004613e8 ["CALL", null, ["callee:00c5caf0:8"]]
- 0045f1b8 bytes 06e81f94
+ 004613e8 bytes c2ed1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b4369588b0a732de0357508c6f0f325"></a>

### [`0045f1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md) → [`00461408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461408.md) FUN_00461408

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 1件 [`00ac1634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ac1/00ac1634.md) · 呼出先 4件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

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
      "definition_site": "0046142c",
      "incomplete_value": true,
      "site": "0046142c",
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
      "definition_site": "0045f1fc",
      "incomplete_value": true,
      "site": "0045f1fc",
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
      "00461420",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "0046142c",
      "DATA",
      [
        "storage",
        "00c94008",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00461420",
      "READ",
      [
        "storage",
        "00c9fca0",
        null,
        "pointer"
      ]
    ],
    [
      "0046142c",
      "DATA",
      [
        "storage",
        "00c97d28",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md#insn-0045f1e4) · [`0045f1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md#insn-0045f1f0) · [`0045f200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1d8.md#insn-0045f200)
- 新版 [`00461414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461408.md#insn-00461414) · [`00461420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461408.md#insn-00461420) · [`00461430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461408.md#insn-00461430)

~~~diff
- 0045f1e4 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00461414 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0045f1e4 bytes e8410090
+ 00461414 bytes e84100d0
- 0045f1f0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
- 0045f1f0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00461420 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ca0:8"]]
+ 00461420 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0045f1f0 bytes 08c147f9
+ 00461420 bytes 085146f9
- 0045f200 ["INT_ADD", "register:40f0:8", ["const:45f200:8", "const:4:8"]]
- 0045f200 ["CALL", null, ["callee:00c5cd20:8"]]
+ 00461430 ["INT_ADD", "register:40f0:8", ["const:461430:8", "const:4:8"]]
+ 00461430 ["CALL", null, ["callee:00c5cd20:8"]]
- 0045f200 bytes 80e81f94
+ 00461430 bytes 3cee1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba86081412a7365ed61459741d642498"></a>

### [`0045f224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md) → [`00461454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461454.md) FUN_00461454

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59630.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md) [`00c5cf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00461478",
      "incomplete_value": true,
      "site": "00461478",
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
      "definition_site": "0045f248",
      "incomplete_value": true,
      "site": "0045f248",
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
      "0046146c",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "00461478",
      "DATA",
      [
        "storage",
        "00c94008",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "0046146c",
      "READ",
      [
        "storage",
        "00c9fca0",
        null,
        "pointer"
      ]
    ],
    [
      "00461478",
      "DATA",
      [
        "storage",
        "00c97d28",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md#insn-0045f230) · [`0045f23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md#insn-0045f23c) · [`0045f24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f224.md#insn-0045f24c)
- 新版 [`00461460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461454.md#insn-00461460) · [`0046146c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461454.md#insn-0046146c) · [`0046147c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461454.md#insn-0046147c)

~~~diff
- 0045f230 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00461460 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0045f230 bytes e8410090
+ 00461460 bytes e84100d0
- 0045f23c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
- 0045f23c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0046146c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ca0:8"]]
+ 0046146c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0045f23c bytes 08c147f9
+ 0046146c bytes 085146f9
- 0045f24c ["INT_ADD", "register:40f0:8", ["const:45f24c:8", "const:4:8"]]
- 0045f24c ["CALL", null, ["callee:00c5cd20:8"]]
+ 0046147c ["INT_ADD", "register:40f0:8", ["const:46147c:8", "const:4:8"]]
+ 0046147c ["CALL", null, ["callee:00c5cd20:8"]]
- 0045f24c bytes 6de81f94
+ 0046147c bytes 29ee1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b28bcea487a3d6494b67cdda6c995809"></a>

### [`0045f284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md) → [`004614b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004614b4.md) FUN_004614b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0045f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f1cc.md) · 呼出先 12件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`004613fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004613fc.md) · 呼出先 12件 [`0045cc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc68.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.52% / 新版 94.52%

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
      "definition_site": "00461558",
      "incomplete_value": true,
      "site": "0046155c",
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
      "definition_site": "0045f328",
      "incomplete_value": true,
      "site": "0045f32c",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00461534",
      "incomplete_value": true,
      "site": "0046153c",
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
                "const:ca8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f304",
      "incomplete_value": true,
      "site": "0045f30c",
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
                "const:f88:8"
              ]
            ]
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
      "definition_site": "00461530",
      "incomplete_value": false,
      "site": "0046153c",
      "value": [
        "leaf",
        "const:45cc68:8"
      ]
    },
    "old": {
      "definition_site": "0045f300",
      "incomplete_value": false,
      "site": "0045f30c",
      "value": [
        "leaf",
        "const:45aa38:8"
      ]
    },
    "ordinal": 4,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00461530",
      "PARAM",
      [
        "storage",
        "0045aa38",
        null,
        null
      ]
    ],
    [
      "00461534",
      "READ",
      [
        "storage",
        "00c9bf88",
        null,
        "pointer"
      ]
    ],
    [
      "00461534",
      "PARAM",
      [
        "storage",
        "00c93fe0",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "00461530",
      "PARAM",
      [
        "storage",
        "0045cc68",
        null,
        null
      ]
    ],
    [
      "00461534",
      "READ",
      [
        "storage",
        "00c9fca8",
        null,
        "pointer"
      ]
    ],
    [
      "00461534",
      "PARAM",
      [
        "storage",
        "00c97d00",
        "_ZTINSt6__ndk112future_errorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md#insn-0045f30c) · [`0045f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md#insn-0045f2c4) · [`0045f2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f284.md#insn-0045f2dc)
- 新版 [`0046153c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004614b4.md#insn-0046153c) · [`004614f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004614b4.md#insn-004614f4) · [`0046150c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004614b4.md#insn-0046150c)

~~~diff
- 0045f30c ["INT_ADD", "register:40f0:8", ["const:45f30c:8", "const:4:8"]]
- 0045f30c ["CALL", null, ["callee:00c5cf80:8"]]
+ 0046153c ["INT_ADD", "register:40f0:8", ["const:46153c:8", "const:4:8"]]
+ 0046153c ["CALL", null, ["callee:00c5cf80:8"]]
- 0045f30c bytes d5e81f94
+ 0046153c bytes 91ee1f94
- 0045f2c4 ["INT_ADD", "register:40f0:8", ["const:45f2c4:8", "const:4:8"]]
- 0045f2c4 ["CALL", null, ["callee:00c5cf40:8"]]
+ 004614f4 ["INT_ADD", "register:40f0:8", ["const:4614f4:8", "const:4:8"]]
+ 004614f4 ["CALL", null, ["callee:00c5cf40:8"]]
- 0045f2c4 bytes d7e81f94
+ 004614f4 bytes 93ee1f94
- 0045f2dc ["INT_ADD", "register:40f0:8", ["const:45f2dc:8", "const:4:8"]]
- 0045f2dc ["CALL", null, ["callee:00c5cf60:8"]]
+ 0046150c ["INT_ADD", "register:40f0:8", ["const:46150c:8", "const:4:8"]]
+ 0046150c ["CALL", null, ["callee:00c5cf60:8"]]
- 0045f2dc bytes d9e81f94
+ 0046150c bytes 95ee1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1a84e284dd1abd9db81752d0791e527"></a>

### [`0045f4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4a8.md) → [`004616d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004616d8.md) FUN_004616d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004616e4",
      "incomplete_value": false,
      "site": "004616f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f4b4",
      "incomplete_value": false,
      "site": "0045f4c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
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
      "004616f0",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004616f0",
      "DATA",
      [
        "storage",
        "00c68b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4a8.md#insn-0045f4b0) · [`0045f4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4a8.md#insn-0045f4b4)
- 新版 [`004616e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004616d8.md#insn-004616e0) · [`004616e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/004616d8.md#insn-004616e4)

~~~diff
- 0045f4b0 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 004616e0 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045f4b0 bytes 2a4000d0
+ 004616e0 bytes 2a4000f0
- 0045f4b4 ["COPY", "tmp:0:8", ["const:248:8"]]
- 0045f4b4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045f4b4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045f4b4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004616e4 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 004616e4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004616e4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004616e4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045f4b4 bytes 4a210991
+ 004616e4 bytes 4aa12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e31f3e4d38bad6c14770aed1770661c"></a>

### [`0045f4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md) → [`0046171c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/0046171c.md) FUN_0046171c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461734",
      "incomplete_value": false,
      "site": "00461740",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f504",
      "incomplete_value": false,
      "site": "0045f510",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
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
      "00461740",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461740",
      "DATA",
      [
        "storage",
        "00c68b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md#insn-0045f500) · [`0045f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md#insn-0045f504) · [`0045f534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f4ec.md#insn-0045f534)
- 新版 [`00461730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/0046171c.md#insn-00461730) · [`00461734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/0046171c.md#insn-00461734) · [`00461764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/0046171c.md#insn-00461764)

~~~diff
- 0045f500 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00461730 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045f500 bytes 284000d0
+ 00461730 bytes 284000f0
- 0045f504 ["COPY", "tmp:0:8", ["const:248:8"]]
- 0045f504 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f504 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f504 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00461734 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 00461734 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00461734 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00461734 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f504 bytes 08210991
+ 00461734 bytes 08a12d91
- 0045f534 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045f534 ["INT_ADD", "register:40f0:8", ["const:45f534:8", "const:4:8"]]
- 0045f534 ["CALLIND", null, ["register:0:8"]]
+ 00461764 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00461764 ["INT_ADD", "register:40f0:8", ["const:461764:8", "const:4:8"]]
+ 00461764 ["CALLIND", null, ["register:0:8"]]
- 0045f534 bytes 00013fd6
+ 00461764 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1bb4915484a7fda92880c738d18a4a7"></a>

### [`0045f548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md) → [`00461778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461778.md) FUN_00461778

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004617a4",
      "incomplete_value": false,
      "site": "004617a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f574",
      "incomplete_value": false,
      "site": "0045f574",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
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
      "004617a4",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004617a4",
      "DATA",
      [
        "storage",
        "00c68b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md#insn-0045f55c) · [`0045f568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md#insn-0045f568) · [`0045f56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f548.md#insn-0045f56c)
- 新版 [`0046178c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461778.md#insn-0046178c) · [`00461798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461778.md#insn-00461798) · [`0046179c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461778.md#insn-0046179c)

~~~diff
- 0045f55c ["INT_ADD", "register:40f0:8", ["const:45f55c:8", "const:4:8"]]
- 0045f55c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0046178c ["INT_ADD", "register:40f0:8", ["const:46178c:8", "const:4:8"]]
+ 0046178c ["CALL", null, ["callee:00c5cae0:8"]]
- 0045f55c bytes 19e71f94
+ 0046178c bytes d5ec1f94
- 0045f568 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00461798 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045f568 bytes 284000d0
+ 00461798 bytes 284000f0
- 0045f56c ["COPY", "tmp:0:8", ["const:248:8"]]
- 0045f56c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f56c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f56c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0046179c ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 0046179c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0046179c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0046179c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f56c bytes 08210991
+ 0046179c bytes 08a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb23613f112887f2d26149bb3ca11b30"></a>

### [`0045f5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md) → [`00461808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461808.md) FUN_00461808

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461828",
      "incomplete_value": false,
      "site": "00461828",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f5f8",
      "incomplete_value": false,
      "site": "0045f5f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:248:8"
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
      "00461828",
      "DATA",
      [
        "storage",
        "00c65248",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461828",
      "DATA",
      [
        "storage",
        "00c68b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md#insn-0045f5f0) · [`0045f5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md#insn-0045f5f4) · [`0045f614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f5d8.md#insn-0045f614)
- 新版 [`00461820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461808.md#insn-00461820) · [`00461824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461808.md#insn-00461824) · [`00461844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461808.md#insn-00461844)

~~~diff
- 0045f5f0 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00461820 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045f5f0 bytes 284000d0
+ 00461820 bytes 284000f0
- 0045f5f4 ["COPY", "tmp:0:8", ["const:248:8"]]
- 0045f5f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f5f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f5f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00461824 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 00461824 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00461824 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00461824 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f5f4 bytes 08210991
+ 00461824 bytes 08a12d91
- 0045f614 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045f614 ["INT_ADD", "register:40f0:8", ["const:45f614:8", "const:4:8"]]
- 0045f614 ["CALLIND", null, ["register:0:8"]]
+ 00461844 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00461844 ["INT_ADD", "register:40f0:8", ["const:461844:8", "const:4:8"]]
+ 00461844 ["CALLIND", null, ["register:0:8"]]
- 0045f614 bytes 00013fd6
+ 00461844 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcf9407707f6ee2aac10b97bce6dc49f"></a>

### [`0045f6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md) → [`00461908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461908.md) FUN_00461908

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0045e9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045e/0045e9d8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00460c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00460/00460c08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.00% / 新版 98.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004619b4",
      "incomplete_value": true,
      "site": "004619b4",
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
                "const:2a2000:8"
              ],
              [
                "leaf",
                "const:aa3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f784",
      "incomplete_value": true,
      "site": "0045f784",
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
                "const:2a1000:8"
              ],
              [
                "leaf",
                "const:e23:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004619a0",
      "READ",
      [
        "storage",
        "002a1e23",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004619a0",
      "READ",
      [
        "storage",
        "002a2aa3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md#insn-0045f730) · [`0045f75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md#insn-0045f75c) · [`0045f764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f6d8.md#insn-0045f764)
- 新版 [`00461960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461908.md#insn-00461960) · [`0046198c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461908.md#insn-0046198c) · [`00461994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461908.md#insn-00461994)

~~~diff
- 0045f730 ["INT_ADD", "register:40f0:8", ["const:45f730:8", "const:4:8"]]
- 0045f730 ["CALL", null, ["callee:0044362c:8"]]
+ 00461960 ["INT_ADD", "register:40f0:8", ["const:461960:8", "const:4:8"]]
+ 00461960 ["CALL", null, ["callee:0044362c:8"]]
- 0045f730 bytes 3387ff97
+ 00461960 bytes 3387ff97
- 0045f75c ["INT_ADD", "register:40f0:8", ["const:45f75c:8", "const:4:8"]]
- 0045f75c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0046198c ["INT_ADD", "register:40f0:8", ["const:46198c:8", "const:4:8"]]
+ 0046198c ["CALL", null, ["callee:00c5cb00:8"]]
- 0045f75c bytes a1e61f94
+ 0046198c bytes 5dec1f94
- 0045f764 ["COPY", "register:4048:8", ["const:2a1000:8"]]
+ 00461994 ["COPY", "register:4048:8", ["const:2a2000:8"]]
- 0045f764 bytes 09f2ffd0
+ 00461994 bytes 09f2ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc17f98d25e4a329e8afc955906cdd7f"></a>

### [`0045f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f99c.md) → [`00461bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461bcc.md) FUN_00461bcc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461bd8",
      "incomplete_value": false,
      "site": "00461be4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f9a8",
      "incomplete_value": false,
      "site": "0045f9b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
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
      "00461be4",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461be4",
      "DATA",
      [
        "storage",
        "00c68be8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f99c.md#insn-0045f9a4) · [`0045f9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f99c.md#insn-0045f9a8)
- 新版 [`00461bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461bcc.md#insn-00461bd4) · [`00461bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461bcc.md#insn-00461bd8)

~~~diff
- 0045f9a4 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 00461bd4 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045f9a4 bytes 2a4000d0
+ 00461bd4 bytes 2a4000f0
- 0045f9a8 ["COPY", "tmp:0:8", ["const:2c8:8"]]
- 0045f9a8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045f9a8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045f9a8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00461bd8 ["COPY", "tmp:0:8", ["const:be8:8"]]
+ 00461bd8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00461bd8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00461bd8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045f9a8 bytes 4a210b91
+ 00461bd8 bytes 4aa12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68f653095cf4972adcb2083ef31f71f5"></a>

### [`0045f9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f9e0.md) → [`00461c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c10.md) FUN_00461c10

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461c28",
      "incomplete_value": false,
      "site": "00461c34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045f9f8",
      "incomplete_value": false,
      "site": "0045fa04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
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
      "00461c34",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461c34",
      "DATA",
      [
        "storage",
        "00c68be8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045f9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f9e0.md#insn-0045f9f4) · [`0045f9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f9e0.md#insn-0045f9f8) · [`0045fa28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045f9e0.md#insn-0045fa28)
- 新版 [`00461c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c10.md#insn-00461c24) · [`00461c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c10.md#insn-00461c28) · [`00461c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c10.md#insn-00461c58)

~~~diff
- 0045f9f4 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00461c24 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045f9f4 bytes 284000d0
+ 00461c24 bytes 284000f0
- 0045f9f8 ["COPY", "tmp:0:8", ["const:2c8:8"]]
- 0045f9f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045f9f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045f9f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00461c28 ["COPY", "tmp:0:8", ["const:be8:8"]]
+ 00461c28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00461c28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00461c28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045f9f8 bytes 08210b91
+ 00461c28 bytes 08a12f91
- 0045fa28 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045fa28 ["INT_ADD", "register:40f0:8", ["const:45fa28:8", "const:4:8"]]
- 0045fa28 ["CALLIND", null, ["register:0:8"]]
+ 00461c58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00461c58 ["INT_ADD", "register:40f0:8", ["const:461c58:8", "const:4:8"]]
+ 00461c58 ["CALLIND", null, ["register:0:8"]]
- 0045fa28 bytes 00013fd6
+ 00461c58 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7326f4121106f0bb820c90ff4a0cce6b"></a>

### [`0045fa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md) → [`00461c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c6c.md) FUN_00461c6c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461c98",
      "incomplete_value": false,
      "site": "00461c98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fa68",
      "incomplete_value": false,
      "site": "0045fa68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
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
      "00461c98",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461c98",
      "DATA",
      [
        "storage",
        "00c68be8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md#insn-0045fa50) · [`0045fa5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md#insn-0045fa5c) · [`0045fa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fa3c.md#insn-0045fa60)
- 新版 [`00461c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c6c.md#insn-00461c80) · [`00461c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c6c.md#insn-00461c8c) · [`00461c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461c6c.md#insn-00461c90)

~~~diff
- 0045fa50 ["INT_ADD", "register:40f0:8", ["const:45fa50:8", "const:4:8"]]
- 0045fa50 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00461c80 ["INT_ADD", "register:40f0:8", ["const:461c80:8", "const:4:8"]]
+ 00461c80 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045fa50 bytes dce51f94
+ 00461c80 bytes 98eb1f94
- 0045fa5c ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00461c8c ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045fa5c bytes 284000d0
+ 00461c8c bytes 284000f0
- 0045fa60 ["COPY", "tmp:0:8", ["const:2c8:8"]]
- 0045fa60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045fa60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045fa60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00461c90 ["COPY", "tmp:0:8", ["const:be8:8"]]
+ 00461c90 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00461c90 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00461c90 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045fa60 bytes 08210b91
+ 00461c90 bytes 08a12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3bdd2c19c963e02851ba35c19da39ee"></a>

### [`0045fac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fac4.md) → [`00461cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461cf4.md) FUN_00461cf4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461d10",
      "incomplete_value": false,
      "site": "00461d10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:be8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fae0",
      "incomplete_value": false,
      "site": "0045fae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:2c8:8"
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
      "00461d10",
      "DATA",
      [
        "storage",
        "00c652c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461d10",
      "DATA",
      [
        "storage",
        "00c68be8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fac4.md#insn-0045fad8) · [`0045fadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fac4.md#insn-0045fadc) · [`0045fb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fac4.md#insn-0045fb00)
- 新版 [`00461d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461cf4.md#insn-00461d08) · [`00461d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461cf4.md#insn-00461d0c) · [`00461d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461cf4.md#insn-00461d30)

~~~diff
- 0045fad8 ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00461d08 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045fad8 bytes 294000d0
+ 00461d08 bytes 294000f0
- 0045fadc ["COPY", "tmp:0:8", ["const:2c8:8"]]
- 0045fadc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045fadc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045fadc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00461d0c ["COPY", "tmp:0:8", ["const:be8:8"]]
+ 00461d0c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00461d0c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00461d0c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045fadc bytes 29210b91
+ 00461d0c bytes 29a12f91
- 0045fb00 ["COPY", "register:0:8", ["register:4048:8"]]
- 0045fb00 ["INT_ADD", "register:40f0:8", ["const:45fb00:8", "const:4:8"]]
- 0045fb00 ["CALLIND", null, ["register:0:8"]]
+ 00461d30 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00461d30 ["INT_ADD", "register:40f0:8", ["const:461d30:8", "const:4:8"]]
+ 00461d30 ["CALLIND", null, ["register:0:8"]]
- 0045fb00 bytes 20013fd6
+ 00461d30 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed1fa77f11c36fbede2e3478d6a6320d"></a>

### [`0045fc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md) → [`00461ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461ea0.md) FUN_00461ea0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461eb4",
      "incomplete_value": false,
      "site": "00461eb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fc84",
      "incomplete_value": false,
      "site": "0045fc88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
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
      "00461eb8",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461eb8",
      "DATA",
      [
        "storage",
        "00c68c68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md#insn-0045fc80) · [`0045fc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md#insn-0045fc84) · [`0045fc98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fc70.md#insn-0045fc98)
- 新版 [`00461eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461ea0.md#insn-00461eb0) · [`00461eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461ea0.md#insn-00461eb4) · [`00461ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461ea0.md#insn-00461ec8)

~~~diff
- 0045fc80 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00461eb0 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045fc80 bytes 284000d0
+ 00461eb0 bytes 284000f0
- 0045fc84 ["COPY", "tmp:0:8", ["const:348:8"]]
- 0045fc84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045fc84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045fc84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00461eb4 ["COPY", "tmp:0:8", ["const:c68:8"]]
+ 00461eb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00461eb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00461eb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045fc84 bytes 08210d91
+ 00461eb4 bytes 08a13191
- 0045fc98 ["INT_ADD", "register:40f0:8", ["const:45fc98:8", "const:4:8"]]
- 0045fc98 ["CALL", null, ["callee:00c58950:8"]]
+ 00461ec8 ["INT_ADD", "register:40f0:8", ["const:461ec8:8", "const:4:8"]]
+ 00461ec8 ["CALL", null, ["callee:00c58950:8"]]
- 0045fc98 bytes e2d41f94
+ 00461ec8 bytes a2da1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc7789e8ce62ed20b963c55f83559dbd"></a>

### [`0045fccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md) → [`00461efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461efc.md) FUN_00461efc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461f14",
      "incomplete_value": false,
      "site": "00461f18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fce4",
      "incomplete_value": false,
      "site": "0045fce8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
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
      "00461f18",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461f18",
      "DATA",
      [
        "storage",
        "00c68c68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md#insn-0045fce0) · [`0045fce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md#insn-0045fce4) · [`0045fcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fccc.md#insn-0045fcf8)
- 新版 [`00461f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461efc.md#insn-00461f10) · [`00461f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461efc.md#insn-00461f14) · [`00461f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461efc.md#insn-00461f28)

~~~diff
- 0045fce0 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00461f10 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045fce0 bytes 284000d0
+ 00461f10 bytes 284000f0
- 0045fce4 ["COPY", "tmp:0:8", ["const:348:8"]]
- 0045fce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045fce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045fce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00461f14 ["COPY", "tmp:0:8", ["const:c68:8"]]
+ 00461f14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00461f14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00461f14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045fce4 bytes 08210d91
+ 00461f14 bytes 08a13191
- 0045fcf8 ["INT_ADD", "register:40f0:8", ["const:45fcf8:8", "const:4:8"]]
- 0045fcf8 ["CALL", null, ["callee:00c58950:8"]]
+ 00461f28 ["INT_ADD", "register:40f0:8", ["const:461f28:8", "const:4:8"]]
+ 00461f28 ["CALL", null, ["callee:00c58950:8"]]
- 0045fcf8 bytes cad41f94
+ 00461f28 bytes 8ada1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29cbc0e18d03cc5d8e99cc44181daa8d"></a>

### [`0045fd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md) → [`00461f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461f58.md) FUN_00461f58

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461f7c",
      "incomplete_value": false,
      "site": "00461f7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fd4c",
      "incomplete_value": false,
      "site": "0045fd4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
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
      "00461f7c",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461f7c",
      "DATA",
      [
        "storage",
        "00c68c68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md#insn-0045fd3c) · [`0045fd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md#insn-0045fd44) · [`0045fd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd28.md#insn-0045fd48)
- 新版 [`00461f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461f58.md#insn-00461f6c) · [`00461f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461f58.md#insn-00461f74) · [`00461f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461f58.md#insn-00461f78)

~~~diff
- 0045fd3c ["INT_ADD", "register:40f0:8", ["const:45fd3c:8", "const:4:8"]]
- 0045fd3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00461f6c ["INT_ADD", "register:40f0:8", ["const:461f6c:8", "const:4:8"]]
+ 00461f6c ["CALL", null, ["callee:00c5cae0:8"]]
- 0045fd3c bytes 21e51f94
+ 00461f6c bytes ddea1f94
- 0045fd44 ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00461f74 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045fd44 bytes 294000d0
+ 00461f74 bytes 294000f0
- 0045fd48 ["COPY", "tmp:0:8", ["const:348:8"]]
- 0045fd48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00461f78 ["COPY", "tmp:0:8", ["const:c68:8"]]
+ 00461f78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00461f78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00461f78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045fd48 bytes 29210d91
+ 00461f78 bytes 29a13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2840b4d27145aff90588fd5271f8790"></a>

### [`0045fd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd78.md) → [`00461fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461fa8.md) FUN_00461fa8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00461fb4",
      "incomplete_value": false,
      "site": "00461fb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045fd84",
      "incomplete_value": false,
      "site": "0045fd84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:348:8"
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
      "00461fb4",
      "DATA",
      [
        "storage",
        "00c65348",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00461fb4",
      "DATA",
      [
        "storage",
        "00c68c68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045fd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd78.md#insn-0045fd7c) · [`0045fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd78.md#insn-0045fd80) · [`0045fda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045fd78.md#insn-0045fda0)
- 新版 [`00461fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461fa8.md#insn-00461fac) · [`00461fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461fa8.md#insn-00461fb0) · [`00461fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00461/00461fa8.md#insn-00461fd0)

~~~diff
- 0045fd7c ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00461fac ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0045fd7c bytes 294000d0
+ 00461fac bytes 294000f0
- 0045fd80 ["COPY", "tmp:0:8", ["const:348:8"]]
- 0045fd80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0045fd80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00461fb0 ["COPY", "tmp:0:8", ["const:c68:8"]]
+ 00461fb0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00461fb0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00461fb0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0045fd80 bytes 29210d91
+ 00461fb0 bytes 29a13191
- 0045fda0 ["INT_ADD", "register:40f0:8", ["const:45fda0:8", "const:4:8"]]
- 0045fda0 ["CALL", null, ["callee:00c58920:8"]]
+ 00461fd0 ["INT_ADD", "register:40f0:8", ["const:461fd0:8", "const:4:8"]]
+ 00461fd0 ["CALL", null, ["callee:00c58920:8"]]
- 0045fda0 bytes 94d41f94
+ 00461fd0 bytes 54da1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdc949267709eb8e0aba80e79c1ae403"></a>

### [`0045ff0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff0c.md) → [`0046213c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/0046213c.md) FUN_0046213c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462148",
      "incomplete_value": false,
      "site": "00462154",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ff18",
      "incomplete_value": false,
      "site": "0045ff24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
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
      "00462154",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462154",
      "DATA",
      [
        "storage",
        "00c68ce8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ff14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff0c.md#insn-0045ff14) · [`0045ff18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff0c.md#insn-0045ff18)
- 新版 [`00462144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/0046213c.md#insn-00462144) · [`00462148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/0046213c.md#insn-00462148)

~~~diff
- 0045ff14 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 00462144 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 0045ff14 bytes 2a4000d0
+ 00462144 bytes 2a4000d0
- 0045ff18 ["COPY", "tmp:0:8", ["const:3c8:8"]]
- 0045ff18 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0045ff18 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0045ff18 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00462148 ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 00462148 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00462148 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00462148 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0045ff18 bytes 4a210f91
+ 00462148 bytes 4aa13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-baf88bb87891a706ae95c5963f466265"></a>

### [`0045ff50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff50.md) → [`00462180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462180.md) FUN_00462180

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462198",
      "incomplete_value": false,
      "site": "004621a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ff68",
      "incomplete_value": false,
      "site": "0045ff74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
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
      "004621a4",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004621a4",
      "DATA",
      [
        "storage",
        "00c68ce8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ff64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff50.md#insn-0045ff64) · [`0045ff68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff50.md#insn-0045ff68) · [`0045ff98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ff50.md#insn-0045ff98)
- 新版 [`00462194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462180.md#insn-00462194) · [`00462198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462180.md#insn-00462198) · [`004621c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462180.md#insn-004621c8)

~~~diff
- 0045ff64 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00462194 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045ff64 bytes 284000d0
+ 00462194 bytes 284000d0
- 0045ff68 ["COPY", "tmp:0:8", ["const:3c8:8"]]
- 0045ff68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ff68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ff68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462198 ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 00462198 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462198 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462198 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ff68 bytes 08210f91
+ 00462198 bytes 08a13391
- 0045ff98 ["COPY", "register:0:8", ["register:4040:8"]]
- 0045ff98 ["INT_ADD", "register:40f0:8", ["const:45ff98:8", "const:4:8"]]
- 0045ff98 ["CALLIND", null, ["register:0:8"]]
+ 004621c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004621c8 ["INT_ADD", "register:40f0:8", ["const:4621c8:8", "const:4:8"]]
+ 004621c8 ["CALLIND", null, ["register:0:8"]]
- 0045ff98 bytes 00013fd6
+ 004621c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2096315cd889b4d8068b98649651b6a"></a>

### [`0045ffac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md) → [`004621dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004621dc.md) FUN_004621dc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462208",
      "incomplete_value": false,
      "site": "00462208",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0045ffd8",
      "incomplete_value": false,
      "site": "0045ffd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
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
      "00462208",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462208",
      "DATA",
      [
        "storage",
        "00c68ce8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0045ffc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md#insn-0045ffc0) · [`0045ffcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md#insn-0045ffcc) · [`0045ffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045f/0045ffac.md#insn-0045ffd0)
- 新版 [`004621f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004621dc.md#insn-004621f0) · [`004621fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004621dc.md#insn-004621fc) · [`00462200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004621dc.md#insn-00462200)

~~~diff
- 0045ffc0 ["INT_ADD", "register:40f0:8", ["const:45ffc0:8", "const:4:8"]]
- 0045ffc0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004621f0 ["INT_ADD", "register:40f0:8", ["const:4621f0:8", "const:4:8"]]
+ 004621f0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0045ffc0 bytes 80e41f94
+ 004621f0 bytes 3cea1f94
- 0045ffcc ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 004621fc ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0045ffcc bytes 284000d0
+ 004621fc bytes 284000d0
- 0045ffd0 ["COPY", "tmp:0:8", ["const:3c8:8"]]
- 0045ffd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0045ffd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0045ffd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462200 ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 00462200 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462200 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462200 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0045ffd0 bytes 08210f91
+ 00462200 bytes 08a13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-165c344befdbd18f4d7179da69011242"></a>

### [`00460034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460034.md) → [`00462264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462264.md) FUN_00462264

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462280",
      "incomplete_value": false,
      "site": "00462280",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460050",
      "incomplete_value": false,
      "site": "00460050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:3c8:8"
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
      "00462280",
      "DATA",
      [
        "storage",
        "00c653c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462280",
      "DATA",
      [
        "storage",
        "00c68ce8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460034.md#insn-00460048) · [`0046004c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460034.md#insn-0046004c) · [`00460070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460034.md#insn-00460070)
- 新版 [`00462278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462264.md#insn-00462278) · [`0046227c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462264.md#insn-0046227c) · [`004622a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462264.md#insn-004622a0)

~~~diff
- 00460048 ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00462278 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 00460048 bytes 294000b0
+ 00462278 bytes 294000d0
- 0046004c ["COPY", "tmp:0:8", ["const:3c8:8"]]
- 0046004c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0046004c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0046004c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0046227c ["COPY", "tmp:0:8", ["const:ce8:8"]]
+ 0046227c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0046227c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0046227c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0046004c bytes 29210f91
+ 0046227c bytes 29a13391
- 00460070 ["COPY", "register:0:8", ["register:4048:8"]]
- 00460070 ["INT_ADD", "register:40f0:8", ["const:460070:8", "const:4:8"]]
- 00460070 ["CALLIND", null, ["register:0:8"]]
+ 004622a0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004622a0 ["INT_ADD", "register:40f0:8", ["const:4622a0:8", "const:4:8"]]
+ 004622a0 ["CALLIND", null, ["register:0:8"]]
- 00460070 bytes 20013fd6
+ 004622a0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52957dfac9d90951c3e601c1522537e6"></a>

### [`00460178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460178.md) → [`004623a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004623a8.md) FUN_004623a8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004623b4",
      "incomplete_value": false,
      "site": "004623c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460184",
      "incomplete_value": false,
      "site": "00460190",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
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
      "004623c0",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004623c0",
      "DATA",
      [
        "storage",
        "00c68d68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460178.md#insn-00460180) · [`00460184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460178.md#insn-00460184)
- 新版 [`004623b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004623a8.md#insn-004623b0) · [`004623b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004623a8.md#insn-004623b4)

~~~diff
- 00460180 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 004623b0 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 00460180 bytes 2a4000b0
+ 004623b0 bytes 2a4000d0
- 00460184 ["COPY", "tmp:0:8", ["const:448:8"]]
- 00460184 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00460184 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00460184 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004623b4 ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 004623b4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004623b4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004623b4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00460184 bytes 4a211191
+ 004623b4 bytes 4aa13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d47d2bea90f06c35fcb71e4bc526f76c"></a>

### [`004601bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004601bc.md) → [`004623ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004623ec.md) FUN_004623ec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462404",
      "incomplete_value": false,
      "site": "00462410",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004601d4",
      "incomplete_value": false,
      "site": "004601e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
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
      "00462410",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462410",
      "DATA",
      [
        "storage",
        "00c68d68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004601d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004601bc.md#insn-004601d0) · [`004601d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004601bc.md#insn-004601d4) · [`00460204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004601bc.md#insn-00460204)
- 新版 [`00462400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004623ec.md#insn-00462400) · [`00462404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004623ec.md#insn-00462404) · [`00462434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004623ec.md#insn-00462434)

~~~diff
- 004601d0 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00462400 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 004601d0 bytes 284000b0
+ 00462400 bytes 284000d0
- 004601d4 ["COPY", "tmp:0:8", ["const:448:8"]]
- 004601d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004601d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004601d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462404 ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 00462404 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462404 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462404 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004601d4 bytes 08211191
+ 00462404 bytes 08a13591
- 00460204 ["COPY", "register:0:8", ["register:4040:8"]]
- 00460204 ["INT_ADD", "register:40f0:8", ["const:460204:8", "const:4:8"]]
- 00460204 ["CALLIND", null, ["register:0:8"]]
+ 00462434 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462434 ["INT_ADD", "register:40f0:8", ["const:462434:8", "const:4:8"]]
+ 00462434 ["CALLIND", null, ["register:0:8"]]
- 00460204 bytes 00013fd6
+ 00462434 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abee594d6302a3b0f5b65dc6c6a36245"></a>

### [`00460218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md) → [`00462448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462448.md) FUN_00462448

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462474",
      "incomplete_value": false,
      "site": "00462474",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460244",
      "incomplete_value": false,
      "site": "00460244",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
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
      "00462474",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462474",
      "DATA",
      [
        "storage",
        "00c68d68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md#insn-0046022c) · [`00460238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md#insn-00460238) · [`0046023c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460218.md#insn-0046023c)
- 新版 [`0046245c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462448.md#insn-0046245c) · [`00462468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462448.md#insn-00462468) · [`0046246c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462448.md#insn-0046246c)

~~~diff
- 0046022c ["INT_ADD", "register:40f0:8", ["const:46022c:8", "const:4:8"]]
- 0046022c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0046245c ["INT_ADD", "register:40f0:8", ["const:46245c:8", "const:4:8"]]
+ 0046245c ["CALL", null, ["callee:00c5cae0:8"]]
- 0046022c bytes e5e31f94
+ 0046245c bytes a1e91f94
- 00460238 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00462468 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00460238 bytes 284000b0
+ 00462468 bytes 284000d0
- 0046023c ["COPY", "tmp:0:8", ["const:448:8"]]
- 0046023c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0046023c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0046023c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0046246c ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 0046246c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0046246c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0046246c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0046023c bytes 08211191
+ 0046246c bytes 08a13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9775da11e41ae77e5514fd245ebbdae6"></a>

### [`004602a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004602a0.md) → [`004624d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004624d0.md) FUN_004624d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004624ec",
      "incomplete_value": false,
      "site": "004624ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004602bc",
      "incomplete_value": false,
      "site": "004602bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:448:8"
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
      "004624ec",
      "DATA",
      [
        "storage",
        "00c65448",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004624ec",
      "DATA",
      [
        "storage",
        "00c68d68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004602b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004602a0.md#insn-004602b4) · [`004602b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004602a0.md#insn-004602b8) · [`004602dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004602a0.md#insn-004602dc)
- 新版 [`004624e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004624d0.md#insn-004624e4) · [`004624e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004624d0.md#insn-004624e8) · [`0046250c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004624d0.md#insn-0046250c)

~~~diff
- 004602b4 ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 004624e4 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 004602b4 bytes 294000b0
+ 004624e4 bytes 294000d0
- 004602b8 ["COPY", "tmp:0:8", ["const:448:8"]]
- 004602b8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004602b8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004602b8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004624e8 ["COPY", "tmp:0:8", ["const:d68:8"]]
+ 004624e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004624e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004624e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004602b8 bytes 29211191
+ 004624e8 bytes 29a13591
- 004602dc ["COPY", "register:0:8", ["register:4048:8"]]
- 004602dc ["INT_ADD", "register:40f0:8", ["const:4602dc:8", "const:4:8"]]
- 004602dc ["CALLIND", null, ["register:0:8"]]
+ 0046250c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0046250c ["INT_ADD", "register:40f0:8", ["const:46250c:8", "const:4:8"]]
+ 0046250c ["CALLIND", null, ["register:0:8"]]
- 004602dc bytes 20013fd6
+ 0046250c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67f71c1bd2e4c2175e0796b6a010bbf3"></a>

### [`00460440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460440.md) → [`00462670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462670.md) FUN_00462670

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.78% / 新版 77.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462684",
      "incomplete_value": false,
      "site": "00462688",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460454",
      "incomplete_value": false,
      "site": "00460458",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4c8:8"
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
      "00462688",
      "DATA",
      [
        "storage",
        "00c654c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462688",
      "DATA",
      [
        "storage",
        "00c68de8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046044c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460440.md#insn-0046044c) · [`00460450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460440.md#insn-00460450) · [`00460454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460440.md#insn-00460454)
- 新版 [`0046267c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462670.md#insn-0046267c) · [`00462680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462670.md#insn-00462680) · [`00462684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462670.md#insn-00462684)

~~~diff
- 0046044c ["INT_ADD", "register:40f0:8", ["const:46044c:8", "const:4:8"]]
- 0046044c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0046267c ["INT_ADD", "register:40f0:8", ["const:46267c:8", "const:4:8"]]
+ 0046267c ["CALL", null, ["callee:00c5cae0:8"]]
- 0046044c bytes 5de31f94
+ 0046267c bytes 19e91f94
- 00460450 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00462680 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00460450 bytes 284000b0
+ 00462680 bytes 284000d0
- 00460454 ["COPY", "tmp:0:8", ["const:4c8:8"]]
- 00460454 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460454 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460454 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462684 ["COPY", "tmp:0:8", ["const:de8:8"]]
+ 00462684 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462684 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462684 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460454 bytes 08211391
+ 00462684 bytes 08a13791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dd30c6063172daf902379181fbac04e"></a>

### [`00460464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460464.md) → [`00462694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462694.md) FUN_00462694

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462698",
      "incomplete_value": false,
      "site": "0046269c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460468",
      "incomplete_value": false,
      "site": "0046046c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:4c8:8"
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
      "0046269c",
      "DATA",
      [
        "storage",
        "00c654c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046269c",
      "DATA",
      [
        "storage",
        "00c68de8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460464.md#insn-00460464) · [`00460468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460464.md#insn-00460468)
- 新版 [`00462694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462694.md#insn-00462694) · [`00462698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462694.md#insn-00462698)

~~~diff
- 00460464 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00462694 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00460464 bytes 284000b0
+ 00462694 bytes 284000d0
- 00460468 ["COPY", "tmp:0:8", ["const:4c8:8"]]
- 00460468 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460468 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460468 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462698 ["COPY", "tmp:0:8", ["const:de8:8"]]
+ 00462698 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462698 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462698 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460468 bytes 08211391
+ 00462698 bytes 08a13791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29bd54103449e3b07767f60c1b6f8eb9"></a>

### [`0046047c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md) → [`004626ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004626ac.md) FUN_004626ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00597080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597080.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005992b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005992b0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.77% / 新版 91.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 3件, `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004627d8",
      "incomplete_value": true,
      "site": "004627d8",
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
                "const:2b6000:8"
              ],
              [
                "leaf",
                "const:c5f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004605a8",
      "incomplete_value": true,
      "site": "004605a8",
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
                "const:2b5000:8"
              ],
              [
                "leaf",
                "const:e7f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00462874",
      "incomplete_value": true,
      "site": "00462874",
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
              "LOAD",
              [
                "leaf",
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460644",
      "incomplete_value": true,
      "site": "00460644",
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
              "LOAD",
              [
                "leaf",
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00462864",
      "incomplete_value": true,
      "site": "00462874",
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
                "const:ca9000:8"
              ],
              [
                "leaf",
                "const:b18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460634",
      "incomplete_value": true,
      "site": "00460644",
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
                "const:ca5000:8"
              ],
              [
                "leaf",
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004627c8",
      "READ",
      [
        "storage",
        "002b5e7f",
        null,
        "string"
      ]
    ],
    [
      "00462810",
      "READ",
      [
        "storage",
        "00ca5de0",
        null,
        "undefined1"
      ]
    ],
    [
      "0046281c",
      "READ",
      [
        "storage",
        "00ca5dd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004627c8",
      "READ",
      [
        "storage",
        "002b6c5f",
        null,
        "string"
      ]
    ],
    [
      "00462810",
      "READ",
      [
        "storage",
        "00ca9b20",
        null,
        "undefined1"
      ]
    ],
    [
      "0046281c",
      "READ",
      [
        "storage",
        "00ca9b18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md#insn-00460644) · [`004606c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md#insn-004606c0) · [`0046076c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046047c.md#insn-0046076c)
- 新版 [`00462874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004626ac.md#insn-00462874) · [`004628f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004626ac.md#insn-004628f0) · [`0046299c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/004626ac.md#insn-0046299c)

~~~diff
- 00460644 ["COPY", "register:0:8", ["register:4040:8"]]
- 00460644 ["INT_ADD", "register:40f0:8", ["const:460644:8", "const:4:8"]]
- 00460644 ["CALLIND", null, ["register:0:8"]]
+ 00462874 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462874 ["INT_ADD", "register:40f0:8", ["const:462874:8", "const:4:8"]]
+ 00462874 ["CALLIND", null, ["register:0:8"]]
- 00460644 bytes 00013fd6
+ 00462874 bytes 00013fd6
- 004606c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004606c0 ["INT_ADD", "register:40f0:8", ["const:4606c0:8", "const:4:8"]]
- 004606c0 ["CALLIND", null, ["register:0:8"]]
+ 004628f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004628f0 ["INT_ADD", "register:40f0:8", ["const:4628f0:8", "const:4:8"]]
+ 004628f0 ["CALLIND", null, ["register:0:8"]]
- 004606c0 bytes 00013fd6
+ 004628f0 bytes 00013fd6
- 0046076c ["COPY", "register:0:8", ["register:4040:8"]]
- 0046076c ["INT_ADD", "register:40f0:8", ["const:46076c:8", "const:4:8"]]
- 0046076c ["CALLIND", null, ["register:0:8"]]
+ 0046299c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046299c ["INT_ADD", "register:40f0:8", ["const:46299c:8", "const:4:8"]]
+ 0046299c ["CALLIND", null, ["register:0:8"]]
- 0046076c bytes 00013fd6
+ 0046299c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eede243598026280357baa184b21826c"></a>

### [`004608dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004608dc.md) → [`00462b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462b0c.md) FUN_00462b0c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462b18",
      "incomplete_value": false,
      "site": "00462b24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004608e8",
      "incomplete_value": false,
      "site": "004608f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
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
      "00462b24",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462b24",
      "DATA",
      [
        "storage",
        "00c68e68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004608e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004608dc.md#insn-004608e4) · [`004608e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/004608dc.md#insn-004608e8)
- 新版 [`00462b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462b0c.md#insn-00462b14) · [`00462b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462b0c.md#insn-00462b18)

~~~diff
- 004608e4 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 00462b14 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 004608e4 bytes 2a4000b0
+ 00462b14 bytes 2a4000d0
- 004608e8 ["COPY", "tmp:0:8", ["const:548:8"]]
- 004608e8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004608e8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004608e8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00462b18 ["COPY", "tmp:0:8", ["const:e68:8"]]
+ 00462b18 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00462b18 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00462b18 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004608e8 bytes 4a211591
+ 00462b18 bytes 4aa13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd88e4856900cc0f389394e36b118fd0"></a>

### [`00460920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460920.md) → [`00462b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462b50.md) FUN_00462b50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462b68",
      "incomplete_value": false,
      "site": "00462b74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460938",
      "incomplete_value": false,
      "site": "00460944",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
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
      "00462b74",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462b74",
      "DATA",
      [
        "storage",
        "00c68e68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460920.md#insn-00460934) · [`00460938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460920.md#insn-00460938) · [`00460968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460920.md#insn-00460968)
- 新版 [`00462b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462b50.md#insn-00462b64) · [`00462b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462b50.md#insn-00462b68) · [`00462b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462b50.md#insn-00462b98)

~~~diff
- 00460934 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00462b64 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00460934 bytes 284000b0
+ 00462b64 bytes 284000d0
- 00460938 ["COPY", "tmp:0:8", ["const:548:8"]]
- 00460938 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00460938 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00460938 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462b68 ["COPY", "tmp:0:8", ["const:e68:8"]]
+ 00462b68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462b68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462b68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00460938 bytes 08211591
+ 00462b68 bytes 08a13991
- 00460968 ["COPY", "register:0:8", ["register:4040:8"]]
- 00460968 ["INT_ADD", "register:40f0:8", ["const:460968:8", "const:4:8"]]
- 00460968 ["CALLIND", null, ["register:0:8"]]
+ 00462b98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00462b98 ["INT_ADD", "register:40f0:8", ["const:462b98:8", "const:4:8"]]
+ 00462b98 ["CALLIND", null, ["register:0:8"]]
- 00460968 bytes 00013fd6
+ 00462b98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da81d9303475b92237306dc8fddb1359"></a>

### [`0046097c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md) → [`00462bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462bac.md) FUN_00462bac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462bd8",
      "incomplete_value": false,
      "site": "00462bd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004609a8",
      "incomplete_value": false,
      "site": "004609a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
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
      "00462bd8",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462bd8",
      "DATA",
      [
        "storage",
        "00c68e68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md#insn-00460990) · [`0046099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md#insn-0046099c) · [`004609a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/0046097c.md#insn-004609a0)
- 新版 [`00462bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462bac.md#insn-00462bc0) · [`00462bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462bac.md#insn-00462bcc) · [`00462bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462bac.md#insn-00462bd0)

~~~diff
- 00460990 ["INT_ADD", "register:40f0:8", ["const:460990:8", "const:4:8"]]
- 00460990 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00462bc0 ["INT_ADD", "register:40f0:8", ["const:462bc0:8", "const:4:8"]]
+ 00462bc0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00460990 bytes 0ce21f94
+ 00462bc0 bytes c8e71f94
- 0046099c ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00462bcc ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0046099c bytes 284000b0
+ 00462bcc bytes 284000d0
- 004609a0 ["COPY", "tmp:0:8", ["const:548:8"]]
- 004609a0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004609a0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004609a0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00462bd0 ["COPY", "tmp:0:8", ["const:e68:8"]]
+ 00462bd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00462bd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00462bd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004609a0 bytes 08211591
+ 00462bd0 bytes 08a13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5969d558f48451f7316cf0fadae80844"></a>

### [`00460a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460a04.md) → [`00462c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462c34.md) FUN_00462c34

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00462c50",
      "incomplete_value": false,
      "site": "00462c50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460a20",
      "incomplete_value": false,
      "site": "00460a20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:548:8"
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
      "00462c50",
      "DATA",
      [
        "storage",
        "00c65548",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00462c50",
      "DATA",
      [
        "storage",
        "00c68e68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460a04.md#insn-00460a18) · [`00460a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460a04.md#insn-00460a1c) · [`00460a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460a04.md#insn-00460a40)
- 新版 [`00462c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462c34.md#insn-00462c48) · [`00462c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462c34.md#insn-00462c4c) · [`00462c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462c34.md#insn-00462c70)

~~~diff
- 00460a18 ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00462c48 ["COPY", "register:4048:8", ["const:c68000:8"]]
- 00460a18 bytes 294000b0
+ 00462c48 bytes 294000d0
- 00460a1c ["COPY", "tmp:0:8", ["const:548:8"]]
- 00460a1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00460a1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00460a1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00462c4c ["COPY", "tmp:0:8", ["const:e68:8"]]
+ 00462c4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00462c4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00462c4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00460a1c bytes 29211591
+ 00462c4c bytes 29a13991
- 00460a40 ["COPY", "register:0:8", ["register:4048:8"]]
- 00460a40 ["INT_ADD", "register:40f0:8", ["const:460a40:8", "const:4:8"]]
- 00460a40 ["CALLIND", null, ["register:0:8"]]
+ 00462c70 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00462c70 ["INT_ADD", "register:40f0:8", ["const:462c70:8", "const:4:8"]]
+ 00462c70 ["CALLIND", null, ["register:0:8"]]
- 00460a40 bytes 20013fd6
+ 00462c70 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-705a22471022b403106414e1e691bd10"></a>

### [`00460b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md) → [`00462d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462d30.md) FUN_00462d30

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00461820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461820.md) [`00461a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461a40.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00463a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463a50.md) [`00463c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463c70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.41% / 新版 97.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00462eb8",
      "incomplete_value": true,
      "site": "00462ec4",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:665:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460c88",
      "incomplete_value": true,
      "site": "00460c94",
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
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:961:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 39,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00463024",
      "incomplete_value": true,
      "site": "00463034",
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
                "const:2b7000:8"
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
    "old": {
      "definition_site": "00460df4",
      "incomplete_value": true,
      "site": "00460e04",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:1a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 58,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00463038",
      "incomplete_value": true,
      "site": "00463038",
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
              "INT_ADD",
              [
                "leaf",
                "const:5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00460e08",
      "incomplete_value": true,
      "site": "00460e08",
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
              "INT_ADD",
              [
                "leaf",
                "const:5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 59,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00462eb8",
      "READ",
      [
        "storage",
        "002b2961",
        null,
        "string"
      ]
    ],
    [
      "00463024",
      "READ",
      [
        "storage",
        "002b71a8",
        null,
        "string"
      ]
    ],
    [
      "0046302c",
      "READ",
      [
        "storage",
        "002b71ad",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00462eb8",
      "READ",
      [
        "storage",
        "002b3665",
        null,
        "string"
      ]
    ],
    [
      "00463024",
      "READ",
      [
        "storage",
        "002b7f88",
        null,
        "string"
      ]
    ],
    [
      "0046302c",
      "READ",
      [
        "storage",
        "002b7f8d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00460b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md#insn-00460b68) · [`00460b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md#insn-00460b94) · [`00460bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00460/00460b00.md#insn-00460bc4)
- 新版 [`00462d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462d30.md#insn-00462d98) · [`00462dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462d30.md#insn-00462dc4) · [`00462df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00462/00462d30.md#insn-00462df4)

~~~diff
- 00460b68 ["INT_ADD", "register:40f0:8", ["const:460b68:8", "const:4:8"]]
- 00460b68 ["CALL", null, ["callee:0044362c:8"]]
+ 00462d98 ["INT_ADD", "register:40f0:8", ["const:462d98:8", "const:4:8"]]
+ 00462d98 ["CALL", null, ["callee:0044362c:8"]]
- 00460b68 bytes 2582ff97
+ 00462d98 bytes 2582ff97
- 00460b94 ["INT_ADD", "register:40f0:8", ["const:460b94:8", "const:4:8"]]
- 00460b94 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00462dc4 ["INT_ADD", "register:40f0:8", ["const:462dc4:8", "const:4:8"]]
+ 00462dc4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00460b94 bytes 93e11f94
+ 00462dc4 bytes 4fe71f94
- 00460bc4 ["INT_ADD", "register:40f0:8", ["const:460bc4:8", "const:4:8"]]
- 00460bc4 ["CALL", null, ["callee:0044362c:8"]]
+ 00462df4 ["INT_ADD", "register:40f0:8", ["const:462df4:8", "const:4:8"]]
+ 00462df4 ["CALL", null, ["callee:0044362c:8"]]
- 00460bc4 bytes 0e82ff97
+ 00462df4 bytes 0e82ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a87a0d9c48581a06b8fea87c57a7b14c"></a>

### [`004619d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md) → [`00463c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463c00.md) FUN_00463c00

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00461820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461820.md) [`00462138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462138.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`00463a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463a50.md) [`00464368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464368.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00463c0c",
      "incomplete_value": false,
      "site": "00463c10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004619dc",
      "incomplete_value": false,
      "site": "004619e0",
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
            "const:fc7:8"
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
      "00463c0c",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00463c0c",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004619e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md#insn-004619e0) · [`004619d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md#insn-004619d8) · [`004619dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/004619d0.md#insn-004619dc)
- 新版 [`00463c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463c00.md#insn-00463c10) · [`00463c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463c00.md#insn-00463c08) · [`00463c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463c00.md#insn-00463c0c)

~~~diff
- 004619e0 ["INT_ADD", "register:40f0:8", ["const:4619e0:8", "const:4:8"]]
- 004619e0 ["CALL", null, ["callee:0043dd18:8"]]
+ 00463c10 ["INT_ADD", "register:40f0:8", ["const:463c10:8", "const:4:8"]]
+ 00463c10 ["CALL", null, ["callee:0043dd18:8"]]
- 004619e0 bytes 4268ff97
+ 00463c10 bytes 4268ff97
- 004619d8 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00463c08 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 004619d8 bytes a0f2ffd0
+ 00463c08 bytes a0f2ffb0
- 004619dc ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 004619dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004619dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004619dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00463c0c ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00463c0c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00463c0c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00463c0c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004619dc bytes 001c3f91
+ 00463c0c bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f4e09b70c65e3ebc3c47524751c717d"></a>

### [`00461d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md) → [`00463fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463fb8.md) FUN_00463fb8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00461b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461b88.md) [`00461ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461ea8.md) [`009c057c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c0/009c057c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 3件 [`00463db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463db8.md) [`004640d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004640d8.md) [`009c36b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c3/009c36b4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00463fc4",
      "incomplete_value": false,
      "site": "00463fc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b8000:8"
          ],
          [
            "leaf",
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00461d94",
      "incomplete_value": false,
      "site": "00461d98",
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
            "const:fc7:8"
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
      "00463fc4",
      "PARAM",
      [
        "storage",
        "002b7fc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00463fc4",
      "PARAM",
      [
        "storage",
        "002b8d1c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00461d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md#insn-00461d98) · [`00461d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md#insn-00461d90) · [`00461d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461d88.md#insn-00461d94)
- 新版 [`00463fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463fb8.md#insn-00463fc8) · [`00463fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463fb8.md#insn-00463fc0) · [`00463fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463fb8.md#insn-00463fc4)

~~~diff
- 00461d98 ["INT_ADD", "register:40f0:8", ["const:461d98:8", "const:4:8"]]
- 00461d98 ["CALL", null, ["callee:0043dd18:8"]]
+ 00463fc8 ["INT_ADD", "register:40f0:8", ["const:463fc8:8", "const:4:8"]]
+ 00463fc8 ["CALL", null, ["callee:0043dd18:8"]]
- 00461d98 bytes 5467ff97
+ 00463fc8 bytes 5467ff97
- 00461d90 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00463fc0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00461d90 bytes a0f2ffd0
+ 00463fc0 bytes a0f2ffb0
- 00461d94 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00461d94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00461d94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00461d94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00463fc4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00463fc4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00463fc4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00463fc4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00461d94 bytes 001c3f91
+ 00463fc4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d905741d62ad26a950efb9e791a4643"></a>

### [`004623a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623a0.md) → [`004645d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004645d0.md) FUN_004645d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004645dc",
      "incomplete_value": false,
      "site": "004645e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004623ac",
      "incomplete_value": false,
      "site": "004623b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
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
      "004645e8",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004645e8",
      "DATA",
      [
        "storage",
        "00c68ee8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004623a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623a0.md#insn-004623a8) · [`004623ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623a0.md#insn-004623ac)
- 新版 [`004645d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004645d0.md#insn-004645d8) · [`004645dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004645d0.md#insn-004645dc)

~~~diff
- 004623a8 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 004645d8 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 004623a8 bytes 0a4000f0
+ 004645d8 bytes 2a400090
- 004623ac ["COPY", "tmp:0:8", ["const:5c8:8"]]
- 004623ac ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004623ac ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004623ac ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004645dc ["COPY", "tmp:0:8", ["const:ee8:8"]]
+ 004645dc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004645dc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004645dc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004623ac bytes 4a211791
+ 004645dc bytes 4aa13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-241b8fe452562a0f028e8f4f5491899a"></a>

### [`004623e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623e4.md) → [`00464614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464614.md) FUN_00464614

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0046462c",
      "incomplete_value": false,
      "site": "00464638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004623fc",
      "incomplete_value": false,
      "site": "00462408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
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
      "00464638",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464638",
      "DATA",
      [
        "storage",
        "00c68ee8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004623f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623e4.md#insn-004623f8) · [`004623fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623e4.md#insn-004623fc) · [`0046242c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004623e4.md#insn-0046242c)
- 新版 [`00464628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464614.md#insn-00464628) · [`0046462c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464614.md#insn-0046462c) · [`0046465c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464614.md#insn-0046465c)

~~~diff
- 004623f8 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00464628 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 004623f8 bytes 084000f0
+ 00464628 bytes 28400090
- 004623fc ["COPY", "tmp:0:8", ["const:5c8:8"]]
- 004623fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004623fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004623fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0046462c ["COPY", "tmp:0:8", ["const:ee8:8"]]
+ 0046462c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0046462c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0046462c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004623fc bytes 08211791
+ 0046462c bytes 08a13b91
- 0046242c ["COPY", "register:0:8", ["register:4040:8"]]
- 0046242c ["INT_ADD", "register:40f0:8", ["const:46242c:8", "const:4:8"]]
- 0046242c ["CALLIND", null, ["register:0:8"]]
+ 0046465c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0046465c ["INT_ADD", "register:40f0:8", ["const:46465c:8", "const:4:8"]]
+ 0046465c ["CALLIND", null, ["register:0:8"]]
- 0046242c bytes 00013fd6
+ 0046465c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7aa6d276aa0d2e4fe9c26c7aeef9b80"></a>

### [`00462440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md) → [`00464670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464670.md) FUN_00464670

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0046469c",
      "incomplete_value": false,
      "site": "0046469c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0046246c",
      "incomplete_value": false,
      "site": "0046246c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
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
      "0046469c",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046469c",
      "DATA",
      [
        "storage",
        "00c68ee8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md#insn-00462454) · [`00462460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md#insn-00462460) · [`00462464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462440.md#insn-00462464)
- 新版 [`00464684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464670.md#insn-00464684) · [`00464690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464670.md#insn-00464690) · [`00464694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464670.md#insn-00464694)

~~~diff
- 00462454 ["INT_ADD", "register:40f0:8", ["const:462454:8", "const:4:8"]]
- 00462454 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00464684 ["INT_ADD", "register:40f0:8", ["const:464684:8", "const:4:8"]]
+ 00464684 ["CALL", null, ["callee:00c5cae0:8"]]
- 00462454 bytes 5bdb1f94
+ 00464684 bytes 17e11f94
- 00462460 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00464690 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00462460 bytes 084000f0
+ 00464690 bytes 28400090
- 00462464 ["COPY", "tmp:0:8", ["const:5c8:8"]]
- 00462464 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462464 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462464 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00464694 ["COPY", "tmp:0:8", ["const:ee8:8"]]
+ 00464694 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00464694 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00464694 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462464 bytes 08211791
+ 00464694 bytes 08a13b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82247e204f693b85cb1e47fcd4f6f3d4"></a>

### [`004624c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004624c8.md) → [`004646f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004646f8.md) FUN_004646f8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464714",
      "incomplete_value": false,
      "site": "00464714",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:ee8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004624e4",
      "incomplete_value": false,
      "site": "004624e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:5c8:8"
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
      "00464714",
      "DATA",
      [
        "storage",
        "00c655c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464714",
      "DATA",
      [
        "storage",
        "00c68ee8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004624dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004624c8.md#insn-004624dc) · [`004624e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004624c8.md#insn-004624e0) · [`00462504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004624c8.md#insn-00462504)
- 新版 [`0046470c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004646f8.md#insn-0046470c) · [`00464710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004646f8.md#insn-00464710) · [`00464734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004646f8.md#insn-00464734)

~~~diff
- 004624dc ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 0046470c ["COPY", "register:4048:8", ["const:c68000:8"]]
- 004624dc bytes 094000f0
+ 0046470c bytes 29400090
- 004624e0 ["COPY", "tmp:0:8", ["const:5c8:8"]]
- 004624e0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004624e0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004624e0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00464710 ["COPY", "tmp:0:8", ["const:ee8:8"]]
+ 00464710 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00464710 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00464710 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004624e0 bytes 29211791
+ 00464710 bytes 29a13b91
- 00462504 ["COPY", "register:0:8", ["register:4048:8"]]
- 00462504 ["INT_ADD", "register:40f0:8", ["const:462504:8", "const:4:8"]]
- 00462504 ["CALLIND", null, ["register:0:8"]]
+ 00464734 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00464734 ["INT_ADD", "register:40f0:8", ["const:464734:8", "const:4:8"]]
+ 00464734 ["CALLIND", null, ["register:0:8"]]
- 00462504 bytes 20013fd6
+ 00464734 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67d980b6d7db591826a7220ea9b290a1"></a>

### [`00462730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462730.md) → [`00464960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464960.md) FUN_00464960

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0046496c",
      "incomplete_value": false,
      "site": "00464978",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0046273c",
      "incomplete_value": false,
      "site": "00462748",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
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
      "00464978",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464978",
      "DATA",
      [
        "storage",
        "00c68f68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462730.md#insn-00462738) · [`0046273c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462730.md#insn-0046273c)
- 新版 [`00464968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464960.md#insn-00464968) · [`0046496c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464960.md#insn-0046496c)

~~~diff
- 00462738 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 00464968 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 00462738 bytes 0a4000f0
+ 00464968 bytes 2a400090
- 0046273c ["COPY", "tmp:0:8", ["const:648:8"]]
- 0046273c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0046273c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0046273c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0046496c ["COPY", "tmp:0:8", ["const:f68:8"]]
+ 0046496c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0046496c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0046496c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0046273c bytes 4a211991
+ 0046496c bytes 4aa13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dc21b9c2a0544a96b590ea9cc6003f3"></a>

### [`00462774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462774.md) → [`004649a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004649a4.md) FUN_004649a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004649bc",
      "incomplete_value": false,
      "site": "004649c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0046278c",
      "incomplete_value": false,
      "site": "00462798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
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
      "004649c8",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004649c8",
      "DATA",
      [
        "storage",
        "00c68f68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462774.md#insn-00462788) · [`0046278c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462774.md#insn-0046278c) · [`004627bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462774.md#insn-004627bc)
- 新版 [`004649b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004649a4.md#insn-004649b8) · [`004649bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004649a4.md#insn-004649bc) · [`004649ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/004649a4.md#insn-004649ec)

~~~diff
- 00462788 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 004649b8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00462788 bytes 084000f0
+ 004649b8 bytes 28400090
- 0046278c ["COPY", "tmp:0:8", ["const:648:8"]]
- 0046278c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0046278c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0046278c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004649bc ["COPY", "tmp:0:8", ["const:f68:8"]]
+ 004649bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004649bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004649bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0046278c bytes 08211991
+ 004649bc bytes 08a13d91
- 004627bc ["COPY", "register:0:8", ["register:4040:8"]]
- 004627bc ["INT_ADD", "register:40f0:8", ["const:4627bc:8", "const:4:8"]]
- 004627bc ["CALLIND", null, ["register:0:8"]]
+ 004649ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 004649ec ["INT_ADD", "register:40f0:8", ["const:4649ec:8", "const:4:8"]]
+ 004649ec ["CALLIND", null, ["register:0:8"]]
- 004627bc bytes 00013fd6
+ 004649ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e969a82b295179c0cd6f9652c8b14c9"></a>

### [`004627d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md) → [`00464a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a00.md) FUN_00464a00

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464a2c",
      "incomplete_value": false,
      "site": "00464a2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004627fc",
      "incomplete_value": false,
      "site": "004627fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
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
      "00464a2c",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464a2c",
      "DATA",
      [
        "storage",
        "00c68f68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004627e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md#insn-004627e4) · [`004627f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md#insn-004627f0) · [`004627f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004627d0.md#insn-004627f4)
- 新版 [`00464a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a00.md#insn-00464a14) · [`00464a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a00.md#insn-00464a20) · [`00464a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a00.md#insn-00464a24)

~~~diff
- 004627e4 ["INT_ADD", "register:40f0:8", ["const:4627e4:8", "const:4:8"]]
- 004627e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00464a14 ["INT_ADD", "register:40f0:8", ["const:464a14:8", "const:4:8"]]
+ 00464a14 ["CALL", null, ["callee:00c5cae0:8"]]
- 004627e4 bytes 77da1f94
+ 00464a14 bytes 33e01f94
- 004627f0 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00464a20 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 004627f0 bytes 084000f0
+ 00464a20 bytes 28400090
- 004627f4 ["COPY", "tmp:0:8", ["const:648:8"]]
- 004627f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004627f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004627f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00464a24 ["COPY", "tmp:0:8", ["const:f68:8"]]
+ 00464a24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00464a24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00464a24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004627f4 bytes 08211991
+ 00464a24 bytes 08a13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a762c25251ffb3b89e36b77378895c12"></a>

### [`00462858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462858.md) → [`00464a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a88.md) FUN_00464a88

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464aa4",
      "incomplete_value": false,
      "site": "00464aa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462874",
      "incomplete_value": false,
      "site": "00462874",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:648:8"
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
      "00464aa4",
      "DATA",
      [
        "storage",
        "00c65648",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464aa4",
      "DATA",
      [
        "storage",
        "00c68f68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046286c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462858.md#insn-0046286c) · [`00462870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462858.md#insn-00462870) · [`00462894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462858.md#insn-00462894)
- 新版 [`00464a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a88.md#insn-00464a9c) · [`00464aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a88.md#insn-00464aa0) · [`00464ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464a88.md#insn-00464ac4)

~~~diff
- 0046286c ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00464a9c ["COPY", "register:4048:8", ["const:c68000:8"]]
- 0046286c bytes 094000f0
+ 00464a9c bytes 29400090
- 00462870 ["COPY", "tmp:0:8", ["const:648:8"]]
- 00462870 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00462870 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00462870 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00464aa0 ["COPY", "tmp:0:8", ["const:f68:8"]]
+ 00464aa0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00464aa0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00464aa0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00462870 bytes 29211991
+ 00464aa0 bytes 29a13d91
- 00462894 ["COPY", "register:0:8", ["register:4048:8"]]
- 00462894 ["INT_ADD", "register:40f0:8", ["const:462894:8", "const:4:8"]]
- 00462894 ["CALLIND", null, ["register:0:8"]]
+ 00464ac4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00464ac4 ["INT_ADD", "register:40f0:8", ["const:464ac4:8", "const:4:8"]]
+ 00464ac4 ["CALLIND", null, ["register:0:8"]]
- 00462894 bytes 20013fd6
+ 00464ac4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acd5ccb1fd9de2c01990a3d1bd756497"></a>

### [`004629f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004629f0.md) → [`00464c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464c20.md) FUN_00464c20

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 1件 [`006e6fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e6/006e6fbc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464c2c",
      "incomplete_value": false,
      "site": "00464c38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004629fc",
      "incomplete_value": false,
      "site": "00462a08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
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
      "00464c38",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464c38",
      "DATA",
      [
        "storage",
        "00c68fe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004629f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004629f0.md#insn-004629f8) · [`004629fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/004629f0.md#insn-004629fc)
- 新版 [`00464c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464c20.md#insn-00464c28) · [`00464c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464c20.md#insn-00464c2c)

~~~diff
- 004629f8 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 00464c28 ["COPY", "register:4050:8", ["const:c68000:8"]]
- 004629f8 bytes 0a4000f0
+ 00464c28 bytes 2a400090
- 004629fc ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 004629fc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004629fc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004629fc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00464c2c ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 00464c2c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00464c2c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00464c2c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004629fc bytes 4a211b91
+ 00464c2c bytes 4aa13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f00a8bddef8987d341665ddcdaed162c"></a>

### [`00462a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a34.md) → [`00464c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464c64.md) FUN_00464c64

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464c7c",
      "incomplete_value": false,
      "site": "00464c88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462a4c",
      "incomplete_value": false,
      "site": "00462a58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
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
      "00464c88",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464c88",
      "DATA",
      [
        "storage",
        "00c68fe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a34.md#insn-00462a48) · [`00462a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a34.md#insn-00462a4c) · [`00462a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a34.md#insn-00462a7c)
- 新版 [`00464c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464c64.md#insn-00464c78) · [`00464c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464c64.md#insn-00464c7c) · [`00464cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464c64.md#insn-00464cac)

~~~diff
- 00462a48 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00464c78 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00462a48 bytes 084000f0
+ 00464c78 bytes 28400090
- 00462a4c ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 00462a4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462a4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462a4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00464c7c ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 00464c7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00464c7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00464c7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462a4c bytes 08211b91
+ 00464c7c bytes 08a13f91
- 00462a7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00462a7c ["INT_ADD", "register:40f0:8", ["const:462a7c:8", "const:4:8"]]
- 00462a7c ["CALLIND", null, ["register:0:8"]]
+ 00464cac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00464cac ["INT_ADD", "register:40f0:8", ["const:464cac:8", "const:4:8"]]
+ 00464cac ["CALLIND", null, ["register:0:8"]]
- 00462a7c bytes 00013fd6
+ 00464cac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47d3abba5d554d2a83cad5ca0ff853b8"></a>

### [`00462a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md) → [`00464cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464cc0.md) FUN_00464cc0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464cec",
      "incomplete_value": false,
      "site": "00464cec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462abc",
      "incomplete_value": false,
      "site": "00462abc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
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
      "00464cec",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464cec",
      "DATA",
      [
        "storage",
        "00c68fe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md#insn-00462aa4) · [`00462ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md#insn-00462ab0) · [`00462ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462a90.md#insn-00462ab4)
- 新版 [`00464cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464cc0.md#insn-00464cd4) · [`00464ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464cc0.md#insn-00464ce0) · [`00464ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464cc0.md#insn-00464ce4)

~~~diff
- 00462aa4 ["INT_ADD", "register:40f0:8", ["const:462aa4:8", "const:4:8"]]
- 00462aa4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00464cd4 ["INT_ADD", "register:40f0:8", ["const:464cd4:8", "const:4:8"]]
+ 00464cd4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00462aa4 bytes c7d91f94
+ 00464cd4 bytes 83df1f94
- 00462ab0 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00464ce0 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 00462ab0 bytes 084000f0
+ 00464ce0 bytes 28400090
- 00462ab4 ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 00462ab4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462ab4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462ab4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00464ce4 ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 00464ce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00464ce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00464ce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462ab4 bytes 08211b91
+ 00464ce4 bytes 08a13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a743ce493fe4b9f7b494154ba981a763"></a>

### [`00462b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462b18.md) → [`00464d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464d48.md) FUN_00464d48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464d64",
      "incomplete_value": false,
      "site": "00464d64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c68000:8"
          ],
          [
            "leaf",
            "const:fe8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462b34",
      "incomplete_value": false,
      "site": "00462b34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:6c8:8"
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
      "00464d64",
      "DATA",
      [
        "storage",
        "00c656c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464d64",
      "DATA",
      [
        "storage",
        "00c68fe8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462b18.md#insn-00462b2c) · [`00462b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462b18.md#insn-00462b30) · [`00462b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462b18.md#insn-00462b54)
- 新版 [`00464d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464d48.md#insn-00464d5c) · [`00464d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464d48.md#insn-00464d60) · [`00464d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464d48.md#insn-00464d84)

~~~diff
- 00462b2c ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00464d5c ["COPY", "register:4048:8", ["const:c68000:8"]]
- 00462b2c bytes 094000f0
+ 00464d5c bytes 29400090
- 00462b30 ["COPY", "tmp:0:8", ["const:6c8:8"]]
- 00462b30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00462b30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00462b30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00464d60 ["COPY", "tmp:0:8", ["const:fe8:8"]]
+ 00464d60 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00464d60 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00464d60 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00462b30 bytes 29211b91
+ 00464d60 bytes 29a13f91
- 00462b54 ["COPY", "register:0:8", ["register:4048:8"]]
- 00462b54 ["INT_ADD", "register:40f0:8", ["const:462b54:8", "const:4:8"]]
- 00462b54 ["CALLIND", null, ["register:0:8"]]
+ 00464d84 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00464d84 ["INT_ADD", "register:40f0:8", ["const:464d84:8", "const:4:8"]]
+ 00464d84 ["CALLIND", null, ["register:0:8"]]
- 00462b54 bytes 20013fd6
+ 00464d84 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-012f2e05f3437dfd6f04baf829570d22"></a>

### [`00462cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cb0.md) → [`00464ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464ee0.md) FUN_00464ee0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464eec",
      "incomplete_value": false,
      "site": "00464ef8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462cbc",
      "incomplete_value": false,
      "site": "00462cc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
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
      "00464ef8",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464ef8",
      "DATA",
      [
        "storage",
        "00c69068",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cb0.md#insn-00462cb8) · [`00462cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cb0.md#insn-00462cbc)
- 新版 [`00464ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464ee0.md#insn-00464ee8) · [`00464eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464ee0.md#insn-00464eec)

~~~diff
- 00462cb8 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 00464ee8 ["COPY", "register:4050:8", ["const:c69000:8"]]
- 00462cb8 bytes 0a4000f0
+ 00464ee8 bytes 2a4000b0
- 00462cbc ["COPY", "tmp:0:8", ["const:748:8"]]
- 00462cbc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00462cbc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00462cbc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00464eec ["COPY", "tmp:0:8", ["const:68:8"]]
+ 00464eec ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00464eec ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00464eec ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00462cbc bytes 4a211d91
+ 00464eec bytes 4aa10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-360aad3075fccfdc888d5910712bf7c2"></a>

### [`00462cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cf4.md) → [`00464f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f24.md) FUN_00464f24

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464f3c",
      "incomplete_value": false,
      "site": "00464f48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462d0c",
      "incomplete_value": false,
      "site": "00462d18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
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
      "00464f48",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464f48",
      "DATA",
      [
        "storage",
        "00c69068",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cf4.md#insn-00462d08) · [`00462d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cf4.md#insn-00462d0c) · [`00462d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462cf4.md#insn-00462d3c)
- 新版 [`00464f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f24.md#insn-00464f38) · [`00464f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f24.md#insn-00464f3c) · [`00464f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f24.md#insn-00464f6c)

~~~diff
- 00462d08 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00464f38 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 00462d08 bytes 084000f0
+ 00464f38 bytes 284000b0
- 00462d0c ["COPY", "tmp:0:8", ["const:748:8"]]
- 00462d0c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462d0c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462d0c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00464f3c ["COPY", "tmp:0:8", ["const:68:8"]]
+ 00464f3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00464f3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00464f3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462d0c bytes 08211d91
+ 00464f3c bytes 08a10191
- 00462d3c ["COPY", "register:0:8", ["register:4040:8"]]
- 00462d3c ["INT_ADD", "register:40f0:8", ["const:462d3c:8", "const:4:8"]]
- 00462d3c ["CALLIND", null, ["register:0:8"]]
+ 00464f6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00464f6c ["INT_ADD", "register:40f0:8", ["const:464f6c:8", "const:4:8"]]
+ 00464f6c ["CALLIND", null, ["register:0:8"]]
- 00462d3c bytes 00013fd6
+ 00464f6c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0195ca29610a8539d764d9163438b82"></a>

### [`00462d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md) → [`00464f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f80.md) FUN_00464f80

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00464fac",
      "incomplete_value": false,
      "site": "00464fac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462d7c",
      "incomplete_value": false,
      "site": "00462d7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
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
      "00464fac",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00464fac",
      "DATA",
      [
        "storage",
        "00c69068",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md#insn-00462d64) · [`00462d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md#insn-00462d70) · [`00462d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462d50.md#insn-00462d74)
- 新版 [`00464f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f80.md#insn-00464f94) · [`00464fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f80.md#insn-00464fa0) · [`00464fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00464/00464f80.md#insn-00464fa4)

~~~diff
- 00462d64 ["INT_ADD", "register:40f0:8", ["const:462d64:8", "const:4:8"]]
- 00462d64 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00464f94 ["INT_ADD", "register:40f0:8", ["const:464f94:8", "const:4:8"]]
+ 00464f94 ["CALL", null, ["callee:00c5cae0:8"]]
- 00462d64 bytes 17d91f94
+ 00464f94 bytes d3de1f94
- 00462d70 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 00464fa0 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 00462d70 bytes 084000f0
+ 00464fa0 bytes 284000b0
- 00462d74 ["COPY", "tmp:0:8", ["const:748:8"]]
- 00462d74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00462d74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00462d74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00464fa4 ["COPY", "tmp:0:8", ["const:68:8"]]
+ 00464fa4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00464fa4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00464fa4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00462d74 bytes 08211d91
+ 00464fa4 bytes 08a10191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a23ea5ec69321f94779740395c62cf40"></a>

### [`00462dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462dd8.md) → [`00465008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465008.md) FUN_00465008

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00465024",
      "incomplete_value": false,
      "site": "00465024",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00462df4",
      "incomplete_value": false,
      "site": "00462df4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:748:8"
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
      "00465024",
      "DATA",
      [
        "storage",
        "00c65748",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00465024",
      "DATA",
      [
        "storage",
        "00c69068",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00462dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462dd8.md#insn-00462dec) · [`00462df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462dd8.md#insn-00462df0) · [`00462e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00462/00462dd8.md#insn-00462e14)
- 新版 [`0046501c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465008.md#insn-0046501c) · [`00465020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465008.md#insn-00465020) · [`00465044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465008.md#insn-00465044)

~~~diff
- 00462dec ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 0046501c ["COPY", "register:4048:8", ["const:c69000:8"]]
- 00462dec bytes 094000f0
+ 0046501c bytes 29400090
- 00462df0 ["COPY", "tmp:0:8", ["const:748:8"]]
- 00462df0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00462df0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00462df0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00465020 ["COPY", "tmp:0:8", ["const:68:8"]]
+ 00465020 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00465020 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00465020 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00462df0 bytes 29211d91
+ 00465020 bytes 29a10191
- 00462e14 ["COPY", "register:0:8", ["register:4048:8"]]
- 00462e14 ["INT_ADD", "register:40f0:8", ["const:462e14:8", "const:4:8"]]
- 00462e14 ["CALLIND", null, ["register:0:8"]]
+ 00465044 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00465044 ["INT_ADD", "register:40f0:8", ["const:465044:8", "const:4:8"]]
+ 00465044 ["CALLIND", null, ["register:0:8"]]
- 00462e14 bytes 20013fd6
+ 00465044 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c20628422bf57fa8bc2479652519f6c3"></a>

### [`0046312c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/0046312c.md) → [`0046535c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/0046535c.md) FUN_0046535c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00465368",
      "incomplete_value": false,
      "site": "00465374",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463138",
      "incomplete_value": false,
      "site": "00463144",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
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
      "00465374",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00465374",
      "DATA",
      [
        "storage",
        "00c690e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00463134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/0046312c.md#insn-00463134) · [`00463138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/0046312c.md#insn-00463138)
- 新版 [`00465364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/0046535c.md#insn-00465364) · [`00465368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/0046535c.md#insn-00465368)

~~~diff
- 00463134 ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 00465364 ["COPY", "register:4050:8", ["const:c69000:8"]]
- 00463134 bytes 0a4000d0
+ 00465364 bytes 2a400090
- 00463138 ["COPY", "tmp:0:8", ["const:7c8:8"]]
- 00463138 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00463138 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00463138 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00465368 ["COPY", "tmp:0:8", ["const:e8:8"]]
+ 00465368 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00465368 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00465368 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00463138 bytes 4a211f91
+ 00465368 bytes 4aa10391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f9a42a40836ed2dd4b30cbe9e6005da"></a>

### [`00463170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463170.md) → [`004653a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653a0.md) FUN_004653a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004653b8",
      "incomplete_value": false,
      "site": "004653c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463188",
      "incomplete_value": false,
      "site": "00463194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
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
      "004653c4",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004653c4",
      "DATA",
      [
        "storage",
        "00c690e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00463184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463170.md#insn-00463184) · [`00463188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463170.md#insn-00463188) · [`004631b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463170.md#insn-004631b8)
- 新版 [`004653b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653a0.md#insn-004653b4) · [`004653b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653a0.md#insn-004653b8) · [`004653e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653a0.md#insn-004653e8)

~~~diff
- 00463184 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 004653b4 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 00463184 bytes 084000d0
+ 004653b4 bytes 28400090
- 00463188 ["COPY", "tmp:0:8", ["const:7c8:8"]]
- 00463188 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00463188 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00463188 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004653b8 ["COPY", "tmp:0:8", ["const:e8:8"]]
+ 004653b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004653b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004653b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00463188 bytes 08211f91
+ 004653b8 bytes 08a10391
- 004631b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004631b8 ["INT_ADD", "register:40f0:8", ["const:4631b8:8", "const:4:8"]]
- 004631b8 ["CALLIND", null, ["register:0:8"]]
+ 004653e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004653e8 ["INT_ADD", "register:40f0:8", ["const:4653e8:8", "const:4:8"]]
+ 004653e8 ["CALLIND", null, ["register:0:8"]]
- 004631b8 bytes 00013fd6
+ 004653e8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d4bc0837ab30b57f0565b56d550c105"></a>

### [`004631cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md) → [`004653fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653fc.md) FUN_004653fc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00465428",
      "incomplete_value": false,
      "site": "00465428",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004631f8",
      "incomplete_value": false,
      "site": "004631f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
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
      "00465428",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00465428",
      "DATA",
      [
        "storage",
        "00c690e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004631e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md#insn-004631e0) · [`004631ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md#insn-004631ec) · [`004631f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004631cc.md#insn-004631f0)
- 新版 [`00465410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653fc.md#insn-00465410) · [`0046541c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653fc.md#insn-0046541c) · [`00465420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004653fc.md#insn-00465420)

~~~diff
- 004631e0 ["INT_ADD", "register:40f0:8", ["const:4631e0:8", "const:4:8"]]
- 004631e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00465410 ["INT_ADD", "register:40f0:8", ["const:465410:8", "const:4:8"]]
+ 00465410 ["CALL", null, ["callee:00c5cae0:8"]]
- 004631e0 bytes f8d71f94
+ 00465410 bytes b4dd1f94
- 004631ec ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 0046541c ["COPY", "register:4040:8", ["const:c69000:8"]]
- 004631ec bytes 084000d0
+ 0046541c bytes 28400090
- 004631f0 ["COPY", "tmp:0:8", ["const:7c8:8"]]
- 004631f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004631f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004631f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00465420 ["COPY", "tmp:0:8", ["const:e8:8"]]
+ 00465420 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00465420 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00465420 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004631f0 bytes 08211f91
+ 00465420 bytes 08a10391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2d187d38d79f901a405c8e248cd8a0e"></a>

### [`00463254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463254.md) → [`00465484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465484.md) FUN_00465484

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004654a0",
      "incomplete_value": false,
      "site": "004654a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463270",
      "incomplete_value": false,
      "site": "00463270",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:7c8:8"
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
      "004654a0",
      "DATA",
      [
        "storage",
        "00c657c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004654a0",
      "DATA",
      [
        "storage",
        "00c690e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00463268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463254.md#insn-00463268) · [`0046326c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463254.md#insn-0046326c) · [`00463290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463254.md#insn-00463290)
- 新版 [`00465498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465484.md#insn-00465498) · [`0046549c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465484.md#insn-0046549c) · [`004654c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465484.md#insn-004654c0)

~~~diff
- 00463268 ["COPY", "register:4048:8", ["const:c65000:8"]]
+ 00465498 ["COPY", "register:4048:8", ["const:c69000:8"]]
- 00463268 bytes 094000d0
+ 00465498 bytes 29400090
- 0046326c ["COPY", "tmp:0:8", ["const:7c8:8"]]
- 0046326c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0046326c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0046326c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0046549c ["COPY", "tmp:0:8", ["const:e8:8"]]
+ 0046549c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0046549c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0046549c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0046326c bytes 29211f91
+ 0046549c bytes 29a10391
- 00463290 ["COPY", "register:0:8", ["register:4048:8"]]
- 00463290 ["INT_ADD", "register:40f0:8", ["const:463290:8", "const:4:8"]]
- 00463290 ["CALLIND", null, ["register:0:8"]]
+ 004654c0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004654c0 ["INT_ADD", "register:40f0:8", ["const:4654c0:8", "const:4:8"]]
+ 004654c0 ["CALLIND", null, ["register:0:8"]]
- 00463290 bytes 20013fd6
+ 004654c0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b42fc31fcde0d14c9da116bc6f6717cd"></a>

### [`004633f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004633f4.md) → [`00465624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465624.md) FUN_00465624

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00465630",
      "incomplete_value": false,
      "site": "0046563c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463400",
      "incomplete_value": false,
      "site": "0046340c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:848:8"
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
      "0046563c",
      "DATA",
      [
        "storage",
        "00c65848",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046563c",
      "DATA",
      [
        "storage",
        "00c69168",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004633fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004633f4.md#insn-004633fc) · [`00463400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/004633f4.md#insn-00463400)
- 新版 [`0046562c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465624.md#insn-0046562c) · [`00465630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465624.md#insn-00465630)

~~~diff
- 004633fc ["COPY", "register:4050:8", ["const:c65000:8"]]
+ 0046562c ["COPY", "register:4050:8", ["const:c69000:8"]]
- 004633fc bytes 0a4000d0
+ 0046562c bytes 2a400090
- 00463400 ["COPY", "tmp:0:8", ["const:848:8"]]
- 00463400 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00463400 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00463400 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00465630 ["COPY", "tmp:0:8", ["const:168:8"]]
+ 00465630 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00465630 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00465630 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00463400 bytes 4a212191
+ 00465630 bytes 4aa10591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc0ea87e258f0513fcafbea68ec32239"></a>

### [`00463438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463438.md) → [`00465668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465668.md) FUN_00465668

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00465680",
      "incomplete_value": false,
      "site": "0046568c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00463450",
      "incomplete_value": false,
      "site": "0046345c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:848:8"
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
      "0046568c",
      "DATA",
      [
        "storage",
        "00c65848",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0046568c",
      "DATA",
      [
        "storage",
        "00c69168",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0046344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463438.md#insn-0046344c) · [`00463450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463438.md#insn-00463450) · [`00463480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463438.md#insn-00463480)
- 新版 [`0046567c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465668.md#insn-0046567c) · [`00465680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465668.md#insn-00465680) · [`004656b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/00465668.md#insn-004656b0)

~~~diff
- 0046344c ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 0046567c ["COPY", "register:4040:8", ["const:c69000:8"]]
- 0046344c bytes 084000d0
+ 0046567c bytes 28400090
- 00463450 ["COPY", "tmp:0:8", ["const:848:8"]]
- 00463450 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00463450 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00463450 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00465680 ["COPY", "tmp:0:8", ["const:168:8"]]
+ 00465680 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00465680 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00465680 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00463450 bytes 08212191
+ 00465680 bytes 08a10591
- 00463480 ["COPY", "register:0:8", ["register:4040:8"]]
- 00463480 ["INT_ADD", "register:40f0:8", ["const:463480:8", "const:4:8"]]
- 00463480 ["CALLIND", null, ["register:0:8"]]
+ 004656b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004656b0 ["INT_ADD", "register:40f0:8", ["const:4656b0:8", "const:4:8"]]
+ 004656b0 ["CALLIND", null, ["register:0:8"]]
- 00463480 bytes 00013fd6
+ 004656b0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94baf2c8b241eac9cad4027a6259b601"></a>

### [`00463494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md) → [`004656c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004656c4.md) FUN_004656c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004656f0",
      "incomplete_value": false,
      "site": "004656f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c69000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004634c0",
      "incomplete_value": false,
      "site": "004634c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c65000:8"
          ],
          [
            "leaf",
            "const:848:8"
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
      "004656f0",
      "DATA",
      [
        "storage",
        "00c65848",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004656f0",
      "DATA",
      [
        "storage",
        "00c69168",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004634a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md#insn-004634a8) · [`004634b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md#insn-004634b4) · [`004634b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00463/00463494.md#insn-004634b8)
- 新版 [`004656d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004656c4.md#insn-004656d8) · [`004656e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004656c4.md#insn-004656e4) · [`004656e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00465/004656c4.md#insn-004656e8)

~~~diff
- 004634a8 ["INT_ADD", "register:40f0:8", ["const:4634a8:8", "const:4:8"]]
- 004634a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004656d8 ["INT_ADD", "register:40f0:8", ["const:4656d8:8", "const:4:8"]]
+ 004656d8 ["CALL", null, ["callee:00c5cae0:8"]]
- 004634a8 bytes 46d71f94
+ 004656d8 bytes 02dd1f94
- 004634b4 ["COPY", "register:4040:8", ["const:c65000:8"]]
+ 004656e4 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 004634b4 bytes 084000d0
+ 004656e4 bytes 28400090
- 004634b8 ["COPY", "tmp:0:8", ["const:848:8"]]
- 004634b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004634b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004634b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004656e8 ["COPY", "tmp:0:8", ["const:168:8"]]
+ 004656e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004656e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004656e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004634b8 bytes 08212191
+ 004656e8 bytes 08a10591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

