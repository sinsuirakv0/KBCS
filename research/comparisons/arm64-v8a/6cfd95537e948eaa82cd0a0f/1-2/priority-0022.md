# v16.0.4 → v16.1.0 · 最優先の変更候補 (22)

[一覧の目次](README.md)

<a id="compare-2831d74fcd7817c6da8093f6c16f6629"></a>

### [`005a897c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md) → [`005aabac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aabac.md) FUN_005aabac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c59500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59500.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5ce20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce20.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.92% / 新版 95.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005aabdc",
      "incomplete_value": false,
      "site": "005aabe8",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a89ac",
      "incomplete_value": false,
      "site": "005a89b8",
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
            "const:5b:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005aac08",
      "incomplete_value": false,
      "site": "005aac10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bd000:8"
          ],
          [
            "leaf",
            "const:52a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a89d8",
      "incomplete_value": false,
      "site": "005a89e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bc000:8"
          ],
          [
            "leaf",
            "const:783:8"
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
      "005aabdc",
      "PARAM",
      [
        "storage",
        "002c005b",
        null,
        "string"
      ]
    ],
    [
      "005aac08",
      "PARAM",
      [
        "storage",
        "002bc783",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005aabdc",
      "PARAM",
      [
        "storage",
        "002c0d48",
        null,
        "string"
      ]
    ],
    [
      "005aac08",
      "PARAM",
      [
        "storage",
        "002bd52a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a89b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md#insn-005a89b8) · [`005a89e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md#insn-005a89e0) · [`005a89a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a897c.md#insn-005a89a4)
- 新版 [`005aabe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aabac.md#insn-005aabe8) · [`005aac10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aabac.md#insn-005aac10) · [`005aabd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aabac.md#insn-005aabd4)

~~~diff
- 005a89b8 ["INT_ADD", "register:40f0:8", ["const:5a89b8:8", "const:4:8"]]
- 005a89b8 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005aabe8 ["INT_ADD", "register:40f0:8", ["const:5aabe8:8", "const:4:8"]]
+ 005aabe8 ["CALL", null, ["callee:00c5cbb0:8"]]
- 005a89b8 bytes 36c21a94
+ 005aabe8 bytes f2c71a94
- 005a89e0 ["INT_ADD", "register:40f0:8", ["const:5a89e0:8", "const:4:8"]]
- 005a89e0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005aac10 ["INT_ADD", "register:40f0:8", ["const:5aac10:8", "const:4:8"]]
+ 005aac10 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005a89e0 bytes 30c21a94
+ 005aac10 bytes ecc71a94
- 005a89a4 ["INT_ADD", "register:40f0:8", ["const:5a89a4:8", "const:4:8"]]
- 005a89a4 ["CALL", null, ["callee:00c5ce20:8"]]
+ 005aabd4 ["INT_ADD", "register:40f0:8", ["const:5aabd4:8", "const:4:8"]]
+ 005aabd4 ["CALL", null, ["callee:00c5ce20:8"]]
- 005a89a4 bytes d7c21a94
+ 005aabd4 bytes 93c81a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b592b29cf0ef2ed8939423de30f078c1"></a>

### [`005a8b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8b88.md) → [`005aadb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aadb8.md) FUN_005aadb8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aadd4",
      "incomplete_value": false,
      "site": "005aaddc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8ba4",
      "incomplete_value": false,
      "site": "005a8bac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:390:8"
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
      "definition_site": "005aadec",
      "incomplete_value": true,
      "site": "005aadec",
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
            "const:c00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8bbc",
      "incomplete_value": true,
      "site": "005a8bbc",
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
            "const:2e0:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005aaddc",
      "DATA",
      [
        "storage",
        "00c70390",
        null,
        "undefined *"
      ]
    ],
    [
      "005aadec",
      "DATA",
      [
        "storage",
        "00c702e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005aaddc",
      "DATA",
      [
        "storage",
        "00c73cb0",
        null,
        "undefined *"
      ]
    ],
    [
      "005aadec",
      "DATA",
      [
        "storage",
        "00c73c00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8b88.md#insn-005a8b9c) · [`005a8ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8b88.md#insn-005a8ba0) · [`005a8ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8b88.md#insn-005a8ba4)
- 新版 [`005aadcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aadb8.md#insn-005aadcc) · [`005aadd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aadb8.md#insn-005aadd0) · [`005aadd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aadb8.md#insn-005aadd4)

~~~diff
- 005a8b9c ["INT_ADD", "register:40f0:8", ["const:5a8b9c:8", "const:4:8"]]
- 005a8b9c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005aadcc ["INT_ADD", "register:40f0:8", ["const:5aadcc:8", "const:4:8"]]
+ 005aadcc ["CALL", null, ["callee:00c5cae0:8"]]
- 005a8b9c bytes 89c11a94
+ 005aadcc bytes 45c71a94
- 005a8ba0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aadd0 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8ba0 bytes 48360090
+ 005aadd0 bytes 483600b0
- 005a8ba4 ["COPY", "tmp:0:8", ["const:390:8"]]
- 005a8ba4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8ba4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8ba4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aadd4 ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 005aadd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aadd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aadd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8ba4 bytes 08410e91
+ 005aadd4 bytes 08c13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d486b30a08229a366fec4028c22dc02"></a>

### [`005a8c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c20.md) → [`005aae50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aae50.md) FUN_005aae50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005aae58",
      "incomplete_value": false,
      "site": "005aae5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8c28",
      "incomplete_value": false,
      "site": "005a8c2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005aae5c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aae5c",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c20.md#insn-005a8c24) · [`005a8c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c20.md#insn-005a8c28) · [`005a8c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c20.md#insn-005a8c4c)
- 新版 [`005aae54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aae50.md#insn-005aae54) · [`005aae58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aae50.md#insn-005aae58) · [`005aae7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aae50.md#insn-005aae7c)

~~~diff
- 005a8c24 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005aae54 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a8c24 bytes 293600d0
+ 005aae54 bytes 49360090
- 005a8c28 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a8c28 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a8c28 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a8c28 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005aae58 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005aae58 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005aae58 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005aae58 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a8c28 bytes 29c13491
+ 005aae58 bytes 29411991
- 005a8c4c ["INT_ADD", "register:40f0:8", ["const:5a8c4c:8", "const:4:8"]]
- 005a8c4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aae7c ["INT_ADD", "register:40f0:8", ["const:5aae7c:8", "const:4:8"]]
+ 005aae7c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a8c4c bytes 65c11a94
+ 005aae7c bytes 21c71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67fdd22dbefd98cca3a21bc60249dcfb"></a>

### [`005a8c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c60.md) → [`005aae90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aae90.md) FUN_005aae90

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
      "definition_site": "005aae94",
      "incomplete_value": false,
      "site": "005aae98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8c64",
      "incomplete_value": false,
      "site": "005a8c68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:340:8"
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
      "005aae98",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aae98",
      "DATA",
      [
        "storage",
        "00c73c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c60.md#insn-005a8c60) · [`005a8c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c60.md#insn-005a8c64)
- 新版 [`005aae90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aae90.md#insn-005aae90) · [`005aae94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aae90.md#insn-005aae94)

~~~diff
- 005a8c60 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aae90 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8c60 bytes 48360090
+ 005aae90 bytes 483600b0
- 005a8c64 ["COPY", "tmp:0:8", ["const:340:8"]]
- 005a8c64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aae94 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 005aae94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aae94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aae94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8c64 bytes 08010d91
+ 005aae94 bytes 08813191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f236a7207193af949b4edc4b09f12d6a"></a>

### [`005a8c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c70.md) → [`005aaea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaea0.md) FUN_005aaea0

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
      "definition_site": "005aaeb0",
      "incomplete_value": false,
      "site": "005aaeb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8c80",
      "incomplete_value": false,
      "site": "005a8c88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:340:8"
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
      "005aaeb8",
      "DATA",
      [
        "storage",
        "00c70340",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aaeb8",
      "DATA",
      [
        "storage",
        "00c73c60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c70.md#insn-005a8c7c) · [`005a8c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c70.md#insn-005a8c80) · [`005a8c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8c70.md#insn-005a8c8c)
- 新版 [`005aaeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaea0.md#insn-005aaeac) · [`005aaeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaea0.md#insn-005aaeb0) · [`005aaebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaea0.md#insn-005aaebc)

~~~diff
- 005a8c7c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aaeac ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8c7c bytes 48360090
+ 005aaeac bytes 483600b0
- 005a8c80 ["COPY", "tmp:0:8", ["const:340:8"]]
- 005a8c80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8c80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aaeb0 ["COPY", "tmp:0:8", ["const:c60:8"]]
+ 005aaeb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaeb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaeb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8c80 bytes 08010d91
+ 005aaeb0 bytes 08813191
- 005a8c8c ["INT_ADD", "register:40f0:8", ["const:5a8c8c:8", "const:4:8"]]
- 005a8c8c ["CALL", null, ["callee:00c5caf0:8"]]
+ 005aaebc ["INT_ADD", "register:40f0:8", ["const:5aaebc:8", "const:4:8"]]
+ 005aaebc ["CALL", null, ["callee:00c5caf0:8"]]
- 005a8c8c bytes 51c11a94
+ 005aaebc bytes 0dc71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1a69c9729add5b3c648fc918f644699"></a>

### [`005a8ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8ca0.md) → [`005aaed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaed0.md) FUN_005aaed0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aaed8",
      "incomplete_value": true,
      "site": "005aaedc",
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
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8ca8",
      "incomplete_value": true,
      "site": "005a8cac",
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
            "const:d30:8"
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
      "005aaedc",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aaedc",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8ca0.md#insn-005a8ca4) · [`005a8ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8ca0.md#insn-005a8ca8)
- 新版 [`005aaed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaed0.md#insn-005aaed4) · [`005aaed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaed0.md#insn-005aaed8)

~~~diff
- 005a8ca4 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005aaed4 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a8ca4 bytes 293600d0
+ 005aaed4 bytes 49360090
- 005a8ca8 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a8ca8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a8ca8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a8ca8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005aaed8 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005aaed8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005aaed8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005aaed8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a8ca8 bytes 29c13491
+ 005aaed8 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd4f3d0515531f441f8c57407549a446"></a>

### [`005a8cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cc4.md) → [`005aaef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaef4.md) FUN_005aaef4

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
      "definition_site": "005aaef8",
      "incomplete_value": false,
      "site": "005aaefc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8cc8",
      "incomplete_value": false,
      "site": "005a8ccc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:390:8"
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
      "005aaefc",
      "DATA",
      [
        "storage",
        "00c70390",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aaefc",
      "DATA",
      [
        "storage",
        "00c73cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cc4.md#insn-005a8cc4) · [`005a8cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cc4.md#insn-005a8cc8)
- 新版 [`005aaef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaef4.md#insn-005aaef4) · [`005aaef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaef4.md#insn-005aaef8)

~~~diff
- 005a8cc4 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aaef4 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8cc4 bytes 48360090
+ 005aaef4 bytes 483600b0
- 005a8cc8 ["COPY", "tmp:0:8", ["const:390:8"]]
- 005a8cc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8cc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8cc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aaef8 ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 005aaef8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaef8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaef8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8cc8 bytes 08410e91
+ 005aaef8 bytes 08c13291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf9bc4b02a8e4126bae49fa193d8f271"></a>

### [`005a8cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cd4.md) → [`005aaf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf04.md) FUN_005aaf04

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
      "definition_site": "005aaf14",
      "incomplete_value": false,
      "site": "005aaf1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8ce4",
      "incomplete_value": false,
      "site": "005a8cec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:390:8"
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
      "005aaf1c",
      "DATA",
      [
        "storage",
        "00c70390",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aaf1c",
      "DATA",
      [
        "storage",
        "00c73cb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a8ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cd4.md#insn-005a8ce0) · [`005a8ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cd4.md#insn-005a8ce4) · [`005a8cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8cd4.md#insn-005a8cf0)
- 新版 [`005aaf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf04.md#insn-005aaf10) · [`005aaf14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf04.md#insn-005aaf14) · [`005aaf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf04.md#insn-005aaf20)

~~~diff
- 005a8ce0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aaf10 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a8ce0 bytes 48360090
+ 005aaf10 bytes 483600b0
- 005a8ce4 ["COPY", "tmp:0:8", ["const:390:8"]]
- 005a8ce4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a8ce4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a8ce4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aaf14 ["COPY", "tmp:0:8", ["const:cb0:8"]]
+ 005aaf14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaf14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aaf14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a8ce4 bytes 08410e91
+ 005aaf14 bytes 08c13291
- 005a8cf0 ["INT_ADD", "register:40f0:8", ["const:5a8cf0:8", "const:4:8"]]
- 005a8cf0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005aaf20 ["INT_ADD", "register:40f0:8", ["const:5aaf20:8", "const:4:8"]]
+ 005aaf20 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a8cf0 bytes 38c11a94
+ 005aaf20 bytes f4c61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a8178848cb36bbebc1247b9e69e2c67"></a>

### [`005a8d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8d0c.md) → [`005aaf3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf3c.md) _INIT_54

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.27% / 新版 89.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aaff8",
      "incomplete_value": true,
      "site": "005ab014",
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
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:238:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8dc8",
      "incomplete_value": true,
      "site": "005a8de4",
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
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:5b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ab15c",
      "incomplete_value": false,
      "site": "005ab170",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43d000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8f2c",
      "incomplete_value": false,
      "site": "005a8f40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43b000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ab164",
      "incomplete_value": false,
      "site": "005ab170",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:cab000:8"
          ],
          [
            "leaf",
            "const:818:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a8f34",
      "incomplete_value": false,
      "site": "005a8f40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca7000:8"
          ],
          [
            "leaf",
            "const:ad8:8"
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
      "005aaf78",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005aaf9c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005aafbc",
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
      "005aaf78",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005aaf9c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005aafbc",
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

- 旧版 [`005a8f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8d0c.md#insn-005a8f40) · [`005a8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8d0c.md#insn-005a8d34) · [`005a8d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8d0c.md#insn-005a8d38)
- 新版 [`005ab170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf3c.md#insn-005ab170) · [`005aaf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf3c.md#insn-005aaf64) · [`005aaf68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aaf3c.md#insn-005aaf68)

~~~diff
- 005a8f40 ["INT_ADD", "register:40f0:8", ["const:5a8f40:8", "const:4:8"]]
- 005a8f40 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005ab170 ["INT_ADD", "register:40f0:8", ["const:5ab170:8", "const:4:8"]]
+ 005ab170 ["CALL", null, ["callee:00c5ca80:8"]]
- 005a8f40 bytes 88c01a94
+ 005ab170 bytes 44c61a94
- 005a8d34 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005aaf64 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005a8d34 bytes f33700f0
+ 005aaf64 bytes 133800b0
- 005a8d38 ["COPY", "tmp:0:8", ["const:ad8:8"]]
- 005a8d38 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005a8d38 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005a8d38 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005aaf68 ["COPY", "tmp:0:8", ["const:818:8"]]
+ 005aaf68 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005aaf68 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005aaf68 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005a8d38 bytes 73622b91
+ 005aaf68 bytes 73622091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eca6f773ee93a4e97aa3c6db9ff713c3"></a>

### [`005a9228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md) → [`005ab458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005ab458.md) FUN_005ab458

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 7件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005a909c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a909c.md) [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`009b449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005ab2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005ab2cc.md) [`005ac7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md) [`009b75e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b7/009b75e4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.10% / 新版 95.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab4b4",
      "incomplete_value": true,
      "site": "005ab4b4",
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
      "definition_site": "005a9284",
      "incomplete_value": true,
      "site": "005a9284",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab6cc",
      "incomplete_value": true,
      "site": "005ab6cc",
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
                "const:2aa000:8"
              ],
              [
                "leaf",
                "const:aaa:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a949c",
      "incomplete_value": true,
      "site": "005a949c",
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
                "const:e4b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 51,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ab7c0",
      "incomplete_value": true,
      "site": "005ab7d0",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:a7d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9590",
      "incomplete_value": true,
      "site": "005a95a0",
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
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:cee:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 63,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ab4a4",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005ab638",
      "READ",
      [
        "storage",
        "002a67ff",
        null,
        "string"
      ]
    ],
    [
      "005ab6bc",
      "READ",
      [
        "storage",
        "002a9e4b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005ab4a4",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005ab638",
      "READ",
      [
        "storage",
        "002a74ca",
        null,
        "string"
      ]
    ],
    [
      "005ab6bc",
      "READ",
      [
        "storage",
        "002aaaaa",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md#insn-005a9270) · [`005a9290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md#insn-005a9290) · [`005a92ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md#insn-005a92ac)
- 新版 [`005ab4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005ab458.md#insn-005ab4a0) · [`005ab4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005ab458.md#insn-005ab4c0) · [`005ab4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005ab458.md#insn-005ab4dc)

~~~diff
- 005a9270 ["COPY", "tmp:0:8", ["const:195:8"]]
- 005a9270 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a9270 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a9270 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005ab4a0 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005ab4a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005ab4a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005ab4a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a9270 bytes 29550691
+ 005ab4a0 bytes 29d53d91
- 005a9290 ["INT_ADD", "register:40f0:8", ["const:5a9290:8", "const:4:8"]]
- 005a9290 ["CALL", null, ["callee:0044362c:8"]]
+ 005ab4c0 ["INT_ADD", "register:40f0:8", ["const:5ab4c0:8", "const:4:8"]]
+ 005ab4c0 ["CALL", null, ["callee:0044362c:8"]]
- 005a9290 bytes 5b60fa97
+ 005ab4c0 bytes 5b60fa97
- 005a92ac ["COPY", "register:0:8", ["register:4040:8"]]
- 005a92ac ["INT_ADD", "register:40f0:8", ["const:5a92ac:8", "const:4:8"]]
- 005a92ac ["CALLIND", null, ["register:0:8"]]
+ 005ab4dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ab4dc ["INT_ADD", "register:40f0:8", ["const:5ab4dc:8", "const:4:8"]]
+ 005ab4dc ["CALLIND", null, ["register:0:8"]]
- 005a92ac bytes 00013fd6
+ 005ab4dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4ebe025ad383c6d0bd9b7f513734526"></a>

### [`005a9b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md) → [`005abd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abd90.md) FUN_005abd90

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009b6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6724.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`009b986c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b9/009b986c.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005abdb4",
      "incomplete_value": false,
      "site": "005abdbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9b84",
      "incomplete_value": false,
      "site": "005a9b8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:400:8"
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
      "005abdbc",
      "DATA",
      [
        "storage",
        "00c70400",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005abdbc",
      "DATA",
      [
        "storage",
        "00c73d20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md#insn-005a9b7c) · [`005a9b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md#insn-005a9b80) · [`005a9b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9b60.md#insn-005a9b84)
- 新版 [`005abdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abd90.md#insn-005abdac) · [`005abdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abd90.md#insn-005abdb0) · [`005abdb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abd90.md#insn-005abdb4)

~~~diff
- 005a9b7c ["INT_ADD", "register:40f0:8", ["const:5a9b7c:8", "const:4:8"]]
- 005a9b7c ["CALL", null, ["callee:0059dea8:8"]]
+ 005abdac ["INT_ADD", "register:40f0:8", ["const:5abdac:8", "const:4:8"]]
+ 005abdac ["CALL", null, ["callee:0059dea8:8"]]
- 005a9b7c bytes 3fc8ff97
+ 005abdac bytes 3fc8ff97
- 005a9b80 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005abdb0 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a9b80 bytes 283600f0
+ 005abdb0 bytes 48360090
- 005a9b84 ["COPY", "tmp:0:8", ["const:400:8"]]
- 005a9b84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9b84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9b84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005abdb4 ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 005abdb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005abdb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005abdb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9b84 bytes 08011091
+ 005abdb4 bytes 08813491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8ccb210fd05200fb04c8a4fd0e3624f"></a>

### [`005a9bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md) → [`005abdec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abdec.md) FUN_005abdec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005abe24",
      "incomplete_value": false,
      "site": "005abe30",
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
            "const:a2d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9bf4",
      "incomplete_value": false,
      "site": "005a9c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:d76:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005abe50",
      "incomplete_value": true,
      "site": "005abe58",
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
            "const:3b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9c20",
      "incomplete_value": true,
      "site": "005a9c28",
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
            "const:706:8"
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
      "005abe24",
      "PARAM",
      [
        "storage",
        "002b0d76",
        null,
        "string"
      ]
    ],
    [
      "005abe50",
      "PARAM",
      [
        "storage",
        "002a5706",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005abe24",
      "PARAM",
      [
        "storage",
        "002b1a2d",
        null,
        "string"
      ]
    ],
    [
      "005abe50",
      "PARAM",
      [
        "storage",
        "002a63b0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md#insn-005a9c00) · [`005a9c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md#insn-005a9c28) · [`005a9bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9bbc.md#insn-005a9bec)
- 新版 [`005abe30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abdec.md#insn-005abe30) · [`005abe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abdec.md#insn-005abe58) · [`005abe1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abdec.md#insn-005abe1c)

~~~diff
- 005a9c00 ["INT_ADD", "register:40f0:8", ["const:5a9c00:8", "const:4:8"]]
- 005a9c00 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005abe30 ["INT_ADD", "register:40f0:8", ["const:5abe30:8", "const:4:8"]]
+ 005abe30 ["CALL", null, ["callee:00c5cbb0:8"]]
- 005a9c00 bytes a4bd1a94
+ 005abe30 bytes 60c31a94
- 005a9c28 ["INT_ADD", "register:40f0:8", ["const:5a9c28:8", "const:4:8"]]
- 005a9c28 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005abe58 ["INT_ADD", "register:40f0:8", ["const:5abe58:8", "const:4:8"]]
+ 005abe58 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005a9c28 bytes 9ebd1a94
+ 005abe58 bytes 5ac31a94
- 005a9bec ["INT_ADD", "register:40f0:8", ["const:5a9bec:8", "const:4:8"]]
- 005a9bec ["CALL", null, ["callee:00c5cba0:8"]]
+ 005abe1c ["INT_ADD", "register:40f0:8", ["const:5abe1c:8", "const:4:8"]]
+ 005abe1c ["CALL", null, ["callee:00c5cba0:8"]]
- 005a9bec bytes a5bd1a94
+ 005abe1c bytes 61c31a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab4ce7615970690faabb686ea27653b9"></a>

### [`005a9d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md) → [`005abf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abf9c.md) FUN_005abf9c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`005996b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.11% / 新版 86.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005abfcc",
      "incomplete_value": false,
      "site": "005abfd4",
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
      "definition_site": "005a9d9c",
      "incomplete_value": false,
      "site": "005a9da4",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005abfec",
      "incomplete_value": false,
      "site": "005abfec",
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
      "definition_site": "005a9dbc",
      "incomplete_value": false,
      "site": "005a9dbc",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ac050",
      "incomplete_value": true,
      "site": "005ac054",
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
      "definition_site": "005a9e20",
      "incomplete_value": true,
      "site": "005a9e24",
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
    "ordinal": 23,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005abfd4",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "005abfec",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "005ac008",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005abfd4",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "005abfec",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ],
    [
      "005ac008",
      "READ",
      [
        "storage",
        "002b469c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md#insn-005a9d94) · [`005a9d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md#insn-005a9d98) · [`005a9d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9d6c.md#insn-005a9d9c)
- 新版 [`005abfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abf9c.md#insn-005abfc4) · [`005abfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abf9c.md#insn-005abfc8) · [`005abfcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abf9c.md#insn-005abfcc)

~~~diff
- 005a9d94 ["INT_ADD", "register:40f0:8", ["const:5a9d94:8", "const:4:8"]]
- 005a9d94 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005abfc4 ["INT_ADD", "register:40f0:8", ["const:5abfc4:8", "const:4:8"]]
+ 005abfc4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a9d94 bytes 0bbd1a94
+ 005abfc4 bytes c7c21a94
- 005a9d98 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 005abfc8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 005a9d98 bytes c83500f0
+ 005abfc8 bytes e83500b0
- 005a9d9c ["COPY", "tmp:0:8", ["const:dc0:8"]]
- 005a9d9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9d9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9d9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005abfcc ["COPY", "tmp:0:8", ["const:6e0:8"]]
+ 005abfcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005abfcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005abfcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9d9c bytes 08013791
+ 005abfcc bytes 08811b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3f800b8143dca3f7ad6a48fd279f52f"></a>

### [`005a9f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md) → [`005ac140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac140.md) FUN_005ac140

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "005ac174",
      "incomplete_value": false,
      "site": "005ac174",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:d78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a9f44",
      "incomplete_value": false,
      "site": "005a9f44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:458:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ac164",
      "DATA",
      [
        "storage",
        "00c70508",
        null,
        "undefined *"
      ]
    ],
    [
      "005ac174",
      "DATA",
      [
        "storage",
        "00c70458",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005ac164",
      "DATA",
      [
        "storage",
        "00c73e28",
        null,
        "undefined *"
      ]
    ],
    [
      "005ac174",
      "DATA",
      [
        "storage",
        "00c73d78",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md#insn-005a9f24) · [`005a9f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md#insn-005a9f28) · [`005a9f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f10.md#insn-005a9f2c)
- 新版 [`005ac154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac140.md#insn-005ac154) · [`005ac158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac140.md#insn-005ac158) · [`005ac15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac140.md#insn-005ac15c)

~~~diff
- 005a9f24 ["INT_ADD", "register:40f0:8", ["const:5a9f24:8", "const:4:8"]]
- 005a9f24 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005ac154 ["INT_ADD", "register:40f0:8", ["const:5ac154:8", "const:4:8"]]
+ 005ac154 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a9f24 bytes a7bc1a94
+ 005ac154 bytes 63c21a94
- 005a9f28 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ac158 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005a9f28 bytes 283600f0
+ 005ac158 bytes 283600f0
- 005a9f2c ["COPY", "tmp:0:8", ["const:508:8"]]
- 005a9f2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac15c ["COPY", "tmp:0:8", ["const:e28:8"]]
+ 005ac15c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac15c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac15c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9f2c bytes 08211491
+ 005ac15c bytes 08a13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-adae449bf0c0565ee84c7d2c7351bf94"></a>

### [`005a9f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md) → [`005ac188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac188.md) FUN_005ac188

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ac1b4",
      "incomplete_value": true,
      "site": "005ac1b8",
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
                "register:4040:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005a9f84",
      "incomplete_value": true,
      "site": "005a9f88",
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
                "register:4040:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005ac1b8",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac1b8",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md#insn-005a9f74) · [`005a9f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md#insn-005a9f78) · [`005a9f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9f58.md#insn-005a9f7c)
- 新版 [`005ac1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac188.md#insn-005ac1a4) · [`005ac1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac188.md#insn-005ac1a8) · [`005ac1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac188.md#insn-005ac1ac)

~~~diff
- 005a9f74 ["INT_ADD", "register:40f0:8", ["const:5a9f74:8", "const:4:8"]]
- 005a9f74 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ac1a4 ["INT_ADD", "register:40f0:8", ["const:5ac1a4:8", "const:4:8"]]
+ 005ac1a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a9f74 bytes 9bbc1a94
+ 005ac1a4 bytes 57c21a94
- 005a9f78 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005ac1a8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a9f78 bytes 283600b0
+ 005ac1a8 bytes 283600d0
- 005a9f7c ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005a9f7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9f7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac1ac ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005ac1ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac1ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac1ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9f7c bytes 08013591
+ 005ac1ac bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd710dcdd1965ce074bb4c211c0e08a7"></a>

### [`005a9fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md) → [`005ac1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac1ec.md) FUN_005ac1ec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005ac218",
      "incomplete_value": false,
      "site": "005ac21c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005a9fe8",
      "incomplete_value": false,
      "site": "005a9fec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005ac21c",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac21c",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a9fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md#insn-005a9fd8) · [`005a9fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md#insn-005a9fdc) · [`005a9fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9fbc.md#insn-005a9fe0)
- 新版 [`005ac208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac1ec.md#insn-005ac208) · [`005ac20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac1ec.md#insn-005ac20c) · [`005ac210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac1ec.md#insn-005ac210)

~~~diff
- 005a9fd8 ["INT_ADD", "register:40f0:8", ["const:5a9fd8:8", "const:4:8"]]
- 005a9fd8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ac208 ["INT_ADD", "register:40f0:8", ["const:5ac208:8", "const:4:8"]]
+ 005ac208 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a9fd8 bytes 82bc1a94
+ 005ac208 bytes 3ec21a94
- 005a9fdc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005ac20c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a9fdc bytes 283600b0
+ 005ac20c bytes 283600d0
- 005a9fe0 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005a9fe0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a9fe0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a9fe0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac210 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005ac210 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac210 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac210 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a9fe0 bytes 08013591
+ 005ac210 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96ad356704b4e7962bfcb593006c883c"></a>

### [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) → [`005ac7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7a0.md) FUN_005ac7a0

採用 · 移動量 `+0x2230` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 12件 [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) [`005aaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md) [`005abba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md) [`00747ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/00747ec4.md) [`00748620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00748/00748620.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 12件 [`005ac584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac584.md) [`005acc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acc68.md) [`005addd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005addd0.md) [`00749fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749fd8.md) [`0074a734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074a/0074a734.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005ac7ac",
      "incomplete_value": false,
      "site": "005ac7b0",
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
      "definition_site": "005aa57c",
      "incomplete_value": false,
      "site": "005aa580",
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
      "005ac7ac",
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
      "005ac7ac",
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

- 旧版 [`005aa580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md#insn-005aa580) · [`005aa578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md#insn-005aa578) · [`005aa57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md#insn-005aa57c)
- 新版 [`005ac7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7a0.md#insn-005ac7b0) · [`005ac7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7a0.md#insn-005ac7a8) · [`005ac7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7a0.md#insn-005ac7ac)

~~~diff
- 005aa580 ["INT_ADD", "register:40f0:8", ["const:5aa580:8", "const:4:8"]]
- 005aa580 ["CALL", null, ["callee:0043dd18:8"]]
+ 005ac7b0 ["INT_ADD", "register:40f0:8", ["const:5ac7b0:8", "const:4:8"]]
+ 005ac7b0 ["CALL", null, ["callee:0043dd18:8"]]
- 005aa580 bytes 5a45fa97
+ 005ac7b0 bytes 5a45fa97
- 005aa578 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005ac7a8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005aa578 bytes 60e8ffb0
+ 005ac7a8 bytes 60e8ff90
- 005aa57c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 005aa57c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005aa57c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005aa57c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005ac7ac ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005ac7ac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005ac7ac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005ac7ac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005aa57c bytes 001c3f91
+ 005ac7ac bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2af19114629a029fb737919aba188ae5"></a>

### [`005aa614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa614.md) → [`005ac844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac844.md) FUN_005ac844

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
      "definition_site": "005ac848",
      "incomplete_value": false,
      "site": "005ac84c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa618",
      "incomplete_value": false,
      "site": "005aa61c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:4b8:8"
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
      "005ac84c",
      "DATA",
      [
        "storage",
        "00c704b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac84c",
      "DATA",
      [
        "storage",
        "00c73dd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa614.md#insn-005aa614) · [`005aa618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa614.md#insn-005aa618)
- 新版 [`005ac844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac844.md#insn-005ac844) · [`005ac848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac844.md#insn-005ac848)

~~~diff
- 005aa614 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ac844 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005aa614 bytes 283600d0
+ 005ac844 bytes 283600f0
- 005aa618 ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 005aa618 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa618 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa618 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac848 ["COPY", "tmp:0:8", ["const:dd8:8"]]
+ 005ac848 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac848 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac848 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa618 bytes 08e11291
+ 005ac848 bytes 08613791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e4bda799b63f448a3613d577d9fa786"></a>

### [`005aa624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa624.md) → [`005ac854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac854.md) FUN_005ac854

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
      "definition_site": "005ac864",
      "incomplete_value": false,
      "site": "005ac86c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa634",
      "incomplete_value": false,
      "site": "005aa63c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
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
      "005ac86c",
      "DATA",
      [
        "storage",
        "00c704b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac86c",
      "DATA",
      [
        "storage",
        "00c73dd8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa624.md#insn-005aa630) · [`005aa634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa624.md#insn-005aa634) · [`005aa640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa624.md#insn-005aa640)
- 新版 [`005ac860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac854.md#insn-005ac860) · [`005ac864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac854.md#insn-005ac864) · [`005ac870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac854.md#insn-005ac870)

~~~diff
- 005aa630 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ac860 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005aa630 bytes 283600d0
+ 005ac860 bytes 283600f0
- 005aa634 ["COPY", "tmp:0:8", ["const:4b8:8"]]
- 005aa634 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa634 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa634 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac864 ["COPY", "tmp:0:8", ["const:dd8:8"]]
+ 005ac864 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac864 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac864 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa634 bytes 08e11291
+ 005ac864 bytes 08613791
- 005aa640 ["INT_ADD", "register:40f0:8", ["const:5aa640:8", "const:4:8"]]
- 005aa640 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005ac870 ["INT_ADD", "register:40f0:8", ["const:5ac870:8", "const:4:8"]]
+ 005ac870 ["CALL", null, ["callee:00c5caf0:8"]]
- 005aa640 bytes e4ba1a94
+ 005ac870 bytes a0c01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-113de62bcaf3e0af47f372a7d71bd227"></a>

### [`005aa660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa660.md) → [`005ac890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac890.md) FUN_005ac890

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
      "definition_site": "005ac894",
      "incomplete_value": false,
      "site": "005ac898",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa664",
      "incomplete_value": false,
      "site": "005aa668",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:508:8"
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
      "005ac898",
      "DATA",
      [
        "storage",
        "00c70508",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac898",
      "DATA",
      [
        "storage",
        "00c73e28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa660.md#insn-005aa660) · [`005aa664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa660.md#insn-005aa664)
- 新版 [`005ac890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac890.md#insn-005ac890) · [`005ac894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac890.md#insn-005ac894)

~~~diff
- 005aa660 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ac890 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005aa660 bytes 283600d0
+ 005ac890 bytes 283600f0
- 005aa664 ["COPY", "tmp:0:8", ["const:508:8"]]
- 005aa664 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa664 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa664 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac894 ["COPY", "tmp:0:8", ["const:e28:8"]]
+ 005ac894 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac894 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac894 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa664 bytes 08211491
+ 005ac894 bytes 08a13891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-903f3531b934e7167b8408cacc894aae"></a>

### [`005aa670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa670.md) → [`005ac8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8a0.md) FUN_005ac8a0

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
      "definition_site": "005ac8b0",
      "incomplete_value": false,
      "site": "005ac8b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aa680",
      "incomplete_value": false,
      "site": "005aa688",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:508:8"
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
      "005ac8b8",
      "DATA",
      [
        "storage",
        "00c70508",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ac8b8",
      "DATA",
      [
        "storage",
        "00c73e28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aa67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa670.md#insn-005aa67c) · [`005aa680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa670.md#insn-005aa680) · [`005aa68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa670.md#insn-005aa68c)
- 新版 [`005ac8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8a0.md#insn-005ac8ac) · [`005ac8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8a0.md#insn-005ac8b0) · [`005ac8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8a0.md#insn-005ac8bc)

~~~diff
- 005aa67c ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ac8ac ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005aa67c bytes 283600d0
+ 005ac8ac bytes 283600f0
- 005aa680 ["COPY", "tmp:0:8", ["const:508:8"]]
- 005aa680 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aa680 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aa680 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ac8b0 ["COPY", "tmp:0:8", ["const:e28:8"]]
+ 005ac8b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac8b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ac8b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aa680 bytes 08211491
+ 005ac8b0 bytes 08a13891
- 005aa68c ["INT_ADD", "register:40f0:8", ["const:5aa68c:8", "const:4:8"]]
- 005aa68c ["CALL", null, ["callee:00c5caf0:8"]]
+ 005ac8bc ["INT_ADD", "register:40f0:8", ["const:5ac8bc:8", "const:4:8"]]
+ 005ac8bc ["CALL", null, ["callee:00c5caf0:8"]]
- 005aa68c bytes d1ba1a94
+ 005ac8bc bytes 8dc01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6714a12604c264a4921f4ebce09d73cf"></a>

### [`005aa6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md) → [`005ac8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8d8.md) _INIT_55

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "005ac914",
      "incomplete_value": true,
      "site": "005ac930",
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
      "definition_site": "005aa6e4",
      "incomplete_value": true,
      "site": "005aa700",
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
      "definition_site": "005ac938",
      "incomplete_value": true,
      "site": "005ac954",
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
      "definition_site": "005aa708",
      "incomplete_value": true,
      "site": "005aa724",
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
      "definition_site": "005ac958",
      "incomplete_value": true,
      "site": "005ac974",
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
      "definition_site": "005aa728",
      "incomplete_value": true,
      "site": "005aa744",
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
      "005ac914",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005ac938",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005ac958",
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
      "005ac914",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005ac938",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005ac958",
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

- 旧版 [`005aa808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md#insn-005aa808) · [`005aa8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md#insn-005aa8dc) · [`005aa6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa6a8.md#insn-005aa6d0)
- 新版 [`005aca38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8d8.md#insn-005aca38) · [`005acb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8d8.md#insn-005acb0c) · [`005ac900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac8d8.md#insn-005ac900)

~~~diff
- 005aa808 ["INT_ADD", "register:40f0:8", ["const:5aa808:8", "const:4:8"]]
- 005aa808 ["CALL", null, ["callee:0043dd98:8"]]
+ 005aca38 ["INT_ADD", "register:40f0:8", ["const:5aca38:8", "const:4:8"]]
+ 005aca38 ["CALL", null, ["callee:0043dd98:8"]]
- 005aa808 bytes d844fa97
+ 005aca38 bytes d844fa97
- 005aa8dc ["INT_ADD", "register:40f0:8", ["const:5aa8dc:8", "const:4:8"]]
- 005aa8dc ["CALL", null, ["callee:00c5ca80:8"]]
+ 005acb0c ["INT_ADD", "register:40f0:8", ["const:5acb0c:8", "const:4:8"]]
+ 005acb0c ["CALL", null, ["callee:00c5ca80:8"]]
- 005aa8dc bytes 21ba1a94
+ 005acb0c bytes ddbf1a94
- 005aa6d0 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005ac900 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005aa6d0 bytes f33700b0
+ 005ac900 bytes f33700f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15acfb3b79fe856f6b278c31fd158f5d"></a>

### [`005aaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md) → [`005acc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acc68.md) FUN_005acc68

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005aabac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md) · 呼出先 6件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005acddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acddc.md) · 呼出先 6件 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`005ac7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7a0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.70% / 新版 95.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005acc9c",
      "incomplete_value": false,
      "site": "005acca0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:e78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aaa6c",
      "incomplete_value": false,
      "site": "005aaa70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:558:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005acd98",
      "incomplete_value": false,
      "site": "005acd9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aab68",
      "incomplete_value": false,
      "site": "005aab6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005acca0",
      "DATA",
      [
        "storage",
        "00c70558",
        null,
        "pointer"
      ]
    ],
    [
      "005acd9c",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005acca0",
      "DATA",
      [
        "storage",
        "00c73e78",
        null,
        "pointer"
      ]
    ],
    [
      "005acd9c",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aaa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md#insn-005aaa64) · [`005aaa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md#insn-005aaa68) · [`005aaa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md#insn-005aaa6c)
- 新版 [`005acc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acc68.md#insn-005acc94) · [`005acc98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acc68.md#insn-005acc98) · [`005acc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acc68.md#insn-005acc9c)

~~~diff
- 005aaa64 ["INT_ADD", "register:40f0:8", ["const:5aaa64:8", "const:4:8"]]
- 005aaa64 ["CALL", null, ["callee:0059de7c:8"]]
+ 005acc94 ["INT_ADD", "register:40f0:8", ["const:5acc94:8", "const:4:8"]]
+ 005acc94 ["CALL", null, ["callee:0059de7c:8"]]
- 005aaa64 bytes 7ac4ff97
+ 005acc94 bytes 7ac4ff97
- 005aaa68 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005acc98 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005aaa68 bytes 283600d0
+ 005acc98 bytes 283600f0
- 005aaa6c ["COPY", "tmp:0:8", ["const:558:8"]]
- 005aaa6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aaa6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aaa6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005acc9c ["COPY", "tmp:0:8", ["const:e78:8"]]
+ 005acc9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005acc9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005acc9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aaa6c bytes 08611591
+ 005acc9c bytes 08e13991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0159c2b6d71529d45c5f8cfbe0501e5"></a>

### [`005aabac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md) → [`005acddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acddc.md) FUN_005acddc

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005aaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aaa38.md) [`009b4b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005acc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acc68.md) [`009b7c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b7/009b7c48.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.76% / 新版 95.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ace38",
      "incomplete_value": true,
      "site": "005ace38",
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
      "definition_site": "005aac08",
      "incomplete_value": true,
      "site": "005aac08",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005acf70",
      "incomplete_value": true,
      "site": "005acf70",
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
      "definition_site": "005aad40",
      "incomplete_value": true,
      "site": "005aad40",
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
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad0a4",
      "incomplete_value": true,
      "site": "005ad0a4",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dcc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aae74",
      "incomplete_value": true,
      "site": "005aae74",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 49,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ace28",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005acf5c",
      "READ",
      [
        "storage",
        "0029ff20",
        null,
        "string"
      ]
    ],
    [
      "005ad094",
      "READ",
      [
        "storage",
        "002b90b9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005ace28",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005acf5c",
      "READ",
      [
        "storage",
        "002a0ba0",
        null,
        "string"
      ]
    ],
    [
      "005ad094",
      "READ",
      [
        "storage",
        "002b9dcc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aabf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md#insn-005aabf4) · [`005aac14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md#insn-005aac14) · [`005aac30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aabac.md#insn-005aac30)
- 新版 [`005ace24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acddc.md#insn-005ace24) · [`005ace44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acddc.md#insn-005ace44) · [`005ace60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005acddc.md#insn-005ace60)

~~~diff
- 005aabf4 ["COPY", "tmp:0:8", ["const:195:8"]]
- 005aabf4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005aabf4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005aabf4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005ace24 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005ace24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005ace24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005ace24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005aabf4 bytes 29550691
+ 005ace24 bytes 29d53d91
- 005aac14 ["INT_ADD", "register:40f0:8", ["const:5aac14:8", "const:4:8"]]
- 005aac14 ["CALL", null, ["callee:0044362c:8"]]
+ 005ace44 ["INT_ADD", "register:40f0:8", ["const:5ace44:8", "const:4:8"]]
+ 005ace44 ["CALL", null, ["callee:0044362c:8"]]
- 005aac14 bytes fa59fa97
+ 005ace44 bytes fa59fa97
- 005aac30 ["COPY", "register:0:8", ["register:4040:8"]]
- 005aac30 ["INT_ADD", "register:40f0:8", ["const:5aac30:8", "const:4:8"]]
- 005aac30 ["CALLIND", null, ["register:0:8"]]
+ 005ace60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ace60 ["INT_ADD", "register:40f0:8", ["const:5ace60:8", "const:4:8"]]
+ 005ace60 ["CALLIND", null, ["register:0:8"]]
- 005aac30 bytes 00013fd6
+ 005ace60 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-716dd13107cecdf63bcd51ea5cc66eb2"></a>

### [`005ab288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md) → [`005ad4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad4b8.md) FUN_005ad4b8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009b5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b5c68.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`009b8db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b8/009b8db0.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad4dc",
      "incomplete_value": false,
      "site": "005ad4e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:e98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab2ac",
      "incomplete_value": false,
      "site": "005ab2b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:578:8"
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
      "005ad4e4",
      "DATA",
      [
        "storage",
        "00c70578",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad4e4",
      "DATA",
      [
        "storage",
        "00c73e98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md#insn-005ab2a4) · [`005ab2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md#insn-005ab2a8) · [`005ab2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab288.md#insn-005ab2ac)
- 新版 [`005ad4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad4b8.md#insn-005ad4d4) · [`005ad4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad4b8.md#insn-005ad4d8) · [`005ad4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad4b8.md#insn-005ad4dc)

~~~diff
- 005ab2a4 ["INT_ADD", "register:40f0:8", ["const:5ab2a4:8", "const:4:8"]]
- 005ab2a4 ["CALL", null, ["callee:0059dea8:8"]]
+ 005ad4d4 ["INT_ADD", "register:40f0:8", ["const:5ad4d4:8", "const:4:8"]]
+ 005ad4d4 ["CALL", null, ["callee:0059dea8:8"]]
- 005ab2a4 bytes 75c2ff97
+ 005ad4d4 bytes 75c2ff97
- 005ab2a8 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ad4d8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005ab2a8 bytes 283600b0
+ 005ad4d8 bytes 283600d0
- 005ab2ac ["COPY", "tmp:0:8", ["const:578:8"]]
- 005ab2ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab2ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab2ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad4dc ["COPY", "tmp:0:8", ["const:e98:8"]]
+ 005ad4dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad4dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad4dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab2ac bytes 08e11591
+ 005ad4dc bytes 08613a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2195216a187e9bb575fdffde463f2626"></a>

### [`005ab2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md) → [`005ad514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad514.md) FUN_005ad514

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.74% / 新版 96.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ad54c",
      "incomplete_value": false,
      "site": "005ad558",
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
            "const:a2d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab31c",
      "incomplete_value": false,
      "site": "005ab328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:d76:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ad578",
      "incomplete_value": false,
      "site": "005ad580",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a6000:8"
          ],
          [
            "leaf",
            "const:3b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab348",
      "incomplete_value": false,
      "site": "005ab350",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a5000:8"
          ],
          [
            "leaf",
            "const:706:8"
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
      "definition_site": "005ad5dc",
      "incomplete_value": false,
      "site": "005ad5e4",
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
            "const:a3b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab3ac",
      "incomplete_value": false,
      "site": "005ab3b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:d84:8"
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
      "005ad54c",
      "PARAM",
      [
        "storage",
        "002b0d76",
        null,
        "string"
      ]
    ],
    [
      "005ad578",
      "PARAM",
      [
        "storage",
        "002a5706",
        null,
        "string"
      ]
    ],
    [
      "005ad5dc",
      "PARAM",
      [
        "storage",
        "002b0d84",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005ad54c",
      "PARAM",
      [
        "storage",
        "002b1a2d",
        null,
        "string"
      ]
    ],
    [
      "005ad578",
      "PARAM",
      [
        "storage",
        "002a63b0",
        null,
        "string"
      ]
    ],
    [
      "005ad5dc",
      "PARAM",
      [
        "storage",
        "002b1a3b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md#insn-005ab328) · [`005ab350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md#insn-005ab350) · [`005ab3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab2e4.md#insn-005ab3b4)
- 新版 [`005ad558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad514.md#insn-005ad558) · [`005ad580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad514.md#insn-005ad580) · [`005ad5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad514.md#insn-005ad5e4)

~~~diff
- 005ab328 ["INT_ADD", "register:40f0:8", ["const:5ab328:8", "const:4:8"]]
- 005ab328 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005ad558 ["INT_ADD", "register:40f0:8", ["const:5ad558:8", "const:4:8"]]
+ 005ad558 ["CALL", null, ["callee:00c5cbb0:8"]]
- 005ab328 bytes dab71a94
+ 005ad558 bytes 96bd1a94
- 005ab350 ["INT_ADD", "register:40f0:8", ["const:5ab350:8", "const:4:8"]]
- 005ab350 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005ad580 ["INT_ADD", "register:40f0:8", ["const:5ad580:8", "const:4:8"]]
+ 005ad580 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005ab350 bytes d4b71a94
+ 005ad580 bytes 90bd1a94
- 005ab3b4 ["INT_ADD", "register:40f0:8", ["const:5ab3b4:8", "const:4:8"]]
- 005ab3b4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005ad5e4 ["INT_ADD", "register:40f0:8", ["const:5ad5e4:8", "const:4:8"]]
+ 005ad5e4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005ab3b4 bytes bbb71a94
+ 005ad5e4 bytes 77bd1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3fbaa9ff83791c30a48f7be7bba6d49"></a>

### [`005ab52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab52c.md) → [`005ad75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad75c.md) FUN_005ad75c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad778",
      "incomplete_value": false,
      "site": "005ad780",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab548",
      "incomplete_value": false,
      "site": "005ab550",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad790",
      "incomplete_value": false,
      "site": "005ad790",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab560",
      "incomplete_value": false,
      "site": "005ab560",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:5d0:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ad780",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ],
    [
      "005ad790",
      "DATA",
      [
        "storage",
        "00c705d0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005ad780",
      "DATA",
      [
        "storage",
        "00c73fa0",
        null,
        "undefined *"
      ]
    ],
    [
      "005ad790",
      "DATA",
      [
        "storage",
        "00c73ef0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab52c.md#insn-005ab540) · [`005ab544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab52c.md#insn-005ab544) · [`005ab548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab52c.md#insn-005ab548)
- 新版 [`005ad770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad75c.md#insn-005ad770) · [`005ad774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad75c.md#insn-005ad774) · [`005ad778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad75c.md#insn-005ad778)

~~~diff
- 005ab540 ["INT_ADD", "register:40f0:8", ["const:5ab540:8", "const:4:8"]]
- 005ab540 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005ad770 ["INT_ADD", "register:40f0:8", ["const:5ad770:8", "const:4:8"]]
+ 005ad770 ["CALL", null, ["callee:00c5cae0:8"]]
- 005ab540 bytes 20b71a94
+ 005ad770 bytes dcbc1a94
- 005ab544 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ad774 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005ab544 bytes 283600b0
+ 005ad774 bytes 283600d0
- 005ab548 ["COPY", "tmp:0:8", ["const:680:8"]]
- 005ab548 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab548 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab548 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad778 ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 005ad778 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad778 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad778 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab548 bytes 08011a91
+ 005ad778 bytes 08813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a61ae3debc7be99bc69855bfce49d116"></a>

### [`005ab574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md) → [`005ad7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad7a4.md) FUN_005ad7a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad7d0",
      "incomplete_value": false,
      "site": "005ad7d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005ab5a0",
      "incomplete_value": false,
      "site": "005ab5a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005ad7d4",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad7d4",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md#insn-005ab590) · [`005ab594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md#insn-005ab594) · [`005ab598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab574.md#insn-005ab598)
- 新版 [`005ad7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad7a4.md#insn-005ad7c0) · [`005ad7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad7a4.md#insn-005ad7c4) · [`005ad7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad7a4.md#insn-005ad7c8)

~~~diff
- 005ab590 ["INT_ADD", "register:40f0:8", ["const:5ab590:8", "const:4:8"]]
- 005ab590 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad7c0 ["INT_ADD", "register:40f0:8", ["const:5ad7c0:8", "const:4:8"]]
+ 005ad7c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab590 bytes 14b71a94
+ 005ad7c0 bytes d0bc1a94
- 005ab594 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005ad7c4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005ab594 bytes 083600f0
+ 005ad7c4 bytes 283600b0
- 005ab598 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005ab598 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab598 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab598 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad7c8 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005ad7c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad7c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad7c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab598 bytes 08013591
+ 005ad7c8 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c444c2f3e87f0421acebf053b53a34f"></a>

### [`005ab5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md) → [`005ad808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad808.md) FUN_005ad808

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005ad834",
      "incomplete_value": false,
      "site": "005ad838",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005ab604",
      "incomplete_value": false,
      "site": "005ab608",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005ad838",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad838",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md#insn-005ab5f4) · [`005ab5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md#insn-005ab5f8) · [`005ab5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab5d8.md#insn-005ab5fc)
- 新版 [`005ad824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad808.md#insn-005ad824) · [`005ad828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad808.md#insn-005ad828) · [`005ad82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad808.md#insn-005ad82c)

~~~diff
- 005ab5f4 ["INT_ADD", "register:40f0:8", ["const:5ab5f4:8", "const:4:8"]]
- 005ab5f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad824 ["INT_ADD", "register:40f0:8", ["const:5ad824:8", "const:4:8"]]
+ 005ad824 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab5f4 bytes fbb61a94
+ 005ad824 bytes b7bc1a94
- 005ab5f8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005ad828 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005ab5f8 bytes 083600f0
+ 005ad828 bytes 283600b0
- 005ab5fc ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005ab5fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab5fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab5fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad82c ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005ad82c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad82c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad82c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab5fc bytes 08013591
+ 005ad82c bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9541e66bf812be3eee8b6c3d613f7bd0"></a>

### [`005ab638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md) → [`005ad868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad868.md) FUN_005ad868

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad8b0",
      "incomplete_value": false,
      "site": "005ad8b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab680",
      "incomplete_value": false,
      "site": "005ab684",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005ad8b4",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005ad8b4",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md#insn-005ab654) · [`005ab664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md#insn-005ab664) · [`005ab674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab638.md#insn-005ab674)
- 新版 [`005ad884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad868.md#insn-005ad884) · [`005ad894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad868.md#insn-005ad894) · [`005ad8a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad868.md#insn-005ad8a4)

~~~diff
- 005ab654 ["INT_ADD", "register:40f0:8", ["const:5ab654:8", "const:4:8"]]
- 005ab654 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad884 ["INT_ADD", "register:40f0:8", ["const:5ad884:8", "const:4:8"]]
+ 005ad884 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab654 bytes e3b61a94
+ 005ad884 bytes 9fbc1a94
- 005ab664 ["INT_ADD", "register:40f0:8", ["const:5ab664:8", "const:4:8"]]
- 005ab664 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad894 ["INT_ADD", "register:40f0:8", ["const:5ad894:8", "const:4:8"]]
+ 005ad894 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab664 bytes dfb61a94
+ 005ad894 bytes 9bbc1a94
- 005ab674 ["INT_ADD", "register:40f0:8", ["const:5ab674:8", "const:4:8"]]
- 005ab674 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad8a4 ["INT_ADD", "register:40f0:8", ["const:5ad8a4:8", "const:4:8"]]
+ 005ad8a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab674 bytes dbb61a94
+ 005ad8a4 bytes 97bc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3d10f18939064c631436c3e0d0136bf0"></a>

### [`005ab6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md) → [`005ad8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad8d8.md) FUN_005ad8d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad920",
      "incomplete_value": false,
      "site": "005ad924",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab6f0",
      "incomplete_value": false,
      "site": "005ab6f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005ad924",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005ad924",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md#insn-005ab6c4) · [`005ab6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md#insn-005ab6d4) · [`005ab6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab6a8.md#insn-005ab6e4)
- 新版 [`005ad8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad8d8.md#insn-005ad8f4) · [`005ad904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad8d8.md#insn-005ad904) · [`005ad914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad8d8.md#insn-005ad914)

~~~diff
- 005ab6c4 ["INT_ADD", "register:40f0:8", ["const:5ab6c4:8", "const:4:8"]]
- 005ab6c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad8f4 ["INT_ADD", "register:40f0:8", ["const:5ad8f4:8", "const:4:8"]]
+ 005ad8f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab6c4 bytes c7b61a94
+ 005ad8f4 bytes 83bc1a94
- 005ab6d4 ["INT_ADD", "register:40f0:8", ["const:5ab6d4:8", "const:4:8"]]
- 005ab6d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad904 ["INT_ADD", "register:40f0:8", ["const:5ad904:8", "const:4:8"]]
+ 005ad904 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab6d4 bytes c3b61a94
+ 005ad904 bytes 7fbc1a94
- 005ab6e4 ["INT_ADD", "register:40f0:8", ["const:5ab6e4:8", "const:4:8"]]
- 005ab6e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad914 ["INT_ADD", "register:40f0:8", ["const:5ad914:8", "const:4:8"]]
+ 005ad914 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab6e4 bytes bfb61a94
+ 005ad914 bytes 7bbc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1726c5cbaa68394a61517808b7ff2a27"></a>

### [`005ab714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab714.md) → [`005ad944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad944.md) FUN_005ad944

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
      "definition_site": "005ad948",
      "incomplete_value": false,
      "site": "005ad94c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab718",
      "incomplete_value": false,
      "site": "005ab71c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:630:8"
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
      "005ad94c",
      "DATA",
      [
        "storage",
        "00c70630",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad94c",
      "DATA",
      [
        "storage",
        "00c73f50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab714.md#insn-005ab714) · [`005ab718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab714.md#insn-005ab718)
- 新版 [`005ad944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad944.md#insn-005ad944) · [`005ad948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad944.md#insn-005ad948)

~~~diff
- 005ab714 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ad944 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005ab714 bytes 283600b0
+ 005ad944 bytes 283600d0
- 005ab718 ["COPY", "tmp:0:8", ["const:630:8"]]
- 005ab718 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab718 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab718 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad948 ["COPY", "tmp:0:8", ["const:f50:8"]]
+ 005ad948 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad948 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad948 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab718 bytes 08c11891
+ 005ad948 bytes 08413d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fdb9ad3e32bdd43875a54f92443b439"></a>

### [`005ab724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab724.md) → [`005ad954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad954.md) FUN_005ad954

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
      "definition_site": "005ad964",
      "incomplete_value": false,
      "site": "005ad96c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab734",
      "incomplete_value": false,
      "site": "005ab73c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:630:8"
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
      "005ad96c",
      "DATA",
      [
        "storage",
        "00c70630",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ad96c",
      "DATA",
      [
        "storage",
        "00c73f50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab724.md#insn-005ab730) · [`005ab734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab724.md#insn-005ab734) · [`005ab740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab724.md#insn-005ab740)
- 新版 [`005ad960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad954.md#insn-005ad960) · [`005ad964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad954.md#insn-005ad964) · [`005ad970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad954.md#insn-005ad970)

~~~diff
- 005ab730 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ad960 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005ab730 bytes 283600b0
+ 005ad960 bytes 283600d0
- 005ab734 ["COPY", "tmp:0:8", ["const:630:8"]]
- 005ab734 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab734 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab734 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad964 ["COPY", "tmp:0:8", ["const:f50:8"]]
+ 005ad964 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad964 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad964 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab734 bytes 08c11891
+ 005ad964 bytes 08413d91
- 005ab740 ["INT_ADD", "register:40f0:8", ["const:5ab740:8", "const:4:8"]]
- 005ab740 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005ad970 ["INT_ADD", "register:40f0:8", ["const:5ad970:8", "const:4:8"]]
+ 005ad970 ["CALL", null, ["callee:00c5caf0:8"]]
- 005ab740 bytes a4b61a94
+ 005ad970 bytes 60bc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bac258712eb2aa3d36286ea2dd1a2522"></a>

### [`005ab754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md) → [`005ad984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad984.md) FUN_005ad984

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ad9cc",
      "incomplete_value": false,
      "site": "005ad9d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab79c",
      "incomplete_value": false,
      "site": "005ab7a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005ad9d0",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005ad9d0",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md#insn-005ab770) · [`005ab780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md#insn-005ab780) · [`005ab790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab754.md#insn-005ab790)
- 新版 [`005ad9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad984.md#insn-005ad9a0) · [`005ad9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad984.md#insn-005ad9b0) · [`005ad9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad984.md#insn-005ad9c0)

~~~diff
- 005ab770 ["INT_ADD", "register:40f0:8", ["const:5ab770:8", "const:4:8"]]
- 005ab770 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad9a0 ["INT_ADD", "register:40f0:8", ["const:5ad9a0:8", "const:4:8"]]
+ 005ad9a0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab770 bytes 9cb61a94
+ 005ad9a0 bytes 58bc1a94
- 005ab780 ["INT_ADD", "register:40f0:8", ["const:5ab780:8", "const:4:8"]]
- 005ab780 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad9b0 ["INT_ADD", "register:40f0:8", ["const:5ad9b0:8", "const:4:8"]]
+ 005ad9b0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab780 bytes 98b61a94
+ 005ad9b0 bytes 54bc1a94
- 005ab790 ["INT_ADD", "register:40f0:8", ["const:5ab790:8", "const:4:8"]]
- 005ab790 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ad9c0 ["INT_ADD", "register:40f0:8", ["const:5ad9c0:8", "const:4:8"]]
+ 005ad9c0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ab790 bytes 94b61a94
+ 005ad9c0 bytes 50bc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06a060405e6b32c74058b0c824c1fb23"></a>

### [`005ab7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7c8.md) → [`005ad9f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad9f8.md) FUN_005ad9f8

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
      "definition_site": "005ad9fc",
      "incomplete_value": false,
      "site": "005ada00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab7cc",
      "incomplete_value": false,
      "site": "005ab7d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:680:8"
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
      "005ada00",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ada00",
      "DATA",
      [
        "storage",
        "00c73fa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7c8.md#insn-005ab7c8) · [`005ab7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7c8.md#insn-005ab7cc)
- 新版 [`005ad9f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad9f8.md#insn-005ad9f8) · [`005ad9fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ad9f8.md#insn-005ad9fc)

~~~diff
- 005ab7c8 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ad9f8 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005ab7c8 bytes 283600b0
+ 005ad9f8 bytes 283600d0
- 005ab7cc ["COPY", "tmp:0:8", ["const:680:8"]]
- 005ab7cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ad9fc ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 005ad9fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad9fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ad9fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab7cc bytes 08011a91
+ 005ad9fc bytes 08813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-add4b6958828cb59a23216b2e2bd8373"></a>

### [`005ab7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7d8.md) → [`005ada08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada08.md) FUN_005ada08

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
      "definition_site": "005ada18",
      "incomplete_value": false,
      "site": "005ada20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ab7e8",
      "incomplete_value": false,
      "site": "005ab7f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:680:8"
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
      "005ada20",
      "DATA",
      [
        "storage",
        "00c70680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ada20",
      "DATA",
      [
        "storage",
        "00c73fa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ab7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7d8.md#insn-005ab7e4) · [`005ab7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7d8.md#insn-005ab7e8) · [`005ab7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab7d8.md#insn-005ab7f4)
- 新版 [`005ada14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada08.md#insn-005ada14) · [`005ada18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada08.md#insn-005ada18) · [`005ada24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada08.md#insn-005ada24)

~~~diff
- 005ab7e4 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ada14 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005ab7e4 bytes 283600b0
+ 005ada14 bytes 283600d0
- 005ab7e8 ["COPY", "tmp:0:8", ["const:680:8"]]
- 005ab7e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ab7e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ada18 ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 005ada18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ada18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ada18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ab7e8 bytes 08011a91
+ 005ada18 bytes 08813e91
- 005ab7f4 ["INT_ADD", "register:40f0:8", ["const:5ab7f4:8", "const:4:8"]]
- 005ab7f4 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005ada24 ["INT_ADD", "register:40f0:8", ["const:5ada24:8", "const:4:8"]]
+ 005ada24 ["CALL", null, ["callee:00c5caf0:8"]]
- 005ab7f4 bytes 77b61a94
+ 005ada24 bytes 33bc1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb5170aa262b10a505352f5c2883507e"></a>

### [`005ab810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md) → [`005ada40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada40.md) _INIT_56

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "005ada7c",
      "incomplete_value": true,
      "site": "005ada98",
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
      "definition_site": "005ab84c",
      "incomplete_value": true,
      "site": "005ab868",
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
      "definition_site": "005adaa0",
      "incomplete_value": true,
      "site": "005adabc",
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
      "definition_site": "005ab870",
      "incomplete_value": true,
      "site": "005ab88c",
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
      "definition_site": "005adac0",
      "incomplete_value": true,
      "site": "005adadc",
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
      "definition_site": "005ab890",
      "incomplete_value": true,
      "site": "005ab8ac",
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
      "005ada7c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005adaa0",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005adac0",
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
      "005ada7c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005adaa0",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005adac0",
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

- 旧版 [`005ab970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md#insn-005ab970) · [`005aba44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md#insn-005aba44) · [`005ab838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005ab810.md#insn-005ab838)
- 新版 [`005adba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada40.md#insn-005adba0) · [`005adc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada40.md#insn-005adc74) · [`005ada68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005ada40.md#insn-005ada68)

~~~diff
- 005ab970 ["INT_ADD", "register:40f0:8", ["const:5ab970:8", "const:4:8"]]
- 005ab970 ["CALL", null, ["callee:0043dd98:8"]]
+ 005adba0 ["INT_ADD", "register:40f0:8", ["const:5adba0:8", "const:4:8"]]
+ 005adba0 ["CALL", null, ["callee:0043dd98:8"]]
- 005ab970 bytes 7e40fa97
+ 005adba0 bytes 7e40fa97
- 005aba44 ["INT_ADD", "register:40f0:8", ["const:5aba44:8", "const:4:8"]]
- 005aba44 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005adc74 ["INT_ADD", "register:40f0:8", ["const:5adc74:8", "const:4:8"]]
+ 005adc74 ["CALL", null, ["callee:00c5ca80:8"]]
- 005aba44 bytes c7b51a94
+ 005adc74 bytes 83bb1a94
- 005ab838 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005ada68 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005ab838 bytes f3370090
+ 005ada68 bytes f33700d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86a341fef135724682ff721d91ca8b50"></a>

### [`005abba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md) → [`005addd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005addd0.md) FUN_005addd0

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005abd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md) · 呼出先 6件 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005adf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005adf44.md) · 呼出先 6件 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`005ac7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7a0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.70% / 新版 95.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ade04",
      "incomplete_value": false,
      "site": "005ade08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c73000:8"
          ],
          [
            "leaf",
            "const:ff0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abbd4",
      "incomplete_value": false,
      "site": "005abbd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:6d0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005adf00",
      "incomplete_value": false,
      "site": "005adf04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abcd0",
      "incomplete_value": false,
      "site": "005abcd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ade08",
      "DATA",
      [
        "storage",
        "00c706d0",
        null,
        "pointer"
      ]
    ],
    [
      "005adf04",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005ade08",
      "DATA",
      [
        "storage",
        "00c73ff0",
        null,
        "pointer"
      ]
    ],
    [
      "005adf04",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005abbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md#insn-005abbcc) · [`005abbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md#insn-005abbd0) · [`005abbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md#insn-005abbd4)
- 新版 [`005addfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005addd0.md#insn-005addfc) · [`005ade00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005addd0.md#insn-005ade00) · [`005ade04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005addd0.md#insn-005ade04)

~~~diff
- 005abbcc ["INT_ADD", "register:40f0:8", ["const:5abbcc:8", "const:4:8"]]
- 005abbcc ["CALL", null, ["callee:0059de7c:8"]]
+ 005addfc ["INT_ADD", "register:40f0:8", ["const:5addfc:8", "const:4:8"]]
+ 005addfc ["CALL", null, ["callee:0059de7c:8"]]
- 005abbcc bytes 20c0ff97
+ 005addfc bytes 20c0ff97
- 005abbd0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ade00 ["COPY", "register:4040:8", ["const:c73000:8"]]
- 005abbd0 bytes 283600b0
+ 005ade00 bytes 283600d0
- 005abbd4 ["COPY", "tmp:0:8", ["const:6d0:8"]]
- 005abbd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005abbd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005abbd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ade04 ["COPY", "tmp:0:8", ["const:ff0:8"]]
+ 005ade04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ade04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ade04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005abbd4 bytes 08411b91
+ 005ade04 bytes 08c13f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a077afec662a16c2aecb05d55bb31261"></a>

### [`005abd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md) → [`005adf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005adf44.md) FUN_005adf44

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`005abba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abba0.md) [`009b4b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4b00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005addd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005addd0.md) [`009b7c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b7/009b7c48.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.76% / 新版 95.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005adfa0",
      "incomplete_value": true,
      "site": "005adfa0",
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
      "definition_site": "005abd70",
      "incomplete_value": true,
      "site": "005abd70",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ae0d8",
      "incomplete_value": true,
      "site": "005ae0d8",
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
      "definition_site": "005abea8",
      "incomplete_value": true,
      "site": "005abea8",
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
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005ae20c",
      "incomplete_value": true,
      "site": "005ae20c",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:dcc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005abfdc",
      "incomplete_value": true,
      "site": "005abfdc",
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
                "const:2b9000:8"
              ],
              [
                "leaf",
                "const:b9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 49,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005adf90",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005ae0c4",
      "READ",
      [
        "storage",
        "0029ff20",
        null,
        "string"
      ]
    ],
    [
      "005ae1fc",
      "READ",
      [
        "storage",
        "002b90b9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005adf90",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005ae0c4",
      "READ",
      [
        "storage",
        "002a0ba0",
        null,
        "string"
      ]
    ],
    [
      "005ae1fc",
      "READ",
      [
        "storage",
        "002b9dcc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005abd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md#insn-005abd5c) · [`005abd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md#insn-005abd7c) · [`005abd98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ab/005abd14.md#insn-005abd98)
- 新版 [`005adf8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005adf44.md#insn-005adf8c) · [`005adfac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005adf44.md#insn-005adfac) · [`005adfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ad/005adf44.md#insn-005adfc8)

~~~diff
- 005abd5c ["COPY", "tmp:0:8", ["const:195:8"]]
- 005abd5c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005abd5c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005abd5c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005adf8c ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005adf8c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005adf8c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005adf8c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005abd5c bytes 29550691
+ 005adf8c bytes 29d53d91
- 005abd7c ["INT_ADD", "register:40f0:8", ["const:5abd7c:8", "const:4:8"]]
- 005abd7c ["CALL", null, ["callee:0044362c:8"]]
+ 005adfac ["INT_ADD", "register:40f0:8", ["const:5adfac:8", "const:4:8"]]
+ 005adfac ["CALL", null, ["callee:0044362c:8"]]
- 005abd7c bytes a055fa97
+ 005adfac bytes a055fa97
- 005abd98 ["COPY", "register:0:8", ["register:4040:8"]]
- 005abd98 ["INT_ADD", "register:40f0:8", ["const:5abd98:8", "const:4:8"]]
- 005abd98 ["CALLIND", null, ["register:0:8"]]
+ 005adfc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005adfc8 ["INT_ADD", "register:40f0:8", ["const:5adfc8:8", "const:4:8"]]
+ 005adfc8 ["CALLIND", null, ["register:0:8"]]
- 005abd98 bytes 00013fd6
+ 005adfc8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0721ca754103a4700f97a7faa49d06ec"></a>

### [`005ac3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md) → [`005ae620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae620.md) FUN_005ae620

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`009b54cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b5/009b54cc.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`009b8614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b8/009b8614.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ae648",
      "incomplete_value": false,
      "site": "005ae650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac418",
      "incomplete_value": false,
      "site": "005ac420",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ae650",
      "DATA",
      [
        "storage",
        "00c706f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005ae650",
      "DATA",
      [
        "storage",
        "00c74010",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md#insn-005ac410) · [`005ac414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md#insn-005ac414) · [`005ac418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac3f0.md#insn-005ac418)
- 新版 [`005ae640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae620.md#insn-005ae640) · [`005ae644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae620.md#insn-005ae644) · [`005ae648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae620.md#insn-005ae648)

~~~diff
- 005ac410 ["INT_ADD", "register:40f0:8", ["const:5ac410:8", "const:4:8"]]
- 005ac410 ["CALL", null, ["callee:0059dea8:8"]]
+ 005ae640 ["INT_ADD", "register:40f0:8", ["const:5ae640:8", "const:4:8"]]
+ 005ae640 ["CALL", null, ["callee:0059dea8:8"]]
- 005ac410 bytes 1abeff97
+ 005ae640 bytes 1abeff97
- 005ac414 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ae644 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005ac414 bytes 28360090
+ 005ae644 bytes 283600d0
- 005ac418 ["COPY", "tmp:0:8", ["const:6f0:8"]]
- 005ac418 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac418 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac418 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ae648 ["COPY", "tmp:0:8", ["const:10:8"]]
+ 005ae648 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ae648 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ae648 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac418 bytes 08c11b91
+ 005ae648 bytes 08410091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c8f7613ed52bcdb4bd3487a4a85e9cd"></a>

### [`005ac454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md) → [`005ae684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae684.md) FUN_005ae684

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.74% / 新版 96.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ae6bc",
      "incomplete_value": false,
      "site": "005ae6c8",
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
            "const:a2d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac48c",
      "incomplete_value": false,
      "site": "005ac498",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:d76:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005ae74c",
      "incomplete_value": false,
      "site": "005ae754",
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
            "const:a3b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac51c",
      "incomplete_value": false,
      "site": "005ac524",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b0000:8"
          ],
          [
            "leaf",
            "const:d84:8"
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
      "005ae6bc",
      "PARAM",
      [
        "storage",
        "002b0d76",
        null,
        "string"
      ]
    ],
    [
      "005ae6e8",
      "PARAM",
      [
        "storage",
        "002a5706",
        null,
        "string"
      ]
    ],
    [
      "005ae74c",
      "PARAM",
      [
        "storage",
        "002b0d84",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005ae6bc",
      "PARAM",
      [
        "storage",
        "002b1a2d",
        null,
        "string"
      ]
    ],
    [
      "005ae6e8",
      "PARAM",
      [
        "storage",
        "002a63b0",
        null,
        "string"
      ]
    ],
    [
      "005ae74c",
      "PARAM",
      [
        "storage",
        "002b1a3b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md#insn-005ac498) · [`005ac524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md#insn-005ac524) · [`005ac484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac454.md#insn-005ac484)
- 新版 [`005ae6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae684.md#insn-005ae6c8) · [`005ae754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae684.md#insn-005ae754) · [`005ae6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae684.md#insn-005ae6b4)

~~~diff
- 005ac498 ["INT_ADD", "register:40f0:8", ["const:5ac498:8", "const:4:8"]]
- 005ac498 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005ae6c8 ["INT_ADD", "register:40f0:8", ["const:5ae6c8:8", "const:4:8"]]
+ 005ae6c8 ["CALL", null, ["callee:00c5cbb0:8"]]
- 005ac498 bytes 7eb31a94
+ 005ae6c8 bytes 3ab91a94
- 005ac524 ["INT_ADD", "register:40f0:8", ["const:5ac524:8", "const:4:8"]]
- 005ac524 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005ae754 ["INT_ADD", "register:40f0:8", ["const:5ae754:8", "const:4:8"]]
+ 005ae754 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005ac524 bytes 5fb31a94
+ 005ae754 bytes 1bb91a94
- 005ac484 ["INT_ADD", "register:40f0:8", ["const:5ac484:8", "const:4:8"]]
- 005ac484 ["CALL", null, ["callee:00c5cba0:8"]]
+ 005ae6b4 ["INT_ADD", "register:40f0:8", ["const:5ae6b4:8", "const:4:8"]]
+ 005ae6b4 ["CALL", null, ["callee:00c5cba0:8"]]
- 005ac484 bytes 7fb31a94
+ 005ae6b4 bytes 3bb91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-885e4ed2799e9bc17b59c5a5eb06f640"></a>

### [`005ac79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac79c.md) → [`005ae9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae9cc.md) FUN_005ae9cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 72.22% / 新版 72.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005ae9e8",
      "incomplete_value": false,
      "site": "005ae9f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac7b8",
      "incomplete_value": false,
      "site": "005ac7c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:7f8:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aea00",
      "incomplete_value": false,
      "site": "005aea00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac7d0",
      "incomplete_value": false,
      "site": "005ac7d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:748:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005ae9f0",
      "DATA",
      [
        "storage",
        "00c707f8",
        null,
        "undefined *"
      ]
    ],
    [
      "005aea00",
      "DATA",
      [
        "storage",
        "00c70748",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005ae9f0",
      "DATA",
      [
        "storage",
        "00c74118",
        null,
        "undefined *"
      ]
    ],
    [
      "005aea00",
      "DATA",
      [
        "storage",
        "00c74068",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac79c.md#insn-005ac7b0) · [`005ac7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac79c.md#insn-005ac7b4) · [`005ac7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac79c.md#insn-005ac7b8)
- 新版 [`005ae9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae9cc.md#insn-005ae9e0) · [`005ae9e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae9cc.md#insn-005ae9e4) · [`005ae9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae9cc.md#insn-005ae9e8)

~~~diff
- 005ac7b0 ["INT_ADD", "register:40f0:8", ["const:5ac7b0:8", "const:4:8"]]
- 005ac7b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005ae9e0 ["INT_ADD", "register:40f0:8", ["const:5ae9e0:8", "const:4:8"]]
+ 005ae9e0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005ac7b0 bytes 84b21a94
+ 005ae9e0 bytes 40b81a94
- 005ac7b4 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005ae9e4 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005ac7b4 bytes 28360090
+ 005ae9e4 bytes 283600d0
- 005ac7b8 ["COPY", "tmp:0:8", ["const:7f8:8"]]
- 005ac7b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac7b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac7b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005ae9e8 ["COPY", "tmp:0:8", ["const:118:8"]]
+ 005ae9e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005ae9e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005ae9e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac7b8 bytes 08e11f91
+ 005ae9e8 bytes 08610491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca1dafe8957eca069ddcd2eb02688311"></a>

### [`005ac8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md) → [`005aead8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aead8.md) FUN_005aead8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aeb20",
      "incomplete_value": false,
      "site": "005aeb24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac8f0",
      "incomplete_value": false,
      "site": "005ac8f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005aeb24",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aeb24",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md#insn-005ac8c4) · [`005ac8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md#insn-005ac8d4) · [`005ac8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac8a8.md#insn-005ac8e4)
- 新版 [`005aeaf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aead8.md#insn-005aeaf4) · [`005aeb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aead8.md#insn-005aeb04) · [`005aeb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aead8.md#insn-005aeb14)

~~~diff
- 005ac8c4 ["INT_ADD", "register:40f0:8", ["const:5ac8c4:8", "const:4:8"]]
- 005ac8c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aeaf4 ["INT_ADD", "register:40f0:8", ["const:5aeaf4:8", "const:4:8"]]
+ 005aeaf4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac8c4 bytes 47b21a94
+ 005aeaf4 bytes 03b81a94
- 005ac8d4 ["INT_ADD", "register:40f0:8", ["const:5ac8d4:8", "const:4:8"]]
- 005ac8d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aeb04 ["INT_ADD", "register:40f0:8", ["const:5aeb04:8", "const:4:8"]]
+ 005aeb04 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac8d4 bytes 43b21a94
+ 005aeb04 bytes ffb71a94
- 005ac8e4 ["INT_ADD", "register:40f0:8", ["const:5ac8e4:8", "const:4:8"]]
- 005ac8e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aeb14 ["INT_ADD", "register:40f0:8", ["const:5aeb14:8", "const:4:8"]]
+ 005aeb14 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac8e4 bytes 3fb21a94
+ 005aeb14 bytes fbb71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98ed1135d57133576d80945a44ed9413"></a>

### [`005ac918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md) → [`005aeb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aeb48.md) FUN_005aeb48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aeb90",
      "incomplete_value": false,
      "site": "005aeb94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac960",
      "incomplete_value": false,
      "site": "005ac964",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005aeb94",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aeb94",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md#insn-005ac934) · [`005ac944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md#insn-005ac944) · [`005ac954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac918.md#insn-005ac954)
- 新版 [`005aeb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aeb48.md#insn-005aeb64) · [`005aeb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aeb48.md#insn-005aeb74) · [`005aeb84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aeb48.md#insn-005aeb84)

~~~diff
- 005ac934 ["INT_ADD", "register:40f0:8", ["const:5ac934:8", "const:4:8"]]
- 005ac934 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aeb64 ["INT_ADD", "register:40f0:8", ["const:5aeb64:8", "const:4:8"]]
+ 005aeb64 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac934 bytes 2bb21a94
+ 005aeb64 bytes e7b71a94
- 005ac944 ["INT_ADD", "register:40f0:8", ["const:5ac944:8", "const:4:8"]]
- 005ac944 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aeb74 ["INT_ADD", "register:40f0:8", ["const:5aeb74:8", "const:4:8"]]
+ 005aeb74 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac944 bytes 27b21a94
+ 005aeb74 bytes e3b71a94
- 005ac954 ["INT_ADD", "register:40f0:8", ["const:5ac954:8", "const:4:8"]]
- 005ac954 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aeb84 ["INT_ADD", "register:40f0:8", ["const:5aeb84:8", "const:4:8"]]
+ 005aeb84 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac954 bytes 23b21a94
+ 005aeb84 bytes dfb71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04d4e0a1b05ed1d0f6dc8566867cd63c"></a>

### [`005ac984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac984.md) → [`005aebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebb4.md) FUN_005aebb4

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
      "definition_site": "005aebb8",
      "incomplete_value": false,
      "site": "005aebbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac988",
      "incomplete_value": false,
      "site": "005ac98c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:7a8:8"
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
      "005aebbc",
      "DATA",
      [
        "storage",
        "00c707a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aebbc",
      "DATA",
      [
        "storage",
        "00c740c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac984.md#insn-005ac984) · [`005ac988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac984.md#insn-005ac988)
- 新版 [`005aebb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebb4.md#insn-005aebb4) · [`005aebb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebb4.md#insn-005aebb8)

~~~diff
- 005ac984 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aebb4 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005ac984 bytes 28360090
+ 005aebb4 bytes 283600d0
- 005ac988 ["COPY", "tmp:0:8", ["const:7a8:8"]]
- 005ac988 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac988 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac988 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aebb8 ["COPY", "tmp:0:8", ["const:c8:8"]]
+ 005aebb8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aebb8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aebb8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac988 bytes 08a11e91
+ 005aebb8 bytes 08210391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-910040f6846ff3d8b8823646dc75a285"></a>

### [`005ac994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac994.md) → [`005aebc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebc4.md) FUN_005aebc4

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
      "definition_site": "005aebd4",
      "incomplete_value": false,
      "site": "005aebdc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ac9a4",
      "incomplete_value": false,
      "site": "005ac9ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:7a8:8"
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
      "005aebdc",
      "DATA",
      [
        "storage",
        "00c707a8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aebdc",
      "DATA",
      [
        "storage",
        "00c740c8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac994.md#insn-005ac9a0) · [`005ac9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac994.md#insn-005ac9a4) · [`005ac9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac994.md#insn-005ac9b0)
- 新版 [`005aebd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebc4.md#insn-005aebd0) · [`005aebd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebc4.md#insn-005aebd4) · [`005aebe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebc4.md#insn-005aebe0)

~~~diff
- 005ac9a0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aebd0 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005ac9a0 bytes 28360090
+ 005aebd0 bytes 283600d0
- 005ac9a4 ["COPY", "tmp:0:8", ["const:7a8:8"]]
- 005ac9a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ac9a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ac9a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aebd4 ["COPY", "tmp:0:8", ["const:c8:8"]]
+ 005aebd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aebd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aebd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ac9a4 bytes 08a11e91
+ 005aebd4 bytes 08210391
- 005ac9b0 ["INT_ADD", "register:40f0:8", ["const:5ac9b0:8", "const:4:8"]]
- 005ac9b0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005aebe0 ["INT_ADD", "register:40f0:8", ["const:5aebe0:8", "const:4:8"]]
+ 005aebe0 ["CALL", null, ["callee:00c5caf0:8"]]
- 005ac9b0 bytes 08b21a94
+ 005aebe0 bytes c4b71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd8588fe2053de7c03d678ec7c38efa9"></a>

### [`005ac9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md) → [`005aebf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebf4.md) FUN_005aebf4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005aec3c",
      "incomplete_value": false,
      "site": "005aec40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c72000:8"
          ],
          [
            "leaf",
            "const:650:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aca0c",
      "incomplete_value": false,
      "site": "005aca10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6e000:8"
          ],
          [
            "leaf",
            "const:d30:8"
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
      "005aec40",
      "DATA",
      [
        "storage",
        "00c6ed30",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005aec40",
      "DATA",
      [
        "storage",
        "00c72650",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ac9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md#insn-005ac9e0) · [`005ac9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md#insn-005ac9f0) · [`005aca00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac9c4.md#insn-005aca00)
- 新版 [`005aec10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebf4.md#insn-005aec10) · [`005aec20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebf4.md#insn-005aec20) · [`005aec30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aebf4.md#insn-005aec30)

~~~diff
- 005ac9e0 ["INT_ADD", "register:40f0:8", ["const:5ac9e0:8", "const:4:8"]]
- 005ac9e0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aec10 ["INT_ADD", "register:40f0:8", ["const:5aec10:8", "const:4:8"]]
+ 005aec10 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac9e0 bytes 00b21a94
+ 005aec10 bytes bcb71a94
- 005ac9f0 ["INT_ADD", "register:40f0:8", ["const:5ac9f0:8", "const:4:8"]]
- 005ac9f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aec20 ["INT_ADD", "register:40f0:8", ["const:5aec20:8", "const:4:8"]]
+ 005aec20 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ac9f0 bytes fcb11a94
+ 005aec20 bytes b8b71a94
- 005aca00 ["INT_ADD", "register:40f0:8", ["const:5aca00:8", "const:4:8"]]
- 005aca00 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aec30 ["INT_ADD", "register:40f0:8", ["const:5aec30:8", "const:4:8"]]
+ 005aec30 ["CALL", null, ["callee:00c5cb00:8"]]
- 005aca00 bytes f8b11a94
+ 005aec30 bytes b4b71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5334f4f18184f667ae90c7587840da0a"></a>

### [`005aca38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca38.md) → [`005aec68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aec68.md) FUN_005aec68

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
      "definition_site": "005aec6c",
      "incomplete_value": false,
      "site": "005aec70",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aca3c",
      "incomplete_value": false,
      "site": "005aca40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:7f8:8"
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
      "005aec70",
      "DATA",
      [
        "storage",
        "00c707f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aec70",
      "DATA",
      [
        "storage",
        "00c74118",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aca38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca38.md#insn-005aca38) · [`005aca3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca38.md#insn-005aca3c)
- 新版 [`005aec68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aec68.md#insn-005aec68) · [`005aec6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aec68.md#insn-005aec6c)

~~~diff
- 005aca38 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aec68 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005aca38 bytes 28360090
+ 005aec68 bytes 283600d0
- 005aca3c ["COPY", "tmp:0:8", ["const:7f8:8"]]
- 005aca3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aca3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aca3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aec6c ["COPY", "tmp:0:8", ["const:118:8"]]
+ 005aec6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aec6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aec6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aca3c bytes 08e11f91
+ 005aec6c bytes 08610491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-622f9ef2acfe4b65f59a1934e5159c0c"></a>

### [`005aca48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca48.md) → [`005aec78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aec78.md) FUN_005aec78

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aec88",
      "incomplete_value": true,
      "site": "005aec90",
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
            "const:118:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aca58",
      "incomplete_value": true,
      "site": "005aca60",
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
            "const:7f8:8"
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
      "005aec90",
      "DATA",
      [
        "storage",
        "00c707f8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005aec90",
      "DATA",
      [
        "storage",
        "00c74118",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca48.md#insn-005aca54) · [`005aca58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca48.md#insn-005aca58) · [`005aca64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca48.md#insn-005aca64)
- 新版 [`005aec84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aec78.md#insn-005aec84) · [`005aec88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aec78.md#insn-005aec88) · [`005aec94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aec78.md#insn-005aec94)

~~~diff
- 005aca54 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005aec84 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005aca54 bytes 28360090
+ 005aec84 bytes 283600d0
- 005aca58 ["COPY", "tmp:0:8", ["const:7f8:8"]]
- 005aca58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aca58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aca58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005aec88 ["COPY", "tmp:0:8", ["const:118:8"]]
+ 005aec88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005aec88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005aec88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aca58 bytes 08e11f91
+ 005aec88 bytes 08610491
- 005aca64 ["INT_ADD", "register:40f0:8", ["const:5aca64:8", "const:4:8"]]
- 005aca64 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005aec94 ["INT_ADD", "register:40f0:8", ["const:5aec94:8", "const:4:8"]]
+ 005aec94 ["CALL", null, ["callee:00c5caf0:8"]]
- 005aca64 bytes dbb11a94
+ 005aec94 bytes 97b71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08c0a88a6004eaf9b7fdfd31dc9ac9fe"></a>

### [`005aca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca80.md) → [`005aecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aecb0.md) _INIT_57

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.27% / 新版 89.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aed6c",
      "incomplete_value": true,
      "site": "005aed88",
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
                "const:2ad000:8"
              ],
              [
                "leaf",
                "const:238:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005acb3c",
      "incomplete_value": true,
      "site": "005acb58",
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
                "const:2ac000:8"
              ],
              [
                "leaf",
                "const:5b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005aedac",
      "incomplete_value": true,
      "site": "005aedf0",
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
                "const:2a4000:8"
              ],
              [
                "leaf",
                "const:bc7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005acb7c",
      "incomplete_value": true,
      "site": "005acbc0",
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
                "const:2a3000:8"
              ],
              [
                "leaf",
                "const:efc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 40,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005aeed0",
      "incomplete_value": false,
      "site": "005aeee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43d000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005acca0",
      "incomplete_value": false,
      "site": "005accb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:43b000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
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
      "005aecec",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005aed10",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005aed30",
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
      "005aecec",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005aed10",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005aed30",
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

- 旧版 [`005accb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca80.md#insn-005accb4) · [`005acaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca80.md#insn-005acaa8) · [`005acaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005aca80.md#insn-005acaac)
- 新版 [`005aeee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aecb0.md#insn-005aeee4) · [`005aecd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aecb0.md#insn-005aecd8) · [`005aecdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005aecb0.md#insn-005aecdc)

~~~diff
- 005accb4 ["INT_ADD", "register:40f0:8", ["const:5accb4:8", "const:4:8"]]
- 005accb4 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005aeee4 ["INT_ADD", "register:40f0:8", ["const:5aeee4:8", "const:4:8"]]
+ 005aeee4 ["CALL", null, ["callee:00c5ca80:8"]]
- 005accb4 bytes 2bb11a94
+ 005aeee4 bytes e7b61a94
- 005acaa8 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005aecd8 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005acaa8 bytes d33700f0
+ 005aecd8 bytes f33700b0
- 005acaac ["COPY", "tmp:0:8", ["const:b20:8"]]
- 005acaac ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005acaac ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005acaac ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005aecdc ["COPY", "tmp:0:8", ["const:860:8"]]
+ 005aecdc ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005aecdc ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005aecdc ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005acaac bytes 73822c91
+ 005aecdc bytes 73822191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed7a6d70af6dc52441d058e2bcf22152"></a>

### [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) → [`005af074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md) FUN_005af074

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) [`0059a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a808.md) [`005ad280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad280.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059a49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md) [`0059ca38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca38.md) [`005af4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.10% / 新版 99.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005af280",
      "incomplete_value": false,
      "site": "005af288",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad050",
      "incomplete_value": false,
      "site": "005ad058",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:890:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005af288",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ],
    [
      "005af310",
      "READ",
      [
        "storage",
        "00c708b8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005af288",
      "DATA",
      [
        "storage",
        "00c741b0",
        null,
        "undefined *"
      ]
    ],
    [
      "005af310",
      "READ",
      [
        "storage",
        "00c741d8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ace70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md#insn-005ace70) · [`005ace90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md#insn-005ace90) · [`005acea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md#insn-005acea4)
- 新版 [`005af0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md#insn-005af0a0) · [`005af0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md#insn-005af0c0) · [`005af0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md#insn-005af0d4)

~~~diff
- 005ace70 ["INT_ADD", "register:40f0:8", ["const:5ace70:8", "const:4:8"]]
- 005ace70 ["CALL", null, ["callee:0059a49c:8"]]
+ 005af0a0 ["INT_ADD", "register:40f0:8", ["const:5af0a0:8", "const:4:8"]]
+ 005af0a0 ["CALL", null, ["callee:0059a49c:8"]]
- 005ace70 bytes ffacff97
+ 005af0a0 bytes ffacff97
- 005ace90 ["INT_ADD", "register:40f0:8", ["const:5ace90:8", "const:4:8"]]
- 005ace90 ["CALL", null, ["callee:00c58950:8"]]
+ 005af0c0 ["INT_ADD", "register:40f0:8", ["const:5af0c0:8", "const:4:8"]]
+ 005af0c0 ["CALL", null, ["callee:00c58950:8"]]
- 005ace90 bytes 64a01a94
+ 005af0c0 bytes 24a61a94
- 005acea4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005acea4 ["INT_ADD", "register:40f0:8", ["const:5acea4:8", "const:4:8"]]
- 005acea4 ["CALLIND", null, ["register:0:8"]]
+ 005af0d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005af0d4 ["INT_ADD", "register:40f0:8", ["const:5af0d4:8", "const:4:8"]]
+ 005af0d4 ["CALLIND", null, ["register:0:8"]]
- 005acea4 bytes 00013fd6
+ 005af0d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2c960ce9d0e117cd1f96c3d6014b8a5"></a>

### [`005ad2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md) → [`005af4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4f0.md) FUN_005af4f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059826c.md) [`005aec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059a49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a49c.md) [`005b0eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0eb4.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005af6b4",
      "incomplete_value": false,
      "site": "005af6bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad484",
      "incomplete_value": false,
      "site": "005ad48c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:910:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005af6bc",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ],
    [
      "005af73c",
      "READ",
      [
        "storage",
        "00c70938",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005af6bc",
      "DATA",
      [
        "storage",
        "00c74230",
        null,
        "undefined *"
      ]
    ],
    [
      "005af73c",
      "READ",
      [
        "storage",
        "00c74258",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md#insn-005ad2f0) · [`005ad310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md#insn-005ad310) · [`005ad324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md#insn-005ad324)
- 新版 [`005af520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4f0.md#insn-005af520) · [`005af540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4f0.md#insn-005af540) · [`005af554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4f0.md#insn-005af554)

~~~diff
- 005ad2f0 ["INT_ADD", "register:40f0:8", ["const:5ad2f0:8", "const:4:8"]]
- 005ad2f0 ["CALL", null, ["callee:0059a49c:8"]]
+ 005af520 ["INT_ADD", "register:40f0:8", ["const:5af520:8", "const:4:8"]]
+ 005af520 ["CALL", null, ["callee:0059a49c:8"]]
- 005ad2f0 bytes dfabff97
+ 005af520 bytes dfabff97
- 005ad310 ["INT_ADD", "register:40f0:8", ["const:5ad310:8", "const:4:8"]]
- 005ad310 ["CALL", null, ["callee:00c58950:8"]]
+ 005af540 ["INT_ADD", "register:40f0:8", ["const:5af540:8", "const:4:8"]]
+ 005af540 ["CALL", null, ["callee:00c58950:8"]]
- 005ad310 bytes 449f1a94
+ 005af540 bytes 04a51a94
- 005ad324 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad324 ["INT_ADD", "register:40f0:8", ["const:5ad324:8", "const:4:8"]]
- 005ad324 ["CALLIND", null, ["register:0:8"]]
+ 005af554 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005af554 ["INT_ADD", "register:40f0:8", ["const:5af554:8", "const:4:8"]]
+ 005af554 ["CALLIND", null, ["register:0:8"]]
- 005ad324 bytes 00013fd6
+ 005af554 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-827d321e48a48f62fdad4371f08eff7e"></a>

### [`005ad884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md) → [`005afab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afab4.md) FUN_005afab4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0059a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0059c3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3f4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005afacc",
      "incomplete_value": false,
      "site": "005afad8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad89c",
      "incomplete_value": false,
      "site": "005ad8a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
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
      "005afad8",
      "DATA",
      [
        "storage",
        "00c70848",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005afad8",
      "DATA",
      [
        "storage",
        "00c74168",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md#insn-005ad898) · [`005ad89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md#insn-005ad89c) · [`005ad8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md#insn-005ad8cc)
- 新版 [`005afac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afab4.md#insn-005afac8) · [`005afacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afab4.md#insn-005afacc) · [`005afafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afab4.md#insn-005afafc)

~~~diff
- 005ad898 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005afac8 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005ad898 bytes 083600f0
+ 005afac8 bytes 283600b0
- 005ad89c ["COPY", "tmp:0:8", ["const:848:8"]]
- 005ad89c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ad89c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ad89c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005afacc ["COPY", "tmp:0:8", ["const:168:8"]]
+ 005afacc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005afacc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005afacc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ad89c bytes 08212191
+ 005afacc bytes 08a10591
- 005ad8cc ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad8cc ["INT_ADD", "register:40f0:8", ["const:5ad8cc:8", "const:4:8"]]
- 005ad8cc ["CALLIND", null, ["register:0:8"]]
+ 005afafc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005afafc ["INT_ADD", "register:40f0:8", ["const:5afafc:8", "const:4:8"]]
+ 005afafc ["CALLIND", null, ["register:0:8"]]
- 005ad8cc bytes 00013fd6
+ 005afafc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-052be6b80f30f5d742b3290d9e6117d1"></a>

### [`005ad910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md) → [`005afb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afb40.md) FUN_005afb40

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0059a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0059c3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3f4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005afb58",
      "incomplete_value": false,
      "site": "005afb64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:168:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad928",
      "incomplete_value": false,
      "site": "005ad934",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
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
      "005afb64",
      "DATA",
      [
        "storage",
        "00c70848",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005afb64",
      "DATA",
      [
        "storage",
        "00c74168",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md#insn-005ad924) · [`005ad928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md#insn-005ad928) · [`005ad958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md#insn-005ad958)
- 新版 [`005afb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afb40.md#insn-005afb54) · [`005afb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afb40.md#insn-005afb58) · [`005afb88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afb40.md#insn-005afb88)

~~~diff
- 005ad924 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005afb54 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005ad924 bytes 083600f0
+ 005afb54 bytes 283600b0
- 005ad928 ["COPY", "tmp:0:8", ["const:848:8"]]
- 005ad928 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005ad928 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005ad928 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005afb58 ["COPY", "tmp:0:8", ["const:168:8"]]
+ 005afb58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005afb58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005afb58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005ad928 bytes 08212191
+ 005afb58 bytes 08a10591
- 005ad958 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad958 ["INT_ADD", "register:40f0:8", ["const:5ad958:8", "const:4:8"]]
- 005ad958 ["CALLIND", null, ["register:0:8"]]
+ 005afb88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005afb88 ["INT_ADD", "register:40f0:8", ["const:5afb88:8", "const:4:8"]]
+ 005afb88 ["CALLIND", null, ["register:0:8"]]
- 005ad958 bytes 00013fd6
+ 005afb88 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1845eb9dcb8fcf549d048e014ed4867"></a>

### [`005ad9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad9a4.md) → [`005afbd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afbd4.md) FUN_005afbd4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.47% / 新版 89.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005afbec",
      "incomplete_value": false,
      "site": "005afbf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ad9bc",
      "incomplete_value": false,
      "site": "005ad9c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "005afbf0",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005afbf0",
      "DATA",
      [
        "storage",
        "00c741b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ad9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad9a4.md#insn-005ad9b8) · [`005ad9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad9a4.md#insn-005ad9bc) · [`005ad9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad9a4.md#insn-005ad9cc)
- 新版 [`005afbe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afbd4.md#insn-005afbe8) · [`005afbec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afbd4.md#insn-005afbec) · [`005afbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afbd4.md#insn-005afbfc)

~~~diff
- 005ad9b8 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005afbe8 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005ad9b8 bytes 093600f0
+ 005afbe8 bytes 293600b0
- 005ad9bc ["COPY", "tmp:0:8", ["const:890:8"]]
- 005ad9bc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005ad9bc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005ad9bc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005afbec ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 005afbec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005afbec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005afbec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005ad9bc bytes 29412291
+ 005afbec bytes 29c10691
- 005ad9cc ["INT_ADD", "register:40f0:8", ["const:5ad9cc:8", "const:4:8"]]
- 005ad9cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005afbfc ["INT_ADD", "register:40f0:8", ["const:5afbfc:8", "const:4:8"]]
+ 005afbfc ["CALL", null, ["callee:00c5cb00:8"]]
- 005ad9cc bytes 05ae1a94
+ 005afbfc bytes c1b31a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfe0910908adee14bebe9428e23de685"></a>

### [`005ada38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md) → [`005afc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afc68.md) FUN_005afc68

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "005afc90",
      "incomplete_value": false,
      "site": "005afc90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ada60",
      "incomplete_value": false,
      "site": "005ada60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "005afc90",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005afc90",
      "DATA",
      [
        "storage",
        "00c741b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ada4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md#insn-005ada4c) · [`005ada58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md#insn-005ada58) · [`005ada5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ada38.md#insn-005ada5c)
- 新版 [`005afc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afc68.md#insn-005afc7c) · [`005afc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afc68.md#insn-005afc88) · [`005afc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afc68.md#insn-005afc8c)

~~~diff
- 005ada4c ["INT_ADD", "register:40f0:8", ["const:5ada4c:8", "const:4:8"]]
- 005ada4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005afc7c ["INT_ADD", "register:40f0:8", ["const:5afc7c:8", "const:4:8"]]
+ 005afc7c ["CALL", null, ["callee:00c5cae0:8"]]
- 005ada4c bytes ddad1a94
+ 005afc7c bytes 99b31a94
- 005ada58 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005afc88 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005ada58 bytes 093600f0
+ 005afc88 bytes 293600b0
- 005ada5c ["COPY", "tmp:0:8", ["const:890:8"]]
- 005ada5c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005ada5c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005ada5c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005afc8c ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 005afc8c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005afc8c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005afc8c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005ada5c bytes 29412291
+ 005afc8c bytes 29c10691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e843f8feb5ad526a65f11a3c56801ad2"></a>

### [`005adad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md) → [`005afd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afd08.md) FUN_005afd08

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005afd28",
      "incomplete_value": false,
      "site": "005afd28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:1b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005adaf8",
      "incomplete_value": false,
      "site": "005adaf8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:890:8"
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
      "005afd28",
      "DATA",
      [
        "storage",
        "00c70890",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005afd28",
      "DATA",
      [
        "storage",
        "00c741b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005adaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md#insn-005adaf0) · [`005adaf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md#insn-005adaf4) · [`005adb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adad8.md#insn-005adb0c)
- 新版 [`005afd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afd08.md#insn-005afd20) · [`005afd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afd08.md#insn-005afd24) · [`005afd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afd08.md#insn-005afd3c)

~~~diff
- 005adaf0 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005afd20 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005adaf0 bytes 093600f0
+ 005afd20 bytes 293600b0
- 005adaf4 ["COPY", "tmp:0:8", ["const:890:8"]]
- 005adaf4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005adaf4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005adaf4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005afd24 ["COPY", "tmp:0:8", ["const:1b0:8"]]
+ 005afd24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005afd24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005afd24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005adaf4 bytes 29412291
+ 005afd24 bytes 29c10691
- 005adb0c ["INT_ADD", "register:40f0:8", ["const:5adb0c:8", "const:4:8"]]
- 005adb0c ["CALL", null, ["callee:00c58920:8"]]
+ 005afd3c ["INT_ADD", "register:40f0:8", ["const:5afd3c:8", "const:4:8"]]
+ 005afd3c ["CALL", null, ["callee:00c58920:8"]]
- 005adb0c bytes 399d1a94
+ 005afd3c bytes f9a21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96d11d4f6039411d65512a30629eef6b"></a>

### [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) → [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) FUN_005afe10

採用 · 移動量 `+0x2230` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 27件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0045002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045002c.md) [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 27件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0045225c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/0045225c.md) [`00452720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md) [`00452cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.08% / 新版 97.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b0408",
      "incomplete_value": true,
      "site": "005b0418",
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
              "INT_ADD",
              [
                "leaf",
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ae1d8",
      "incomplete_value": true,
      "site": "005ae1e8",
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
              "INT_ADD",
              [
                "leaf",
                "const:d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 48,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b040c",
      "incomplete_value": true,
      "site": "005b041c",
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
                "const:adf:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ae1dc",
      "incomplete_value": true,
      "site": "005ae1ec",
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
                "const:e5f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 49,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b0410",
      "incomplete_value": true,
      "site": "005b0420",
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
                "const:890:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005ae1e0",
      "incomplete_value": true,
      "site": "005ae1f0",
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
                "const:be0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 50,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005aff00",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ],
    [
      "005affc8",
      "READ",
      [
        "storage",
        "002b1983",
        null,
        "string"
      ]
    ],
    [
      "005b0310",
      "PARAM",
      [
        "storage",
        "002a8b4a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005aff00",
      "READ",
      [
        "storage",
        "002b469c",
        null,
        "string"
      ]
    ],
    [
      "005affc8",
      "READ",
      [
        "storage",
        "002b2645",
        null,
        "string"
      ]
    ],
    [
      "005b0310",
      "PARAM",
      [
        "storage",
        "002a97a9",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005ae0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md#insn-005ae0e8) · [`005ae260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md#insn-005ae260) · [`005adc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md#insn-005adc28)
- 新版 [`005b0318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md#insn-005b0318) · [`005b0490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md#insn-005b0490) · [`005afe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md#insn-005afe58)

~~~diff
- 005ae0e8 ["INT_ADD", "register:40f0:8", ["const:5ae0e8:8", "const:4:8"]]
- 005ae0e8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005b0318 ["INT_ADD", "register:40f0:8", ["const:5b0318:8", "const:4:8"]]
+ 005b0318 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005ae0e8 bytes 6eac1a94
+ 005b0318 bytes 2ab21a94
- 005ae260 ["INT_ADD", "register:40f0:8", ["const:5ae260:8", "const:4:8"]]
- 005ae260 ["CALL", null, ["callee:00484420:8"]]
+ 005b0490 ["INT_ADD", "register:40f0:8", ["const:5b0490:8", "const:4:8"]]
+ 005b0490 ["CALL", null, ["callee:00484420:8"]]
- 005ae260 bytes e44ffb97
+ 005b0490 bytes e44ffb97
- 005adc28 ["INT_ADD", "register:40f0:8", ["const:5adc28:8", "const:4:8"]]
- 005adc28 ["CALL", null, ["callee:00c5d140:8"]]
+ 005afe58 ["INT_ADD", "register:40f0:8", ["const:5afe58:8", "const:4:8"]]
+ 005afe58 ["CALL", null, ["callee:00c5d140:8"]]
- 005adc28 bytes feae1a94
+ 005afe58 bytes bab41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5b25ab50597e396ee47ab9cfbeb4ab1"></a>

### [`005aea04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md) → [`005b0c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0c34.md) FUN_005b0c34

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b0c4c",
      "incomplete_value": true,
      "site": "005b0c50",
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
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aea1c",
      "incomplete_value": true,
      "site": "005aea20",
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
            "const:910:8"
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
      "005b0c50",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b0c50",
      "DATA",
      [
        "storage",
        "00c74230",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aea18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md#insn-005aea18) · [`005aea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md#insn-005aea1c) · [`005aea2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea04.md#insn-005aea2c)
- 新版 [`005b0c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0c34.md#insn-005b0c48) · [`005b0c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0c34.md#insn-005b0c4c) · [`005b0c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0c34.md#insn-005b0c5c)

~~~diff
- 005aea18 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b0c48 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005aea18 bytes 093600d0
+ 005b0c48 bytes 29360090
- 005aea1c ["COPY", "tmp:0:8", ["const:910:8"]]
- 005aea1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005aea1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005aea1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b0c4c ["COPY", "tmp:0:8", ["const:230:8"]]
+ 005b0c4c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b0c4c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b0c4c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005aea1c bytes 29412491
+ 005b0c4c bytes 29c10891
- 005aea2c ["INT_ADD", "register:40f0:8", ["const:5aea2c:8", "const:4:8"]]
- 005aea2c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b0c5c ["INT_ADD", "register:40f0:8", ["const:5b0c5c:8", "const:4:8"]]
+ 005b0c5c ["CALL", null, ["callee:00c5cb00:8"]]
- 005aea2c bytes eda91a94
+ 005b0c5c bytes a9af1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f57793a6064532c726e7e7cf58e54f8d"></a>

### [`005aea74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md) → [`005b0ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0ca4.md) FUN_005b0ca4

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.59% / 新版 92.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b0cbc",
      "incomplete_value": false,
      "site": "005b0cc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aea8c",
      "incomplete_value": false,
      "site": "005aea90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:910:8"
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
      "005b0cc0",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b0cc0",
      "DATA",
      [
        "storage",
        "00c74230",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aea88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md#insn-005aea88) · [`005aea8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md#insn-005aea8c) · [`005aea9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aea74.md#insn-005aea9c)
- 新版 [`005b0cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0ca4.md#insn-005b0cb8) · [`005b0cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0ca4.md#insn-005b0cbc) · [`005b0ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0ca4.md#insn-005b0ccc)

~~~diff
- 005aea88 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b0cb8 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005aea88 bytes 093600d0
+ 005b0cb8 bytes 29360090
- 005aea8c ["COPY", "tmp:0:8", ["const:910:8"]]
- 005aea8c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005aea8c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005aea8c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b0cbc ["COPY", "tmp:0:8", ["const:230:8"]]
+ 005b0cbc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b0cbc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b0cbc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005aea8c bytes 29412491
+ 005b0cbc bytes 29c10891
- 005aea9c ["INT_ADD", "register:40f0:8", ["const:5aea9c:8", "const:4:8"]]
- 005aea9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b0ccc ["INT_ADD", "register:40f0:8", ["const:5b0ccc:8", "const:4:8"]]
+ 005b0ccc ["CALL", null, ["callee:00c5cb00:8"]]
- 005aea9c bytes d1a91a94
+ 005b0ccc bytes 8daf1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f0412c3bd5e26262ec16f448a9c0029"></a>

### [`005aeb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md) → [`005b0db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0db8.md) FUN_005b0db8

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b0dcc",
      "incomplete_value": false,
      "site": "005b0dd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:230:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aeb9c",
      "incomplete_value": false,
      "site": "005aeba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:910:8"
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
      "005b0dd4",
      "DATA",
      [
        "storage",
        "00c70910",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b0dd4",
      "DATA",
      [
        "storage",
        "00c74230",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005aeb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md#insn-005aeb98) · [`005aeb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md#insn-005aeb9c) · [`005aebcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aeb88.md#insn-005aebcc)
- 新版 [`005b0dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0db8.md#insn-005b0dc8) · [`005b0dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0db8.md#insn-005b0dcc) · [`005b0dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0db8.md#insn-005b0dfc)

~~~diff
- 005aeb98 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b0dc8 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005aeb98 bytes 083600d0
+ 005b0dc8 bytes 28360090
- 005aeb9c ["COPY", "tmp:0:8", ["const:910:8"]]
- 005aeb9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005aeb9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005aeb9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b0dcc ["COPY", "tmp:0:8", ["const:230:8"]]
+ 005b0dcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b0dcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b0dcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005aeb9c bytes 08412491
+ 005b0dcc bytes 08c10891
- 005aebcc ["INT_ADD", "register:40f0:8", ["const:5aebcc:8", "const:4:8"]]
- 005aebcc ["CALL", null, ["callee:00c58920:8"]]
+ 005b0dfc ["INT_ADD", "register:40f0:8", ["const:5b0dfc:8", "const:4:8"]]
+ 005b0dfc ["CALL", null, ["callee:00c58920:8"]]
- 005aebcc bytes 09991a94
+ 005b0dfc bytes c99e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92c2140064af4639227f31b27a459f1b"></a>

### [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) → [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) FUN_005b0f14

採用 · 移動量 `+0x2230` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 23件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`004504f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/004504f0.md) [`00450ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450ac0.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0045b980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045b/0045b980.md)
- 新版 呼出元 0件  · 呼出先 23件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00452720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452720.md) [`00452cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452cf0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0045dbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045d/0045dbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.90% / 新版 97.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b10c8",
      "incomplete_value": true,
      "site": "005b10c8",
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
                "const:645:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005aee98",
      "incomplete_value": true,
      "site": "005aee98",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:983:8"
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
      "definition_site": "005b16c4",
      "incomplete_value": true,
      "site": "005b16d4",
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
                "const:2b3000:8"
              ],
              [
                "leaf",
                "const:654:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005af494",
      "incomplete_value": true,
      "site": "005af4a4",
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
                "const:2b2000:8"
              ],
              [
                "leaf",
                "const:950:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 68,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b1824",
      "incomplete_value": true,
      "site": "005b1834",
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
                "const:2a0000:8"
              ],
              [
                "leaf",
                "const:b76:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005af5f4",
      "incomplete_value": true,
      "site": "005af604",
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
                "const:29f000:8"
              ],
              [
                "leaf",
                "const:ef6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 84,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b0fe0",
      "READ",
      [
        "storage",
        "002b38fe",
        null,
        "string"
      ]
    ],
    [
      "005b10b0",
      "READ",
      [
        "storage",
        "002b1983",
        null,
        "string"
      ]
    ],
    [
      "005b1418",
      "PARAM",
      [
        "storage",
        "002a8b4a",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b0fe0",
      "READ",
      [
        "storage",
        "002b469c",
        null,
        "string"
      ]
    ],
    [
      "005b10b0",
      "READ",
      [
        "storage",
        "002b2645",
        null,
        "string"
      ]
    ],
    [
      "005b1418",
      "PARAM",
      [
        "storage",
        "002a97a9",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005af1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md#insn-005af1f0) · [`005af428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md#insn-005af428) · [`005aed38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md#insn-005aed38)
- 新版 [`005b1420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md#insn-005b1420) · [`005b1658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md#insn-005b1658) · [`005b0f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md#insn-005b0f68)

~~~diff
- 005af1f0 ["INT_ADD", "register:40f0:8", ["const:5af1f0:8", "const:4:8"]]
- 005af1f0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005b1420 ["INT_ADD", "register:40f0:8", ["const:5b1420:8", "const:4:8"]]
+ 005b1420 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005af1f0 bytes 2ca81a94
+ 005b1420 bytes e8ad1a94
- 005af428 ["INT_ADD", "register:40f0:8", ["const:5af428:8", "const:4:8"]]
- 005af428 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005b1658 ["INT_ADD", "register:40f0:8", ["const:5b1658:8", "const:4:8"]]
+ 005b1658 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005af428 bytes 9ea71a94
+ 005b1658 bytes 5aad1a94
- 005aed38 ["COPY", "register:0:8", ["register:4040:8"]]
- 005aed38 ["INT_ADD", "register:40f0:8", ["const:5aed38:8", "const:4:8"]]
- 005aed38 ["CALLIND", null, ["register:0:8"]]
+ 005b0f68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b0f68 ["INT_ADD", "register:40f0:8", ["const:5b0f68:8", "const:4:8"]]
+ 005b0f68 ["CALLIND", null, ["register:0:8"]]
- 005aed38 bytes 00013fd6
+ 005b0f68 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7ed08a6335e5e59bccd5fa539d7436f"></a>

### [`005afce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afce8.md) → [`005b1f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1f18.md) _INIT_58

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.88% / 新版 85.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b1f54",
      "incomplete_value": true,
      "site": "005b1f70",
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
      "definition_site": "005afd24",
      "incomplete_value": true,
      "site": "005afd40",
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
      "definition_site": "005b1f78",
      "incomplete_value": true,
      "site": "005b1f94",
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
      "definition_site": "005afd48",
      "incomplete_value": true,
      "site": "005afd64",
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
      "definition_site": "005b1f98",
      "incomplete_value": true,
      "site": "005b1fb4",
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
      "definition_site": "005afd68",
      "incomplete_value": true,
      "site": "005afd84",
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
      "005b1f54",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005b1f78",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005b1f98",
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
      "005b1f54",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005b1f78",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005b1f98",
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

- 旧版 [`005aff1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afce8.md#insn-005aff1c) · [`005afd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afce8.md#insn-005afd10) · [`005afd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afce8.md#insn-005afd14)
- 新版 [`005b214c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1f18.md#insn-005b214c) · [`005b1f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1f18.md#insn-005b1f40) · [`005b1f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1f18.md#insn-005b1f44)

~~~diff
- 005aff1c ["INT_ADD", "register:40f0:8", ["const:5aff1c:8", "const:4:8"]]
- 005aff1c ["CALL", null, ["callee:00c5ca80:8"]]
+ 005b214c ["INT_ADD", "register:40f0:8", ["const:5b214c:8", "const:4:8"]]
+ 005b214c ["CALL", null, ["callee:00c5ca80:8"]]
- 005aff1c bytes 91a41a94
+ 005b214c bytes 4daa1a94
- 005afd10 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005b1f40 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 005afd10 bytes d3370090
+ 005b1f40 bytes d33700d0
- 005afd14 ["COPY", "tmp:0:8", ["const:b38:8"]]
- 005afd14 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 005afd14 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 005afd14 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005b1f44 ["COPY", "tmp:0:8", ["const:878:8"]]
+ 005b1f44 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005b1f44 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005b1f44 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 005afd14 bytes 73e22c91
+ 005b1f44 bytes 73e22191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c40a62dfb89a574cabb87ee6f61bda8e"></a>

### [`005b0c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md) → [`005b2e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b2/005b2e78.md) _INIT_59

採用 · 移動量 `+0x222c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 84.75% / 新版 84.75%

CFGの説明率　旧版 51.11% / 新版 51.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b0c7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b0ca4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b0cc8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b0c7c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b0c88",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:005b0ca4",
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
      "005b2ea8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "005b2eb4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005b2ed0",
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

- 旧版 [`005b0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md#insn-005b0c7c) · [`005b0ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md#insn-005b0ca4) · [`005b0cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0c4c.md#insn-005b0cc8)

~~~diff
- 005b0c7c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 005b0c7c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 005b0c7c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b0c7c bytes a9831ff8
- 005b0ca4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 005b0ca4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b0ca4 bytes e013813c
- 005b0cc8 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 005b0cc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b0cc8 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4015633180ecd7d6c56b660a065628c"></a>

### [`005b0fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md) → [`005b3208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3208.md) FUN_005b3208

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`005b252c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md) [`005b3540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md) [`005b6d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d18.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005b1048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md)
- 新版 呼出元 3件 [`005b4758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4758.md) [`005b576c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b576c.md) [`005b8f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f44.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005b3274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3274.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 16.67% / 新版 14.29%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1004"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b3230"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "005b1010",
      "incomplete_value": true,
      "site": "005b1014",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`005b1004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md#insn-005b1004) · [`005b1014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md#insn-005b1014)
- 新版 [`005b3240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3208.md#insn-005b3240) · [`005b3230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3208.md#insn-005b3230)

~~~diff
- 005b1004 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8:8"]]
- 005b1004 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b1004 bytes 6082803c
- 005b1014 ["INT_ADD", "register:40f0:8", ["const:5b1014:8", "const:4:8"]]
- 005b1014 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005b3240 ["INT_ADD", "register:40f0:8", ["const:5b3240:8", "const:4:8"]]
+ 005b3240 ["CALL", null, ["callee:0043e0c0:8"]]
- 005b1014 bytes 9f2bfa97
+ 005b3240 bytes a02bfa97
+ 005b3230 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:8:8"]]
+ 005b3230 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
+ 005b3230 bytes 6082803c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d191a86fa45f6c5d0cf8b5de791531c5"></a>

### [`005b1048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md) → [`005b3274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3274.md) FUN_005b3274

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b0fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`005b3208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3208.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.93% / 新版 89.93%

CFGの説明率　旧版 51.11% / 新版 52.27%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1098"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b109c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b109c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b1074",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cba0"
      ]
    ],
    [
      "unmatched:005b107c",
      "PARAM",
      [
        "storage",
        "002b1e04",
        null,
        "string"
      ]
    ],
    [
      "unmatched:005b1098",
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
      "005b32a0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5cba0"
      ]
    ],
    [
      "005b32a8",
      "PARAM",
      [
        "storage",
        "002b2ac6",
        null,
        "string"
      ]
    ],
    [
      "005b32c4",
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

- 旧版 [`005b1074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md#insn-005b1074) · [`005b1088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md#insn-005b1088) · [`005b1098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1048.md#insn-005b1098)
- 新版 [`005b32b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3274.md#insn-005b32b4)

~~~diff
- 005b1074 ["INT_ADD", "register:40f0:8", ["const:5b1074:8", "const:4:8"]]
- 005b1074 ["CALL", null, ["callee:00c5cba0:8"]]
- 005b1074 bytes 83a01a94
- 005b1088 ["INT_ADD", "register:40f0:8", ["const:5b1088:8", "const:4:8"]]
- 005b1088 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005b32b4 ["INT_ADD", "register:40f0:8", ["const:5b32b4:8", "const:4:8"]]
+ 005b32b4 ["CALL", null, ["callee:00c5cbb0:8"]]
- 005b1088 bytes 82a01a94
+ 005b32b4 bytes 3fa61a94
- 005b1098 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 005b1098 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b1098 bytes e00f803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01816dc6b6c39ebfc15f80d20f2563ba"></a>

### [`005b13a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b13a8.md) → [`005b35d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b35d4.md) _INIT_60

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 83.62% / 新版 83.62%

CFGの説明率　旧版 30.23% / 新版 29.55%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `unresolved_branch_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b13d8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1400"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1424"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b13d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b13e4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:005b1400",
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
      "005b3604",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "005b3610",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005b362c",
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

- 旧版 [`005b13d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b13a8.md#insn-005b13d8) · [`005b1400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b13a8.md#insn-005b1400) · [`005b1424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b13a8.md#insn-005b1424)

~~~diff
- 005b13d8 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 005b13d8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 005b13d8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b13d8 bytes a9831ff8
- 005b1400 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 005b1400 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b1400 bytes e013813c
- 005b1424 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 005b1424 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b1424 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-262e1f075d3059a71159b801f0fe3900"></a>

### [`005b1840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md) → [`005b3a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3a6c.md) FUN_005b3a6c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`00a8b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8b/00a8b700.md) · 呼出先 2件 [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) [`005b5690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5690.md)
- 新版 呼出元 1件 [`00a8ea7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8e/00a8ea7c.md) · 呼出先 2件 [`005b784c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b784c.md) [`005b78bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b78bc.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 45.45% / 新版 41.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b1878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md#insn-005b1878) · [`005b1890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md#insn-005b1890)
- 新版 [`005b3aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3a6c.md#insn-005b3aa4) · [`005b3abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3a6c.md#insn-005b3abc)

~~~diff
- 005b1878 ["INT_ADD", "register:40f0:8", ["const:5b1878:8", "const:4:8"]]
- 005b1878 ["CALL", null, ["callee:005b784c:8"]]
+ 005b3aa4 ["INT_ADD", "register:40f0:8", ["const:5b3aa4:8", "const:4:8"]]
+ 005b3aa4 ["CALL", null, ["callee:005b784c:8"]]
- 005b1878 bytes 6a0f0094
+ 005b3aa4 bytes 6a0f0094
- 005b1890 ["INT_ADD", "register:40f0:8", ["const:5b1890:8", "const:4:8"]]
- 005b1890 ["CALL", null, ["callee:005b78bc:8"]]
+ 005b3abc ["INT_ADD", "register:40f0:8", ["const:5b3abc:8", "const:4:8"]]
+ 005b3abc ["CALL", null, ["callee:005b78bc:8"]]
- 005b1890 bytes 800f0094
+ 005b3abc bytes 800f0094
~~~


<a id="compare-04f5ecbc113d137fdade0f0b84cd87d9"></a>

### [`005b1a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md) → [`005b3c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3c7c.md) FUN_005b3c7c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`005b18e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b18e4.md) [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) · 呼出先 11件 [`005b5ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ad4.md) [`005b5ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ad8.md) [`005b5b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b58.md) [`005b5b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b5c.md) [`0087b0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b0ec.md)
- 新版 呼出元 2件 [`005b3b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3b10.md) [`005b5134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5134.md) · 呼出先 11件 [`005b7d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d00.md) [`005b7d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d04.md) [`005b7d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d84.md) [`005b7d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d88.md) [`0087d8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087d8d4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 74.63% / 新版 74.63%

CFGの説明率　旧版 8.00% / 新版 7.41%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1a54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1a54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1a58"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b1a54",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b1a58",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b1a70",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "005b3c80",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005b3c84",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "005b3c9c",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md#insn-005b1a54) · [`005b1a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md#insn-005b1a58) · [`005b1a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md#insn-005b1a80)
- 新版 [`005b3cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3c7c.md#insn-005b3cac)

~~~diff
- 005b1a54 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b1a54 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b1a54 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 005b1a54 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b1a54 bytes fd7b04a9
- 005b1a58 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 005b1a58 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 005b1a58 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 005b1a58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b1a58 bytes f65705a9
- 005b1a80 ["INT_ADD", "register:40f0:8", ["const:5b1a80:8", "const:4:8"]]
- 005b1a80 ["CALL", null, ["callee:00c5cde0:8"]]
+ 005b3cac ["INT_ADD", "register:40f0:8", ["const:5b3cac:8", "const:4:8"]]
+ 005b3cac ["CALL", null, ["callee:00c5cde0:8"]]
- 005b1a80 bytes 909e1a94
+ 005b3cac bytes 4da41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25971daa2e2f12c47de6a50a0434b00e"></a>

### [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) → [`005b3de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3de4.md) FUN_005b3de4

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005b5754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5754.md) · 呼出先 6件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00493a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md) [`005b1cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b7980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7980.md) · 呼出先 6件 [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`0048f3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f4.md) [`00495c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495c30.md) [`005b3efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3efc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call, call_argument_candidate, call_target, constant, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b3e10",
      "incomplete_value": true,
      "site": "005b3e10",
      "value": [
        "live",
        "register:4040:8"
      ]
    },
    "old": {
      "definition_site": "005b1be4",
      "incomplete_value": true,
      "site": "005b1be4",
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
                "register:40b8:8"
              ],
              [
                "leaf",
                "const:28:8"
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
      "definition_site": "005b3e3c",
      "incomplete_value": true,
      "site": "005b3e3c",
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
                "const:2c2000:8"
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
    "old": {
      "definition_site": "005b1c10",
      "incomplete_value": true,
      "site": "005b1c10",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:384:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b3e14",
      "value": [
        "leaf",
        "ram:48f298:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "005b1be8",
      "value": [
        "leaf",
        "ram:48d068:8"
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
      "005b3e14",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "005b3e28",
      "READ",
      [
        "storage",
        "002c1384",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005b3e14",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ],
    [
      "005b3e28",
      "READ",
      [
        "storage",
        "002c2050",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md#insn-005b1be8) · [`005b1c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md#insn-005b1c28) · [`005b1bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md#insn-005b1bdc)
- 新版 [`005b3e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3de4.md#insn-005b3e14) · [`005b3e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3de4.md#insn-005b3e54)

~~~diff
- 005b1be8 ["INT_ADD", "register:40f0:8", ["const:5b1be8:8", "const:4:8"]]
- 005b1be8 ["CALL", null, ["ram:48d068:8"]]
+ 005b3e14 ["INT_ADD", "register:40f0:8", ["const:5b3e14:8", "const:4:8"]]
+ 005b3e14 ["CALL", null, ["ram:48f298:8"]]
- 005b1be8 bytes 206dfb97
+ 005b3e14 bytes 216dfb97
- 005b1c28 ["INT_ADD", "register:40f0:8", ["const:5b1c28:8", "const:4:8"]]
- 005b1c28 ["CALL", null, ["callee:00495c30:8"]]
+ 005b3e54 ["INT_ADD", "register:40f0:8", ["const:5b3e54:8", "const:4:8"]]
+ 005b3e54 ["CALL", null, ["callee:00495c30:8"]]
- 005b1c28 bytes 7687fb97
+ 005b3e54 bytes 7787fb97
- 005b1bdc ["INT_ADD", "tmp:0:8", ["register:40b8:8", "const:28:8"]]
- 005b1bdc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005b1bdc bytes e81640f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed549e3d5aad8f44466658368e069434"></a>

### [`005b1cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md) → [`005b3efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3efc.md) FUN_005b3efc

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005b5964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5964.md) [`005b5a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a1c.md) [`005b5a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a20.md) [`0087b0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087b0f4.md)
- 新版 呼出元 1件 [`005b3de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3de4.md) · 呼出先 8件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005b7b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7b90.md) [`005b7c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7c48.md) [`005b7c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7c4c.md) [`0087d8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087d/0087d8dc.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 31.82% / 新版 29.17%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1ce0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1ce0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b1d04"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b1ce0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b1d04",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b1d94",
      "DATA",
      [
        "storage",
        "00c70b00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b3f0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "005b3f30",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "005b3fc0",
      "DATA",
      [
        "storage",
        "00c74420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b1ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md#insn-005b1ce0) · [`005b1d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md#insn-005b1d04) · [`005b1d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md#insn-005b1d34)
- 新版 [`005b3f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3efc.md#insn-005b3f60)

~~~diff
- 005b1ce0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 005b1ce0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 005b1ce0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 005b1ce0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b1ce0 bytes f6570ea9
- 005b1d04 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b1d04 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 005b1d04 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b1d04 bytes a8831ff8
- 005b1d34 ["INT_ADD", "register:40f0:8", ["const:5b1d34:8", "const:4:8"]]
- 005b1d34 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005b3f60 ["INT_ADD", "register:40f0:8", ["const:5b3f60:8", "const:4:8"]]
+ 005b3f60 ["CALL", null, ["callee:0043e0c0:8"]]
- 005b1d34 bytes 5728fa97
+ 005b3f60 bytes 5828fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f036b52424e7d21d096cc59f7224ed89"></a>

### [`005b20d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md) → [`005b42fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b42fc.md) FUN_005b42fc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`005b1f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md) [`005b5998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5998.md) · 呼出先 6件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) [`005b5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c0c.md) [`005b5c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c10.md) [`005b5ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ed8.md) [`005b5edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5edc.md)
- 新版 呼出元 2件 [`005b41b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b41b0.md) [`005b7bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7bc4.md) · 呼出先 6件 [`005b4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4450.md) [`005b7e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e38.md) [`005b7e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7e3c.md) [`005b8104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8104.md) [`005b8108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8108.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.93% / 新版 75.93%

CFGの説明率　旧版 26.32% / 新版 23.81%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b20fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b20fc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b2108"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b20fc",
      "DATA",
      [
        "storage",
        "00c70d10",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b20fc",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b2108",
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
      "005b4328",
      "DATA",
      [
        "storage",
        "00c74630",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4328",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "005b4334",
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

- 旧版 [`005b20fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md#insn-005b20fc) · [`005b2108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md#insn-005b2108) · [`005b2114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md#insn-005b2114)

~~~diff
- 005b20fc ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b20fc ["COPY", "tmp:1:8", ["register:4000:8"]]
- 005b20fc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 005b20fc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b20fc bytes e80303a9
- 005b2108 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:50:8"]]
- 005b2108 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b2108 bytes e82b00f9
- 005b2114 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b2114 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 005b2114 ["COPY", "tmp:2:8", ["register:8:8"]]
- 005b2114 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b2114 bytes e80300a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-518daf214e2afd4388b4f9c5f81ca27e"></a>

### [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) → [`005b4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4450.md) FUN_005b4450

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b20d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b20d0.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`005b5254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md) [`005b7b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7b34.md) [`005b7bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7bac.md)
- 新版 呼出元 1件 [`005b42fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b42fc.md) · 呼出先 13件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`005b7480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7480.md) [`005b9d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d60.md) [`005b9dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9dd8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.52% / 新版 86.52%

CFGの説明率　旧版 62.75% / 新版 59.26%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b2228"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b2228"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b222c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b2228",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b222c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b2230",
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
      "005b4454",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005b4458",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "005b445c",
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

- 旧版 [`005b2228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md#insn-005b2228) · [`005b222c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md#insn-005b222c) · [`005b2230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md#insn-005b2230)

~~~diff
- 005b2228 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b2228 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b2228 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 005b2228 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b2228 bytes fd7b0aa9
- 005b222c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 005b222c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 005b222c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:b0:8"]]
- 005b222c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b222c bytes f6570ba9
- 005b2230 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 005b2230 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 005b2230 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:c0:8"]]
- 005b2230 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b2230 bytes f44f0ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf86ccae6818b789c82d34ffc65c427a"></a>

### [`005b252c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md) → [`005b4758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4758.md) FUN_005b4758

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 7件 [`005b26f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md) [`005b57d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57d8.md) [`005b5a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5a24.md) [`005b5b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5b60.md) [`005b604c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b604c.md) · 呼出先 7件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`005b0fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b0/005b0fdc.md) [`005b5614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5614.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 7件 [`005b491c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b491c.md) [`005b7a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7a04.md) [`005b7c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7c50.md) [`005b7d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7d8c.md) [`005b8278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8278.md) · 呼出先 7件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`005b3208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3208.md) [`005b7840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7840.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 30.77% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b25c0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b47ec"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b2574"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b2574",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b478c"
      ]
    ],
    [
      "unmatched:005b258c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b484c"
      ]
    ],
    [
      "unmatched:005b25c0",
      "DATA",
      [
        "storage",
        "00c70990",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b47a0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b478c"
      ]
    ],
    [
      "005b47b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b484c"
      ]
    ],
    [
      "005b47ec",
      "DATA",
      [
        "storage",
        "00c742b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md#insn-005b2574) · [`005b258c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md#insn-005b258c) · [`005b25c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md#insn-005b25c0)

~~~diff
- 005b2574 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 005b2574 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 005b2574 bytes 69ffffb5
- 005b258c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 005b258c ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 005b258c ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 005b258c ["CBRANCH", null, ["local:b16:8", "tmp:2:1"]]
- 005b258c bytes ac040054
- 005b25c0 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 005b25c0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b25c0 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87189eb48e995ef4d1e6597c6ad7675e"></a>

### [`005b26f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md) → [`005b491c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b491c.md) FUN_005b491c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 6件 [`005b5ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md) [`005b6208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6208.md) [`005b67d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67d0.md) [`005b6b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b60.md) [`005b6c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6c80.md) · 呼出先 6件 [`005b252c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b252c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 6件 [`005b810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b810c.md) [`005b8434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8434.md) [`005b89fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89fc.md) [`005b8d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d8c.md) [`005b8eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8eac.md) · 呼出先 6件 [`005b4758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4758.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 92.47% / 新版 92.47%

CFGの説明率　旧版 32.00% / 新版 30.77%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b27e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b4a0c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b2840"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b496c",
      "PARAM",
      [
        "storage",
        "002a5712",
        null,
        null
      ]
    ],
    [
      "005b4984",
      "PARAM",
      [
        "storage",
        "002a0260",
        null,
        null
      ]
    ],
    [
      "005b49b8",
      "PARAM",
      [
        "storage",
        "002a8e0d",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b496c",
      "PARAM",
      [
        "storage",
        "002a63bc",
        null,
        null
      ]
    ],
    [
      "005b4984",
      "PARAM",
      [
        "storage",
        "002a0ee0",
        null,
        null
      ]
    ],
    [
      "005b49b8",
      "PARAM",
      [
        "storage",
        "002a9a6c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md#insn-005b2748) · [`005b2760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md#insn-005b2760) · [`005b2798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26f0.md#insn-005b2798)
- 新版 [`005b4974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b491c.md#insn-005b4974) · [`005b498c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b491c.md#insn-005b498c) · [`005b49c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b491c.md#insn-005b49c4)

~~~diff
- 005b2748 ["INT_ADD", "register:40f0:8", ["const:5b2748:8", "const:4:8"]]
- 005b2748 ["CALL", null, ["callee:00c5cde0:8"]]
+ 005b4974 ["INT_ADD", "register:40f0:8", ["const:5b4974:8", "const:4:8"]]
+ 005b4974 ["CALL", null, ["callee:00c5cde0:8"]]
- 005b2748 bytes 5e9b1a94
+ 005b4974 bytes 1ba11a94
- 005b2760 ["INT_ADD", "register:40f0:8", ["const:5b2760:8", "const:4:8"]]
- 005b2760 ["CALL", null, ["callee:00c5cde0:8"]]
+ 005b498c ["INT_ADD", "register:40f0:8", ["const:5b498c:8", "const:4:8"]]
+ 005b498c ["CALL", null, ["callee:00c5cde0:8"]]
- 005b2760 bytes 589b1a94
+ 005b498c bytes 15a11a94
- 005b2798 ["INT_ADD", "register:40f0:8", ["const:5b2798:8", "const:4:8"]]
- 005b2798 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005b49c4 ["INT_ADD", "register:40f0:8", ["const:5b49c4:8", "const:4:8"]]
+ 005b49c4 ["CALL", null, ["callee:00c5cbb0:8"]]
- 005b2798 bytes be9a1a94
+ 005b49c4 bytes 7ba01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9864de75a94a9bfaa256578380f55b69"></a>

### [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) → [`005b4d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4d88.md) FUN_005b4d88

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b2a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2a10.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f870.md) [`005b84dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b84dc.md)
- 新版 呼出元 1件 [`005b4c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4c3c.md) · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`005a1aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1aa0.md) [`005ba708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba708.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 59.15% / 新版 60.87%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 1件, `store_value` 2件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b4e44",
      "incomplete_value": false,
      "site": "005b4e48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005b2c18",
      "incomplete_value": false,
      "site": "005b2c1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b4ed4",
      "incomplete_value": false,
      "site": "005b4ed4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c75000:8"
          ],
          [
            "leaf",
            "const:3f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2ca8",
      "incomplete_value": false,
      "site": "005b2ca8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b2c54"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b4e48",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b2c54",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b4e98"
      ]
    ],
    [
      "005b4ed4",
      "DATA",
      [
        "storage",
        "00c71ad0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b4e48",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ],
    [
      "005b4e80",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b4e98"
      ]
    ],
    [
      "005b4ed4",
      "DATA",
      [
        "storage",
        "00c753f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md#insn-005b2c54) · [`005b2d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md#insn-005b2d20) · [`005b2dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md#insn-005b2dcc)
- 新版 [`005b4ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4d88.md#insn-005b4ff8)

~~~diff
- 005b2c54 ["CBRANCH", null, ["local:b21:8", "register:101:1"]]
- 005b2c54 bytes c0000054
- 005b2d20 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b2d20 ["INT_ADD", "register:40f0:8", ["const:5b2d20:8", "const:4:8"]]
- 005b2d20 ["CALLIND", null, ["register:0:8"]]
- 005b2d20 bytes 00013fd6
- 005b2dcc ["INT_ADD", "register:40f0:8", ["const:5b2dcc:8", "const:4:8"]]
- 005b2dcc ["CALL", null, ["callee:00c58950:8"]]
+ 005b4ff8 ["INT_ADD", "register:40f0:8", ["const:5b4ff8:8", "const:4:8"]]
+ 005b4ff8 ["CALL", null, ["callee:00c58950:8"]]
- 005b2dcc bytes 95881a94
+ 005b4ff8 bytes 568e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8dea2e264b16cf4f0d36a6a7ee86e6d9"></a>

### [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) → [`005b5134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5134.md) FUN_005b5134

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) · 呼出先 9件 [`005b1914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1914.md) [`005b1a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1a50.md) [`005b3090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md) [`005b32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md) [`005b62a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b62a0.md)
- 新版 呼出元 1件 [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) · 呼出先 9件 [`005b3b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3b40.md) [`005b3c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3c7c.md) [`005b52bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b52bc.md) [`005b5514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5514.md) [`005b84cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b84cc.md)

変更の種類 constant, local_def_use, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.03% / 新版 91.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5164",
      "incomplete_value": true,
      "site": "005b5164",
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
                "register:40a8:8"
              ],
              [
                "leaf",
                "const:28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2f38",
      "incomplete_value": true,
      "site": "005b2f38",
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
                "register:1660:8"
              ],
              [
                "leaf",
                "const:28:8"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5170",
      "incomplete_value": false,
      "site": "005b5170",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:990:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2f44",
      "incomplete_value": false,
      "site": "005b2f44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:70:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b51c0",
      "incomplete_value": false,
      "site": "005b51c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:a20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b2f94",
      "incomplete_value": false,
      "site": "005b2f94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b5170",
      "DATA",
      [
        "storage",
        "00c71070",
        null,
        "undefined *"
      ]
    ],
    [
      "005b51ac",
      "READ",
      [
        "storage",
        "00c71090",
        null,
        "pointer"
      ]
    ],
    [
      "005b51ac",
      "READ",
      [
        "storage",
        "00c71098",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5170",
      "DATA",
      [
        "storage",
        "00c74990",
        null,
        "undefined *"
      ]
    ],
    [
      "005b51ac",
      "READ",
      [
        "storage",
        "00c749b0",
        null,
        "pointer"
      ]
    ],
    [
      "005b51ac",
      "READ",
      [
        "storage",
        "00c749b8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b2f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md#insn-005b2f30) · [`005b2f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md#insn-005b2f3c) · [`005b2f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md#insn-005b2f40)
- 新版 [`005b5168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5134.md#insn-005b5168) · [`005b516c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5134.md#insn-005b516c)

~~~diff
- 005b2f30 ["INT_ZEXT", "register:40b0:8", ["register:4008:4"]]
- 005b2f30 bytes f603012a
- 005b2f3c ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b5168 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b2f3c bytes e83500f0
+ 005b5168 bytes e83500f0
- 005b2f40 ["COPY", "tmp:0:8", ["const:70:8"]]
- 005b2f40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b2f40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b2f40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b516c ["COPY", "tmp:0:8", ["const:990:8"]]
+ 005b516c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b516c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b516c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b2f40 bytes 08c10191
+ 005b516c bytes 08412691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6f9fc5dca271164565113fdb6d6f66f"></a>

### [`005b3090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md) → [`005b52bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b52bc.md) FUN_005b52bc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`008a8614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8614.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`005b9798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9798.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`005b5134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5134.md) [`00868c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/00868c6c.md) [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) [`008aadf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008aa/008aadf4.md) · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`005bb9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb9c4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 53.52% / 新版 55.07%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b30cc"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b30e4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3148"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b30cc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b5340"
      ]
    ],
    [
      "005b535c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:005b314c"
      ]
    ],
    [
      "unmatched:005b3148",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b5364"
      ]
    ]
  ],
  "added": [
    [
      "005b52f8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b5340"
      ]
    ],
    [
      "005b535c",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "005b5378"
      ]
    ],
    [
      "005b5374",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b5364"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b30cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md#insn-005b30cc) · [`005b30e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md#insn-005b30e4) · [`005b3148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3090.md#insn-005b3148)

~~~diff
- 005b30cc ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b30cc ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 005b30cc bytes 400200b4
- 005b30e4 ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 005b30e4 ["COPY", "tmp:1:8", ["register:4040:8"]]
- 005b30e4 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 005b30e4 ["COPY", "tmp:1:8", ["register:4048:8"]]
- 005b30e4 bytes 08b1899a
- 005b3148 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 005b3148 ["CBRANCH", null, ["local:b16:8", "tmp:0:1"]]
- 005b3148 bytes 81ffff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f16a040da4670bf70bf0966d8fb1c4a1"></a>

### [`005b32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md) → [`005b5514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5514.md) FUN_005b5514

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 4件 [`005b2f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2f08.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`008a8614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008a8/008a8614.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`005b9900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9900.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`005b5134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5134.md) [`00868c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/00868c6c.md) [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) [`008aadf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008aa/008aadf4.md) · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`005bbb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bbb2c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 91.33% / 新版 91.33%

CFGの説明率　旧版 43.84% / 新版 45.07%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b333c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3344"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3408"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b3344",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b555c"
      ]
    ],
    [
      "unmatched:005b3408",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b5648"
      ]
    ],
    [
      "unmatched:005b3428",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b563c"
      ]
    ]
  ],
  "added": [
    [
      "005b5570",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b555c"
      ]
    ],
    [
      "005b5634",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b5648"
      ]
    ],
    [
      "005b5654",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "005b563c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b333c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md#insn-005b333c) · [`005b3344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md#insn-005b3344) · [`005b3408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md#insn-005b3408)

~~~diff
- 005b333c ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 005b333c ["COPY", "tmp:1:8", ["register:4040:8"]]
- 005b333c ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 005b333c ["COPY", "tmp:1:8", ["register:4048:8"]]
- 005b333c bytes 08b1899a
- 005b3344 ["INT_NOTEQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 005b3344 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 005b3344 bytes 69ffffb5
- 005b3408 ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b3408 ["CBRANCH", null, ["local:b26:8", "tmp:0:1"]]
- 005b3408 bytes a00000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3f67fd35c2e51ae1211763d2dae9285"></a>

### [`005b3748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md) → [`005b5974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5974.md) FUN_005b5974

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`005b3540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3540.md) [`005b3744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3744.md) [`005b63fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b63fc.md) · 呼出先 6件 [`005b655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b655c.md) [`005b6560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6560.md) [`005b65ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65ec.md) [`005b65f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b65f0.md) [`0087bfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087b/0087bfc4.md)
- 新版 呼出元 3件 [`005b576c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b576c.md) [`005b5970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5970.md) [`005b8628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8628.md) · 呼出先 6件 [`005b8788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8788.md) [`005b878c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b878c.md) [`005b8818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8818.md) [`005b881c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b881c.md) [`0087e7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0087e/0087e7ac.md)

変更の種類 call, call_target, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_store_alignment

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_value` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3768"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3774"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3774"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b3768",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b3774",
      "DATA",
      [
        "storage",
        "00c71190",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b3774",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b5994",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "005b59a0",
      "DATA",
      [
        "storage",
        "00c74ab0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b59a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md#insn-005b3768) · [`005b3774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md#insn-005b3774) · [`005b37a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3748.md#insn-005b37a4)
- 新版 [`005b59d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5974.md#insn-005b59d0)

~~~diff
- 005b3768 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b3768 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 005b3768 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b3768 bytes a8831ff8
- 005b3774 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b3774 ["COPY", "tmp:1:8", ["register:4000:8"]]
- 005b3774 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 005b3774 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b3774 bytes e80303a9
- 005b37a4 ["INT_ADD", "register:40f0:8", ["const:5b37a4:8", "const:4:8"]]
- 005b37a4 ["CALL", null, ["ram:87bfc4:8"]]
+ 005b59d0 ["INT_ADD", "register:40f0:8", ["const:5b59d0:8", "const:4:8"]]
+ 005b59d0 ["CALL", null, ["ram:87e7ac:8"]]
- 005b37a4 bytes 08220b94
+ 005b59d0 bytes 77230b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f25ca199db47ffc634fc74b99472f7b2"></a>

### [`005b38a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md) → [`005b5ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5ad0.md) FUN_005b5ad0

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6564.md) · 呼出先 6件 [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) [`005b66a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a0.md) [`005b66a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b66a4.md) [`005b67c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67c8.md) [`005b67cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b67cc.md)
- 新版 呼出元 1件 [`005b8790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8790.md) · 呼出先 6件 [`005b5c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5c24.md) [`005b88cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b88cc.md) [`005b88d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b88d0.md) [`005b89f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89f4.md) [`005b89f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b89f8.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment

命令の説明率　旧版 87.04% / 新版 87.04%

CFGの説明率　旧版 20.00% / 新版 22.22%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5af8",
      "incomplete_value": false,
      "site": "005b5af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b38cc",
      "incomplete_value": false,
      "site": "005b38cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:290:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5b10",
      "incomplete_value": false,
      "site": "005b5b10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b38e4",
      "incomplete_value": false,
      "site": "005b38e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:310:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3934"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b5af8",
      "DATA",
      [
        "storage",
        "00c71290",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5b10",
      "DATA",
      [
        "storage",
        "00c71310",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5b4c",
      "READ",
      [
        "storage",
        "00c71330",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b5af8",
      "DATA",
      [
        "storage",
        "00c74bb0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5b10",
      "DATA",
      [
        "storage",
        "00c74c30",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5b4c",
      "READ",
      [
        "storage",
        "00c74c50",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md#insn-005b3934) · [`005b3938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md#insn-005b3938)
- 新版 [`005b5b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5ad0.md#insn-005b5b60)

~~~diff
- 005b3934 ["CBRANCH", null, ["local:b10:8", "register:101:1"]]
- 005b3934 bytes 80000054
- 005b3938 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b3938 ["CBRANCH", null, ["local:b13:8", "tmp:0:1"]]
- 005b3938 bytes 000100b4
+ 005b5b60 ["CBRANCH", null, ["local:b9:8", "register:101:1"]]
+ 005b5b60 bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-688ac25ecc516f9a9622595cab5ab60a"></a>

### [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) → [`005b5c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5c24.md) FUN_005b5c24

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b38a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b38a4.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059d6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d6c4.md) [`005b80f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80f8.md) [`005b8444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8444.md)
- 新版 呼出元 1件 [`005b5ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5ad0.md) · 呼出先 13件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`0059f8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f8f4.md) [`005ba324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba324.md) [`005ba670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba670.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 81.43% / 新版 83.82%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5d60",
      "incomplete_value": false,
      "site": "005b5d64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005b3b34",
      "incomplete_value": false,
      "site": "005b3b38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b5df4",
      "incomplete_value": false,
      "site": "005b5df4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c75000:8"
          ],
          [
            "leaf",
            "const:370:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3bc8",
      "incomplete_value": false,
      "site": "005b3bc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:a50:8"
          ]
        ]
      ]
    },
    "ordinal": 30,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3cc0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b5d64",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5df4",
      "DATA",
      [
        "storage",
        "00c71a50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5e68",
      "READ",
      [
        "storage",
        "00c71a78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b5d64",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5df4",
      "DATA",
      [
        "storage",
        "00c75370",
        null,
        "undefined *"
      ]
    ],
    [
      "005b5e68",
      "READ",
      [
        "storage",
        "00c75398",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md#insn-005b3cc0) · [`005b3d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md#insn-005b3d00) · [`005b3d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md#insn-005b3d08)

~~~diff
- 005b3cc0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b3cc0 ["CBRANCH", null, ["local:b43:8", "tmp:0:1"]]
- 005b3cc0 bytes e00000b5
- 005b3d00 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b3d00 ["INT_ADD", "register:40f0:8", ["const:5b3d00:8", "const:4:8"]]
- 005b3d00 ["CALLIND", null, ["register:0:8"]]
- 005b3d00 bytes 00013fd6
- 005b3d08 ["INT_ADD", "register:40f0:8", ["const:5b3d08:8", "const:4:8"]]
- 005b3d08 ["CALL", null, ["callee:00c5cad0:8"]]
- 005b3d08 bytes 2a951a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-856e6b10b445f1166e4f85ce73334f85"></a>

### [`005b3e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md) → [`005b6054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6054.md) FUN_005b6054

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) · 呼出先 6件 [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) [`005b6860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6860.md) [`005b6864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6864.md) [`005b6b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b58.md) [`005b6b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6b5c.md)
- 新版 呼出元 1件 [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) · 呼出先 6件 [`005b61a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b61a0.md) [`005b8a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a8c.md) [`005b8a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8a90.md) [`005b8d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d84.md) [`005b8d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8d88.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 88.46% / 新版 88.46%

CFGの説明率　旧版 81.25% / 新版 76.47%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b607c",
      "incomplete_value": false,
      "site": "005b607c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:cb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3e50",
      "incomplete_value": false,
      "site": "005b3e50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b6090",
      "incomplete_value": false,
      "site": "005b6090",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b3e64",
      "incomplete_value": false,
      "site": "005b3e64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3ed0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b607c",
      "DATA",
      [
        "storage",
        "00c71390",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6090",
      "DATA",
      [
        "storage",
        "00c71470",
        null,
        "undefined *"
      ]
    ],
    [
      "005b60c8",
      "READ",
      [
        "storage",
        "00c71490",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b607c",
      "DATA",
      [
        "storage",
        "00c74cb0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6090",
      "DATA",
      [
        "storage",
        "00c74d90",
        null,
        "undefined *"
      ]
    ],
    [
      "005b60c8",
      "READ",
      [
        "storage",
        "00c74db0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md#insn-005b3ed0) · [`005b3e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md#insn-005b3e48)
- 新版 [`005b60fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6054.md#insn-005b60fc) · [`005b6074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6054.md#insn-005b6074)

~~~diff
- 005b3ed0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b3ed0 ["INT_ADD", "register:40f0:8", ["const:5b3ed0:8", "const:4:8"]]
- 005b3ed0 ["CALLIND", null, ["register:0:8"]]
- 005b3ed0 bytes 00013fd6
+ 005b60fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b60fc ["INT_ADD", "register:40f0:8", ["const:5b60fc:8", "const:4:8"]]
+ 005b60fc ["CALLIND", null, ["register:0:8"]]
+ 005b60fc bytes 00013fd6
- 005b3e48 ["COPY", "register:4040:8", ["const:c71000:8"]]
+ 005b6074 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b3e48 bytes e83500d0
+ 005b6074 bytes e83500d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c08ede61cec94cb4b23bf94a657d6c7"></a>

### [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) → [`005b61a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b61a0.md) FUN_005b61a0

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b3e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3e28.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) [`005b7584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7584.md) [`005b7920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7920.md)
- 新版 呼出元 1件 [`005b6054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6054.md) · 呼出先 13件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md) [`005b97b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b97b0.md) [`005b9b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9b4c.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 88.12% / 新版 88.12%

CFGの説明率　旧版 40.00% / 新版 39.34%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3fc4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b3fcc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b4010"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b3fc4",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b3fcc",
      "DATA",
      [
        "storage",
        "00c6f118",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b4010",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b61f0",
      "WRITE",
      [
        "storage",
        "Stack[-0xa8]",
        null,
        null
      ]
    ],
    [
      "005b61f8",
      "DATA",
      [
        "storage",
        "00c72a38",
        null,
        "undefined *"
      ]
    ],
    [
      "005b623c",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b3fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md#insn-005b3fc4) · [`005b3fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md#insn-005b3fcc) · [`005b4010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md#insn-005b4010)

~~~diff
- 005b3fc4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 005b3fc4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 005b3fc4 bytes f41700f9
- 005b3fcc ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 005b3fcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b3fcc bytes 880200f9
- 005b4010 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:50:8"]]
- 005b4010 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b4010 bytes e82b00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b9325d94396cfd2f54b4ec773e7e685"></a>

### [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) → [`005b664c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b664c.md) FUN_005b664c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b42d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b42d4.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059eed0.md) [`005b88c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b88c0.md)
- 新版 呼出元 1件 [`005b6500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6500.md) · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`005a1100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1100.md) [`005baaec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005baaec.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.29% / 新版 90.29%

CFGの説明率　旧版 50.00% / 新版 47.83%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b446c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b44e0"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b6798",
      "incomplete_value": false,
      "site": "005b6798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c75000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b456c",
      "incomplete_value": false,
      "site": "005b456c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:b50:8"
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
      "unmatched:005b446c",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b44e0",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6798",
      "DATA",
      [
        "storage",
        "00c71b50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6698",
      "WRITE",
      [
        "storage",
        "Stack[-0x80]",
        null,
        null
      ]
    ],
    [
      "005b670c",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6798",
      "DATA",
      [
        "storage",
        "00c75470",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b446c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md#insn-005b446c) · [`005b44e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md#insn-005b44e0) · [`005b464c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md#insn-005b464c)
- 新版 [`005b6878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b664c.md#insn-005b6878)

~~~diff
- 005b446c ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:ffffffffffffffc0:8"]]
- 005b446c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 005b446c bytes a0039c3c
- 005b44e0 ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 005b44e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b44e0 bytes a80200f9
- 005b464c ["INT_ADD", "register:40f0:8", ["const:5b464c:8", "const:4:8"]]
- 005b464c ["CALL", null, ["callee:007984f4:8"]]
+ 005b6878 ["INT_ADD", "register:40f0:8", ["const:5b6878:8", "const:4:8"]]
+ 005b6878 ["CALL", null, ["callee:007984f4:8"]]
- 005b464c bytes 14870794
+ 005b6878 bytes 1f870794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2799a7cb60fbbf4083e42daca0131a23"></a>

### [`005b47cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md) → [`005b69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b69f8.md) FUN_005b69f8

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b6bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6bf8.md) · 呼出先 8件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) [`005b6d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d10.md) [`005b6d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6d14.md) [`005b6f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f30.md) [`005b6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b6f34.md)
- 新版 呼出元 1件 [`005b8e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8e24.md) · 呼出先 8件 [`005b6bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6bbc.md) [`005b8f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f3c.md) [`005b8f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8f40.md) [`005b915c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b915c.md) [`005b9160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9160.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_return_alignment

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 50.00% / 新版 52.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件, `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b6a20",
      "incomplete_value": false,
      "site": "005b6a20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:f20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b47f4",
      "incomplete_value": false,
      "site": "005b47f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:600:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b6a34",
      "incomplete_value": false,
      "site": "005b6a34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:fb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b4808",
      "incomplete_value": false,
      "site": "005b4808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b6a48",
      "incomplete_value": false,
      "site": "005b6a48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c75000:8"
          ],
          [
            "leaf",
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b481c",
      "incomplete_value": false,
      "site": "005b481c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c71000:8"
          ],
          [
            "leaf",
            "const:770:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005b6a20",
      "DATA",
      [
        "storage",
        "00c71600",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6a34",
      "DATA",
      [
        "storage",
        "00c71690",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6a48",
      "DATA",
      [
        "storage",
        "00c71770",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b6a20",
      "DATA",
      [
        "storage",
        "00c74f20",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6a34",
      "DATA",
      [
        "storage",
        "00c74fb0",
        null,
        "undefined *"
      ]
    ],
    [
      "005b6a48",
      "DATA",
      [
        "storage",
        "00c75090",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b486c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md#insn-005b486c) · [`005b4870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md#insn-005b4870) · [`005b48dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md#insn-005b48dc)

~~~diff
- 005b486c ["CBRANCH", null, ["local:b9:8", "register:101:1"]]
- 005b486c bytes 80000054
- 005b4870 ["INT_EQUAL", "tmp:0:1", ["register:4000:8", "const:0:8"]]
- 005b4870 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 005b4870 bytes 000100b4
- 005b48dc ["COPY", "register:0:8", ["register:40f0:8"]]
- 005b48dc ["RETURN", null, ["register:0:8"]]
- 005b48dc bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd318e9cde33d9ec060aa3d69b532374"></a>

### [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) → [`005b6bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6bbc.md) FUN_005b6bbc

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b47cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b47cc.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`005a09d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a09d8.md) [`005ad6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md) [`005ad7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md)
- 新版 呼出元 1件 [`005b69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b69f8.md) · 呼出先 15件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`005a2c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2c08.md) [`005af91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af91c.md) [`005af9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af9e8.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 88.27% / 新版 88.27%

CFGの説明率　旧版 51.90% / 新版 50.62%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 2件, `unresolved_branch_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b4994"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b4994"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b4998"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b4994",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b4998",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b499c",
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
      "005b6bc0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "005b6bc4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "005b6bc8",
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

- 旧版 [`005b4994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md#insn-005b4994) · [`005b4998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md#insn-005b4998) · [`005b499c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md#insn-005b499c)

~~~diff
- 005b4994 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b4994 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b4994 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:a0:8"]]
- 005b4994 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b4994 bytes fd7b0aa9
- 005b4998 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 005b4998 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 005b4998 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:b0:8"]]
- 005b4998 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b4998 bytes f85f0ba9
- 005b499c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 005b499c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 005b499c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:c0:8"]]
- 005b499c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 005b499c bytes f6570ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a0a31c0ce7e3c1c2b452202eda329fd"></a>

### [`005b4e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md) → [`005b70c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b70c4.md) FUN_005b70c4

採用 · 移動量 `+0x222c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b4d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4d4c.md) · 呼出先 13件 [`00598ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598ea4.md) [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) [`005b93b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b93b4.md) [`005b9700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9700.md)
- 新版 呼出元 1件 [`005b6f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6f78.md) · 呼出先 13件 [`0059b0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0d4.md) [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md) [`005bb5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb5e0.md) [`005bb92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb92c.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.62% / 新版 85.62%

CFGの説明率　旧版 40.00% / 新版 39.34%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b4ee8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b4ef0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b4f20"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b4ee8",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b4ef0",
      "DATA",
      [
        "storage",
        "00c6f598",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:005b4f20",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7114",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ],
    [
      "005b711c",
      "DATA",
      [
        "storage",
        "00c72eb8",
        null,
        "undefined *"
      ]
    ],
    [
      "005b714c",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b4ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md#insn-005b4ee8) · [`005b4ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md#insn-005b4ef0) · [`005b4f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4e98.md#insn-005b4f00)
- 新版 [`005b712c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b70c4.md#insn-005b712c)

~~~diff
- 005b4ee8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 005b4ee8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffc0:8"]]
- 005b4ee8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b4ee8 bytes b4031cf8
- 005b4ef0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 005b4ef0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 005b4ef0 bytes 880200f9
- 005b4f00 ["INT_ADD", "register:40f0:8", ["const:5b4f00:8", "const:4:8"]]
- 005b4f00 ["CALL", null, ["callee:005bb5e0:8"]]
+ 005b712c ["INT_ADD", "register:40f0:8", ["const:5b712c:8", "const:4:8"]]
+ 005b712c ["CALL", null, ["callee:005bb5e0:8"]]
- 005b4f00 bytes 2d110094
+ 005b712c bytes 2d110094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-273d99c7e2de71946645338e3004a7b9"></a>

### [`005b51f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md) → [`005b741c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b741c.md) FUN_005b741c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 72.00% / 新版 72.00%

CFGの説明率　旧版 33.33% / 新版 36.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b51f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b51f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b51f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:005b51f0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:005b51f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "005b7444",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b741c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "005b7420",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "005b7444",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b51f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md#insn-005b51f0) · [`005b51f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md#insn-005b51f4) · [`005b5250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b51f0.md#insn-005b5250)

~~~diff
- 005b51f0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 005b51f0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 005b51f0 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 005b51f0 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 005b51f0 bytes fd7bbea9
- 005b51f4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 005b51f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 005b51f4 bytes f30b00f9
- 005b5250 ["COPY", "register:0:8", ["register:40f0:8"]]
- 005b5250 ["RETURN", null, ["register:0:8"]]
- 005b5250 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d6139a79f71c9eab86784ca08b824bc"></a>

### [`005b5254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md) → [`005b7480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7480.md) FUN_005b7480

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0059cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cc0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005b4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4450.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0059ee3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059ee3c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 91.94% / 新版 91.94%

CFGの説明率　旧版 33.33% / 新版 36.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "005b5288"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "005b74b4"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "005b52f0",
      "incomplete_value": true,
      "site": "005b52f8",
      "value": [
        "live",
        "register:4098:8"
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
      "unmatched:005b5288",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005b74b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md#insn-005b5288) · [`005b52f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md#insn-005b52f8) · [`005b530c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md#insn-005b530c)
- 新版 [`005b7524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7480.md#insn-005b7524) · [`005b7538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7480.md#insn-005b7538)

~~~diff
- 005b5288 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 005b5288 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 005b5288 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 005b5288 bytes a8831ff8
- 005b52f8 ["INT_ADD", "register:40f0:8", ["const:5b52f8:8", "const:4:8"]]
- 005b52f8 ["CALL", null, ["callee:0059ee3c:8"]]
+ 005b7524 ["INT_ADD", "register:40f0:8", ["const:5b7524:8", "const:4:8"]]
+ 005b7524 ["CALL", null, ["callee:0059ee3c:8"]]
- 005b52f8 bytes 459eff97
+ 005b7524 bytes 469eff97
- 005b530c ["INT_ADD", "register:40f0:8", ["const:5b530c:8", "const:4:8"]]
- 005b530c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b7538 ["INT_ADD", "register:40f0:8", ["const:5b7538:8", "const:4:8"]]
+ 005b7538 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b530c bytes b58f1a94
+ 005b7538 bytes 72951a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-916613bef28c1bb599434cb727929559"></a>

### [`005b53a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md) → [`005b75cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b75cc.md) FUN_005b75cc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b7600",
      "incomplete_value": false,
      "site": "005b7604",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005b53d4",
      "incomplete_value": false,
      "site": "005b53d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005b7604",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7604",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b53c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md#insn-005b53c4) · [`005b53c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md#insn-005b53c8) · [`005b53cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b53a0.md#insn-005b53cc)
- 新版 [`005b75f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b75cc.md#insn-005b75f0) · [`005b75f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b75cc.md#insn-005b75f4) · [`005b75f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b75cc.md#insn-005b75f8)

~~~diff
- 005b53c4 ["INT_ADD", "register:40f0:8", ["const:5b53c4:8", "const:4:8"]]
- 005b53c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b75f0 ["INT_ADD", "register:40f0:8", ["const:5b75f0:8", "const:4:8"]]
+ 005b75f0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b53c4 bytes 878f1a94
+ 005b75f0 bytes 44951a94
- 005b53c8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005b75f4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005b53c8 bytes c83500b0
+ 005b75f4 bytes c83500f0
- 005b53cc ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005b53cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b53cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b53cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b75f8 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005b75f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b75f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b75f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b53cc bytes 08013591
+ 005b75f8 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd2e0789c058c8fa4340fb4adc8dcb66"></a>

### [`005b5414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md) → [`005b7640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7640.md) FUN_005b7640

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b7674",
      "incomplete_value": false,
      "site": "005b7678",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005b5448",
      "incomplete_value": false,
      "site": "005b544c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005b7678",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7678",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md#insn-005b5438) · [`005b543c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md#insn-005b543c) · [`005b5440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5414.md#insn-005b5440)
- 新版 [`005b7664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7640.md#insn-005b7664) · [`005b7668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7640.md#insn-005b7668) · [`005b766c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7640.md#insn-005b766c)

~~~diff
- 005b5438 ["INT_ADD", "register:40f0:8", ["const:5b5438:8", "const:4:8"]]
- 005b5438 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b7664 ["INT_ADD", "register:40f0:8", ["const:5b7664:8", "const:4:8"]]
+ 005b7664 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b5438 bytes 6a8f1a94
+ 005b7664 bytes 27951a94
- 005b543c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005b7668 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005b543c bytes c83500b0
+ 005b7668 bytes c83500f0
- 005b5440 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005b5440 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5440 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5440 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b766c ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005b766c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b766c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b766c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5440 bytes 08013591
+ 005b766c bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbb413e9ba946457569e7b41f9027f6d"></a>

### [`005b5488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md) → [`005b76b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b76b4.md) FUN_005b76b4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b76e8",
      "incomplete_value": false,
      "site": "005b76ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005b54bc",
      "incomplete_value": false,
      "site": "005b54c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005b76ec",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b76ec",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b54ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md#insn-005b54ac) · [`005b54b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md#insn-005b54b0) · [`005b54b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5488.md#insn-005b54b4)
- 新版 [`005b76d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b76b4.md#insn-005b76d8) · [`005b76dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b76b4.md#insn-005b76dc) · [`005b76e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b76b4.md#insn-005b76e0)

~~~diff
- 005b54ac ["INT_ADD", "register:40f0:8", ["const:5b54ac:8", "const:4:8"]]
- 005b54ac ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b76d8 ["INT_ADD", "register:40f0:8", ["const:5b76d8:8", "const:4:8"]]
+ 005b76d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b54ac bytes 4d8f1a94
+ 005b76d8 bytes 0a951a94
- 005b54b0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005b76dc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005b54b0 bytes c83500b0
+ 005b76dc bytes c83500f0
- 005b54b4 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005b54b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b54b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b54b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b76e0 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005b76e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b76e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b76e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b54b4 bytes 08013591
+ 005b76e0 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69e311febcc6eb8c5756617e9b4a767d"></a>

### [`005b54fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md) → [`005b7728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7728.md) FUN_005b7728

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b775c",
      "incomplete_value": false,
      "site": "005b7760",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005b5530",
      "incomplete_value": false,
      "site": "005b5534",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005b7760",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7760",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md#insn-005b5520) · [`005b5524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md#insn-005b5524) · [`005b5528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b54fc.md#insn-005b5528)
- 新版 [`005b774c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7728.md#insn-005b774c) · [`005b7750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7728.md#insn-005b7750) · [`005b7754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7728.md#insn-005b7754)

~~~diff
- 005b5520 ["INT_ADD", "register:40f0:8", ["const:5b5520:8", "const:4:8"]]
- 005b5520 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b774c ["INT_ADD", "register:40f0:8", ["const:5b774c:8", "const:4:8"]]
+ 005b774c ["CALL", null, ["callee:00c5cb00:8"]]
- 005b5520 bytes 308f1a94
+ 005b774c bytes ed941a94
- 005b5524 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005b7750 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005b5524 bytes c83500b0
+ 005b7750 bytes c83500f0
- 005b5528 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005b5528 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5528 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5528 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b7754 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005b7754 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7754 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7754 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5528 bytes 08013591
+ 005b7754 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-212e89c5a46f8ceb820c2039fb3f286a"></a>

### [`005b5570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md) → [`005b779c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b779c.md) FUN_005b779c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005b77c0",
      "incomplete_value": false,
      "site": "005b77c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c72000:8"
              ],
              [
                "leaf",
                "const:660:8"
              ]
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
      "definition_site": "005b5594",
      "incomplete_value": false,
      "site": "005b5598",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:c6e000:8"
              ],
              [
                "leaf",
                "const:d40:8"
              ]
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
      "005b77c4",
      "DATA",
      [
        "storage",
        "00c6ed50",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b77c4",
      "DATA",
      [
        "storage",
        "00c72670",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md#insn-005b5588) · [`005b558c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md#insn-005b558c) · [`005b55a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5570.md#insn-005b55a4)
- 新版 [`005b77b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b779c.md#insn-005b77b4) · [`005b77b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b779c.md#insn-005b77b8) · [`005b77d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b779c.md#insn-005b77d0)

~~~diff
- 005b5588 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005b77b4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005b5588 bytes c83500b0
+ 005b77b4 bytes c83500f0
- 005b558c ["COPY", "tmp:0:8", ["const:d40:8"]]
- 005b558c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b558c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b558c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b77b8 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005b77b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b77b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b77b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b558c bytes 08013591
+ 005b77b8 bytes 08811991
- 005b55a4 ["INT_ADD", "register:40f0:8", ["const:5b55a4:8", "const:4:8"]]
- 005b55a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b77d0 ["INT_ADD", "register:40f0:8", ["const:5b77d0:8", "const:4:8"]]
+ 005b77d0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b55a4 bytes 0f8f1a94
+ 005b77d0 bytes cc941a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0943c2c5ea826b071d6ba6a44e83c20"></a>

### [`005b55d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55d4.md) → [`005b7800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7800.md) FUN_005b7800

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7804",
      "incomplete_value": false,
      "site": "005b7808",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:2b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b55d8",
      "incomplete_value": false,
      "site": "005b55dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:990:8"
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
      "005b7808",
      "DATA",
      [
        "storage",
        "00c70990",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b7808",
      "DATA",
      [
        "storage",
        "00c742b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b55d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55d4.md#insn-005b55d4) · [`005b55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55d4.md#insn-005b55d8)
- 新版 [`005b7800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7800.md#insn-005b7800) · [`005b7804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7800.md#insn-005b7804)

~~~diff
- 005b55d4 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b7800 ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b55d4 bytes c83500f0
+ 005b7800 bytes e83500b0
- 005b55d8 ["COPY", "tmp:0:8", ["const:990:8"]]
- 005b55d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b55d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b55d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b7804 ["COPY", "tmp:0:8", ["const:2b0:8"]]
+ 005b7804 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7804 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7804 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b55d8 bytes 08412691
+ 005b7804 bytes 08c10a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9c4ed6102d8d381f304729a923a3f45"></a>

### [`005b55e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55e4.md) → [`005b7810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7810.md) FUN_005b7810

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7820",
      "incomplete_value": false,
      "site": "005b7828",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:2b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b55f4",
      "incomplete_value": false,
      "site": "005b55fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:990:8"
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
      "005b7828",
      "DATA",
      [
        "storage",
        "00c70990",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005b7828",
      "DATA",
      [
        "storage",
        "00c742b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b55f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55e4.md#insn-005b55f0) · [`005b55f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55e4.md#insn-005b55f4) · [`005b5600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b55e4.md#insn-005b5600)
- 新版 [`005b781c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7810.md#insn-005b781c) · [`005b7820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7810.md#insn-005b7820) · [`005b782c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7810.md#insn-005b782c)

~~~diff
- 005b55f0 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b781c ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b55f0 bytes c83500f0
+ 005b781c bytes e83500b0
- 005b55f4 ["COPY", "tmp:0:8", ["const:990:8"]]
- 005b55f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b55f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b55f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b7820 ["COPY", "tmp:0:8", ["const:2b0:8"]]
+ 005b7820 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7820 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7820 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b55f4 bytes 08412691
+ 005b7820 bytes 08c10a91
- 005b5600 ["INT_ADD", "register:40f0:8", ["const:5b5600:8", "const:4:8"]]
- 005b5600 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005b782c ["INT_ADD", "register:40f0:8", ["const:5b782c:8", "const:4:8"]]
+ 005b782c ["CALL", null, ["callee:00c5caf0:8"]]
- 005b5600 bytes f48e1a94
+ 005b782c bytes b1941a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4d34aeac4bbc3e1c10af8dc9fc2b80b"></a>

### [`005b5704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5704.md) → [`005b7930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7930.md) FUN_005b7930

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
      "definition_site": "005b7954",
      "incomplete_value": false,
      "site": "005b7954",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5728",
      "incomplete_value": false,
      "site": "005b5728",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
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
      "definition_site": "005b7940",
      "incomplete_value": false,
      "site": "005b7944",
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
      "005b7954",
      "DATA",
      [
        "storage",
        "00c709e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7954",
      "DATA",
      [
        "storage",
        "00c74300",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b5718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5704.md#insn-005b5718) · [`005b5720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5704.md#insn-005b5720) · [`005b5724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5704.md#insn-005b5724)
- 新版 [`005b7944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7930.md#insn-005b7944) · [`005b794c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7930.md#insn-005b794c) · [`005b7950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7930.md#insn-005b7950)

~~~diff
- 005b5718 ["INT_ADD", "register:40f0:8", ["const:5b5718:8", "const:4:8"]]
- 005b5718 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005b7944 ["INT_ADD", "register:40f0:8", ["const:5b7944:8", "const:4:8"]]
+ 005b7944 ["CALL", null, ["callee:00c5cae0:8"]]
- 005b5718 bytes aa8e1a94
+ 005b7944 bytes 67941a94
- 005b5720 ["COPY", "register:4040:8", ["const:c70000:8"]]
+ 005b794c ["COPY", "register:4040:8", ["const:c74000:8"]]
- 005b5720 bytes c83500f0
+ 005b794c bytes e83500b0
- 005b5724 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 005b5724 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005b5724 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005b5724 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005b7950 ["COPY", "tmp:0:8", ["const:300:8"]]
+ 005b7950 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7950 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005b7950 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005b5724 bytes 08812791
+ 005b7950 bytes 08010c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b9ea09927d131c123f6c58e0607c7b6"></a>

### [`005b5738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5738.md) → [`005b7964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7964.md) FUN_005b7964

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b7970",
      "incomplete_value": false,
      "site": "005b7970",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b5744",
      "incomplete_value": false,
      "site": "005b5744",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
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
      "005b7970",
      "DATA",
      [
        "storage",
        "00c709e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b7970",
      "DATA",
      [
        "storage",
        "00c74300",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5738.md#insn-005b573c) · [`005b5740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5738.md#insn-005b5740)
- 新版 [`005b7968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7964.md#insn-005b7968) · [`005b796c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7964.md#insn-005b796c)

~~~diff
- 005b573c ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b7968 ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b573c bytes c93500f0
+ 005b7968 bytes e93500b0
- 005b5740 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 005b5740 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b5740 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b5740 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b796c ["COPY", "tmp:0:8", ["const:300:8"]]
+ 005b796c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b796c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b796c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b5740 bytes 29812791
+ 005b796c bytes 29010c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c0e6b3984901f76178b960c428bd193"></a>

### [`005b57bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57bc.md) → [`005b79e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b79e8.md) FUN_005b79e8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005b79f4",
      "incomplete_value": false,
      "site": "005b79f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c74000:8"
          ],
          [
            "leaf",
            "const:390:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005b57c8",
      "incomplete_value": false,
      "site": "005b57c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c70000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "005b79f4",
      "DATA",
      [
        "storage",
        "00c70a70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005b79f4",
      "DATA",
      [
        "storage",
        "00c74390",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005b57c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57bc.md#insn-005b57c0) · [`005b57c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b57bc.md#insn-005b57c4)
- 新版 [`005b79ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b79e8.md#insn-005b79ec) · [`005b79f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b79e8.md#insn-005b79f0)

~~~diff
- 005b57c0 ["COPY", "register:4048:8", ["const:c70000:8"]]
+ 005b79ec ["COPY", "register:4048:8", ["const:c74000:8"]]
- 005b57c0 bytes c93500f0
+ 005b79ec bytes e93500b0
- 005b57c4 ["COPY", "tmp:0:8", ["const:a70:8"]]
- 005b57c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005b57c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005b57c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005b79f0 ["COPY", "tmp:0:8", ["const:390:8"]]
+ 005b79f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005b79f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005b79f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005b57c4 bytes 29c12991
+ 005b79f0 bytes 29410e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

