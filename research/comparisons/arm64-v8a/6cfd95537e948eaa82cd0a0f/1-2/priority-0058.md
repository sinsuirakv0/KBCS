# v16.0.4 → v16.1.0 · 最優先の変更候補 (58)

[一覧の目次](README.md)

<a id="compare-03ad3b30d70ff29c61976cb43831252d"></a>

### [`00a9a5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a5d8.md) → [`00a9d924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9d924.md) FUN_00a9d924

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9d948",
      "incomplete_value": false,
      "site": "00a9d948",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:838:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9a5fc",
      "incomplete_value": false,
      "site": "00a9a5fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:b18:8"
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
      "00a9d948",
      "DATA",
      [
        "storage",
        "00c8db18",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9d948",
      "DATA",
      [
        "storage",
        "00c91838",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9a5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a5d8.md#insn-00a9a5ec) · [`00a9a5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a5d8.md#insn-00a9a5f4) · [`00a9a5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a5d8.md#insn-00a9a5f8)
- 新版 [`00a9d938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9d924.md#insn-00a9d938) · [`00a9d940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9d924.md#insn-00a9d940) · [`00a9d944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9d924.md#insn-00a9d944)

~~~diff
- 00a9a5ec ["INT_ADD", "register:40f0:8", ["const:a9a5ec:8", "const:4:8"]]
- 00a9a5ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9d938 ["INT_ADD", "register:40f0:8", ["const:a9d938:8", "const:4:8"]]
+ 00a9d938 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9a5ec bytes f5fa0694
+ 00a9d938 bytes 6afc0694
- 00a9a5f4 ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9d940 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9a5f4 bytes 880f00f0
+ 00a9d940 bytes a80f0090
- 00a9a5f8 ["COPY", "tmp:0:8", ["const:b18:8"]]
- 00a9a5f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9a5f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9a5f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9d944 ["COPY", "tmp:0:8", ["const:838:8"]]
+ 00a9d944 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9d944 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9d944 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9a5f8 bytes 08612c91
+ 00a9d944 bytes 08e12091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e099103221313549680884e6b0bae0e"></a>

### [`00a9a734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a734.md) → [`00a9da80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9da80.md) FUN_00a9da80

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a9daa0",
      "incomplete_value": false,
      "site": "00a9daa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:8b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9a754",
      "incomplete_value": false,
      "site": "00a9a758",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:b98:8"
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
      "00a9daa4",
      "DATA",
      [
        "storage",
        "00c8db98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9daa4",
      "DATA",
      [
        "storage",
        "00c918b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9a748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a734.md#insn-00a9a748) · [`00a9a750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a734.md#insn-00a9a750) · [`00a9a754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a734.md#insn-00a9a754)
- 新版 [`00a9da94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9da80.md#insn-00a9da94) · [`00a9da9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9da80.md#insn-00a9da9c) · [`00a9daa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9da80.md#insn-00a9daa0)

~~~diff
- 00a9a748 ["INT_ADD", "register:40f0:8", ["const:a9a748:8", "const:4:8"]]
- 00a9a748 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9da94 ["INT_ADD", "register:40f0:8", ["const:a9da94:8", "const:4:8"]]
+ 00a9da94 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9a748 bytes 9efa0694
+ 00a9da94 bytes 13fc0694
- 00a9a750 ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9da9c ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9a750 bytes 880f00f0
+ 00a9da9c bytes a80f0090
- 00a9a754 ["COPY", "tmp:0:8", ["const:b98:8"]]
- 00a9a754 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9a754 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9a754 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9daa0 ["COPY", "tmp:0:8", ["const:8b8:8"]]
+ 00a9daa0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9daa0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9daa0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9a754 bytes 08612e91
+ 00a9daa0 bytes 08e12291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1183ccc30557b8ebf13cb15930d188d"></a>

### [`00a9b2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b2a8.md) → [`00a9e5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e5f4.md) FUN_00a9e5f4

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9e608",
      "incomplete_value": false,
      "site": "00a9e60c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9b2bc",
      "incomplete_value": false,
      "site": "00a9b2c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:c18:8"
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
      "00a9e60c",
      "DATA",
      [
        "storage",
        "00c8dc18",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9e60c",
      "DATA",
      [
        "storage",
        "00c91938",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b2a8.md#insn-00a9b2b4) · [`00a9b2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b2a8.md#insn-00a9b2b8) · [`00a9b2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b2a8.md#insn-00a9b2bc)
- 新版 [`00a9e600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e5f4.md#insn-00a9e600) · [`00a9e604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e5f4.md#insn-00a9e604) · [`00a9e608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e5f4.md#insn-00a9e608)

~~~diff
- 00a9b2b4 ["INT_ADD", "register:40f0:8", ["const:a9b2b4:8", "const:4:8"]]
- 00a9b2b4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9e600 ["INT_ADD", "register:40f0:8", ["const:a9e600:8", "const:4:8"]]
+ 00a9e600 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9b2b4 bytes c3f70694
+ 00a9e600 bytes 38f90694
- 00a9b2b8 ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9e604 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9b2b8 bytes 880f00d0
+ 00a9e604 bytes 880f00f0
- 00a9b2bc ["COPY", "tmp:0:8", ["const:c18:8"]]
- 00a9b2bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b2bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b2bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9e608 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 00a9e608 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e608 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e608 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9b2bc bytes 08613091
+ 00a9e608 bytes 08e12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d6d55ec3673ecd0359905da34158045"></a>

### [`00a9b37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b37c.md) → [`00a9e6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e6c8.md) FUN_00a9e6c8

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9e6dc",
      "incomplete_value": false,
      "site": "00a9e6e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:9b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9b390",
      "incomplete_value": false,
      "site": "00a9b394",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:c98:8"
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
      "00a9e6e0",
      "DATA",
      [
        "storage",
        "00c8dc98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9e6e0",
      "DATA",
      [
        "storage",
        "00c919b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b37c.md#insn-00a9b388) · [`00a9b38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b37c.md#insn-00a9b38c) · [`00a9b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b37c.md#insn-00a9b390)
- 新版 [`00a9e6d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e6c8.md#insn-00a9e6d4) · [`00a9e6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e6c8.md#insn-00a9e6d8) · [`00a9e6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e6c8.md#insn-00a9e6dc)

~~~diff
- 00a9b388 ["INT_ADD", "register:40f0:8", ["const:a9b388:8", "const:4:8"]]
- 00a9b388 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9e6d4 ["INT_ADD", "register:40f0:8", ["const:a9e6d4:8", "const:4:8"]]
+ 00a9e6d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9b388 bytes 8ef70694
+ 00a9e6d4 bytes 03f90694
- 00a9b38c ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9e6d8 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9b38c bytes 880f00d0
+ 00a9e6d8 bytes 880f00f0
- 00a9b390 ["COPY", "tmp:0:8", ["const:c98:8"]]
- 00a9b390 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b390 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b390 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9e6dc ["COPY", "tmp:0:8", ["const:9b8:8"]]
+ 00a9e6dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e6dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e6dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9b390 bytes 08613291
+ 00a9e6dc bytes 08e12691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0beb0c7e812cbb99a05051bdbbf1a943"></a>

### [`00a9b3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b3b8.md) → [`00a9e704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e704.md) FUN_00a9e704

採用 · 移動量 `+0x334c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`007696a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007696a0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009be7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009be/009be7c4.md) [`00a1ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1ba0c.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`0076b74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b74c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`009c190c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009c1/009c190c.md) [`00a1ebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ebb4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.18% / 新版 97.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9e740",
      "value": [
        "leaf",
        "ram:9c190c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9b3f4",
      "value": [
        "leaf",
        "ram:9be7c4:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9e7a0",
      "value": [
        "leaf",
        "ram:76b74c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9b454",
      "value": [
        "leaf",
        "ram:7696a0:8"
      ]
    },
    "ordinal": 5,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a9e740",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009be7c4"
      ]
    ],
    [
      "00a9e7a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007696a0"
      ]
    ]
  ],
  "added": [
    [
      "00a9e740",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009c190c"
      ]
    ],
    [
      "00a9e7a0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076b74c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b3b8.md#insn-00a9b3f4) · [`00a9b454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b3b8.md#insn-00a9b454) · [`00a9b404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b3b8.md#insn-00a9b404)
- 新版 [`00a9e740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e704.md#insn-00a9e740) · [`00a9e7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e704.md#insn-00a9e7a0) · [`00a9e750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e704.md#insn-00a9e750)

~~~diff
- 00a9b3f4 ["INT_ADD", "register:40f0:8", ["const:a9b3f4:8", "const:4:8"]]
- 00a9b3f4 ["CALL", null, ["ram:9be7c4:8"]]
+ 00a9e740 ["INT_ADD", "register:40f0:8", ["const:a9e740:8", "const:4:8"]]
+ 00a9e740 ["CALL", null, ["ram:9c190c:8"]]
- 00a9b3f4 bytes f48cfc97
+ 00a9e740 bytes 738cfc97
- 00a9b454 ["INT_ADD", "register:40f0:8", ["const:a9b454:8", "const:4:8"]]
- 00a9b454 ["CALL", null, ["ram:7696a0:8"]]
+ 00a9e7a0 ["INT_ADD", "register:40f0:8", ["const:a9e7a0:8", "const:4:8"]]
+ 00a9e7a0 ["CALL", null, ["ram:76b74c:8"]]
- 00a9b454 bytes 9338f397
+ 00a9e7a0 bytes eb33f397
- 00a9b404 ["INT_ADD", "register:40f0:8", ["const:a9b404:8", "const:4:8"]]
- 00a9b404 ["CALL", null, ["callee:00854db4:8"]]
+ 00a9e750 ["INT_ADD", "register:40f0:8", ["const:a9e750:8", "const:4:8"]]
+ 00a9e750 ["CALL", null, ["callee:00854db4:8"]]
- 00a9b404 bytes 94dcf697
+ 00a9e750 bytes 99d9f697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3024a55dffcbab0216660fb68c1b17e2"></a>

### [`00a9b524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b524.md) → [`00a9e870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e870.md) FUN_00a9e870

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.56% / 新版 55.56%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a9b53c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00a9e888"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00a9b52c",
      "incomplete_value": false,
      "site": "00a9b530",
      "value": [
        "leaf",
        "const:10:8"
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
      "unmatched:00a9b53c",
      "DATA",
      [
        "storage",
        "00c8dd18",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00a9b540",
      "DATA",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00a9e888",
      "DATA",
      [
        "storage",
        "00c91a38",
        null,
        "undefined *"
      ]
    ],
    [
      "00a9e88c",
      "DATA",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b524.md#insn-00a9b530) · [`00a9b53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b524.md#insn-00a9b53c) · [`00a9b544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b524.md#insn-00a9b544)
- 新版 [`00a9e87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e870.md#insn-00a9e87c)

~~~diff
- 00a9b530 ["INT_ADD", "register:40f0:8", ["const:a9b530:8", "const:4:8"]]
- 00a9b530 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9e87c ["INT_ADD", "register:40f0:8", ["const:a9e87c:8", "const:4:8"]]
+ 00a9e87c ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9b530 bytes 24f70694
+ 00a9e87c bytes 99f80694
- 00a9b53c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00a9b53c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00a9b53c bytes 080000f9
- 00a9b544 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00a9b544 ["RETURN", null, ["register:0:8"]]
- 00a9b544 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ad37b1536ed71de32bcd02ebf036e22"></a>

### [`00a9b590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b590.md) → [`00a9e8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e8dc.md) FUN_00a9e8dc

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9e900",
      "incomplete_value": false,
      "site": "00a9e900",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9b5b4",
      "incomplete_value": false,
      "site": "00a9b5b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:d98:8"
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
      "00a9e900",
      "DATA",
      [
        "storage",
        "00c8dd98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9e900",
      "DATA",
      [
        "storage",
        "00c91ab8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b590.md#insn-00a9b5a4) · [`00a9b5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b590.md#insn-00a9b5ac) · [`00a9b5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b590.md#insn-00a9b5b0)
- 新版 [`00a9e8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e8dc.md#insn-00a9e8f0) · [`00a9e8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e8dc.md#insn-00a9e8f8) · [`00a9e8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e8dc.md#insn-00a9e8fc)

~~~diff
- 00a9b5a4 ["INT_ADD", "register:40f0:8", ["const:a9b5a4:8", "const:4:8"]]
- 00a9b5a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9e8f0 ["INT_ADD", "register:40f0:8", ["const:a9e8f0:8", "const:4:8"]]
+ 00a9e8f0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9b5a4 bytes 07f70694
+ 00a9e8f0 bytes 7cf80694
- 00a9b5ac ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9e8f8 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9b5ac bytes 880f00d0
+ 00a9e8f8 bytes 880f00f0
- 00a9b5b0 ["COPY", "tmp:0:8", ["const:d98:8"]]
- 00a9b5b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b5b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b5b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9e8fc ["COPY", "tmp:0:8", ["const:ab8:8"]]
+ 00a9e8fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e8fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e8fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9b5b0 bytes 08613691
+ 00a9e8fc bytes 08e12a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad50f5def0c0005d74f38e457af5273e"></a>

### [`00a9b64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b64c.md) → [`00a9e998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e998.md) FUN_00a9e998

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9e9bc",
      "incomplete_value": false,
      "site": "00a9e9bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9b670",
      "incomplete_value": false,
      "site": "00a9b670",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:e18:8"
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
      "00a9e9bc",
      "DATA",
      [
        "storage",
        "00c8de18",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9e9bc",
      "DATA",
      [
        "storage",
        "00c91b38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b64c.md#insn-00a9b660) · [`00a9b668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b64c.md#insn-00a9b668) · [`00a9b66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b64c.md#insn-00a9b66c)
- 新版 [`00a9e9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e998.md#insn-00a9e9ac) · [`00a9e9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e998.md#insn-00a9e9b4) · [`00a9e9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e998.md#insn-00a9e9b8)

~~~diff
- 00a9b660 ["INT_ADD", "register:40f0:8", ["const:a9b660:8", "const:4:8"]]
- 00a9b660 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9e9ac ["INT_ADD", "register:40f0:8", ["const:a9e9ac:8", "const:4:8"]]
+ 00a9e9ac ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9b660 bytes d8f60694
+ 00a9e9ac bytes 4df80694
- 00a9b668 ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9e9b4 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9b668 bytes 880f00d0
+ 00a9e9b4 bytes 880f00f0
- 00a9b66c ["COPY", "tmp:0:8", ["const:e18:8"]]
- 00a9b66c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b66c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b66c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9e9b8 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 00a9e9b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e9b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9e9b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9b66c bytes 08613891
+ 00a9e9b8 bytes 08e12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2707be2b82835b8118373d23058be989"></a>

### [`00a9b69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b69c.md) → [`00a9e9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e9e8.md) FUN_00a9e9e8

採用 · 移動量 `+0x334c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`00a96ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a96/00a96ab0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md) [`00a99de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a99/00a99de8.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9ea0c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9b6c0",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a9ea0c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "00a9ea3c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a96ab0"
      ]
    ]
  ],
  "added": [
    [
      "00a9ea0c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a9ea3c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a99de8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b69c.md#insn-00a9b6c0) · [`00a9b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b69c.md#insn-00a9b6cc) · [`00a9b6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b69c.md#insn-00a9b6f0)
- 新版 [`00a9ea0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e9e8.md#insn-00a9ea0c) · [`00a9ea18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e9e8.md#insn-00a9ea18) · [`00a9ea3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9e9e8.md#insn-00a9ea3c)

~~~diff
- 00a9b6c0 ["INT_ADD", "register:40f0:8", ["const:a9b6c0:8", "const:4:8"]]
- 00a9b6c0 ["CALL", null, ["ram:47b064:8"]]
+ 00a9ea0c ["INT_ADD", "register:40f0:8", ["const:a9ea0c:8", "const:4:8"]]
+ 00a9ea0c ["CALL", null, ["ram:47d294:8"]]
- 00a9b6c0 bytes 697ee797
+ 00a9ea0c bytes 227ae797
- 00a9b6cc ["INT_ADD", "register:40f0:8", ["const:a9b6cc:8", "const:4:8"]]
- 00a9b6cc ["CALL", null, ["callee:0047f374:8"]]
+ 00a9ea18 ["INT_ADD", "register:40f0:8", ["const:a9ea18:8", "const:4:8"]]
+ 00a9ea18 ["CALL", null, ["callee:0047f374:8"]]
- 00a9b6cc bytes 9e86e797
+ 00a9ea18 bytes 5782e797
- 00a9b6f0 ["BRANCH", null, ["ram:a96ab0:8"]]
+ 00a9ea3c ["BRANCH", null, ["ram:a99de8:8"]]
- 00a9b6f0 bytes f0ecff17
+ 00a9ea3c bytes ebecff17
~~~


<a id="compare-9a1537f5dae191d2389dabe6988855a8"></a>

### [`00a9b724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b724.md) → [`00a9ea70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ea70.md) FUN_00a9ea70

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00a9ea94",
      "incomplete_value": false,
      "site": "00a9ea94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:bb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9b748",
      "incomplete_value": false,
      "site": "00a9b748",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:e98:8"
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
      "definition_site": "00a9ea80",
      "incomplete_value": false,
      "site": "00a9ea84",
      "value": [
        "leaf",
        "const:10:8"
      ]
    },
    "old": null,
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
      "00a9ea94",
      "DATA",
      [
        "storage",
        "00c8de98",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9ea94",
      "DATA",
      [
        "storage",
        "00c91bb8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b724.md#insn-00a9b738) · [`00a9b740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b724.md#insn-00a9b740) · [`00a9b744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b724.md#insn-00a9b744)
- 新版 [`00a9ea84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ea70.md#insn-00a9ea84) · [`00a9ea8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ea70.md#insn-00a9ea8c) · [`00a9ea90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ea70.md#insn-00a9ea90)

~~~diff
- 00a9b738 ["INT_ADD", "register:40f0:8", ["const:a9b738:8", "const:4:8"]]
- 00a9b738 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9ea84 ["INT_ADD", "register:40f0:8", ["const:a9ea84:8", "const:4:8"]]
+ 00a9ea84 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9b738 bytes a2f60694
+ 00a9ea84 bytes 17f80694
- 00a9b740 ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9ea8c ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9b740 bytes 880f00d0
+ 00a9ea8c bytes 880f00f0
- 00a9b744 ["COPY", "tmp:0:8", ["const:e98:8"]]
- 00a9b744 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b744 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b744 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9ea90 ["COPY", "tmp:0:8", ["const:bb8:8"]]
+ 00a9ea90 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9ea90 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9ea90 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9b744 bytes 08613a91
+ 00a9ea90 bytes 08e12e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fb2872db97c3d5d508ed78c9743e941"></a>

### [`00a9b774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b774.md) → [`00a9eac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9eac0.md) FUN_00a9eac0

採用 · 移動量 `+0x334c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 12件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md) [`008babc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008babc4.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md) [`008bd3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd3a4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 82.08% / 新版 82.08%

CFGの説明率　旧版 89.66% / 新版 83.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 1件, `store_destination` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a9b81c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a9b820"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a9b824"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a9eb04",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ],
    [
      "unmatched:00a9b804",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a96ab0"
      ]
    ],
    [
      "unmatched:00a9b814",
      "READ",
      [
        "storage",
        "002a181e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00a9eb04",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ],
    [
      "00a9eb50",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a99de8"
      ]
    ],
    [
      "00a9eb60",
      "READ",
      [
        "storage",
        "002a249e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b774.md#insn-00a9b7b8) · [`00a9b804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b774.md#insn-00a9b804) · [`00a9b81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b774.md#insn-00a9b81c)
- 新版 [`00a9eb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9eac0.md#insn-00a9eb04)

~~~diff
- 00a9b7b8 ["INT_ADD", "register:40f0:8", ["const:a9b7b8:8", "const:4:8"]]
- 00a9b7b8 ["CALL", null, ["ram:47b064:8"]]
+ 00a9eb04 ["INT_ADD", "register:40f0:8", ["const:a9eb04:8", "const:4:8"]]
+ 00a9eb04 ["CALL", null, ["ram:47d294:8"]]
- 00a9b7b8 bytes 2b7ee797
+ 00a9eb04 bytes e479e797
- 00a9b804 ["INT_ADD", "register:40f0:8", ["const:a9b804:8", "const:4:8"]]
- 00a9b804 ["CALL", null, ["ram:a96ab0:8"]]
- 00a9b804 bytes abecff97
- 00a9b81c ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00a9b81c ["COPY", "tmp:1:8", ["register:8:8"]]
- 00a9b81c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00a9b81c bytes e8030039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-febf18a09200ad894bf6ff47cad8f519"></a>

### [`00a9b9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b9d8.md) → [`00a9ed24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ed24.md) FUN_00a9ed24

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9ed48",
      "incomplete_value": false,
      "site": "00a9ed48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9b9fc",
      "incomplete_value": false,
      "site": "00a9b9fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:f08:8"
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
      "00a9ed48",
      "DATA",
      [
        "storage",
        "00c8df08",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9ed48",
      "DATA",
      [
        "storage",
        "00c91c28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9b9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b9d8.md#insn-00a9b9ec) · [`00a9b9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b9d8.md#insn-00a9b9f4) · [`00a9b9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9b9d8.md#insn-00a9b9f8)
- 新版 [`00a9ed38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ed24.md#insn-00a9ed38) · [`00a9ed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ed24.md#insn-00a9ed40) · [`00a9ed44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ed24.md#insn-00a9ed44)

~~~diff
- 00a9b9ec ["INT_ADD", "register:40f0:8", ["const:a9b9ec:8", "const:4:8"]]
- 00a9b9ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9ed38 ["INT_ADD", "register:40f0:8", ["const:a9ed38:8", "const:4:8"]]
+ 00a9ed38 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9b9ec bytes f5f50694
+ 00a9ed38 bytes 6af70694
- 00a9b9f4 ["COPY", "register:4040:8", ["const:c8d000:8"]]
+ 00a9ed40 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9b9f4 bytes 880f00d0
+ 00a9ed40 bytes 880f00f0
- 00a9b9f8 ["COPY", "tmp:0:8", ["const:f08:8"]]
- 00a9b9f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b9f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9b9f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9ed44 ["COPY", "tmp:0:8", ["const:c28:8"]]
+ 00a9ed44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9ed44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9ed44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9b9f8 bytes 08213c91
+ 00a9ed44 bytes 08a13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77fa9882db350441b2e6fb955e8d7d66"></a>

### [`00a9ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9ba0c.md) → [`00a9ed58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ed58.md) FUN_00a9ed58

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9ed64",
      "incomplete_value": false,
      "site": "00a9ed64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:c28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9ba18",
      "incomplete_value": false,
      "site": "00a9ba18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8d000:8"
          ],
          [
            "leaf",
            "const:f08:8"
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
      "00a9ed64",
      "DATA",
      [
        "storage",
        "00c8df08",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9ed64",
      "DATA",
      [
        "storage",
        "00c91c28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9ba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9ba0c.md#insn-00a9ba10) · [`00a9ba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9ba0c.md#insn-00a9ba14)
- 新版 [`00a9ed5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ed58.md#insn-00a9ed5c) · [`00a9ed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ed58.md#insn-00a9ed60)

~~~diff
- 00a9ba10 ["COPY", "register:4048:8", ["const:c8d000:8"]]
+ 00a9ed5c ["COPY", "register:4048:8", ["const:c91000:8"]]
- 00a9ba10 bytes 890f00d0
+ 00a9ed5c bytes 890f00f0
- 00a9ba14 ["COPY", "tmp:0:8", ["const:f08:8"]]
- 00a9ba14 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00a9ba14 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00a9ba14 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00a9ed60 ["COPY", "tmp:0:8", ["const:c28:8"]]
+ 00a9ed60 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00a9ed60 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00a9ed60 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00a9ba14 bytes 29213c91
+ 00a9ed60 bytes 29a13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc6884e57b01389b00e00239de0137b6"></a>

### [`00a9baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9baec.md) → [`00a9ee38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9e/00a9ee38.md) FUN_00a9ee38

採用 · 移動量 `+0x334c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 12件 [`0044fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md) [`00455668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455668.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00451e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md) [`00457898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457898.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00766870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766870.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.86% / 新版 72.86%

CFGの説明率　旧版 35.00% / 新版 35.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 10件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a9baf0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a9baf0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00a9baf4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00a9baf0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a9baf4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00a9baf8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00a9ee3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00a9ee40",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00a9ee44",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9baf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9baec.md#insn-00a9baf0) · [`00a9baf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9baec.md#insn-00a9baf4) · [`00a9baf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9baec.md#insn-00a9baf8)

~~~diff
- 00a9baf0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00a9baf0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00a9baf0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00a9baf0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a9baf0 bytes fd7b07a9
- 00a9baf4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00a9baf4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00a9baf4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00a9baf4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a9baf4 bytes f65708a9
- 00a9baf8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00a9baf8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00a9baf8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 00a9baf8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00a9baf8 bytes f44f09a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70236850873fb9155a6032226a962dc6"></a>

### [`00a9bcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bcc4.md) → [`00a9f010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f010.md) FUN_00a9f010

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f034",
      "incomplete_value": false,
      "site": "00a9f034",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9bce8",
      "incomplete_value": false,
      "site": "00a9bce8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:8:8"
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
      "00a9f034",
      "DATA",
      [
        "storage",
        "00c8e008",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f034",
      "DATA",
      [
        "storage",
        "00c91d28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9bcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bcc4.md#insn-00a9bcd8) · [`00a9bce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bcc4.md#insn-00a9bce0) · [`00a9bce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bcc4.md#insn-00a9bce4)
- 新版 [`00a9f024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f010.md#insn-00a9f024) · [`00a9f02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f010.md#insn-00a9f02c) · [`00a9f030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f010.md#insn-00a9f030)

~~~diff
- 00a9bcd8 ["INT_ADD", "register:40f0:8", ["const:a9bcd8:8", "const:4:8"]]
- 00a9bcd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f024 ["INT_ADD", "register:40f0:8", ["const:a9f024:8", "const:4:8"]]
+ 00a9f024 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9bcd8 bytes 3af50694
+ 00a9f024 bytes aff60694
- 00a9bce0 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f02c ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9bce0 bytes 880f00f0
+ 00a9f02c bytes 880f00d0
- 00a9bce4 ["COPY", "tmp:0:8", ["const:8:8"]]
- 00a9bce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f030 ["COPY", "tmp:0:8", ["const:d28:8"]]
+ 00a9f030 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f030 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f030 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9bce4 bytes 08210091
+ 00a9f030 bytes 08a13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d85dcc1414f9903c97db1f483df584e9"></a>

### [`00a9bcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bcf8.md) → [`00a9f044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f044.md) FUN_00a9f044

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f050",
      "incomplete_value": false,
      "site": "00a9f050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:d28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9bd04",
      "incomplete_value": false,
      "site": "00a9bd04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:8:8"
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
      "00a9f050",
      "DATA",
      [
        "storage",
        "00c8e008",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f050",
      "DATA",
      [
        "storage",
        "00c91d28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9bcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bcf8.md#insn-00a9bcfc) · [`00a9bd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bcf8.md#insn-00a9bd00)
- 新版 [`00a9f048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f044.md#insn-00a9f048) · [`00a9f04c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f044.md#insn-00a9f04c)

~~~diff
- 00a9bcfc ["COPY", "register:4048:8", ["const:c8e000:8"]]
+ 00a9f048 ["COPY", "register:4048:8", ["const:c91000:8"]]
- 00a9bcfc bytes 890f00f0
+ 00a9f048 bytes 890f00d0
- 00a9bd00 ["COPY", "tmp:0:8", ["const:8:8"]]
- 00a9bd00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00a9bd00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00a9bd00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00a9f04c ["COPY", "tmp:0:8", ["const:d28:8"]]
+ 00a9f04c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00a9f04c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00a9f04c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00a9bd00 bytes 29210091
+ 00a9f04c bytes 29a13491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d03509feab812addd5f948c47cdbf028"></a>

### [`00a9bdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bdcc.md) → [`00a9f118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f118.md) FUN_00a9f118

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f12c",
      "incomplete_value": false,
      "site": "00a9f130",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:db8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9bde0",
      "incomplete_value": false,
      "site": "00a9bde4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:98:8"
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
      "00a9f130",
      "DATA",
      [
        "storage",
        "00c8e098",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f130",
      "DATA",
      [
        "storage",
        "00c91db8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bdcc.md#insn-00a9bdd8) · [`00a9bddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bdcc.md#insn-00a9bddc) · [`00a9bde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bdcc.md#insn-00a9bde0)
- 新版 [`00a9f124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f118.md#insn-00a9f124) · [`00a9f128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f118.md#insn-00a9f128) · [`00a9f12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f118.md#insn-00a9f12c)

~~~diff
- 00a9bdd8 ["INT_ADD", "register:40f0:8", ["const:a9bdd8:8", "const:4:8"]]
- 00a9bdd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f124 ["INT_ADD", "register:40f0:8", ["const:a9f124:8", "const:4:8"]]
+ 00a9f124 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9bdd8 bytes faf40694
+ 00a9f124 bytes 6ff60694
- 00a9bddc ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f128 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9bddc bytes 880f00f0
+ 00a9f128 bytes 880f00d0
- 00a9bde0 ["COPY", "tmp:0:8", ["const:98:8"]]
- 00a9bde0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bde0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bde0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f12c ["COPY", "tmp:0:8", ["const:db8:8"]]
+ 00a9f12c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f12c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f12c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9bde0 bytes 08610291
+ 00a9f12c bytes 08e13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-326a46c16e54f40b271e5054571afbb5"></a>

### [`00a9be08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9be08.md) → [`00a9f154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f154.md) FUN_00a9f154

採用 · 移動量 `+0x334c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0046ce38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce38.md) [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d144.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba4e4.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0046f068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046f068.md) [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`0047f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f374.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008bccc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bc/008bccc4.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.55% / 新版 96.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9f17c",
      "value": [
        "leaf",
        "ram:47d294:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9be30",
      "value": [
        "leaf",
        "ram:47b064:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00a9f17c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047b064"
      ]
    ]
  ],
  "added": [
    [
      "00a9f17c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0047d294"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9be08.md#insn-00a9be30) · [`00a9be3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9be08.md#insn-00a9be3c) · [`00a9be5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9be08.md#insn-00a9be5c)
- 新版 [`00a9f17c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f154.md#insn-00a9f17c) · [`00a9f188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f154.md#insn-00a9f188) · [`00a9f1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f154.md#insn-00a9f1a8)

~~~diff
- 00a9be30 ["INT_ADD", "register:40f0:8", ["const:a9be30:8", "const:4:8"]]
- 00a9be30 ["CALL", null, ["ram:47b064:8"]]
+ 00a9f17c ["INT_ADD", "register:40f0:8", ["const:a9f17c:8", "const:4:8"]]
+ 00a9f17c ["CALL", null, ["ram:47d294:8"]]
- 00a9be30 bytes 8d7ce797
+ 00a9f17c bytes 4678e797
- 00a9be3c ["INT_ADD", "register:40f0:8", ["const:a9be3c:8", "const:4:8"]]
- 00a9be3c ["CALL", null, ["callee:0047f374:8"]]
+ 00a9f188 ["INT_ADD", "register:40f0:8", ["const:a9f188:8", "const:4:8"]]
+ 00a9f188 ["CALL", null, ["callee:0047f374:8"]]
- 00a9be3c bytes c284e797
+ 00a9f188 bytes 7b80e797
- 00a9be5c ["INT_ADD", "register:40f0:8", ["const:a9be5c:8", "const:4:8"]]
- 00a9be5c ["CALL", null, ["callee:00854db4:8"]]
+ 00a9f1a8 ["INT_ADD", "register:40f0:8", ["const:a9f1a8:8", "const:4:8"]]
+ 00a9f1a8 ["CALL", null, ["callee:00854db4:8"]]
- 00a9be5c bytes fed9f697
+ 00a9f1a8 bytes 03d7f697
~~~


<a id="compare-35b117603ed64e17c6563dab7fae23b7"></a>

### [`00a9bea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bea8.md) → [`00a9f1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f1f4.md) FUN_00a9f1f4

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f208",
      "incomplete_value": false,
      "site": "00a9f20c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:e38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9bebc",
      "incomplete_value": false,
      "site": "00a9bec0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:118:8"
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
      "00a9f20c",
      "DATA",
      [
        "storage",
        "00c8e118",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f20c",
      "DATA",
      [
        "storage",
        "00c91e38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9beb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bea8.md#insn-00a9beb4) · [`00a9beb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bea8.md#insn-00a9beb8) · [`00a9bebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bea8.md#insn-00a9bebc)
- 新版 [`00a9f200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f1f4.md#insn-00a9f200) · [`00a9f204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f1f4.md#insn-00a9f204) · [`00a9f208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f1f4.md#insn-00a9f208)

~~~diff
- 00a9beb4 ["INT_ADD", "register:40f0:8", ["const:a9beb4:8", "const:4:8"]]
- 00a9beb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f200 ["INT_ADD", "register:40f0:8", ["const:a9f200:8", "const:4:8"]]
+ 00a9f200 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9beb4 bytes c3f40694
+ 00a9f200 bytes 38f60694
- 00a9beb8 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f204 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9beb8 bytes 880f00f0
+ 00a9f204 bytes 880f00d0
- 00a9bebc ["COPY", "tmp:0:8", ["const:118:8"]]
- 00a9bebc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bebc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bebc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f208 ["COPY", "tmp:0:8", ["const:e38:8"]]
+ 00a9f208 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f208 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f208 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9bebc bytes 08610491
+ 00a9f208 bytes 08e13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-913548a65c69aa0669904b2f413f914c"></a>

### [`00a9bee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bee4.md) → [`00a9f230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f230.md) FUN_00a9f230

採用 · 移動量 `+0x334c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00765320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765320.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`007673cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00767/007673cc.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 87.10% / 新版 87.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00a9f284",
      "incomplete_value": true,
      "site": "00a9f284",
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
      "definition_site": "00a9bf38",
      "incomplete_value": true,
      "site": "00a9bf38",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9f254",
      "value": [
        "leaf",
        "ram:7673cc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9bf08",
      "value": [
        "leaf",
        "ram:765320:8"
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
      "00a9f254",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00765320"
      ]
    ]
  ],
  "added": [
    [
      "00a9f254",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007673cc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9bf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bee4.md#insn-00a9bf08) · [`00a9bf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bee4.md#insn-00a9bf00) · [`00a9bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bee4.md#insn-00a9bf20)
- 新版 [`00a9f254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f230.md#insn-00a9f254) · [`00a9f24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f230.md#insn-00a9f24c) · [`00a9f26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f230.md#insn-00a9f26c)

~~~diff
- 00a9bf08 ["INT_ADD", "register:40f0:8", ["const:a9bf08:8", "const:4:8"]]
- 00a9bf08 ["CALL", null, ["ram:765320:8"]]
+ 00a9f254 ["INT_ADD", "register:40f0:8", ["const:a9f254:8", "const:4:8"]]
+ 00a9f254 ["CALL", null, ["ram:7673cc:8"]]
- 00a9bf08 bytes 0625f397
+ 00a9f254 bytes 5e20f397
- 00a9bf00 ["INT_ADD", "register:40f0:8", ["const:a9bf00:8", "const:4:8"]]
- 00a9bf00 ["CALL", null, ["callee:00854db4:8"]]
+ 00a9f24c ["INT_ADD", "register:40f0:8", ["const:a9f24c:8", "const:4:8"]]
+ 00a9f24c ["CALL", null, ["callee:00854db4:8"]]
- 00a9bf00 bytes d5d9f697
+ 00a9f24c bytes dad6f697
- 00a9bf20 ["INT_ADD", "register:40f0:8", ["const:a9bf20:8", "const:4:8"]]
- 00a9bf20 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a9f26c ["INT_ADD", "register:40f0:8", ["const:a9f26c:8", "const:4:8"]]
+ 00a9f26c ["CALL", null, ["callee:00c5cb00:8"]]
- 00a9bf20 bytes b0f40694
+ 00a9f26c bytes 25f60694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-227358e4dfccec5f0b0ad481a00d786e"></a>

### [`00a9bf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bf8c.md) → [`00a9f2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f2d8.md) FUN_00a9f2d8

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f2ec",
      "incomplete_value": false,
      "site": "00a9f2f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:eb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9bfa0",
      "incomplete_value": false,
      "site": "00a9bfa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:198:8"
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
      "00a9f2f0",
      "DATA",
      [
        "storage",
        "00c8e198",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f2f0",
      "DATA",
      [
        "storage",
        "00c91eb8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9bf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bf8c.md#insn-00a9bf98) · [`00a9bf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bf8c.md#insn-00a9bf9c) · [`00a9bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bf8c.md#insn-00a9bfa0)
- 新版 [`00a9f2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f2d8.md#insn-00a9f2e4) · [`00a9f2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f2d8.md#insn-00a9f2e8) · [`00a9f2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f2d8.md#insn-00a9f2ec)

~~~diff
- 00a9bf98 ["INT_ADD", "register:40f0:8", ["const:a9bf98:8", "const:4:8"]]
- 00a9bf98 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f2e4 ["INT_ADD", "register:40f0:8", ["const:a9f2e4:8", "const:4:8"]]
+ 00a9f2e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9bf98 bytes 8af40694
+ 00a9f2e4 bytes fff50694
- 00a9bf9c ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f2e8 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9bf9c bytes 880f00f0
+ 00a9f2e8 bytes 880f00d0
- 00a9bfa0 ["COPY", "tmp:0:8", ["const:198:8"]]
- 00a9bfa0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bfa0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9bfa0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f2ec ["COPY", "tmp:0:8", ["const:eb8:8"]]
+ 00a9f2ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f2ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f2ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9bfa0 bytes 08610691
+ 00a9f2ec bytes 08e13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0671eb9346b054fb7bdeedc1618c2384"></a>

### [`00a9bfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bfc8.md) → [`00a9f314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f314.md) FUN_00a9f314

採用 · 移動量 `+0x334c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00765320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765320.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`007673cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00767/007673cc.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call, call_target, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 87.10% / 新版 87.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00a9f368",
      "incomplete_value": true,
      "site": "00a9f368",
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
      "definition_site": "00a9c01c",
      "incomplete_value": true,
      "site": "00a9c01c",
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
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9f338",
      "value": [
        "leaf",
        "ram:7673cc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00a9bfec",
      "value": [
        "leaf",
        "ram:765320:8"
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
      "00a9f338",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00765320"
      ]
    ]
  ],
  "added": [
    [
      "00a9f338",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007673cc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9bfec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bfc8.md#insn-00a9bfec) · [`00a9bfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bfc8.md#insn-00a9bfe4) · [`00a9c004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9b/00a9bfc8.md#insn-00a9c004)
- 新版 [`00a9f338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f314.md#insn-00a9f338) · [`00a9f330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f314.md#insn-00a9f330) · [`00a9f350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f314.md#insn-00a9f350)

~~~diff
- 00a9bfec ["INT_ADD", "register:40f0:8", ["const:a9bfec:8", "const:4:8"]]
- 00a9bfec ["CALL", null, ["ram:765320:8"]]
+ 00a9f338 ["INT_ADD", "register:40f0:8", ["const:a9f338:8", "const:4:8"]]
+ 00a9f338 ["CALL", null, ["ram:7673cc:8"]]
- 00a9bfec bytes cd24f397
+ 00a9f338 bytes 2520f397
- 00a9bfe4 ["INT_ADD", "register:40f0:8", ["const:a9bfe4:8", "const:4:8"]]
- 00a9bfe4 ["CALL", null, ["callee:00854db4:8"]]
+ 00a9f330 ["INT_ADD", "register:40f0:8", ["const:a9f330:8", "const:4:8"]]
+ 00a9f330 ["CALL", null, ["callee:00854db4:8"]]
- 00a9bfe4 bytes 9cd9f697
+ 00a9f330 bytes a1d6f697
- 00a9c004 ["INT_ADD", "register:40f0:8", ["const:a9c004:8", "const:4:8"]]
- 00a9c004 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a9f350 ["INT_ADD", "register:40f0:8", ["const:a9f350:8", "const:4:8"]]
+ 00a9f350 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a9c004 bytes 77f40694
+ 00a9f350 bytes ecf50694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-687868709d3e6cb5ff3520ba4e873962"></a>

### [`00a9c070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c070.md) → [`00a9f3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f3bc.md) FUN_00a9f3bc

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f3e0",
      "incomplete_value": false,
      "site": "00a9f3e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:f38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c094",
      "incomplete_value": false,
      "site": "00a9c094",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:218:8"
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
      "00a9f3e0",
      "DATA",
      [
        "storage",
        "00c8e218",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f3e0",
      "DATA",
      [
        "storage",
        "00c91f38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9c084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c070.md#insn-00a9c084) · [`00a9c08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c070.md#insn-00a9c08c) · [`00a9c090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c070.md#insn-00a9c090)
- 新版 [`00a9f3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f3bc.md#insn-00a9f3d0) · [`00a9f3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f3bc.md#insn-00a9f3d8) · [`00a9f3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f3bc.md#insn-00a9f3dc)

~~~diff
- 00a9c084 ["INT_ADD", "register:40f0:8", ["const:a9c084:8", "const:4:8"]]
- 00a9c084 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f3d0 ["INT_ADD", "register:40f0:8", ["const:a9f3d0:8", "const:4:8"]]
+ 00a9f3d0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9c084 bytes 4ff40694
+ 00a9f3d0 bytes c4f50694
- 00a9c08c ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f3d8 ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9c08c bytes 880f00d0
+ 00a9f3d8 bytes 880f00d0
- 00a9c090 ["COPY", "tmp:0:8", ["const:218:8"]]
- 00a9c090 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c090 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c090 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f3dc ["COPY", "tmp:0:8", ["const:f38:8"]]
+ 00a9f3dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f3dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f3dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9c090 bytes 08610891
+ 00a9f3dc bytes 08e13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8afad9d3d61b40e08460946f1cd9bb05"></a>

### [`00a9c0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c0c0.md) → [`00a9f40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f40c.md) FUN_00a9f40c

採用 · 移動量 `+0x334c` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00a8f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f89c.md) [`00a92cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a92/00a92cc4.md) · 呼出先 10件 [`007647c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/007647c4.md) [`00888b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888b3c.md) [`00888b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888b44.md) [`00888b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888b4c.md) [`00b34464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b34/00b34464.md)
- 新版 呼出元 2件 [`00a92c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a92/00a92c14.md) [`00a96020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a96/00a96020.md) · 呼出先 10件 [`00766870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766870.md) [`0088b324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b324.md) [`0088b32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b32c.md) [`0088b334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b334.md) [`00b37da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b37/00b37da0.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.90% / 新版 85.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00a9f474",
      "incomplete_value": true,
      "site": "00a9f474",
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
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:e44:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c128",
      "incomplete_value": true,
      "site": "00a9c128",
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
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:18d:8"
              ]
            ]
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
      "definition_site": "00a9f448",
      "incomplete_value": true,
      "site": "00a9f450",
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
                "register:4098:8"
              ],
              [
                "leaf",
                "const:22a8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c0fc",
      "incomplete_value": true,
      "site": "00a9c104",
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
                "register:4098:8"
              ],
              [
                "leaf",
                "const:22a0:8"
              ]
            ]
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
      "definition_site": "00a9f480",
      "incomplete_value": false,
      "site": "00a9f488",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1154000:8"
          ],
          [
            "leaf",
            "const:2b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c134",
      "incomplete_value": false,
      "site": "00a9c13c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1125000:8"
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
      "00a9f460",
      "READ",
      [
        "storage",
        "002af18d",
        null,
        "string"
      ]
    ],
    [
      "00a9f480",
      "PARAM",
      [
        "storage",
        "01125448",
        null,
        "undefined1"
      ]
    ],
    [
      "00a9f4f0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007647c4"
      ]
    ]
  ],
  "added": [
    [
      "00a9f460",
      "READ",
      [
        "storage",
        "002afe44",
        null,
        "string"
      ]
    ],
    [
      "00a9f480",
      "PARAM",
      [
        "storage",
        "011542b8",
        null,
        "undefined1"
      ]
    ],
    [
      "00a9f4f0",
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

- 旧版 [`00a9c104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c0c0.md#insn-00a9c104) · [`00a9c13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c0c0.md#insn-00a9c13c) · [`00a9c16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c0c0.md#insn-00a9c16c)
- 新版 [`00a9f450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f40c.md#insn-00a9f450) · [`00a9f488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f40c.md#insn-00a9f488) · [`00a9f4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f40c.md#insn-00a9f4b8)

~~~diff
- 00a9c104 ["INT_ADD", "register:40f0:8", ["const:a9c104:8", "const:4:8"]]
- 00a9c104 ["CALL", null, ["callee:0088b324:8"]]
+ 00a9f450 ["INT_ADD", "register:40f0:8", ["const:a9f450:8", "const:4:8"]]
+ 00a9f450 ["CALL", null, ["callee:0088b324:8"]]
- 00a9c104 bytes 8eb2f797
+ 00a9f450 bytes b5aff797
- 00a9c13c ["INT_ADD", "register:40f0:8", ["const:a9c13c:8", "const:4:8"]]
- 00a9c13c ["CALL", null, ["callee:00b37da0:8"]]
+ 00a9f488 ["INT_ADD", "register:40f0:8", ["const:a9f488:8", "const:4:8"]]
+ 00a9f488 ["CALL", null, ["callee:00b37da0:8"]]
- 00a9c13c bytes ca600294
+ 00a9f488 bytes 46620294
- 00a9c16c ["INT_ADD", "register:40f0:8", ["const:a9c16c:8", "const:4:8"]]
- 00a9c16c ["CALL", null, ["callee:0088b324:8"]]
+ 00a9f4b8 ["INT_ADD", "register:40f0:8", ["const:a9f4b8:8", "const:4:8"]]
+ 00a9f4b8 ["CALL", null, ["callee:0088b324:8"]]
- 00a9c16c bytes 74b2f797
+ 00a9f4b8 bytes 9baff797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd5a8cfabd2b55a9eec0de46dc44a7af"></a>

### [`00a9c254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c254.md) → [`00a9f5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f5a0.md) FUN_00a9f5a0

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f5c4",
      "incomplete_value": false,
      "site": "00a9f5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c91000:8"
          ],
          [
            "leaf",
            "const:fb8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c278",
      "incomplete_value": false,
      "site": "00a9c278",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:298:8"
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
      "00a9f5c4",
      "DATA",
      [
        "storage",
        "00c8e298",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f5c4",
      "DATA",
      [
        "storage",
        "00c91fb8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9c268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c254.md#insn-00a9c268) · [`00a9c270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c254.md#insn-00a9c270) · [`00a9c274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c254.md#insn-00a9c274)
- 新版 [`00a9f5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f5a0.md#insn-00a9f5b4) · [`00a9f5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f5a0.md#insn-00a9f5bc) · [`00a9f5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f5a0.md#insn-00a9f5c0)

~~~diff
- 00a9c268 ["INT_ADD", "register:40f0:8", ["const:a9c268:8", "const:4:8"]]
- 00a9c268 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f5b4 ["INT_ADD", "register:40f0:8", ["const:a9f5b4:8", "const:4:8"]]
+ 00a9f5b4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9c268 bytes d6f30694
+ 00a9f5b4 bytes 4bf50694
- 00a9c270 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f5bc ["COPY", "register:4040:8", ["const:c91000:8"]]
- 00a9c270 bytes 880f00d0
+ 00a9f5bc bytes 880f00d0
- 00a9c274 ["COPY", "tmp:0:8", ["const:298:8"]]
- 00a9c274 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c274 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c274 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f5c0 ["COPY", "tmp:0:8", ["const:fb8:8"]]
+ 00a9f5c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f5c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f5c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9c274 bytes 08610a91
+ 00a9f5c0 bytes 08e13e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5733cb5195953e06dd8b27323a3b91ca"></a>

### [`00a9c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c394.md) → [`00a9f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f6e0.md) FUN_00a9f6e0

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f704",
      "incomplete_value": false,
      "site": "00a9f704",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c3b8",
      "incomplete_value": false,
      "site": "00a9c3b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:318:8"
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
      "00a9f704",
      "DATA",
      [
        "storage",
        "00c8e318",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f704",
      "DATA",
      [
        "storage",
        "00c92038",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9c3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c394.md#insn-00a9c3a8) · [`00a9c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c394.md#insn-00a9c3b0) · [`00a9c3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c394.md#insn-00a9c3b4)
- 新版 [`00a9f6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f6e0.md#insn-00a9f6f4) · [`00a9f6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f6e0.md#insn-00a9f6fc) · [`00a9f700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f6e0.md#insn-00a9f700)

~~~diff
- 00a9c3a8 ["INT_ADD", "register:40f0:8", ["const:a9c3a8:8", "const:4:8"]]
- 00a9c3a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f6f4 ["INT_ADD", "register:40f0:8", ["const:a9f6f4:8", "const:4:8"]]
+ 00a9f6f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9c3a8 bytes 86f30694
+ 00a9f6f4 bytes fbf40694
- 00a9c3b0 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f6fc ["COPY", "register:4040:8", ["const:c92000:8"]]
- 00a9c3b0 bytes 880f00d0
+ 00a9f6fc bytes 880f00f0
- 00a9c3b4 ["COPY", "tmp:0:8", ["const:318:8"]]
- 00a9c3b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c3b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c3b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f700 ["COPY", "tmp:0:8", ["const:38:8"]]
+ 00a9f700 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f700 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f700 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9c3b4 bytes 08610c91
+ 00a9f700 bytes 08e10091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29f2c38f8c0d64f823be62e29d862753"></a>

### [`00a9c4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c4bc.md) → [`00a9f808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f808.md) FUN_00a9f808

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f82c",
      "incomplete_value": false,
      "site": "00a9f82c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c4e0",
      "incomplete_value": false,
      "site": "00a9c4e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:398:8"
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
      "00a9f82c",
      "DATA",
      [
        "storage",
        "00c8e398",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f82c",
      "DATA",
      [
        "storage",
        "00c920b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9c4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c4bc.md#insn-00a9c4d0) · [`00a9c4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c4bc.md#insn-00a9c4d8) · [`00a9c4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c4bc.md#insn-00a9c4dc)
- 新版 [`00a9f81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f808.md#insn-00a9f81c) · [`00a9f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f808.md#insn-00a9f824) · [`00a9f828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f808.md#insn-00a9f828)

~~~diff
- 00a9c4d0 ["INT_ADD", "register:40f0:8", ["const:a9c4d0:8", "const:4:8"]]
- 00a9c4d0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f81c ["INT_ADD", "register:40f0:8", ["const:a9f81c:8", "const:4:8"]]
+ 00a9f81c ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9c4d0 bytes 3cf30694
+ 00a9f81c bytes b1f40694
- 00a9c4d8 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f824 ["COPY", "register:4040:8", ["const:c92000:8"]]
- 00a9c4d8 bytes 880f00d0
+ 00a9f824 bytes 880f00f0
- 00a9c4dc ["COPY", "tmp:0:8", ["const:398:8"]]
- 00a9c4dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c4dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c4dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f828 ["COPY", "tmp:0:8", ["const:b8:8"]]
+ 00a9f828 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f828 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f828 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9c4dc bytes 08610e91
+ 00a9f828 bytes 08e10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-963b249a7f428ded4e6063f2f5b6e796"></a>

### [`00a9c4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c4f0.md) → [`00a9f83c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f83c.md) FUN_00a9f83c

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f848",
      "incomplete_value": false,
      "site": "00a9f848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c4fc",
      "incomplete_value": false,
      "site": "00a9c4fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:398:8"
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
      "00a9f848",
      "DATA",
      [
        "storage",
        "00c8e398",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f848",
      "DATA",
      [
        "storage",
        "00c920b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9c4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c4f0.md#insn-00a9c4f4) · [`00a9c4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c4f0.md#insn-00a9c4f8)
- 新版 [`00a9f840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f83c.md#insn-00a9f840) · [`00a9f844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f83c.md#insn-00a9f844)

~~~diff
- 00a9c4f4 ["COPY", "register:4048:8", ["const:c8e000:8"]]
+ 00a9f840 ["COPY", "register:4048:8", ["const:c92000:8"]]
- 00a9c4f4 bytes 890f00d0
+ 00a9f840 bytes 890f00f0
- 00a9c4f8 ["COPY", "tmp:0:8", ["const:398:8"]]
- 00a9c4f8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00a9c4f8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00a9c4f8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00a9f844 ["COPY", "tmp:0:8", ["const:b8:8"]]
+ 00a9f844 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00a9f844 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00a9f844 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00a9c4f8 bytes 29610e91
+ 00a9f844 bytes 29e10291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-221f2875afc37a505cf8ea62902dc334"></a>

### [`00a9c5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c5c4.md) → [`00a9f910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f910.md) FUN_00a9f910

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00a9f934",
      "incomplete_value": false,
      "site": "00a9f934",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:138:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9c5e8",
      "incomplete_value": false,
      "site": "00a9c5e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:418:8"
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
      "00a9f934",
      "DATA",
      [
        "storage",
        "00c8e418",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00a9f934",
      "DATA",
      [
        "storage",
        "00c92138",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9c5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c5c4.md#insn-00a9c5d8) · [`00a9c5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c5c4.md#insn-00a9c5e0) · [`00a9c5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c5c4.md#insn-00a9c5e4)
- 新版 [`00a9f924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f910.md#insn-00a9f924) · [`00a9f92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f910.md#insn-00a9f92c) · [`00a9f930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f910.md#insn-00a9f930)

~~~diff
- 00a9c5d8 ["INT_ADD", "register:40f0:8", ["const:a9c5d8:8", "const:4:8"]]
- 00a9c5d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a9f924 ["INT_ADD", "register:40f0:8", ["const:a9f924:8", "const:4:8"]]
+ 00a9f924 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a9c5d8 bytes faf20694
+ 00a9f924 bytes 6ff40694
- 00a9c5e0 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00a9f92c ["COPY", "register:4040:8", ["const:c92000:8"]]
- 00a9c5e0 bytes 880f00d0
+ 00a9f92c bytes 880f00f0
- 00a9c5e4 ["COPY", "tmp:0:8", ["const:418:8"]]
- 00a9c5e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c5e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9c5e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00a9f930 ["COPY", "tmp:0:8", ["const:138:8"]]
+ 00a9f930 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f930 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00a9f930 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9c5e4 bytes 08611091
+ 00a9f930 bytes 08e10491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91118a61d5fe903a01797530fe68845d"></a>

### [`00a9cfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9cfbc.md) → [`00aa0300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0300.md) _INIT_232

採用 · 移動量 `+0x3344` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00aa033c",
      "incomplete_value": true,
      "site": "00aa0358",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:cf6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9cff8",
      "incomplete_value": true,
      "site": "00a9d014",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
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
      "definition_site": "00aa0360",
      "incomplete_value": true,
      "site": "00aa037c",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:d09:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9d01c",
      "incomplete_value": true,
      "site": "00a9d038",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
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
      "definition_site": "00aa0380",
      "incomplete_value": true,
      "site": "00aa039c",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:abc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9d03c",
      "incomplete_value": true,
      "site": "00a9d058",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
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
      "00aa033c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "00aa0360",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "00aa0380",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aa033c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00aa0360",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "00aa0380",
      "READ",
      [
        "storage",
        "002b9abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9d11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9cfbc.md#insn-00a9d11c) · [`00a9d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9cfbc.md#insn-00a9d1f0) · [`00a9cfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9cfbc.md#insn-00a9cfe4)
- 新版 [`00aa0460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0300.md#insn-00aa0460) · [`00aa0534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0300.md#insn-00aa0534) · [`00aa0328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0300.md#insn-00aa0328)

~~~diff
- 00a9d11c ["INT_ADD", "register:40f0:8", ["const:a9d11c:8", "const:4:8"]]
- 00a9d11c ["CALL", null, ["callee:0043dd98:8"]]
+ 00aa0460 ["INT_ADD", "register:40f0:8", ["const:aa0460:8", "const:4:8"]]
+ 00aa0460 ["CALL", null, ["callee:0043dd98:8"]]
- 00a9d11c bytes 937ae697
+ 00aa0460 bytes 4e76e697
- 00a9d1f0 ["INT_ADD", "register:40f0:8", ["const:a9d1f0:8", "const:4:8"]]
- 00a9d1f0 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00aa0534 ["INT_ADD", "register:40f0:8", ["const:aa0534:8", "const:4:8"]]
+ 00aa0534 ["CALL", null, ["callee:00c5ca80:8"]]
- 00a9d1f0 bytes dcef0694
+ 00aa0534 bytes 53f10694
- 00a9cfe4 ["COPY", "register:4098:8", ["const:1125000:8"]]
+ 00aa0328 ["COPY", "register:4098:8", ["const:1154000:8"]]
- 00a9cfe4 bytes 533400b0
+ 00aa0328 bytes b3350090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b739644633e03992cba48ffa31e6b857"></a>

### [`00a9d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d34c.md) → [`00aa0690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0690.md) FUN_00aa0690

採用 · 移動量 `+0x3344` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00b1c134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b1c/00b1c134.md) · 呼出先 20件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`00b1fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b1f/00b1fa50.md) · 呼出先 20件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 93.97% / 新版 93.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 8件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00aa06d4",
      "incomplete_value": false,
      "site": "00aa06d8",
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
            "const:988:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9d390",
      "incomplete_value": false,
      "site": "00a9d394",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c66000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00aa0708",
      "incomplete_value": true,
      "site": "00aa0728",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:8a6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9d3c4",
      "incomplete_value": true,
      "site": "00a9d3e4",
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
                "const:ac6:8"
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
      "definition_site": "00aa086c",
      "incomplete_value": true,
      "site": "00aa087c",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:ee4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00a9d528",
      "incomplete_value": true,
      "site": "00a9d538",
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
                "const:2a8000:8"
              ],
              [
                "leaf",
                "const:285:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 39,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aa06d8",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "00aa0708",
      "READ",
      [
        "storage",
        "002b6ac6",
        null,
        "string"
      ]
    ],
    [
      "00aa086c",
      "READ",
      [
        "storage",
        "002a8285",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aa06d8",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00aa0708",
      "READ",
      [
        "storage",
        "002b78a6",
        null,
        "string"
      ]
    ],
    [
      "00aa086c",
      "READ",
      [
        "storage",
        "002a8ee4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00a9d384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d34c.md#insn-00a9d384) · [`00a9d38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d34c.md#insn-00a9d38c) · [`00a9d390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d34c.md#insn-00a9d390)
- 新版 [`00aa06c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0690.md#insn-00aa06c8) · [`00aa06d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0690.md#insn-00aa06d0) · [`00aa06d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0690.md#insn-00aa06d4)

~~~diff
- 00a9d384 ["INT_ADD", "register:40f0:8", ["const:a9d384:8", "const:4:8"]]
- 00a9d384 ["CALL", null, ["callee:0048a3c0:8"]]
+ 00aa06c8 ["INT_ADD", "register:40f0:8", ["const:aa06c8:8", "const:4:8"]]
+ 00aa06c8 ["CALL", null, ["callee:0048a3c0:8"]]
- 00a9d384 bytes 83abe797
+ 00aa06c8 bytes 3ea7e797
- 00a9d38c ["COPY", "register:4040:8", ["const:c66000:8"]]
+ 00aa06d0 ["COPY", "register:4040:8", ["const:c69000:8"]]
- 00a9d38c bytes 480e00b0
+ 00aa06d0 bytes 480e00b0
- 00a9d390 ["COPY", "tmp:0:8", ["const:68:8"]]
- 00a9d390 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00a9d390 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00a9d390 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00aa06d4 ["COPY", "tmp:0:8", ["const:988:8"]]
+ 00aa06d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00aa06d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00aa06d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00a9d390 bytes 08a10191
+ 00aa06d4 bytes 08212691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-691dfd1766bfaec42c12b00e3ec6863c"></a>

### [`00aa00d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa00d4.md) → [`00aa3418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3418.md) FUN_00aa3418

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a9d9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d9d8.md) · 呼出先 16件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00805170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00805/00805170.md) [`00807558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00807/00807558.md) [`00807710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00807/00807710.md)
- 新版 呼出元 1件 [`00aa0d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0d1c.md) · 呼出先 16件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00803968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803968.md) [`008077f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00807/008077f0.md) [`00809be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00809/00809be0.md) [`00809d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00809/00809d98.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 92.52% / 新版 92.52%

CFGの説明率　旧版 90.11% / 新版 92.13%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 8件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa026c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00aa35b0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa0214"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aa34a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009aaac8"
      ]
    ],
    [
      "unmatched:00aa0200",
      "READ",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa0214",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa3738"
      ]
    ]
  ],
  "added": [
    [
      "00aa34a8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "009adc0c"
      ]
    ],
    [
      "00aa3544",
      "READ",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "00aa3558",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa3738"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa0128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa00d4.md#insn-00aa0128) · [`00aa0164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa00d4.md#insn-00aa0164) · [`00aa0214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa00d4.md#insn-00aa0214)
- 新版 [`00aa346c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3418.md#insn-00aa346c) · [`00aa34a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3418.md#insn-00aa34a8)

~~~diff
- 00aa0128 ["INT_ADD", "register:40f0:8", ["const:aa0128:8", "const:4:8"]]
- 00aa0128 ["CALL", null, ["callee:009b1e30:8"]]
+ 00aa346c ["INT_ADD", "register:40f0:8", ["const:aa346c:8", "const:4:8"]]
+ 00aa346c ["CALL", null, ["callee:009b1e30:8"]]
- 00aa0128 bytes f03afc97
+ 00aa346c bytes 713afc97
- 00aa0164 ["INT_ADD", "register:40f0:8", ["const:aa0164:8", "const:4:8"]]
- 00aa0164 ["CALL", null, ["ram:9aaac8:8"]]
+ 00aa34a8 ["INT_ADD", "register:40f0:8", ["const:aa34a8:8", "const:4:8"]]
+ 00aa34a8 ["CALL", null, ["ram:9adc0c:8"]]
- 00aa0164 bytes 592afc97
+ 00aa34a8 bytes d929fc97
- 00aa0214 ["INT_NOTEQUAL", "tmp:0:1", ["register:4050:8", "const:0:8"]]
- 00aa0214 ["CBRANCH", null, ["local:b53:8", "tmp:0:1"]]
- 00aa0214 bytes 0a0f00b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39226939b71db008d206f7342ebb2885"></a>

### [`00aa0944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0944.md) → [`00aa3c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3c88.md) FUN_00aa3c88

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa0704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0704.md) · 呼出先 8件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`006162e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md) [`00aa1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md) [`00aa2264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2264.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00aa3a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3a48.md) · 呼出先 8件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0061832c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/0061832c.md) [`00aa4894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4894.md) [`00aa55a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa55a8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 96.52% / 新版 96.52%

CFGの説明率　旧版 93.90% / 新版 90.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa0974"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa0978"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa0978"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa0974",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa0b04",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa3cb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ],
    [
      "00aa3e48",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa0974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0944.md#insn-00aa0974) · [`00aa0978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0944.md#insn-00aa0978) · [`00aa097c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0944.md#insn-00aa097c)

~~~diff
- 00aa0974 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00aa0974 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00aa0974 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aa0974 bytes a8831ff8
- 00aa0978 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00aa0978 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00aa0978 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00aa0978 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00aa0978 bytes 7f7e00a9
- 00aa097c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:10:8"]]
- 00aa097c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00aa097c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00aa097c bytes 7f0a00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f07a40fdbc4a148955c2ebe6d013f8f5"></a>

### [`00aa0d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0d0c.md) → [`00aa4050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4050.md) FUN_00aa4050

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00764198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764198.md) · 呼出先 21件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md)
- 新版 呼出元 1件 [`00766248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766248.md) · 呼出先 21件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 96.93% / 新版 96.93%

CFGの説明率　旧版 87.65% / 新版 86.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa12ec"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa12f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00aa4630"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aa4324",
      "PARAM",
      [
        "storage",
        "002bc7a5",
        null,
        null
      ]
    ],
    [
      "00aa4504",
      "READ",
      [
        "storage",
        "00c9bfd0",
        null,
        "pointer"
      ]
    ],
    [
      "00aa4554",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00aa4324",
      "PARAM",
      [
        "storage",
        "002bd54c",
        null,
        null
      ]
    ],
    [
      "00aa4504",
      "READ",
      [
        "storage",
        "00c9fcf0",
        null,
        "pointer"
      ]
    ],
    [
      "00aa4554",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa0db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0d0c.md#insn-00aa0db0) · [`00aa1138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0d0c.md#insn-00aa1138) · [`00aa12ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0d0c.md#insn-00aa12ec)
- 新版 [`00aa40f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4050.md#insn-00aa40f4) · [`00aa447c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4050.md#insn-00aa447c)

~~~diff
- 00aa0db0 ["INT_ADD", "register:40f0:8", ["const:aa0db0:8", "const:4:8"]]
- 00aa0db0 ["CALL", null, ["callee:00564c94:8"]]
+ 00aa40f4 ["INT_ADD", "register:40f0:8", ["const:aa40f4:8", "const:4:8"]]
+ 00aa40f4 ["CALL", null, ["callee:00564c94:8"]]
- 00aa0db0 bytes 2d07eb97
+ 00aa40f4 bytes e802eb97
- 00aa1138 ["INT_ADD", "register:40f0:8", ["const:aa1138:8", "const:4:8"]]
- 00aa1138 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00aa447c ["INT_ADD", "register:40f0:8", ["const:aa447c:8", "const:4:8"]]
+ 00aa447c ["CALL", null, ["callee:00c5cb00:8"]]
- 00aa1138 bytes 2ae00694
+ 00aa447c bytes a1e10694
- 00aa12ec ["COPY", "tmp:0:8", ["const:0:8"]]
- 00aa12ec ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00aa12ec ["INT_ADD", "register:4040:8", ["register:4040:8", "const:8:8"]]
- 00aa12ec ["STORE", null, ["const:1b1:8", "register:4040:8", "tmp:1:8"]]
- 00aa12ec bytes 1f8d00f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecbb68ed40308067965300d619e2f086"></a>

### [`00aa1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md) → [`00aa4894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4894.md) FUN_00aa4894

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa0944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0944.md) · 呼出先 18件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`006162e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`00728130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728130.md)
- 新版 呼出元 1件 [`00aa3c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3c88.md) · 呼出先 18件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0061832c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/0061832c.md) [`00678ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ea4.md) [`0072a25c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072a25c.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 95.44% / 新版 95.44%

CFGの説明率　旧版 84.89% / 新版 85.51%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 4件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 4件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa15a4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa15a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa15ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa159c",
      "READ",
      [
        "storage",
        "002c4170",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00aa15a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x150]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa15f0",
      "READ",
      [
        "storage",
        "002c3e80",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00aa48e0",
      "READ",
      [
        "storage",
        "002c4e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00aa48ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x150]",
        null,
        null
      ]
    ],
    [
      "00aa4934",
      "READ",
      [
        "storage",
        "002c4b28",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa15a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md#insn-00aa15a4) · [`00aa15a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md#insn-00aa15a8) · [`00aa15ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md#insn-00aa15ac)

~~~diff
- 00aa15a4 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:8:8"]]
- 00aa15a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00aa15a4 bytes 090800b9
- 00aa15a8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:a0:8"]]
- 00aa15a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 00aa15a8 bytes e8a300b9
- 00aa15ac ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00aa15ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:8"]]
- 00aa15ac bytes 000000fd
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53072e7385952c3856bfe772896e51d2"></a>

### [`00aa2264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2264.md) → [`00aa55a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa55a8.md) FUN_00aa55a8

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa0944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0944.md) · 呼出先 12件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`006162e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162e0.md) [`00674b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00674/00674b24.md) [`00675f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/00675f40.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md)
- 新版 呼出元 1件 [`00aa3c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3c88.md) · 呼出先 12件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`0061832c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/0061832c.md) [`00676b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00676/00676b68.md) [`00677f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00677/00677f84.md) [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 93.64% / 新版 93.64%

CFGの説明率　旧版 91.94% / 新版 67.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa244c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00aa5790"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00aa5748",
      "value": [
        "leaf",
        "ram:a6a520:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00aa2404",
      "value": [
        "leaf",
        "ram:a670d4:8"
      ]
    },
    "ordinal": 10,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aa5748",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ],
    [
      "unmatched:00aa2434",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "unmatched:00aa244c",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa5748",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a6a520"
      ]
    ],
    [
      "00aa5778",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ],
    [
      "00aa5790",
      "WRITE",
      [
        "storage",
        "Stack[-0x90]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa2404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2264.md#insn-00aa2404) · [`00aa2434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2264.md#insn-00aa2434) · [`00aa244c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2264.md#insn-00aa244c)
- 新版 [`00aa5748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa55a8.md#insn-00aa5748)

~~~diff
- 00aa2404 ["INT_ADD", "register:40f0:8", ["const:aa2404:8", "const:4:8"]]
- 00aa2404 ["CALL", null, ["ram:a670d4:8"]]
+ 00aa5748 ["INT_ADD", "register:40f0:8", ["const:aa5748:8", "const:4:8"]]
+ 00aa5748 ["CALL", null, ["ram:a6a520:8"]]
- 00aa2404 bytes 3413ff97
+ 00aa5748 bytes 7613ff97
- 00aa2434 ["INT_ADD", "register:40f0:8", ["const:aa2434:8", "const:4:8"]]
- 00aa2434 ["CALL", null, ["callee:00c5cae0:8"]]
- 00aa2434 bytes 63db0694
- 00aa244c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 00aa244c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aa244c bytes e81b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0413372ddaaa43ed69abf29c424716a0"></a>

### [`00aa26d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa26d4.md) → [`00aa5a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa5a18.md) FUN_00aa5a18

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00aa2d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2d88.md) [`00aa2f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2f30.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00aa4894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4894.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00aa60cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa60cc.md) [`00aa6274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6274.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 98.33% / 新版 98.33%

CFGの説明率　旧版 69.23% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00aa2764",
      "incomplete_value": true,
      "site": "00aa276c",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa27bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00aa5b00"
    },
    "old": null
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00aa276c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa26d4.md#insn-00aa276c) · [`00aa27bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa26d4.md#insn-00aa27bc)
- 新版 [`00aa5ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa5a18.md#insn-00aa5ab0) · [`00aa5b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa5a18.md#insn-00aa5b00)

~~~diff
- 00aa276c ["INT_ADD", "register:40f0:8", ["const:aa276c:8", "const:4:8"]]
- 00aa276c ["CALL", null, ["callee:00aa6274:8"]]
+ 00aa5ab0 ["INT_ADD", "register:40f0:8", ["const:aa5ab0:8", "const:4:8"]]
+ 00aa5ab0 ["CALL", null, ["callee:00aa6274:8"]]
- 00aa276c bytes f1010094
+ 00aa5ab0 bytes f1010094
- 00aa27bc ["COPY", "register:0:8", ["register:40f0:8"]]
- 00aa27bc ["RETURN", null, ["register:0:8"]]
- 00aa27bc bytes c0035fd6
+ 00aa5b00 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00aa5b00 ["RETURN", null, ["register:0:8"]]
+ 00aa5b00 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e7b74d585ed409a638e628b7ee69763"></a>

### [`00aa27ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa27ec.md) → [`00aa5b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa5b30.md) FUN_00aa5b30

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00aa4894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4894.md) · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.19% / 新版 83.19%

CFGの説明率　旧版 40.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 2件, `unresolved_branch_alignment` 5件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2858"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2864"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2868"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa284c",
      "READ",
      [
        "storage",
        "002c21b0",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa2858",
      "WRITE",
      [
        "storage",
        "Stack[-0xa0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa285c",
      "READ",
      [
        "storage",
        "002c2d90",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa5b90",
      "READ",
      [
        "storage",
        "002c2e60",
        null,
        null
      ]
    ],
    [
      "00aa5b9c",
      "WRITE",
      [
        "storage",
        "Stack[-0xa0]",
        null,
        null
      ]
    ],
    [
      "00aa5ba0",
      "READ",
      [
        "storage",
        "002c3a40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa2858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa27ec.md#insn-00aa2858) · [`00aa2864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa27ec.md#insn-00aa2864) · [`00aa2868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa27ec.md#insn-00aa2868)

~~~diff
- 00aa2858 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 00aa2858 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa2858 bytes e013803d
- 00aa2864 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00aa2864 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffd8:8"]]
- 00aa2864 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aa2864 bytes a8831df8
- 00aa2868 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 00aa2868 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa2868 bytes e00f803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2825bb987e41515588bb828c2faf746"></a>

### [`00aa2bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2bac.md) → [`00aa5ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa5ef0.md) FUN_00aa5ef0

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a9d34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d34c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00aa2d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2d74.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00aa0690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0690.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00aa60b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa60b8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_store_alignment

命令の説明率　旧版 88.60% / 新版 88.60%

CFGの説明率　旧版 64.52% / 新版 68.97%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2c80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2c88"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2c88"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00aa2c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2bac.md#insn-00aa2c4c) · [`00aa2c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2bac.md#insn-00aa2c80) · [`00aa2c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2bac.md#insn-00aa2c88)
- 新版 [`00aa5f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa5ef0.md#insn-00aa5f90)

~~~diff
- 00aa2c4c ["INT_ADD", "register:40f0:8", ["const:aa2c4c:8", "const:4:8"]]
- 00aa2c4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00aa5f90 ["INT_ADD", "register:40f0:8", ["const:aa5f90:8", "const:4:8"]]
+ 00aa5f90 ["CALL", null, ["callee:00c5cae0:8"]]
- 00aa2c4c bytes 5dd90694
+ 00aa5f90 bytes d4da0694
- 00aa2c80 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:8:8"]]
- 00aa2c80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa2c80 bytes 2081803c
- 00aa2c88 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00aa2c88 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00aa2c88 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00aa2c88 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00aa2c88 bytes 9ffe01a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e1078cda8c38822713060238dcf5654"></a>

### [`00aa2f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2f30.md) → [`00aa6274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6274.md) FUN_00aa6274

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00aa26d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa26d4.md) [`00aa3094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3094.md) · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`00aa5a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa5/00aa5a18.md) [`00aa63d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa63d8.md) · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 14.29% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2fa0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00aa62e4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa2f7c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa2f7c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa62f0"
      ]
    ]
  ],
  "added": [
    [
      "00aa62c0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa62f0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa2f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2f30.md#insn-00aa2f7c) · [`00aa2fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2f30.md#insn-00aa2fa0) · [`00aa2fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2f30.md#insn-00aa2fa4)
- 新版 [`00aa62e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6274.md#insn-00aa62e8)

~~~diff
- 00aa2f7c ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00aa2f7c bytes 80010054
- 00aa2fa0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:38:8"]]
- 00aa2fa0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00aa2fa0 bytes 951e00f9
- 00aa2fa4 ["INT_ADD", "register:40f0:8", ["const:aa2fa4:8", "const:4:8"]]
- 00aa2fa4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00aa62e8 ["INT_ADD", "register:40f0:8", ["const:aa62e8:8", "const:4:8"]]
+ 00aa62e8 ["CALL", null, ["callee:00c5cc50:8"]]
- 00aa2fa4 bytes e3d80694
+ 00aa62e8 bytes 5ada0694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78c26c546400c4ce104567a3835e772f"></a>

### [`00aa3044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3044.md) → [`00aa6388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6388.md) FUN_00aa6388

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 2件 [`00aa1550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa1/00aa1550.md) [`00aa3044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3044.md) · 呼出先 2件 [`00aa3044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3044.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00aa4894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4894.md) [`00aa6388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6388.md) · 呼出先 2件 [`00aa6388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6388.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00aa3044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3044.md#insn-00aa3044) · [`00aa3060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3044.md#insn-00aa3060) · [`00aa306c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3044.md#insn-00aa306c)
- 新版 [`00aa6388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6388.md#insn-00aa6388) · [`00aa63a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6388.md#insn-00aa63a4) · [`00aa63b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6388.md#insn-00aa63b0)

~~~diff
- 00aa3044 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00aa3044 ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00aa6388 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00aa6388 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00aa3044 bytes 610200b4
+ 00aa6388 bytes 610200b4
- 00aa3060 ["INT_ADD", "register:40f0:8", ["const:aa3060:8", "const:4:8"]]
- 00aa3060 ["CALL", null, ["local:b0:8"]]
+ 00aa63a4 ["INT_ADD", "register:40f0:8", ["const:aa63a4:8", "const:4:8"]]
+ 00aa63a4 ["CALL", null, ["local:b0:8"]]
- 00aa3060 bytes f9ffff97
+ 00aa63a4 bytes f9ffff97
- 00aa306c ["INT_ADD", "register:40f0:8", ["const:aa306c:8", "const:4:8"]]
- 00aa306c ["CALL", null, ["local:b0:8"]]
+ 00aa63b0 ["INT_ADD", "register:40f0:8", ["const:aa63b0:8", "const:4:8"]]
+ 00aa63b0 ["CALL", null, ["local:b0:8"]]
- 00aa306c bytes f6ffff97
+ 00aa63b0 bytes f6ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46a14601e243452a79e160c586c64d21"></a>

### [`00aa31b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa31b0.md) → [`00aa64f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa64f4.md) _INIT_233

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 60.45% / 新版 60.45%

CFGの説明率　旧版 55.88% / 新版 52.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 31件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa31e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa31f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa31f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa31e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa31ec",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa31f4",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa6524",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00aa6530",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00aa6538",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa31e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa31b0.md#insn-00aa31e0) · [`00aa31f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa31b0.md#insn-00aa31f4) · [`00aa31f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa31b0.md#insn-00aa31f8)

~~~diff
- 00aa31e0 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00aa31e0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00aa31e0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aa31e0 bytes a9831ff8
- 00aa31f4 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00aa31f4 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00aa31f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00aa31f4 bytes ea130278
- 00aa31f8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00aa31f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00aa31f8 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d443d9f466c9e010bde1b0a7380d33ca"></a>

### [`00aa3540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3540.md) → [`00aa6884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6884.md) _INIT_234

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.36% / 新版 68.36%

CFGの説明率　旧版 67.65% / 新版 67.65%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 25件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa3570"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa3598"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa35bc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa3570",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa357c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa3598",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa68b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00aa68c0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00aa68dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa3570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3540.md#insn-00aa3570) · [`00aa3598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3540.md#insn-00aa3598) · [`00aa35bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3540.md#insn-00aa35bc)

~~~diff
- 00aa3570 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00aa3570 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00aa3570 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aa3570 bytes a9831ff8
- 00aa3598 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00aa3598 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa3598 bytes e013813c
- 00aa35bc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00aa35bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa35bc bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab80635234d957d40da4d9bb439592b9"></a>

### [`00aa38d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa38d0.md) → [`00aa6c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa6c14.md) FUN_00aa6c14

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 16件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 16件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 66.37% / 新版 66.37%

CFGの説明率　旧版 29.03% / 新版 22.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `store_condition` 2件, `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 4件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa38e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa38e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa38e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa38e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa38e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa3900",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa6c28",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00aa6c2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00aa6c44",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa38e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa38d0.md#insn-00aa38e4) · [`00aa38e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa38d0.md#insn-00aa38e8) · [`00aa3900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa38d0.md#insn-00aa3900)

~~~diff
- 00aa38e4 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00aa38e4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00aa38e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1c0:8"]]
- 00aa38e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa38e4 bytes f6571ca9
- 00aa38e8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00aa38e8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00aa38e8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1d0:8"]]
- 00aa38e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa38e8 bytes f44f1da9
- 00aa3900 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00aa3900 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00aa3900 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aa3900 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d41ecb18574d44fa32fd14ebf8dd8d2"></a>

### [`00aa3d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3d00.md) → [`00aa7044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7044.md) FUN_00aa7044

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`0086d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`0086f9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00aa7058",
      "incomplete_value": true,
      "site": "00aa705c",
      "value": [
        "INT_SUB",
        "8",
        [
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
                "const:20:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aa3d14",
      "incomplete_value": true,
      "site": "00aa3d18",
      "value": [
        "INT_SUB",
        "8",
        [
          [
            "live",
            "register:4098:8"
          ],
          [
            "leaf",
            "const:8:8"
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
      "definition_site": "00aa7054",
      "incomplete_value": true,
      "site": "00aa705c",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa3d2c"
    }
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00aa3d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3d00.md#insn-00aa3d18) · [`00aa3d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3d00.md#insn-00aa3d2c)
- 新版 [`00aa705c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7044.md#insn-00aa705c) · [`00aa7070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7044.md#insn-00aa7070)

~~~diff
- 00aa3d18 ["INT_ADD", "register:40f0:8", ["const:aa3d18:8", "const:4:8"]]
- 00aa3d18 ["CALL", null, ["callee:0086f9c8:8"]]
+ 00aa705c ["INT_ADD", "register:40f0:8", ["const:aa705c:8", "const:4:8"]]
+ 00aa705c ["CALL", null, ["callee:0086f9c8:8"]]
- 00aa3d18 bytes 3025f797
+ 00aa705c bytes 5b22f797
- 00aa3d2c ["COPY", "register:0:8", ["register:40f0:8"]]
- 00aa3d2c ["RETURN", null, ["register:0:8"]]
- 00aa3d2c bytes c0035fd6
+ 00aa7070 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00aa7070 ["RETURN", null, ["register:0:8"]]
+ 00aa7070 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bfbd7daa355079b461e91a10fb49261"></a>

### [`00aa3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3d30.md) → [`00aa7074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7074.md) FUN_00aa7074

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 3件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 3件 [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`00483188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483188.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa3ddc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00aa7120"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00aa70e0",
      "incomplete_value": true,
      "site": "00aa70e8",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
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
      "unmatched:00aa3ddc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa7110"
      ]
    ],
    [
      "unmatched:00aa3de0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa70c4"
      ]
    ]
  ],
  "added": [
    [
      "00aa7120",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa7110"
      ]
    ],
    [
      "00aa7124",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa70c4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa3da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3d30.md#insn-00aa3da4) · [`00aa3ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3d30.md#insn-00aa3ddc)
- 新版 [`00aa70e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7074.md#insn-00aa70e8) · [`00aa7120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7074.md#insn-00aa7120)

~~~diff
- 00aa3da4 ["INT_ADD", "register:40f0:8", ["const:aa3da4:8", "const:4:8"]]
- 00aa3da4 ["CALL", null, ["callee:004830d8:8"]]
+ 00aa70e8 ["INT_ADD", "register:40f0:8", ["const:aa70e8:8", "const:4:8"]]
+ 00aa70e8 ["CALL", null, ["callee:004830d8:8"]]
- 00aa3da4 bytes 4174e797
+ 00aa70e8 bytes fc6fe797
- 00aa3ddc ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00aa3ddc ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
- 00aa3ddc bytes 81ffff54
+ 00aa7120 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 00aa7120 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
+ 00aa7120 bytes 81ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-004ebb7b0c0e2d638575513dc3da20fa"></a>

### [`00aa3de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3de4.md) → [`00aa7128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7128.md) FUN_00aa7128

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`0086d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d1d8.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md) [`0086f9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f9c8.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.00% / 新版 76.00%

CFGの説明率　旧版 40.00% / 新版 54.05%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 5件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa3de8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa3de8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa3dec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa3de8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa3dec",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa3df0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa712c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00aa7130",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00aa7134",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa3de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3de4.md#insn-00aa3de8) · [`00aa3dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3de4.md#insn-00aa3dec) · [`00aa3df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3de4.md#insn-00aa3df0)

~~~diff
- 00aa3de8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00aa3de8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00aa3de8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00aa3de8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa3de8 bytes fd7b01a9
- 00aa3dec ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00aa3dec ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00aa3dec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00aa3dec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa3dec bytes fc6f02a9
- 00aa3df0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00aa3df0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00aa3df0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00aa3df0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa3df0 bytes fa6703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7ca9c50a6ab853d6b6fa159bdd002a8"></a>

### [`00aa3fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3fd8.md) → [`00aa731c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa731c.md) FUN_00aa731c

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 4件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00aa7388",
      "incomplete_value": false,
      "site": "00aa738c",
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
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aa4044",
      "incomplete_value": false,
      "site": "00aa4048",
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
            "const:1b0:8"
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
      "00aa7388",
      "PARAM",
      [
        "storage",
        "002a01b0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aa7388",
      "PARAM",
      [
        "storage",
        "002a0e30",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa4048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3fd8.md#insn-00aa4048) · [`00aa4044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa3/00aa3fd8.md#insn-00aa4044)
- 新版 [`00aa738c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa731c.md#insn-00aa738c) · [`00aa7388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa731c.md#insn-00aa7388)

~~~diff
- 00aa4048 ["INT_ADD", "register:40f0:8", ["const:aa4048:8", "const:4:8"]]
- 00aa4048 ["CALL", null, ["callee:00444ed0:8"]]
+ 00aa738c ["INT_ADD", "register:40f0:8", ["const:aa738c:8", "const:4:8"]]
+ 00aa738c ["CALL", null, ["callee:00444ed0:8"]]
- 00aa4048 bytes 167be697
+ 00aa738c bytes d176e697
- 00aa4044 ["COPY", "tmp:0:8", ["const:1b0:8"]]
- 00aa4044 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00aa4044 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00aa4044 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00aa7388 ["COPY", "tmp:0:8", ["const:e30:8"]]
+ 00aa7388 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00aa7388 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00aa7388 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00aa4044 bytes 00c00691
+ 00aa7388 bytes 00c03891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e87e4998aa07571348095cbd9a6bd4d"></a>

### [`00aa4064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4064.md) → [`00aa73a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa73a8.md) FUN_00aa73a8

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 1件 [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, operands_and_dependencies, operation_sequence

命令の説明率　旧版 96.77% / 新版 96.77%

CFGの説明率　旧版 88.89% / 新版 84.21%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00aa40c0",
      "incomplete_value": false,
      "site": "00aa40c4",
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
            "const:1b0:8"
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
      "unmatched:00aa40c0",
      "PARAM",
      [
        "storage",
        "002a01b0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aa7404",
      "PARAM",
      [
        "storage",
        "002a0e30",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa40c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4064.md#insn-00aa40c4) · [`00aa4070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4064.md#insn-00aa4070) · [`00aa4080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4064.md#insn-00aa4080)
- 新版 [`00aa7408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa73a8.md#insn-00aa7408) · [`00aa73b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa73a8.md#insn-00aa73b4) · [`00aa73c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa73a8.md#insn-00aa73c4)

~~~diff
- 00aa40c4 ["INT_ADD", "register:40f0:8", ["const:aa40c4:8", "const:4:8"]]
- 00aa40c4 ["CALL", null, ["callee:00444ed0:8"]]
+ 00aa7408 ["INT_ADD", "register:40f0:8", ["const:aa7408:8", "const:4:8"]]
+ 00aa7408 ["CALL", null, ["callee:00444ed0:8"]]
- 00aa40c4 bytes f77ae697
+ 00aa7408 bytes b276e697
- 00aa4070 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00aa4070 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00aa73b4 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00aa73b4 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00aa4070 bytes c80200b4
+ 00aa73b4 bytes c80200b4
- 00aa4080 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00aa4080 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00aa73c4 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00aa73c4 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00aa4080 bytes 490200b4
+ 00aa73c4 bytes 490200b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc6002a1079e349fa4ffa66cae702d70"></a>

### [`00aa40e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa40e0.md) → [`00aa7424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7424.md) FUN_00aa7424

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 4件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 93.55% / 新版 93.55%

CFGの説明率　旧版 83.33% / 新版 78.95%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa411c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00aa7460"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00aa7480",
      "incomplete_value": false,
      "site": "00aa7484",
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
            "const:e30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aa413c",
      "incomplete_value": false,
      "site": "00aa4140",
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
            "const:1b0:8"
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
      "unmatched:00aa411c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa747c"
      ]
    ],
    [
      "00aa7480",
      "PARAM",
      [
        "storage",
        "002a01b0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aa7460",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aa747c"
      ]
    ],
    [
      "00aa7480",
      "PARAM",
      [
        "storage",
        "002a0e30",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa40e0.md#insn-00aa411c) · [`00aa4140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa40e0.md#insn-00aa4140)
- 新版 [`00aa7484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7424.md#insn-00aa7484) · [`00aa7460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7424.md#insn-00aa7460)

~~~diff
- 00aa411c ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00aa411c ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00aa411c bytes e80000b4
- 00aa4140 ["INT_ADD", "register:40f0:8", ["const:aa4140:8", "const:4:8"]]
- 00aa4140 ["CALL", null, ["callee:00444ed0:8"]]
+ 00aa7484 ["INT_ADD", "register:40f0:8", ["const:aa7484:8", "const:4:8"]]
+ 00aa7484 ["CALL", null, ["callee:00444ed0:8"]]
- 00aa4140 bytes d87ae697
+ 00aa7484 bytes 9376e697
+ 00aa7460 ["INT_EQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00aa7460 ["CBRANCH", null, ["local:b11:8", "tmp:0:1"]]
+ 00aa7460 bytes e80000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbb20ec5f3797041c127b59ed028b629"></a>

### [`00aa415c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa415c.md) → [`00aa74a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa74a0.md) FUN_00aa74a0

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment

命令の説明率　旧版 97.74% / 新版 97.74%

CFGの説明率　旧版 67.86% / 新版 65.52%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00aa425c",
      "incomplete_value": false,
      "site": "00aa4264",
      "value": [
        "leaf",
        "const:28:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa42c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "return_position_unpaired",
    "new": {
      "site": "00aa7608"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa42bc",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa42c0",
      "DATA",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa7600",
      "READ",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00aa7604",
      "DATA",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa4264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa415c.md#insn-00aa4264) · [`00aa42c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa415c.md#insn-00aa42c4)
- 新版 [`00aa75a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa74a0.md#insn-00aa75a8) · [`00aa7608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa74a0.md#insn-00aa7608)

~~~diff
- 00aa4264 ["INT_ADD", "register:40f0:8", ["const:aa4264:8", "const:4:8"]]
- 00aa4264 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00aa75a8 ["INT_ADD", "register:40f0:8", ["const:aa75a8:8", "const:4:8"]]
+ 00aa75a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00aa4264 bytes d7d30694
+ 00aa75a8 bytes 4ed50694
- 00aa42c4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00aa42c4 ["RETURN", null, ["register:0:8"]]
- 00aa42c4 bytes c0035fd6
+ 00aa7608 ["COPY", "register:0:8", ["register:40f0:8"]]
+ 00aa7608 ["RETURN", null, ["register:0:8"]]
+ 00aa7608 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a089e66620c5a9e749d2114a0eb2661b"></a>

### [`00aa4370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4370.md) → [`00aa76b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa76b4.md) _INIT_235

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 67.23% / 新版 67.23%

CFGの説明率　旧版 66.67% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_store_alignment` 26件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa43a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa43c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa43ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa43a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa43ac",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa43c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa76e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00aa76f0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00aa770c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa43a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4370.md#insn-00aa43a0) · [`00aa43c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4370.md#insn-00aa43c8) · [`00aa43ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4370.md#insn-00aa43ec)

~~~diff
- 00aa43a0 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00aa43a0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00aa43a0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aa43a0 bytes a9831ff8
- 00aa43c8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00aa43c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa43c8 bytes e013813c
- 00aa43ec ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00aa43ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa43ec bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdcb3af86424aa6d482747b2676f7d81"></a>

### [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) → [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) FUN_00aa8450

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 42件 [`005c8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c8/005c8bc0.md) [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`00612260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612260.md) · 呼出先 47件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`004821f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/004821f0.md) [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`005ae9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005ae9e8.md)
- 新版 呼出元 41件 [`005cadec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ca/005cadec.md) [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`006142ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00614/006142ac.md) [`0062d230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062d/0062d230.md) · 呼出先 47件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00484420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00484/00484420.md) [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) [`005b0c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0c18.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 49.16% / 新版 49.16%

CFGの説明率　旧版 28.29% / 新版 27.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 46件, `unresolved_branch_alignment` 24件, `unresolved_call_alignment` 110件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa51d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa5344"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa5370"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aa8490",
      "DATA",
      [
        "storage",
        "0030750c",
        "switchD_00aa5164::switchdataD_0030750c",
        "ushort"
      ]
    ],
    [
      "00aa84a8",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "unmatched:00aa5b78"
      ]
    ],
    [
      "00aa84a8",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "unmatched:00aa5e14"
      ]
    ]
  ],
  "added": [
    [
      "00aa8490",
      "DATA",
      [
        "storage",
        "00308a64",
        "switchD_00aa84a8::switchdataD_00308a64",
        "ushort"
      ]
    ],
    [
      "00aa84a8",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "00aa8ebc"
      ]
    ],
    [
      "00aa84a8",
      "COMPUTED_JUMP",
      [
        "local_branch",
        "00aa9158"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa51d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md#insn-00aa51d8) · [`00aa5344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md#insn-00aa5344) · [`00aa5370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md#insn-00aa5370)

~~~diff
- 00aa51d8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00aa51d8 ["CBRANCH", null, ["local:b193:8", "tmp:0:1"]]
- 00aa51d8 bytes 81ca0054
- 00aa5344 ["COPY", "tmp:0:8", ["register:4058:8"]]
- 00aa5344 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00aa5344 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00aa5344 ["COPY", "register:4000:8", ["tmp:0:8"]]
- 00aa5344 bytes 6001889a
- 00aa5370 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00aa5370 ["CBRANCH", null, ["local:b193:8", "tmp:0:1"]]
- 00aa5370 bytes c1bd0054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc3f721958b9fd55cb55aa1d488b3b5c"></a>

### [`00aa6c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa6/00aa6c10.md) → [`00aa9f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa9/00aa9f54.md) FUN_00aa9f54

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 24件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 24件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 85.47% / 新版 85.47%

CFGの説明率　旧版 44.09% / 新版 42.49%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_condition` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 24件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa6c24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa6c24"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa6c30"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa6c24",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa6c30",
      "WRITE",
      [
        "storage",
        "Stack[-0x26c]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa6c3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x278]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aa9f68",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00aa9f74",
      "WRITE",
      [
        "storage",
        "Stack[-0x26c]",
        null,
        null
      ]
    ],
    [
      "00aa9f80",
      "WRITE",
      [
        "storage",
        "Stack[-0x278]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa6c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa6/00aa6c10.md#insn-00aa6c24) · [`00aa6c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa6/00aa6c10.md#insn-00aa6c30) · [`00aa6c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa6/00aa6c10.md#insn-00aa6c3c)

~~~diff
- 00aa6c24 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00aa6c24 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00aa6c24 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00aa6c24 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa6c24 bytes f44f05a9
- 00aa6c30 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:14:8"]]
- 00aa6c30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:4"]]
- 00aa6c30 bytes e11700b9
- 00aa6c3c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00aa6c3c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aa6c3c bytes e80700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0251256b02a8281656f3936a78956d7a"></a>

### [`00aa73c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa73c8.md) → [`00aaa70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aaa/00aaa70c.md) FUN_00aaa70c

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 31件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 31件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 86.92% / 新版 86.92%

CFGの説明率　旧版 56.25% / 新版 57.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 1件, `store_value` 4件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 8件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 14件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa73dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa73dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa73f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa73dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa73f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa73f8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00805e34"
      ]
    ]
  ],
  "added": [
    [
      "00aaa720",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00aaa738",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00aaa73c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00805e34"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa73dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa73c8.md#insn-00aa73dc) · [`00aa73f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa73c8.md#insn-00aa73f4) · [`00aa7508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa73c8.md#insn-00aa7508)

~~~diff
- 00aa73dc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00aa73dc ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00aa73dc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00aa73dc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa73dc bytes f44f05a9
- 00aa73f4 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00aa73f4 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 00aa73f4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aa73f4 bytes a8031ff8
- 00aa7508 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00aa7508 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00aa7508 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 00aa7508 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 00aa7508 bytes ffff07a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53bafee571b0fee613fb9e6240b3034d"></a>

### [`00aa7c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa7c48.md) → [`00aaaf8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aaa/00aaaf8c.md) FUN_00aaaf8c

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 7件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 63.31% / 新版 63.31%

CFGの説明率　旧版 21.74% / 新版 19.23%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 4件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa7c7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa7c80"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa7c84"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa7c7c",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa7c7c",
      "WRITE",
      [
        "storage",
        "Stack[-0xd8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa7c80",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aaafc0",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ],
    [
      "00aaafc0",
      "WRITE",
      [
        "storage",
        "Stack[-0xd8]",
        null,
        null
      ]
    ],
    [
      "00aaafc4",
      "WRITE",
      [
        "storage",
        "Stack[-0xd0]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa7c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa7c48.md#insn-00aa7c7c) · [`00aa7c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa7c48.md#insn-00aa7c80) · [`00aa7c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa7c48.md#insn-00aa7c84)

~~~diff
- 00aa7c7c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00aa7c7c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aa7c7c bytes e80f00f9
- 00aa7c80 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00aa7c80 ["COPY", "tmp:1:4", ["const:0:4"]]
- 00aa7c80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:4"]]
- 00aa7c80 bytes ff2300b9
- 00aa7c84 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00aa7c84 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00aa7c84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00aa7c84 bytes ff1700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f544948c8fc1fab8859e97f2446828f5"></a>

### [`00aa828c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa828c.md) → [`00aab5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aab/00aab5d0.md) FUN_00aab5d0

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 5件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.69% / 新版 81.69%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa82bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa82e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa8308"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa82bc",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa82bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa82e8",
      "DATA",
      [
        "storage",
        "002a38b9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aab600",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ],
    [
      "00aab600",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "00aab62c",
      "DATA",
      [
        "storage",
        "002a4584",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa82bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa828c.md#insn-00aa82bc) · [`00aa82e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa828c.md#insn-00aa82e8) · [`00aa82ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa828c.md#insn-00aa82ec)

~~~diff
- 00aa82bc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00aa82bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aa82bc bytes e80f00f9
- 00aa82e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00aa82e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aa82e8 bytes e80700f9
- 00aa82ec ["INT_ADD", "register:40f0:8", ["const:aa82ec:8", "const:4:8"]]
- 00aa82ec ["CALL", null, ["callee:00c5f490:8"]]
- 00aa82ec bytes 21ce0694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-917639e99561b04e2edecbb26861c320"></a>

### [`00aa8674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8674.md) → [`00aab9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aab/00aab9b8.md) FUN_00aab9b8

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 22件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 22件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a004.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.08% / 新版 86.08%

CFGの説明率　旧版 32.79% / 新版 35.40%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `call_target` 1件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 14件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa86b8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa86bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa86c0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa86b0",
      "READ",
      [
        "storage",
        "002a38ee",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa86b0",
      "READ",
      [
        "storage",
        "002a38fe",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa86b4",
      "READ",
      [
        "storage",
        "002a390b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aab9f4",
      "READ",
      [
        "storage",
        "002a45b9",
        null,
        "string"
      ]
    ],
    [
      "00aab9f4",
      "READ",
      [
        "storage",
        "002a45c9",
        null,
        "string"
      ]
    ],
    [
      "00aab9f8",
      "READ",
      [
        "storage",
        "002a45d6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa86b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8674.md#insn-00aa86b8) · [`00aa86bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8674.md#insn-00aa86bc) · [`00aa86c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8674.md#insn-00aa86c0)

~~~diff
- 00aa86b8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:90:8"]]
- 00aa86b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00aa86b8 bytes e04b00f9
- 00aa86bc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00aa86bc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00aa86bc ["INT_ADD", "tmp:2:8", ["register:4000:8", "const:25:8"]]
- 00aa86bc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00aa86bc bytes 1f940039
- 00aa86c0 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00aa86c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00aa86c0 ["INT_ADD", "tmp:1:8", ["tmp:0:8", "const:10:8"]]
- 00aa86c0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "register:5020:16"]]
- 00aa86c0 bytes 000400ad
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8feb88ee460caec83d7f9a804637a99"></a>

### [`00aa8bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8bc8.md) → [`00aabf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aab/00aabf0c.md) FUN_00aabf0c

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 18件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0063e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063e/0063e044.md) [`00641edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641edc.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 18件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`006400a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00640/006400a0.md) [`00643f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643f30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.41% / 新版 66.41%

CFGの説明率　旧版 14.88% / 新版 14.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 27件, `unresolved_branch_alignment` 21件, `unresolved_call_alignment` 17件, `unresolved_store_alignment` 41件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa8bc8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa8bc8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa8bcc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa8bc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa8bcc",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa8bd0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aabf0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00aabf10",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00aabf14",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa8bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8bc8.md#insn-00aa8bc8) · [`00aa8bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8bc8.md#insn-00aa8bcc) · [`00aa8bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8bc8.md#insn-00aa8bd0)

~~~diff
- 00aa8bc8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00aa8bc8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00aa8bc8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffa0:8"]]
- 00aa8bc8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00aa8bc8 bytes fd7bbaa9
- 00aa8bcc ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00aa8bcc ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00aa8bcc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00aa8bcc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa8bcc bytes fc6f01a9
- 00aa8bd0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00aa8bd0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00aa8bd0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00aa8bd0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa8bd0 bytes fa6702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f80a81835c42bebada5562be2bcfd5a"></a>

### [`00aa95ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa95ec.md) → [`00aac930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aac/00aac930.md) FUN_00aac930

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 5件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 60.49% / 新版 60.49%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa95f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa95f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa95f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa95f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa95f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa95f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aac934",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00aac938",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00aac93c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa95f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa95ec.md#insn-00aa95f0) · [`00aa95f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa95ec.md#insn-00aa95f4) · [`00aa95f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa95ec.md#insn-00aa95f8)

~~~diff
- 00aa95f0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00aa95f0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00aa95f0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00aa95f0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa95f0 bytes fd7b06a9
- 00aa95f4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:70:8"]]
- 00aa95f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00aa95f4 bytes f53b00f9
- 00aa95f8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00aa95f8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00aa95f8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00aa95f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa95f8 bytes f44f08a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a6ea7a3cf40d1cf6556a304b002f9f2"></a>

### [`00aa978c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa978c.md) → [`00aacad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aac/00aacad0.md) FUN_00aacad0

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 12件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`006629d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/006629d8.md) [`007846c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/007846c0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 12件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`00664a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00664/00664a24.md) [`00786918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/00786918.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 40.98% / 新版 41.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 18件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa9790"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa9790"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa9794"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aa9790",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa9794",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aa9798",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aacad4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00aacad8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00aacadc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa9790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa978c.md#insn-00aa9790) · [`00aa9794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa978c.md#insn-00aa9794) · [`00aa9798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa978c.md#insn-00aa9798)

~~~diff
- 00aa9790 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00aa9790 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00aa9790 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:150:8"]]
- 00aa9790 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa9790 bytes fd7b15a9
- 00aa9794 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00aa9794 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00aa9794 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:160:8"]]
- 00aa9794 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa9794 bytes fc5716a9
- 00aa9798 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00aa9798 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00aa9798 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:170:8"]]
- 00aa9798 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aa9798 bytes f44f17a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-893025bba5739b8d7e657501b320e05c"></a>

### [`00aa9ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa9ce0.md) → [`00aad024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aad024.md) FUN_00aad024

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 5件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 28.67% / 新版 28.67%

CFGの説明率　旧版 24.14% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_call_alignment` 38件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 44件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa9d2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa9d30"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aa9d34"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aad058",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00aa9fa4"
      ]
    ],
    [
      "unmatched:00aa9d2c",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aa9d2c",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00aad058",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00aad2e8"
      ]
    ],
    [
      "00aad070",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ],
    [
      "00aad070",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aa9d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa9ce0.md#insn-00aa9d2c) · [`00aa9d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa9ce0.md#insn-00aa9d30) · [`00aa9d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa9ce0.md#insn-00aa9d34)

~~~diff
- 00aa9d2c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00aa9d2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aa9d2c bytes e80f00f9
- 00aa9d30 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00aa9d30 ["COPY", "tmp:1:4", ["const:0:4"]]
- 00aa9d30 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:4"]]
- 00aa9d30 bytes ff2300b9
- 00aa9d34 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00aa9d34 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00aa9d34 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00aa9d34 bytes ff1700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ee749d95f7930e7b319410fd0fd74cf"></a>

### [`00aaa270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa270.md) → [`00aad5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aad5b4.md) FUN_00aad5b4

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 9件 [`007846c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/007846c0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 9件 [`00786918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/00786918.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.95% / 新版 84.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00aad630",
      "incomplete_value": false,
      "site": "00aad638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2af000:8"
          ],
          [
            "leaf",
            "const:79b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aaa2ec",
      "incomplete_value": false,
      "site": "00aaa2f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ae000:8"
          ],
          [
            "leaf",
            "const:ae4:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00aad654",
      "incomplete_value": false,
      "site": "00aad65c",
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
            "const:afa:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aaa310",
      "incomplete_value": false,
      "site": "00aaa318",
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
            "const:e38:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00aad6d0",
      "incomplete_value": true,
      "site": "00aad6d8",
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
            "const:28:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 9,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aad608",
      "PARAM",
      [
        "storage",
        "002a7f91",
        null,
        "string"
      ]
    ],
    [
      "00aad608",
      "PARAM",
      [
        "storage",
        "002b0f01",
        null,
        "string"
      ]
    ],
    [
      "00aad638",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aad608",
      "PARAM",
      [
        "storage",
        "002a8bf0",
        null,
        "string"
      ]
    ],
    [
      "00aad608",
      "PARAM",
      [
        "storage",
        "002b1bb8",
        null,
        "string"
      ]
    ],
    [
      "00aad638",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aaa394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa270.md#insn-00aaa394) · [`00aaa2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa270.md#insn-00aaa2a4) · [`00aaa2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa270.md#insn-00aaa2a8)
- 新版 [`00aad6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aad5b4.md#insn-00aad6d8) · [`00aad5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aad5b4.md#insn-00aad5e8) · [`00aad5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aad5b4.md#insn-00aad5ec)

~~~diff
- 00aaa394 ["INT_ADD", "register:40f0:8", ["const:aaa394:8", "const:4:8"]]
- 00aaa394 ["CALL", null, ["callee:00c5f480:8"]]
+ 00aad6d8 ["INT_ADD", "register:40f0:8", ["const:aad6d8:8", "const:4:8"]]
+ 00aad6d8 ["CALL", null, ["callee:00c5f480:8"]]
- 00aaa394 bytes f3c50694
+ 00aad6d8 bytes 6ac70694
- 00aaa2a4 ["COPY", "register:4040:8", ["const:2a7000:8"]]
+ 00aad5e8 ["COPY", "register:4040:8", ["const:2a8000:8"]]
- 00aaa2a4 bytes e8bfffb0
+ 00aad5e8 bytes c8bffff0
- 00aaa2a8 ["COPY", "tmp:0:8", ["const:f91:8"]]
- 00aaa2a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00aaa2a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00aaa2a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00aad5ec ["COPY", "tmp:0:8", ["const:bf0:8"]]
+ 00aad5ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00aad5ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00aad5ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00aaa2a8 bytes 08453e91
+ 00aad5ec bytes 08c12f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd6a28a760fc1070fca0168e3217b512"></a>

### [`00aaa490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa490.md) → [`00aad7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aad7d4.md) FUN_00aad7d4

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 5件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.58% / 新版 72.58%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaa4c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaa4f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaa510"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aaa4c8",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aaa4c8",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aaa4f4",
      "DATA",
      [
        "storage",
        "002a7f91",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aad80c",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ],
    [
      "00aad80c",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ],
    [
      "00aad838",
      "DATA",
      [
        "storage",
        "002a8bf0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aaa4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa490.md#insn-00aaa4c8) · [`00aaa4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa490.md#insn-00aaa4f4) · [`00aaa4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa490.md#insn-00aaa4f8)

~~~diff
- 00aaa4c8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00aaa4c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aaa4c8 bytes e80f00f9
- 00aaa4f4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00aaa4f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aaa4f4 bytes e80700f9
- 00aaa4f8 ["INT_ADD", "register:40f0:8", ["const:aaa4f8:8", "const:4:8"]]
- 00aaa4f8 ["CALL", null, ["callee:00c5f490:8"]]
- 00aaa4f8 bytes 9ec50694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92ac09dd11b62568db4a055d4f2eeeea"></a>

### [`00aaa714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa714.md) → [`00aada58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aada58.md) FUN_00aada58

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 32件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 32件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 28.60% / 新版 28.60%

CFGの説明率　旧版 32.02% / 新版 31.78%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `call_target` 2件, `store_condition` 8件, `store_value` 12件, `unresolved_branch_alignment` 26件, `unresolved_call_alignment` 282件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 340件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00aadabc",
      "incomplete_value": true,
      "site": "00aadabc",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:446:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aaa778",
      "incomplete_value": true,
      "site": "00aaa778",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:759:8"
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
      "definition_site": "00aadaf4",
      "incomplete_value": true,
      "site": "00aadaf4",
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
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:c77:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aaa7b0",
      "incomplete_value": true,
      "site": "00aaa7b0",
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
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:fd6:8"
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
      "definition_site": "00aadb08",
      "incomplete_value": true,
      "site": "00aadb08",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:43c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00aaa7c4",
      "incomplete_value": true,
      "site": "00aaa7c4",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:74f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00aada8c",
      "READ",
      [
        "storage",
        "002bf759",
        null,
        "string"
      ]
    ],
    [
      "00aadadc",
      "READ",
      [
        "storage",
        "002acfd6",
        null,
        "string"
      ]
    ],
    [
      "00aadaec",
      "READ",
      [
        "storage",
        "002bf74f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00aada8c",
      "READ",
      [
        "storage",
        "002c0446",
        null,
        "string"
      ]
    ],
    [
      "00aadadc",
      "READ",
      [
        "storage",
        "002adc77",
        null,
        "string"
      ]
    ],
    [
      "00aadaec",
      "READ",
      [
        "storage",
        "002c043c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aaaa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa714.md#insn-00aaaa40) · [`00aaaa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa714.md#insn-00aaaa6c) · [`00aaaa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa714.md#insn-00aaaa70)

~~~diff
- 00aaaa40 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:48:8"]]
- 00aaaa40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40c8:8"]]
- 00aaaa40 bytes f92700f9
- 00aaaa6c ["COPY", "tmp:0:8", ["const:0:8"]]
- 00aaaa6c ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00aaaa6c ["INT_ADD", "register:4040:8", ["register:4040:8", "const:30:8"]]
- 00aaaa6c ["STORE", null, ["const:1b1:8", "register:4040:8", "tmp:1:8"]]
- 00aaaa6c bytes 1f0d03f8
- 00aaaa70 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:28:8"]]
- 00aaaa70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aaaa70 bytes 281400f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1da264f9e138a876c1438132501f85dc"></a>

### [`00aad550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad550.md) → [`00ab0894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab0/00ab0894.md) FUN_00ab0894

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 5件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 69.35% / 新版 69.35%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_call_alignment` 5件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aad588"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aad5b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aad5d0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aad588",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aad588",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aad5b4",
      "DATA",
      [
        "storage",
        "002b982b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00ab08cc",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ],
    [
      "00ab08cc",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ],
    [
      "00ab08f8",
      "DATA",
      [
        "storage",
        "002ba55f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aad588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad550.md#insn-00aad588) · [`00aad5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad550.md#insn-00aad5b4) · [`00aad5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad550.md#insn-00aad5b8)

~~~diff
- 00aad588 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00aad588 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aad588 bytes e80f00f9
- 00aad5b4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00aad5b4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aad5b4 bytes e80700f9
- 00aad5b8 ["INT_ADD", "register:40f0:8", ["const:aad5b8:8", "const:4:8"]]
- 00aad5b8 ["CALL", null, ["callee:00c5f490:8"]]
- 00aad5b8 bytes 6eb90694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8725067efeb98fd387c3440e4407efc"></a>

### [`00aad7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad7d4.md) → [`00ab0b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab0/00ab0b18.md) FUN_00ab0b18

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 5件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 72.58% / 新版 72.58%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aad80c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aad838"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aad854"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aad80c",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aad80c",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aad838",
      "DATA",
      [
        "storage",
        "002b3352",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00ab0b50",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ],
    [
      "00ab0b50",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ],
    [
      "00ab0b7c",
      "DATA",
      [
        "storage",
        "002b40f0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aad80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad7d4.md#insn-00aad80c) · [`00aad838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad7d4.md#insn-00aad838) · [`00aad83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aad7d4.md#insn-00aad83c)

~~~diff
- 00aad80c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00aad80c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aad80c bytes e80f00f9
- 00aad838 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00aad838 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aad838 bytes e80700f9
- 00aad83c ["INT_ADD", "register:40f0:8", ["const:aad83c:8", "const:4:8"]]
- 00aad83c ["CALL", null, ["callee:00c5f490:8"]]
- 00aad83c bytes cdb80694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cff60c4b931adc8765808626ed73be6f"></a>

### [`00aada58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aada58.md) → [`00ab0d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab0/00ab0d9c.md) FUN_00ab0d9c

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087a608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087a/0087a608.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md)
- 新版 呼出元 1件 [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 5件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0087cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087c/0087cdf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f480.md) [`00c5f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f490.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 62.90% / 新版 62.90%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_call_alignment` 8件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aada84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aada90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aadabc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aada84",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aada90",
      "DATA",
      [
        "storage",
        "002aeae4",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00aada90",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00ab0dc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00ab0dd4",
      "DATA",
      [
        "storage",
        "002af79b",
        null,
        "string"
      ]
    ],
    [
      "00ab0dd4",
      "WRITE",
      [
        "storage",
        "Stack[-0xc8]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aada84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aada58.md#insn-00aada84) · [`00aada90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aada58.md#insn-00aada90) · [`00aadaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aada58.md#insn-00aadaa8)

~~~diff
- 00aada84 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00aada84 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00aada84 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aada84 bytes a8831ff8
- 00aada90 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:18:8"]]
- 00aada90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aada90 bytes e80f00f9
- 00aadaa8 ["INT_ADD", "register:40f0:8", ["const:aadaa8:8", "const:4:8"]]
- 00aadaa8 ["CALL", null, ["callee:00c5f480:8"]]
- 00aadaa8 bytes 2eb80694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3298963e1961d37f71c6c20797f9b909"></a>

### [`00aadcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aadcdc.md) → [`00ab1020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab1/00ab1020.md) FUN_00ab1020

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 7件 [`00aa4748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4748.md) [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) [`00aa6c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa6/00aa6c10.md) [`00aa73c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa7/00aa73c8.md) [`00aa8404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8404.md) · 呼出先 10件 [`008037b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008037b4.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00803da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803da4.md) [`00803fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803fdc.md) [`00804e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00804/00804e78.md)
- 新版 呼出元 7件 [`00aa7a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7a8c.md) [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) [`00aa9f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa9/00aa9f54.md) [`00aaa70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aaa/00aaa70c.md) [`00aab748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aab/00aab748.md) · 呼出先 10件 [`00805e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805e34.md) [`008062d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008062d4.md) [`00806424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/00806424.md) [`0080665c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/0080665c.md) [`008074f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00807/008074f8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 55.51% / 新版 55.51%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 17件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 21件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aadce0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aadce0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aadce4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aadce0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aadce4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aadce8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00ab1024",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00ab1028",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00ab102c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aadce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aadcdc.md#insn-00aadce0) · [`00aadce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aadcdc.md#insn-00aadce4) · [`00aadce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aad/00aadcdc.md#insn-00aadce8)

~~~diff
- 00aadce0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00aadce0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00aadce0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 00aadce0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aadce0 bytes fd7b12a9
- 00aadce4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00aadce4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00aadce4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:130:8"]]
- 00aadce4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aadce4 bytes fc5f13a9
- 00aadce8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00aadce8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00aadce8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:140:8"]]
- 00aadce8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aadce8 bytes f65714a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-935df36e543cb72bc41570bf56068a23"></a>

### [`00aae18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae18c.md) → [`00ab14d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab1/00ab14d0.md) FUN_00ab14d0

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 5件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`0085cccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085cccc.md) [`0088d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md) [`008af0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008af/008af0a4.md) · 呼出先 12件 [`00447a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00447/00447a64.md) [`005e1168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1168.md) [`007846c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00784/007846c0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00854dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854dcc.md)
- 新版 呼出元 5件 [`00475d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475d1c.md) [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`0085f468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085f/0085f468.md) [`00890000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/00890000.md) [`008b1884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b1/008b1884.md) · 呼出先 12件 [`00449c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00449/00449c94.md) [`005e3394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e3/005e3394.md) [`00786918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00786/00786918.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00857524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/00857524.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 46.47% / 新版 46.47%

CFGの説明率　旧版 21.57% / 新版 21.15%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `call_target` 2件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 31件, `unresolved_store_alignment` 52件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aae18c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aae18c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aae190"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aae18c",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aae190",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00ab1508",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00aae1fc"
      ]
    ]
  ],
  "added": [
    [
      "00ab14d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00ab14d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00ab1508",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab1540"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aae18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae18c.md#insn-00aae18c) · [`00aae190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae18c.md#insn-00aae190) · [`00aae228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae18c.md#insn-00aae228)

~~~diff
- 00aae18c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00aae18c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00aae18c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffb0:8"]]
- 00aae18c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00aae18c bytes fd7bbba9
- 00aae190 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00aae190 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00aae190 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00aae190 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00aae190 bytes fc6701a9
- 00aae228 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00aae228 ["INT_ADD", "tmp:1:8", ["register:40c8:8", "const:11:8"]]
- 00aae228 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:4"]]
- 00aae228 bytes 2a1301b8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b92dfb3b5e1bac0bc028c7798b643064"></a>

### [`00aae984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae984.md) → [`00ab1cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab1/00ab1cc8.md) FUN_00ab1cc8

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 21件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00487c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c9c.md)
- 新版 呼出元 1件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 21件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00489ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ecc.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 30.14% / 新版 29.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `store_condition` 1件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 21件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaea00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaea20"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaea24"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aaea00",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00aaea00",
      "WRITE",
      [
        "storage",
        "Stack[-0x1d8]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aaea08",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ]
  ],
  "added": [
    [
      "00ab1d44",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00ab1d44",
      "WRITE",
      [
        "storage",
        "Stack[-0x1d8]",
        null,
        null
      ]
    ],
    [
      "00ab1d4c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cae0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aaea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae984.md#insn-00aaea00) · [`00aaea20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae984.md#insn-00aaea20) · [`00aaea24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aae/00aae984.md#insn-00aaea24)

~~~diff
- 00aaea00 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:f8:8"]]
- 00aaea00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00aaea00 bytes e87f00f9
- 00aaea20 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:70:8"]]
- 00aaea20 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00aaea20 bytes e03b00f9
- 00aaea24 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00aaea24 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00aaea24 ["INT_ADD", "tmp:2:8", ["register:4000:8", "const:25:8"]]
- 00aaea24 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00aaea24 bytes 1f940039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a233b63a12fd06f24a5d1b12b780f5f2"></a>

### [`00aaf308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf308.md) → [`00ab264c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab264c.md) FUN_00ab264c

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`00aaa714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa714.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00aada58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aada58.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 60.00% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00aaf3d4",
      "incomplete_value": true,
      "site": "00aaf3d8",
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
                "register:4098:8"
              ],
              [
                "leaf",
                "const:58:8"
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

- 旧版 [`00aaf3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf308.md#insn-00aaf3d8) · [`00aaf31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf308.md#insn-00aaf31c) · [`00aaf324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf308.md#insn-00aaf324)
- 新版 [`00ab271c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab264c.md#insn-00ab271c) · [`00ab2660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab264c.md#insn-00ab2660) · [`00ab2668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab264c.md#insn-00ab2668)

~~~diff
- 00aaf3d8 ["INT_ADD", "register:40f0:8", ["const:aaf3d8:8", "const:4:8"]]
- 00aaf3d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00ab271c ["INT_ADD", "register:40f0:8", ["const:ab271c:8", "const:4:8"]]
+ 00ab271c ["CALL", null, ["callee:00c5cb00:8"]]
- 00aaf3d8 bytes 82a70694
+ 00ab271c bytes f9a80694
- 00aaf31c ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 00aaf31c ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00aaf31c ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00aaf31c ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
+ 00ab2660 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
+ 00ab2660 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 00ab2660 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 00ab2660 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00aaf31c bytes c8020037
+ 00ab2660 bytes c8020037
- 00aaf324 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 00aaf324 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00aaf324 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00aaf324 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
+ 00ab2668 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
+ 00ab2668 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
+ 00ab2668 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
+ 00ab2668 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00aaf324 bytes 08030037
+ 00ab2668 bytes 08030037
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04a574e51f242b4590384a931e91f9a0"></a>

### [`00aaf414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf414.md) → [`00ab2758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2758.md) FUN_00ab2758

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 2件 [`00aaa714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaa/00aaa714.md) [`00aaf414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf414.md) · 呼出先 3件 [`006530cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00653/006530cc.md) [`00aaf414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf414.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00aada58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aad/00aada58.md) [`00ab2758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2758.md) · 呼出先 3件 [`00655118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00655/00655118.md) [`00ab2758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2758.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00aaf444",
      "incomplete_value": true,
      "site": "00aaf44c",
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
                "const:30:8"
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


#### 変更候補の命令位置

- 旧版 [`00aaf44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf414.md#insn-00aaf44c) · [`00aaf414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf414.md#insn-00aaf414) · [`00aaf434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf414.md#insn-00aaf434)
- 新版 [`00ab2790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2758.md#insn-00ab2790) · [`00ab2758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2758.md#insn-00ab2758) · [`00ab2778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2758.md#insn-00ab2778)

~~~diff
- 00aaf44c ["INT_ADD", "register:40f0:8", ["const:aaf44c:8", "const:4:8"]]
- 00aaf44c ["CALL", null, ["callee:00655118:8"]]
+ 00ab2790 ["INT_ADD", "register:40f0:8", ["const:ab2790:8", "const:4:8"]]
+ 00ab2790 ["CALL", null, ["callee:00655118:8"]]
- 00aaf44c bytes 208fee97
+ 00ab2790 bytes 628aee97
- 00aaf414 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00aaf414 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00ab2758 ["INT_EQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
+ 00ab2758 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00aaf414 bytes 610200b4
+ 00ab2758 bytes 610200b4
- 00aaf434 ["INT_ADD", "register:40f0:8", ["const:aaf434:8", "const:4:8"]]
- 00aaf434 ["CALL", null, ["local:b0:8"]]
+ 00ab2778 ["INT_ADD", "register:40f0:8", ["const:ab2778:8", "const:4:8"]]
+ 00ab2778 ["CALL", null, ["local:b0:8"]]
- 00aaf434 bytes f8ffff97
+ 00ab2778 bytes f8ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf35f3d8093f329aaa96c601b5cec936"></a>

### [`00aaf4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf4b4.md) → [`00ab27f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab27f8.md) FUN_00ab27f8

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00aa8bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8bc8.md) [`00aa978c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa978c.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00aaf5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf5e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00aabf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aab/00aabf0c.md) [`00aacad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aac/00aacad0.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00ab2928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2928.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 83.58% / 新版 83.58%

CFGの説明率　旧版 31.25% / 新版 26.32%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 4件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaf4e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaf53c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00ab282c"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aaf4e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00aaf4ec",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00ab2928"
      ]
    ],
    [
      "unmatched:00aaf4f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab2844"
      ]
    ]
  ],
  "added": [
    [
      "00ab282c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00ab2830",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00ab2928"
      ]
    ],
    [
      "00ab2838",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab2844"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aaf4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf4b4.md#insn-00aaf4e8) · [`00aaf4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf4b4.md#insn-00aaf4ec) · [`00aaf4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf4b4.md#insn-00aaf4f4)

~~~diff
- 00aaf4e8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00aaf4e8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00aaf4e8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00aaf4e8 bytes a8831ff8
- 00aaf4ec ["INT_ADD", "register:40f0:8", ["const:aaf4ec:8", "const:4:8"]]
- 00aaf4ec ["CALL", null, ["callee:00ab2928:8"]]
- 00aaf4ec bytes 3e000094
- 00aaf4f4 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00aaf4f4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00aaf4f4 bytes 740000b4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdd9b7b5f9b685a02345026110e7ddb1"></a>

### [`00aaf5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf5e4.md) → [`00ab2928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2928.md) FUN_00ab2928

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00aaf4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf4b4.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00ab27f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab27f8.md) · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 90.57% / 新版 90.57%

CFGの説明率　旧版 66.15% / 新版 67.19%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

アドレスに依存する影響 `unresolved_branch_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaf66c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaf6cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00aaf70c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00aaf66c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab29a0"
      ]
    ],
    [
      "unmatched:00aaf6cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab29f0"
      ]
    ],
    [
      "unmatched:00aaf70c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab2a40"
      ]
    ]
  ],
  "added": [
    [
      "00ab29b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab29a0"
      ]
    ],
    [
      "00ab2a10",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab29f0"
      ]
    ],
    [
      "00ab2a50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab2a40"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00aaf66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf5e4.md#insn-00aaf66c) · [`00aaf6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf5e4.md#insn-00aaf6cc) · [`00aaf70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf5e4.md#insn-00aaf70c)

~~~diff
- 00aaf66c ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 00aaf66c bytes 80ffff54
- 00aaf6cc ["INT_NOTEQUAL", "tmp:0:1", ["register:4058:8", "const:0:8"]]
- 00aaf6cc ["CBRANCH", null, ["local:b24:8", "tmp:0:1"]]
- 00aaf6cc bytes 0bffffb5
- 00aaf70c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00aaf70c ["CBRANCH", null, ["local:b32:8", "tmp:0:1"]]
- 00aaf70c bytes 81ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-28bc089430017b83ac71295d0f374dc0"></a>

### [`00ab0d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab0/00ab0d1c.md) → [`00ab4060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4060.md) FUN_00ab4060

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 19件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md)
- 新版 呼出元 1件 [`00b24070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b24/00b24070.md) · 呼出先 19件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md) [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.07% / 新版 77.07%

CFGの説明率　旧版 36.07% / 新版 36.97%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `store_condition` 3件, `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 28件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab0d48"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab0d50"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab0d6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab0d48",
      "WRITE",
      [
        "storage",
        "Stack[-0x210]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab0d50",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab0d54",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ],
  "added": [
    [
      "00ab408c",
      "WRITE",
      [
        "storage",
        "Stack[-0x210]",
        null,
        null
      ]
    ],
    [
      "00ab4094",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00ab4098",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab0d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab0/00ab0d1c.md#insn-00ab0d48) · [`00ab0d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab0/00ab0d1c.md#insn-00ab0d50) · [`00ab0d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab0/00ab0d1c.md#insn-00ab0d6c)

~~~diff
- 00ab0d48 ["COPY", "tmp:0:8", ["register:8:8"]]
- 00ab0d48 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00ab0d48 bytes e80300f9
- 00ab0d50 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00ab0d50 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 00ab0d50 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00ab0d50 bytes a8031ff8
- 00ab0d6c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:48:8"]]
- 00ab0d6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00ab0d6c bytes e82700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fed5b8d12923079ff6efa46c3a55c4f"></a>

### [`00ab134c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md) → [`00ab4690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4690.md) FUN_00ab4690

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00ab1cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md) [`00ab1ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1ed0.md) · 呼出先 11件 [`00728aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728aec.md) [`00728b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728b64.md) [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00801474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/00801474.md) [`00802d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00802/00802d40.md)
- 新版 呼出元 2件 [`00ab5020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5020.md) [`00ab5214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5214.md) · 呼出先 11件 [`0072ac18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072ac18.md) [`0072ac90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0072a/0072ac90.md) [`00803968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803968.md) [`00803af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803af4.md) [`008053c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/008053c0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 77.21% / 新版 77.21%

CFGの説明率　旧版 22.90% / 新版 22.90%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `call_target` 5件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 8件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1364"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1364"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1378"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab1364",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab1378",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab13cc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0072ac18"
      ]
    ]
  ],
  "added": [
    [
      "00ab46a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00ab46bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00ab4710",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0072ac18"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab1364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md#insn-00ab1364) · [`00ab1378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md#insn-00ab1378) · [`00ab13cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md#insn-00ab13cc)

~~~diff
- 00ab1364 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00ab1364 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00ab1364 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:190:8"]]
- 00ab1364 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab1364 bytes f44f19a9
- 00ab1378 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00ab1378 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 00ab1378 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00ab1378 bytes a8031ff8
- 00ab13cc ["INT_ADD", "register:40f0:8", ["const:ab13cc:8", "const:4:8"]]
- 00ab13cc ["CALL", null, ["callee:0072ac18:8"]]
- 00ab13cc bytes c8ddf197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5533bb1bc5406d5cff22fe7f4f86f1fc"></a>

### [`00ab17e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab17e4.md) → [`00ab4b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4b28.md) FUN_00ab4b28

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 5件 [`00827f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00827/00827f00.md) [`00828804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828804.md) [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) [`0082b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082b/0082b8e4.md) [`00ab134c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md) · 呼出先 13件 [`00727de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727de4.md) [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00803034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803034.md) [`008032a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008032a0.md) [`008035a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035a8.md)
- 新版 呼出元 5件 [`0082a5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082a/0082a5d0.md) [`0082aed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082a/0082aed4.md) [`0082b12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082b/0082b12c.md) [`0082dfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082d/0082dfb4.md) [`00ab4690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4690.md) · 呼出先 13件 [`00729f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729f10.md) [`00803968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803968.md) [`008056b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/008056b4.md) [`00805920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805920.md) [`00805c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805c28.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 62.79% / 新版 62.79%

CFGの説明率　旧版 25.00% / 新版 24.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 3件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 12件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab17e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab17e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab17e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab17e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab17e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab17ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00ab4b28",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00ab4b2c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00ab4b30",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab17e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab17e4.md#insn-00ab17e4) · [`00ab17e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab17e4.md#insn-00ab17e8) · [`00ab17ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab17e4.md#insn-00ab17ec)

~~~diff
- 00ab17e4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00ab17e4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00ab17e4 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00ab17e4 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00ab17e4 bytes fd7bbda9
- 00ab17e8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00ab17e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 00ab17e8 bytes f50b00f9
- 00ab17ec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00ab17ec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00ab17ec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00ab17ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab17ec bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60578cfbdf1edb1f939bddff3186e024"></a>

### [`00ab19e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab19e8.md) → [`00ab4d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4d2c.md) FUN_00ab4d2c

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 5件 [`008257c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00825/008257c0.md) [`00827f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00827/00827f00.md) [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) [`0082b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082b/0082b8e4.md) [`00ab134c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md) · 呼出先 12件 [`00674b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00674/00674b24.md) [`00676c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676c3c.md) [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00802d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00802/00802d8c.md) [`0080372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/0080372c.md)
- 新版 呼出元 5件 [`00827e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00827/00827e90.md) [`0082a5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082a/0082a5d0.md) [`0082b12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082b/0082b12c.md) [`0082dfb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082d/0082dfb4.md) [`00ab4690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4690.md) · 呼出先 12件 [`00676b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00676/00676b68.md) [`00678c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678c80.md) [`00803968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00803/00803968.md) [`0080540c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/0080540c.md) [`00805dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00805/00805dac.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 84.46% / 新版 84.46%

CFGの説明率　旧版 37.93% / 新版 37.93%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 3件, `store_condition` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1b80"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1c18"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00ab4ec4"
    },
    "old": null
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab1a28",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00803968"
      ]
    ],
    [
      "00ab4db8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a670d4"
      ]
    ],
    [
      "00ab4dcc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00808200"
      ]
    ]
  ],
  "added": [
    [
      "00ab4d6c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00803968"
      ]
    ],
    [
      "00ab4db8",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00a6a520"
      ]
    ],
    [
      "00ab4dcc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0080a888"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab1a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab19e8.md#insn-00ab1a28) · [`00ab1a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab19e8.md#insn-00ab1a38) · [`00ab1a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab19e8.md#insn-00ab1a74)
- 新版 [`00ab4d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4d2c.md#insn-00ab4d7c) · [`00ab4db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4d2c.md#insn-00ab4db8)

~~~diff
- 00ab1a28 ["INT_ADD", "register:40f0:8", ["const:ab1a28:8", "const:4:8"]]
- 00ab1a28 ["CALL", null, ["callee:00803968:8"]]
- 00ab1a28 bytes 303ef597
- 00ab1a38 ["INT_ADD", "register:40f0:8", ["const:ab1a38:8", "const:4:8"]]
- 00ab1a38 ["CALL", null, ["callee:0080540c:8"]]
+ 00ab4d7c ["INT_ADD", "register:40f0:8", ["const:ab4d7c:8", "const:4:8"]]
+ 00ab4d7c ["CALL", null, ["callee:0080540c:8"]]
- 00ab1a38 bytes d544f597
+ 00ab4d7c bytes a441f597
- 00ab1a74 ["INT_ADD", "register:40f0:8", ["const:ab1a74:8", "const:4:8"]]
- 00ab1a74 ["CALL", null, ["ram:a670d4:8"]]
+ 00ab4db8 ["INT_ADD", "register:40f0:8", ["const:ab4db8:8", "const:4:8"]]
+ 00ab4db8 ["CALL", null, ["ram:a6a520:8"]]
- 00ab1a74 bytes 98d5fe97
+ 00ab4db8 bytes dad5fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7e3823eb05ed65b0aea3b308613a963"></a>

### [`00ab1cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md) → [`00ab5020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5020.md) FUN_00ab5020

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) [`006afed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006af/006afed4.md) · 呼出先 10件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0086a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a820.md) [`00ab134c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md) [`00ab2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a6c.md) [`00ab2a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a80.md)
- 新版 呼出元 2件 [`006b0380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b0/006b0380.md) [`006b1f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b1/006b1f0c.md) · 呼出先 10件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0086d010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d010.md) [`00ab4690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4690.md) [`00ab5db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5db0.md) [`00ab5dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5dc4.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 78.69% / 新版 78.69%

CFGの説明率　旧版 33.33% / 新版 47.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1ce0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1ce0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab1ce4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab1ce0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab1ce4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab1ce8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00ab5024",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00ab5028",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00ab502c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab1ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md#insn-00ab1ce0) · [`00ab1ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md#insn-00ab1ce4) · [`00ab1ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md#insn-00ab1ce8)

~~~diff
- 00ab1ce0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00ab1ce0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00ab1ce0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00ab1ce0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab1ce0 bytes fd7b06a9
- 00ab1ce4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00ab1ce4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00ab1ce4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00ab1ce4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab1ce4 bytes f85f07a9
- 00ab1ce8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00ab1ce8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00ab1ce8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:80:8"]]
- 00ab1ce8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab1ce8 bytes f65708a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e23ac3f1410fa5274a4776373863ddfe"></a>

### [`00ab1ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1ed0.md) → [`00ab5214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5214.md) FUN_00ab5214

採用 · 移動量 `+0x3344` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`008257c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00825/008257c0.md) · 呼出先 10件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0086a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a820.md) [`00ab134c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab134c.md) [`00ab2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a6c.md) [`00ab2a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a80.md)
- 新版 呼出元 1件 [`00827e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00827/00827e90.md) · 呼出先 10件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`0086d010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086d/0086d010.md) [`00ab4690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4690.md) [`00ab5db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5db0.md) [`00ab5dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5dc4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.90% / 新版 95.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00ab5260",
      "incomplete_value": true,
      "site": "00ab5274",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00ab1f1c",
      "incomplete_value": true,
      "site": "00ab1f30",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00ab5270",
      "incomplete_value": true,
      "site": "00ab5274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:568:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00ab1f2c",
      "incomplete_value": true,
      "site": "00ab1f30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "live",
                "register:4000:8"
              ],
              "INT_LEFT"
            ]
          ],
          [
            "leaf",
            "const:28:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00ab5260",
      "DATA",
      [
        "storage",
        "00338020",
        null,
        "fde_table_entry"
      ]
    ]
  ],
  "added": [
    [
      "00ab5260",
      "DATA",
      [
        "storage",
        "00362560",
        null,
        "dword"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab1f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1ed0.md#insn-00ab1f30) · [`00ab1f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1ed0.md#insn-00ab1f04) · [`00ab1f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1ed0.md#insn-00ab1f08)
- 新版 [`00ab5274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5214.md#insn-00ab5274) · [`00ab5248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5214.md#insn-00ab5248) · [`00ab524c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5214.md#insn-00ab524c)

~~~diff
- 00ab1f30 ["INT_ADD", "register:40f0:8", ["const:ab1f30:8", "const:4:8"]]
- 00ab1f30 ["CALL", null, ["callee:00ab5dc4:8"]]
+ 00ab5274 ["INT_ADD", "register:40f0:8", ["const:ab5274:8", "const:4:8"]]
+ 00ab5274 ["CALL", null, ["callee:00ab5dc4:8"]]
- 00ab1f30 bytes d4020094
+ 00ab5274 bytes d4020094
- 00ab1f04 ["INT_ADD", "register:40f0:8", ["const:ab1f04:8", "const:4:8"]]
- 00ab1f04 ["CALL", null, ["callee:00854db4:8"]]
+ 00ab5248 ["INT_ADD", "register:40f0:8", ["const:ab5248:8", "const:4:8"]]
+ 00ab5248 ["CALL", null, ["callee:00854db4:8"]]
- 00ab1f04 bytes d481f697
+ 00ab5248 bytes db7ef697
- 00ab1f08 ["COPY", "register:4048:8", ["const:8020:8"]]
+ 00ab524c ["COPY", "register:4048:8", ["const:2560:8"]]
- 00ab1f08 bytes 09049052
+ 00ab524c bytes 09ac8452
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67cf7e44e68f291305bd3672788b4609"></a>

### [`00ab2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a6c.md) → [`00ab5db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5db0.md) FUN_00ab5db0

採用 · 移動量 `+0x3344` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00ab0d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab0/00ab0d1c.md) [`00ab1cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md) [`00ab1ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1ed0.md) [`00ab2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2d44.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 4件 [`00ab4060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab4/00ab4060.md) [`00ab5020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5020.md) [`00ab5214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5214.md) [`00ab6088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6088.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00ab5dbc",
      "incomplete_value": false,
      "site": "00ab5dc0",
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
      "definition_site": "00ab2a78",
      "incomplete_value": false,
      "site": "00ab2a7c",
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
      "00ab5dbc",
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
      "00ab5dbc",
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

- 旧版 [`00ab2a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a6c.md#insn-00ab2a7c) · [`00ab2a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a6c.md#insn-00ab2a74) · [`00ab2a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a6c.md#insn-00ab2a78)
- 新版 [`00ab5dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5db0.md#insn-00ab5dc0) · [`00ab5db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5db0.md#insn-00ab5db8) · [`00ab5dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5db0.md#insn-00ab5dbc)

~~~diff
- 00ab2a7c ["INT_ADD", "register:40f0:8", ["const:ab2a7c:8", "const:4:8"]]
- 00ab2a7c ["CALL", null, ["callee:0043dd18:8"]]
+ 00ab5dc0 ["INT_ADD", "register:40f0:8", ["const:ab5dc0:8", "const:4:8"]]
+ 00ab5dc0 ["CALL", null, ["callee:0043dd18:8"]]
- 00ab2a7c bytes 1b24e697
+ 00ab5dc0 bytes d61fe697
- 00ab2a74 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00ab5db8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00ab2a74 bytes 20c0ffb0
+ 00ab5db8 bytes 00c0fff0
- 00ab2a78 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00ab2a78 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00ab2a78 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00ab2a78 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00ab5dbc ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00ab5dbc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00ab5dbc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00ab5dbc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00ab2a78 bytes 001c3f91
+ 00ab5dbc bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33a215e9102780e5e0c31fcd31f83d7c"></a>

### [`00ab2e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2e0c.md) → [`00ab6150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6150.md) _INIT_237

採用 · 移動量 `+0x3344` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00ab618c",
      "incomplete_value": true,
      "site": "00ab61a8",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:cf6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00ab2e48",
      "incomplete_value": true,
      "site": "00ab2e64",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fa1:8"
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
      "definition_site": "00ab61b0",
      "incomplete_value": true,
      "site": "00ab61cc",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:d09:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00ab2e6c",
      "incomplete_value": true,
      "site": "00ab2e88",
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
                "const:2b7000:8"
              ],
              [
                "leaf",
                "const:fb4:8"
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
      "definition_site": "00ab61d0",
      "incomplete_value": true,
      "site": "00ab61ec",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:abc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00ab2e8c",
      "incomplete_value": true,
      "site": "00ab2ea8",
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
                "const:2b8000:8"
              ],
              [
                "leaf",
                "const:da9:8"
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
      "00ab618c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "00ab61b0",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "00ab61d0",
      "READ",
      [
        "storage",
        "002b8da9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00ab618c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00ab61b0",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "00ab61d0",
      "READ",
      [
        "storage",
        "002b9abc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab2f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2e0c.md#insn-00ab2f6c) · [`00ab3040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2e0c.md#insn-00ab3040) · [`00ab2e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2e0c.md#insn-00ab2e34)
- 新版 [`00ab62b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6150.md#insn-00ab62b0) · [`00ab6384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6150.md#insn-00ab6384) · [`00ab6178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6150.md#insn-00ab6178)

~~~diff
- 00ab2f6c ["INT_ADD", "register:40f0:8", ["const:ab2f6c:8", "const:4:8"]]
- 00ab2f6c ["CALL", null, ["callee:0043dd98:8"]]
+ 00ab62b0 ["INT_ADD", "register:40f0:8", ["const:ab62b0:8", "const:4:8"]]
+ 00ab62b0 ["CALL", null, ["callee:0043dd98:8"]]
- 00ab2f6c bytes ff22e697
+ 00ab62b0 bytes ba1ee697
- 00ab3040 ["INT_ADD", "register:40f0:8", ["const:ab3040:8", "const:4:8"]]
- 00ab3040 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00ab6384 ["INT_ADD", "register:40f0:8", ["const:ab6384:8", "const:4:8"]]
+ 00ab6384 ["CALL", null, ["callee:00c5ca80:8"]]
- 00ab3040 bytes 48980694
+ 00ab6384 bytes bf990694
- 00ab2e34 ["COPY", "register:4098:8", ["const:1125000:8"]]
+ 00ab6178 ["COPY", "register:4098:8", ["const:1154000:8"]]
- 00ab2e34 bytes 933300f0
+ 00ab6178 bytes f33400d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d0955ffc43bc9a7cca832647dcdee52"></a>

### [`00ab319c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab319c.md) → [`00ab64e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab64e0.md) _INIT_238

採用 · 移動量 `+0x3344` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 47.46% / 新版 47.46%

CFGの説明率　旧版 61.76% / 新版 63.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 45件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab31a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab31a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab31a4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab31a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab31a4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab31a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00ab64e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00ab64e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00ab64ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab31a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab319c.md#insn-00ab31a0) · [`00ab31a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab319c.md#insn-00ab31a4) · [`00ab31a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab319c.md#insn-00ab31a8)

~~~diff
- 00ab31a0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00ab31a0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00ab31a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00ab31a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab31a0 bytes fd7b0fa9
- 00ab31a4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00ab31a4 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00ab31a4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00ab31a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab31a4 bytes fc5710a9
- 00ab31a8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00ab31a8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00ab31a8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00ab31a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab31a8 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c79216a8d4859d81ef3d996967e79f65"></a>

### [`00ab352c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab352c.md) → [`00ab6870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6870.md) FUN_00ab6870

採用 · 移動量 `+0x3344` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00ab3dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab3dc0.md) · 呼出先 12件 [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`0067e59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e59c.md) [`00864a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00864/00864a48.md) [`008658a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/008658a4.md)
- 新版 呼出元 1件 [`00ab7104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab7/00ab7104.md) · 呼出先 12件 [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) [`006805e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/006805e4.md) [`00867238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00867/00867238.md) [`00868094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/00868094.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 44.01% / 新版 44.01%

CFGの説明率　旧版 20.33% / 新版 19.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 3件, `unresolved_branch_alignment` 26件, `unresolved_call_alignment` 29件, `unresolved_store_alignment` 54件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab3568"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab35c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab35cc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab3568",
      "DATA",
      [
        "storage",
        "00c8e498",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00ab35b8",
      "READ",
      [
        "storage",
        "00ca6278",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00ab35bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab6e44"
      ]
    ]
  ],
  "added": [
    [
      "00ab68ac",
      "DATA",
      [
        "storage",
        "00c921b8",
        null,
        "pointer"
      ]
    ],
    [
      "00ab68fc",
      "READ",
      [
        "storage",
        "00ca9fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00ab6900",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00ab6e44"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab3568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab352c.md#insn-00ab3568) · [`00ab35c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab352c.md#insn-00ab35c8) · [`00ab35cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab3/00ab352c.md#insn-00ab35cc)

~~~diff
- 00ab3568 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00ab3568 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00ab3568 bytes 680200f9
- 00ab35c8 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00ab35c8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00ab35c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:2b:8"]]
- 00ab35c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00ab35c8 bytes ffaf0039
- 00ab35cc ["COPY", "tmp:0:4", ["register:4040:4"]]
- 00ab35cc ["INT_ADD", "tmp:1:8", ["register:8:8", "const:20:8"]]
- 00ab35cc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00ab35cc bytes e8830039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4255e3b076b1b04f086922d2c984233d"></a>

### [`00ab8fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab8/00ab8fbc.md) → [`00abc2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc2f8.md) FUN_00abc2f8

採用 · 移動量 `+0x333c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00672b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672b48.md) [`0067e9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e9e8.md) [`00682724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682724.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00674b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00674/00674b8c.md) [`00680a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00680/00680a30.md) [`0068475c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/0068475c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 37.50% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab8fbc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab8fbc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab8fc0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab8fbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab8fc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab8fd4",
      "DATA",
      [
        "storage",
        "00c8e498",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00abc2f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00abc2fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00abc310",
      "DATA",
      [
        "storage",
        "00c921b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab8fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab8/00ab8fbc.md#insn-00ab8fbc) · [`00ab8fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab8/00ab8fbc.md#insn-00ab8fc0) · [`00ab8fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab8/00ab8fbc.md#insn-00ab8fd4)

~~~diff
- 00ab8fbc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00ab8fbc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00ab8fbc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00ab8fbc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00ab8fbc bytes fd7bbea9
- 00ab8fc0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00ab8fc0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00ab8fc0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00ab8fc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00ab8fc0 bytes f44f01a9
- 00ab8fd4 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00ab8fd4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00ab8fd4 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05f0b260fcb5f8b524fa37735e56af58"></a>

### [`00ab9048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9048.md) → [`00abc384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc384.md) FUN_00abc384

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00abc3a8",
      "incomplete_value": false,
      "site": "00abc3a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:1d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00ab906c",
      "incomplete_value": false,
      "site": "00ab906c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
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
      "00abc3a8",
      "DATA",
      [
        "storage",
        "00c8e4b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00abc3a8",
      "DATA",
      [
        "storage",
        "00c921d8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9048.md#insn-00ab905c) · [`00ab9064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9048.md#insn-00ab9064) · [`00ab9068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9048.md#insn-00ab9068)
- 新版 [`00abc398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc384.md#insn-00abc398) · [`00abc3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc384.md#insn-00abc3a0) · [`00abc3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc384.md#insn-00abc3a4)

~~~diff
- 00ab905c ["INT_ADD", "register:40f0:8", ["const:ab905c:8", "const:4:8"]]
- 00ab905c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00abc398 ["INT_ADD", "register:40f0:8", ["const:abc398:8", "const:4:8"]]
+ 00abc398 ["CALL", null, ["callee:00c5cae0:8"]]
- 00ab905c bytes 59800694
+ 00abc398 bytes d2810694
- 00ab9064 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00abc3a0 ["COPY", "register:4040:8", ["const:c92000:8"]]
- 00ab9064 bytes a80e00b0
+ 00abc3a0 bytes a80e00d0
- 00ab9068 ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 00ab9068 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00ab9068 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00ab9068 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00abc3a4 ["COPY", "tmp:0:8", ["const:1d8:8"]]
+ 00abc3a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00abc3a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00abc3a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00ab9068 bytes 08e11291
+ 00abc3a4 bytes 08610791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dcb1b453326cc090adb20f4b25bfe13"></a>

### [`00ab93d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab93d8.md) → [`00abc714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc714.md) FUN_00abc714

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "00abc738",
      "incomplete_value": false,
      "site": "00abc738",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c92000:8"
          ],
          [
            "leaf",
            "const:2d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00ab93fc",
      "incomplete_value": false,
      "site": "00ab93fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c8e000:8"
          ],
          [
            "leaf",
            "const:5b8:8"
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
      "00abc738",
      "DATA",
      [
        "storage",
        "00c8e5b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00abc738",
      "DATA",
      [
        "storage",
        "00c922d8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab93ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab93d8.md#insn-00ab93ec) · [`00ab93f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab93d8.md#insn-00ab93f4) · [`00ab93f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab93d8.md#insn-00ab93f8)
- 新版 [`00abc728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc714.md#insn-00abc728) · [`00abc730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc714.md#insn-00abc730) · [`00abc734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abc714.md#insn-00abc734)

~~~diff
- 00ab93ec ["INT_ADD", "register:40f0:8", ["const:ab93ec:8", "const:4:8"]]
- 00ab93ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 00abc728 ["INT_ADD", "register:40f0:8", ["const:abc728:8", "const:4:8"]]
+ 00abc728 ["CALL", null, ["callee:00c5cae0:8"]]
- 00ab93ec bytes 757f0694
+ 00abc728 bytes ee800694
- 00ab93f4 ["COPY", "register:4040:8", ["const:c8e000:8"]]
+ 00abc730 ["COPY", "register:4040:8", ["const:c92000:8"]]
- 00ab93f4 bytes a80e00b0
+ 00abc730 bytes a80e00d0
- 00ab93f8 ["COPY", "tmp:0:8", ["const:5b8:8"]]
- 00ab93f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00ab93f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00ab93f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00abc734 ["COPY", "tmp:0:8", ["const:2d8:8"]]
+ 00abc734 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00abc734 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00abc734 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00ab93f8 bytes 08e11691
+ 00abc734 bytes 08610b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acd19d277959838daa7b1ff1f970b16a"></a>

### [`00ab97fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab97fc.md) → [`00abcb38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abcb38.md) _INIT_239

採用 · 移動量 `+0x333c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 68.93% / 新版 68.93%

CFGの説明率　旧版 69.70% / 新版 71.88%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_store_alignment` 28件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab982c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab9854"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab9878"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab982c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab9838",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00ab9854",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00abcb68",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00abcb74",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00abcb90",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab982c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab97fc.md#insn-00ab982c) · [`00ab9854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab97fc.md#insn-00ab9854) · [`00ab9878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab97fc.md#insn-00ab9878)

~~~diff
- 00ab982c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00ab982c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00ab982c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00ab982c bytes a9831ff8
- 00ab9854 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00ab9854 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00ab9854 bytes e013813c
- 00ab9878 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00ab9878 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00ab9878 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9e94b292914325ad26bb02da42b0203"></a>

### [`00ab9b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9b8c.md) → [`00abcec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abcec8.md) FUN_00abcec8

採用 · 移動量 `+0x333c` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 20件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00484b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484b30.md) [`00487c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487c8c.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 20件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0044a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044a/0044a494.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00486d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/00486d60.md) [`00489ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489ebc.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 83.70% / 新版 83.70%

CFGの説明率　旧版 38.26% / 新版 36.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `store_condition` 20件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 9件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab9bb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab9bc0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ab9bd0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00ab9bb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x238]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab9bc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:00ab9bc4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ],
  "added": [
    [
      "00abcef4",
      "WRITE",
      [
        "storage",
        "Stack[-0x238]",
        null,
        null
      ]
    ],
    [
      "00abcefc",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "00abcf00",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0048a3c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00ab9bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9b8c.md#insn-00ab9bb8) · [`00ab9bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9b8c.md#insn-00ab9bc0) · [`00ab9bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9b8c.md#insn-00ab9bd0)

~~~diff
- 00ab9bb8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00ab9bb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00ab9bb8 bytes e80700f9
- 00ab9bc0 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00ab9bc0 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 00ab9bc0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00ab9bc0 bytes a8031ff8
- 00ab9bd0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:78:8"]]
- 00ab9bd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00ab9bd0 bytes e83f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-774ab4de4641fb5b7108846115ae8b26"></a>

### [`00abaa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa30.md) → [`00abdd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdd6c.md) FUN_00abdd6c

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00aba8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00aba8a0.md) [`00abaa98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa98.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`00abdbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdbdc.md) [`00abddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abddd4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00abdd78",
      "incomplete_value": false,
      "site": "00abdd7c",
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
      "definition_site": "00abaa3c",
      "incomplete_value": false,
      "site": "00abaa40",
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
      "00abdd78",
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
      "00abdd78",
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

- 旧版 [`00abaa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa30.md#insn-00abaa40) · [`00abaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa30.md#insn-00abaa38) · [`00abaa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa30.md#insn-00abaa3c)
- 新版 [`00abdd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdd6c.md#insn-00abdd7c) · [`00abdd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdd6c.md#insn-00abdd74) · [`00abdd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdd6c.md#insn-00abdd78)

~~~diff
- 00abaa40 ["INT_ADD", "register:40f0:8", ["const:abaa40:8", "const:4:8"]]
- 00abaa40 ["CALL", null, ["callee:0043dd18:8"]]
+ 00abdd7c ["INT_ADD", "register:40f0:8", ["const:abdd7c:8", "const:4:8"]]
+ 00abdd7c ["CALL", null, ["callee:0043dd18:8"]]
- 00abaa40 bytes 2a04e697
+ 00abdd7c bytes e7ffe597
- 00abaa38 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 00abdd74 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00abaa38 bytes e0bfffb0
+ 00abdd74 bytes c0bffff0
- 00abaa3c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00abaa3c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00abaa3c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00abaa3c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00abdd78 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00abdd78 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00abdd78 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00abdd78 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00abaa3c bytes 001c3f91
+ 00abdd78 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01238b903060497664a8eebd08540c02"></a>

### [`00abaa98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa98.md) → [`00abddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abddd4.md) FUN_00abddd4

採用 · 移動量 `+0x333c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00ab9b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab9/00ab9b8c.md) · 呼出先 6件 [`00470d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md) [`00abaa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa30.md) [`00abad18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abad18.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00abcec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abc/00abcec8.md) · 呼出先 6件 [`00472f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f34.md) [`00abdd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdd6c.md) [`00abe054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abe054.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 89.87% / 新版 89.87%

CFGの説明率　旧版 39.29% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abaaa8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abaaa8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00ababc8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00abaaa8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abab88",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00abde8c"
      ]
    ],
    [
      "unmatched:00ababd4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00abdff8"
      ]
    ]
  ],
  "added": [
    [
      "00abdde4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00abdec4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00abde8c"
      ]
    ],
    [
      "00abdf10",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00abdff8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abaaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa98.md#insn-00abaaa8) · [`00abab88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa98.md#insn-00abab88) · [`00ababc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa98.md#insn-00ababc8)

~~~diff
- 00abaaa8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00abaaa8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00abaaa8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00abaaa8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00abaaa8 bytes f44f04a9
- 00abab88 ["CBRANCH", null, ["local:b12:8", "register:101:1"]]
- 00abab88 bytes 40feff54
- 00ababc8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00ababc8 ["INT_ADD", "tmp:1:8", ["register:40b0:8", "const:25:8"]]
- 00ababc8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00ababc8 bytes c85202f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12f777ac39f581fe5c5b92f47e8dca0c"></a>

### [`00abad18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abad18.md) → [`00abe054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abe054.md) FUN_00abe054

採用 · 移動量 `+0x333c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00abaa98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa98.md) · 呼出先 4件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00abddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abddd4.md) · 呼出先 4件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.41% / 新版 79.41%

CFGの説明率　旧版 21.05% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abad44"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abad4c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abad4c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00abad44",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abad4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abad54",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00abe080",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "00abe088",
      "WRITE",
      [
        "storage",
        "Stack[-0x78]",
        null,
        null
      ]
    ],
    [
      "00abe090",
      "WRITE",
      [
        "storage",
        "Stack[-0x88]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abad44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abad18.md#insn-00abad44) · [`00abad4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abad18.md#insn-00abad4c) · [`00abad54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abad18.md#insn-00abad54)

~~~diff
- 00abad44 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00abad44 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00abad44 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00abad44 bytes a8831ff8
- 00abad4c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00abad4c ["COPY", "tmp:1:8", ["register:4040:8"]]
- 00abad4c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:18:8"]]
- 00abad4c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00abad4c bytes e0a301a9
- 00abad54 ["COPY", "tmp:0:8", ["register:4018:8"]]
- 00abad54 ["COPY", "tmp:1:8", ["register:4018:8"]]
- 00abad54 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:8:8"]]
- 00abad54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00abad54 bytes e38f00a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93c115abbca54cf30d46a072b4627b01"></a>

### [`00abae60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abae60.md) → [`00abe19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abe19c.md) _INIT_240

採用 · 移動量 `+0x333c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 80.23% / 新版 80.23%

CFGの説明率　旧版 26.09% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abae90"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abaeb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abaedc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00abae90",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abae9c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00abaeb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00abe1cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00abe1d8",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00abe1f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10f]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abae60.md#insn-00abae90) · [`00abaeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abae60.md#insn-00abaeb8) · [`00abaedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abae60.md#insn-00abaedc)

~~~diff
- 00abae90 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00abae90 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00abae90 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00abae90 bytes a9831ff8
- 00abaeb8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 00abaeb8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00abaeb8 bytes e013813c
- 00abaedc ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 00abaedc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00abaedc bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e4c4fe71e53c74e1869750ca8365215"></a>

### [`00abb204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb204.md) → [`00abe540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abe540.md) FUN_00abe540

採用 · 移動量 `+0x333c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 17件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`00488190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488190.md) [`004887a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004887a4.md) [`004889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/004889c8.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 17件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0048a3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a3c0.md) [`0048a9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048a9d4.md) [`0048abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048a/0048abf8.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 76.84% / 新版 76.84%

CFGの説明率　旧版 47.32% / 新版 46.49%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 6件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 12件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abb248"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abb264"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abb268"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00abb248",
      "DATA",
      [
        "storage",
        "00c66068",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00abb248",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abb260",
      "READ",
      [
        "storage",
        "002acfee",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00abe584",
      "DATA",
      [
        "storage",
        "00c69988",
        null,
        "undefined *"
      ]
    ],
    [
      "00abe584",
      "WRITE",
      [
        "storage",
        "Stack[-0x1c0]",
        null,
        null
      ]
    ],
    [
      "00abe59c",
      "READ",
      [
        "storage",
        "002adc8f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb204.md#insn-00abb248) · [`00abb264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb204.md#insn-00abb264) · [`00abb268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb204.md#insn-00abb268)

~~~diff
- 00abb248 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:40:8"]]
- 00abb248 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00abb248 bytes e82300f9
- 00abb264 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:38:8"]]
- 00abb264 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00abb264 bytes e93b00b9
- 00abb268 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00abb268 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00abb268 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:3c:8"]]
- 00abb268 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00abb268 bytes fff30039
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8748c9e7c1478ccd2600f1e52253376a"></a>

### [`00abb828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb828.md) → [`00abeb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abeb64.md) FUN_00abeb64

採用 · 移動量 `+0x333c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00b3f724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f724.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 6件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00b43060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b43/00b43060.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.40% / 新版 96.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00abec10",
      "incomplete_value": true,
      "site": "00abec1c",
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
                "const:c78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00abb8d4",
      "incomplete_value": true,
      "site": "00abb8e0",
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
                "const:2c3000:8"
              ],
              [
                "leaf",
                "const:fd0:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00abeb94",
      "incomplete_value": true,
      "site": "00abeb98",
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
            "const:2358:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00abb858",
      "incomplete_value": true,
      "site": "00abb85c",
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
            "const:2350:8"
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
      "00abec10",
      "READ",
      [
        "storage",
        "002c3fd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00abec10",
      "READ",
      [
        "storage",
        "002c4c78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abb85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb828.md#insn-00abb85c) · [`00abb84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb828.md#insn-00abb84c) · [`00abb850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abb828.md#insn-00abb850)
- 新版 [`00abeb98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abeb64.md#insn-00abeb98) · [`00abeb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abeb64.md#insn-00abeb88) · [`00abeb8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abeb64.md#insn-00abeb8c)

~~~diff
- 00abb85c ["INT_ADD", "register:40f0:8", ["const:abb85c:8", "const:4:8"]]
- 00abb85c ["CALL", null, ["callee:00b43060:8"]]
+ 00abeb98 ["INT_ADD", "register:40f0:8", ["const:abeb98:8", "const:4:8"]]
+ 00abeb98 ["CALL", null, ["callee:00b43060:8"]]
- 00abb85c bytes b20f0294
+ 00abeb98 bytes 32110294
- 00abb84c ["INT_ADD", "register:40f0:8", ["const:abb84c:8", "const:4:8"]]
- 00abb84c ["CALL", null, ["callee:00854db4:8"]]
+ 00abeb88 ["INT_ADD", "register:40f0:8", ["const:abeb88:8", "const:4:8"]]
+ 00abeb88 ["CALL", null, ["callee:00854db4:8"]]
- 00abb84c bytes 825bf697
+ 00abeb88 bytes 8b58f697
- 00abb850 ["COPY", "register:4040:8", ["const:2350:8"]]
+ 00abeb8c ["COPY", "register:4040:8", ["const:2358:8"]]
- 00abb850 bytes 086a8452
+ 00abeb8c bytes 086b8452
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18477c65dfe9a35e023ba19c679b267c"></a>

### [`00abba04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba04.md) → [`00abed40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abed40.md) FUN_00abed40

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cbbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cbbc4.md) · 呼出先 1件 [`00abc40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc40c.md)
- 新版 呼出元 1件 [`007cea28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ce/007cea28.md) · 呼出先 1件 [`00abf748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abf/00abf748.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00abed48",
      "value": [
        "leaf",
        "ram:abf748:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00abba0c",
      "value": [
        "leaf",
        "ram:abc40c:8"
      ]
    },
    "ordinal": 0,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00abed48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00abc40c"
      ]
    ]
  ],
  "added": [
    [
      "00abed48",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00abf748"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba04.md#insn-00abba0c)
- 新版 [`00abed48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abed40.md#insn-00abed48)

~~~diff
- 00abba0c ["INT_ADD", "register:40f0:8", ["const:abba0c:8", "const:4:8"]]
- 00abba0c ["CALL", null, ["ram:abc40c:8"]]
+ 00abed48 ["INT_ADD", "register:40f0:8", ["const:abed48:8", "const:4:8"]]
+ 00abed48 ["CALL", null, ["ram:abf748:8"]]
- 00abba0c bytes 80020094
+ 00abed48 bytes 80020094
~~~


<a id="compare-5e923bb32bd2bf74206c9fe648bc456f"></a>

### [`00abbab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abbab8.md) → [`00abedf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abedf4.md) _INIT_241

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 69.49% / 新版 69.49%

CFGの説明率　旧版 64.52% / 新版 52.63%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_store_alignment` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abbae8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abbafc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abbb00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00abbae8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abbaf4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00abbafc",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00abee24",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00abee30",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00abee38",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abbae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abbab8.md#insn-00abbae8) · [`00abbafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abbab8.md#insn-00abbafc) · [`00abbb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abbab8.md#insn-00abbb00)

~~~diff
- 00abbae8 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00abbae8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00abbae8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00abbae8 bytes a9831ff8
- 00abbafc ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00abbafc ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00abbafc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00abbafc bytes ea130278
- 00abbb00 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00abbb00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00abbb00 bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99e97943b06bce2faa00c83055e045ca"></a>

### [`00abc4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc4f4.md) → [`00abf830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abf/00abf830.md) _INIT_242

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 72.88% / 新版 72.88%

CFGの説明率　旧版 20.93% / 新版 18.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_store_alignment` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abc524"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abc538"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abc53c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00abc524",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abc530",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00abc538",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00abf860",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "00abf86c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "00abf874",
      "WRITE",
      [
        "storage",
        "Stack[-0xff]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abc524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc4f4.md#insn-00abc524) · [`00abc538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc4f4.md#insn-00abc538) · [`00abc53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc4f4.md#insn-00abc53c)

~~~diff
- 00abc524 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00abc524 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00abc524 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00abc524 bytes a9831ff8
- 00abc538 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00abc538 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:21:8"]]
- 00abc538 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:2"]]
- 00abc538 bytes ea130278
- 00abc53c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00abc53c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 00abc53c bytes e92b00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c49ac27913aeb57ba4407ad029f6408e"></a>

### [`00abc884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc884.md) → [`00abfbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abf/00abfbc0.md) _INIT_243

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 65.54% / 新版 65.54%

CFGの説明率　旧版 17.07% / 新版 14.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 22件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abc888"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abc888"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00abc88c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00abc888",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abc88c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00abc890",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00abfbc4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00abfbc8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00abfbcc",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00abc888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc884.md#insn-00abc888) · [`00abc88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc884.md#insn-00abc88c) · [`00abc890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abc/00abc884.md#insn-00abc890)

~~~diff
- 00abc888 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00abc888 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00abc888 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00abc888 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00abc888 bytes fd7b0fa9
- 00abc88c ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00abc88c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00abc88c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00abc88c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00abc88c bytes fc5710a9
- 00abc890 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00abc890 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00abc890 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00abc890 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00abc890 bytes f44f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

