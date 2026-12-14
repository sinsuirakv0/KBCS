# v16.0.4 → v16.1.0 · 最優先の変更候補 (45)

[一覧の目次](README.md)

<a id="compare-5684802bd06eebc79014b1db695c3025"></a>

### [`00885534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885534.md) → [`00887d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887d1c.md) FUN_00887d1c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00887d44",
      "incomplete_value": false,
      "site": "00887d48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088555c",
      "incomplete_value": false,
      "site": "00885560",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:e48:8"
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
      "00887d48",
      "DATA",
      [
        "storage",
        "00c81e48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00887d48",
      "DATA",
      [
        "storage",
        "00c857e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00885548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885534.md#insn-00885548) · [`00885558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885534.md#insn-00885558) · [`0088555c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885534.md#insn-0088555c)
- 新版 [`00887d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887d1c.md#insn-00887d30) · [`00887d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887d1c.md#insn-00887d40) · [`00887d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887d1c.md#insn-00887d44)

~~~diff
- 00885548 ["INT_ADD", "register:40f0:8", ["const:885548:8", "const:4:8"]]
- 00885548 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00887d30 ["INT_ADD", "register:40f0:8", ["const:887d30:8", "const:4:8"]]
+ 00887d30 ["CALL", null, ["callee:00c5cae0:8"]]
- 00885548 bytes 1e4f0f94
+ 00887d30 bytes 6c530f94
- 00885558 ["COPY", "register:4048:8", ["const:c81000:8"]]
+ 00887d40 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 00885558 bytes e91f0090
+ 00887d40 bytes e91f00d0
- 0088555c ["COPY", "tmp:0:8", ["const:e48:8"]]
- 0088555c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088555c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088555c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00887d44 ["COPY", "tmp:0:8", ["const:7e8:8"]]
+ 00887d44 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00887d44 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00887d44 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088555c bytes 29213991
+ 00887d44 bytes 29a11f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4231a03e60b34cbf8488fc8cd6a81891"></a>

### [`008855e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008855e4.md) → [`00887dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887dcc.md) FUN_00887dcc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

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
      "definition_site": "00887de8",
      "incomplete_value": false,
      "site": "00887df4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:7e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00885600",
      "incomplete_value": false,
      "site": "0088560c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:e48:8"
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
      "00887df4",
      "DATA",
      [
        "storage",
        "00c81e48",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00887df4",
      "DATA",
      [
        "storage",
        "00c857e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008855fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008855e4.md#insn-008855fc) · [`00885600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008855e4.md#insn-00885600) · [`00885620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008855e4.md#insn-00885620)
- 新版 [`00887de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887dcc.md#insn-00887de4) · [`00887de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887dcc.md#insn-00887de8) · [`00887e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887dcc.md#insn-00887e08)

~~~diff
- 008855fc ["COPY", "register:4048:8", ["const:c81000:8"]]
+ 00887de4 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 008855fc bytes e91f0090
+ 00887de4 bytes e91f00d0
- 00885600 ["COPY", "tmp:0:8", ["const:e48:8"]]
- 00885600 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00885600 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00885600 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00887de8 ["COPY", "tmp:0:8", ["const:7e8:8"]]
+ 00887de8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00887de8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00887de8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00885600 bytes 29213991
+ 00887de8 bytes 29a11f91
- 00885620 ["INT_ADD", "register:40f0:8", ["const:885620:8", "const:4:8"]]
- 00885620 ["CALL", null, ["callee:00c58920:8"]]
+ 00887e08 ["INT_ADD", "register:40f0:8", ["const:887e08:8", "const:4:8"]]
+ 00887e08 ["CALL", null, ["callee:00c58920:8"]]
- 00885620 bytes 743e0f94
+ 00887e08 bytes c6420f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-334373535eac9ce4c56304dbdfd92561"></a>

### [`008857c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008857c4.md) → [`00887fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887fac.md) FUN_00887fac

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00887fc4",
      "incomplete_value": false,
      "site": "00887fd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008857dc",
      "incomplete_value": false,
      "site": "008857e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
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
      "00887fd0",
      "DATA",
      [
        "storage",
        "00c81ec8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00887fd0",
      "DATA",
      [
        "storage",
        "00c85868",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008857d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008857c4.md#insn-008857d8) · [`008857dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008857c4.md#insn-008857dc) · [`0088580c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008857c4.md#insn-0088580c)
- 新版 [`00887fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887fac.md#insn-00887fc0) · [`00887fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887fac.md#insn-00887fc4) · [`00887ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00887/00887fac.md#insn-00887ff4)

~~~diff
- 008857d8 ["COPY", "register:4040:8", ["const:c81000:8"]]
+ 00887fc0 ["COPY", "register:4040:8", ["const:c85000:8"]]
- 008857d8 bytes e81f0090
+ 00887fc0 bytes e81f00d0
- 008857dc ["COPY", "tmp:0:8", ["const:ec8:8"]]
- 008857dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008857dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008857dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00887fc4 ["COPY", "tmp:0:8", ["const:868:8"]]
+ 00887fc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00887fc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00887fc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008857dc bytes 08213b91
+ 00887fc4 bytes 08a12191
- 0088580c ["COPY", "register:0:8", ["register:4040:8"]]
- 0088580c ["INT_ADD", "register:40f0:8", ["const:88580c:8", "const:4:8"]]
- 0088580c ["CALLIND", null, ["register:0:8"]]
+ 00887ff4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00887ff4 ["INT_ADD", "register:40f0:8", ["const:887ff4:8", "const:4:8"]]
+ 00887ff4 ["CALLIND", null, ["register:0:8"]]
- 0088580c bytes 00013fd6
+ 00887ff4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfe3b7fe619c59dd57ac8163e425f9d5"></a>

### [`00885854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885854.md) → [`0088803c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088803c.md) FUN_0088803c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00888054",
      "incomplete_value": false,
      "site": "00888060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088586c",
      "incomplete_value": false,
      "site": "00885878",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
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
      "00888060",
      "DATA",
      [
        "storage",
        "00c81ec8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00888060",
      "DATA",
      [
        "storage",
        "00c85868",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00885868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885854.md#insn-00885868) · [`0088586c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885854.md#insn-0088586c) · [`0088589c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885854.md#insn-0088589c)
- 新版 [`00888050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088803c.md#insn-00888050) · [`00888054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088803c.md#insn-00888054) · [`00888084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088803c.md#insn-00888084)

~~~diff
- 00885868 ["COPY", "register:4040:8", ["const:c81000:8"]]
+ 00888050 ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00885868 bytes e81f0090
+ 00888050 bytes e81f00b0
- 0088586c ["COPY", "tmp:0:8", ["const:ec8:8"]]
- 0088586c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088586c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088586c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00888054 ["COPY", "tmp:0:8", ["const:868:8"]]
+ 00888054 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00888054 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00888054 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088586c bytes 08213b91
+ 00888054 bytes 08a12191
- 0088589c ["COPY", "register:0:8", ["register:4040:8"]]
- 0088589c ["INT_ADD", "register:40f0:8", ["const:88589c:8", "const:4:8"]]
- 0088589c ["CALLIND", null, ["register:0:8"]]
+ 00888084 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888084 ["INT_ADD", "register:40f0:8", ["const:888084:8", "const:4:8"]]
+ 00888084 ["CALLIND", null, ["register:0:8"]]
- 0088589c bytes 00013fd6
+ 00888084 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2627e2fb09b695c2d98a9bfba05ae723"></a>

### [`008858e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008858e0.md) → [`008880c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008880c8.md) FUN_008880c8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "008880f0",
      "incomplete_value": false,
      "site": "008880f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00885908",
      "incomplete_value": false,
      "site": "0088590c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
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
      "008880f4",
      "DATA",
      [
        "storage",
        "00c81ec8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008880f4",
      "DATA",
      [
        "storage",
        "00c85868",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008858f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008858e0.md#insn-008858f4) · [`00885904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008858e0.md#insn-00885904) · [`00885908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/008858e0.md#insn-00885908)
- 新版 [`008880dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008880c8.md#insn-008880dc) · [`008880ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008880c8.md#insn-008880ec) · [`008880f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008880c8.md#insn-008880f0)

~~~diff
- 008858f4 ["INT_ADD", "register:40f0:8", ["const:8858f4:8", "const:4:8"]]
- 008858f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 008880dc ["INT_ADD", "register:40f0:8", ["const:8880dc:8", "const:4:8"]]
+ 008880dc ["CALL", null, ["callee:00c5cae0:8"]]
- 008858f4 bytes 334e0f94
+ 008880dc bytes 81520f94
- 00885904 ["COPY", "register:4048:8", ["const:c81000:8"]]
+ 008880ec ["COPY", "register:4048:8", ["const:c85000:8"]]
- 00885904 bytes e91f0090
+ 008880ec bytes e91f00b0
- 00885908 ["COPY", "tmp:0:8", ["const:ec8:8"]]
- 00885908 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00885908 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00885908 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 008880f0 ["COPY", "tmp:0:8", ["const:868:8"]]
+ 008880f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 008880f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 008880f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00885908 bytes 29213b91
+ 008880f0 bytes 29a12191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c6c1265fa4f07b614acbd3fc3347b7b"></a>

### [`00885990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885990.md) → [`00888178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888178.md) FUN_00888178

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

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
      "definition_site": "00888194",
      "incomplete_value": false,
      "site": "008881a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:868:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008859ac",
      "incomplete_value": false,
      "site": "008859b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:ec8:8"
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
      "008881a0",
      "DATA",
      [
        "storage",
        "00c81ec8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008881a0",
      "DATA",
      [
        "storage",
        "00c85868",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008859a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885990.md#insn-008859a8) · [`008859ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885990.md#insn-008859ac) · [`008859cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885990.md#insn-008859cc)
- 新版 [`00888190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888178.md#insn-00888190) · [`00888194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888178.md#insn-00888194) · [`008881b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888178.md#insn-008881b4)

~~~diff
- 008859a8 ["COPY", "register:4048:8", ["const:c81000:8"]]
+ 00888190 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 008859a8 bytes e91f0090
+ 00888190 bytes e91f00b0
- 008859ac ["COPY", "tmp:0:8", ["const:ec8:8"]]
- 008859ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008859ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008859ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00888194 ["COPY", "tmp:0:8", ["const:868:8"]]
+ 00888194 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00888194 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00888194 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008859ac bytes 29213b91
+ 00888194 bytes 29a12191
- 008859cc ["INT_ADD", "register:40f0:8", ["const:8859cc:8", "const:4:8"]]
- 008859cc ["CALL", null, ["callee:00c58920:8"]]
+ 008881b4 ["INT_ADD", "register:40f0:8", ["const:8881b4:8", "const:4:8"]]
+ 008881b4 ["CALL", null, ["callee:00c58920:8"]]
- 008859cc bytes 893d0f94
+ 008881b4 bytes db410f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07a8d7a7451db6d411a1f789421cab02"></a>

### [`00885ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885ab4.md) → [`0088829c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088829c.md) FUN_0088829c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 75.00% / 新版 69.23%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00885af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885ab4.md#insn-00885af0) · [`00885b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885ab4.md#insn-00885b04) · [`00885b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885ab4.md#insn-00885b18)
- 新版 [`008882d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088829c.md#insn-008882d8) · [`008882ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088829c.md#insn-008882ec) · [`00888300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/0088829c.md#insn-00888300)

~~~diff
- 00885af0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885af0 ["INT_ADD", "register:40f0:8", ["const:885af0:8", "const:4:8"]]
- 00885af0 ["CALLIND", null, ["register:0:8"]]
+ 008882d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008882d8 ["INT_ADD", "register:40f0:8", ["const:8882d8:8", "const:4:8"]]
+ 008882d8 ["CALLIND", null, ["register:0:8"]]
- 00885af0 bytes 00013fd6
+ 008882d8 bytes 00013fd6
- 00885b04 ["INT_ADD", "register:40f0:8", ["const:885b04:8", "const:4:8"]]
- 00885b04 ["CALL", null, ["callee:00c58950:8"]]
+ 008882ec ["INT_ADD", "register:40f0:8", ["const:8882ec:8", "const:4:8"]]
+ 008882ec ["CALL", null, ["callee:00c58950:8"]]
- 00885b04 bytes 473d0f94
+ 008882ec bytes 99410f94
- 00885b18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885b18 ["INT_ADD", "register:40f0:8", ["const:885b18:8", "const:4:8"]]
- 00885b18 ["CALLIND", null, ["register:0:8"]]
+ 00888300 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888300 ["INT_ADD", "register:40f0:8", ["const:888300:8", "const:4:8"]]
+ 00888300 ["CALLIND", null, ["register:0:8"]]
- 00885b18 bytes 00013fd6
+ 00888300 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-995ee0413e62dc4b2a5fd34d34a0da28"></a>

### [`00885b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885b70.md) → [`00888358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888358.md) FUN_00888358

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00888370",
      "incomplete_value": false,
      "site": "0088837c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00885b88",
      "incomplete_value": false,
      "site": "00885b94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:f58:8"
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
      "0088837c",
      "DATA",
      [
        "storage",
        "00c81f58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088837c",
      "DATA",
      [
        "storage",
        "00c858f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00885b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885b70.md#insn-00885b84) · [`00885b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885b70.md#insn-00885b88) · [`00885bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885b70.md#insn-00885bb8)
- 新版 [`0088836c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888358.md#insn-0088836c) · [`00888370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888358.md#insn-00888370) · [`008883a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888358.md#insn-008883a0)

~~~diff
- 00885b84 ["COPY", "register:4040:8", ["const:c81000:8"]]
+ 0088836c ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00885b84 bytes e81f0090
+ 0088836c bytes e81f00b0
- 00885b88 ["COPY", "tmp:0:8", ["const:f58:8"]]
- 00885b88 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00885b88 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00885b88 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00888370 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 00888370 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00888370 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00888370 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00885b88 bytes 08613d91
+ 00888370 bytes 08e12391
- 00885bb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885bb8 ["INT_ADD", "register:40f0:8", ["const:885bb8:8", "const:4:8"]]
- 00885bb8 ["CALLIND", null, ["register:0:8"]]
+ 008883a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008883a0 ["INT_ADD", "register:40f0:8", ["const:8883a0:8", "const:4:8"]]
+ 008883a0 ["CALLIND", null, ["register:0:8"]]
- 00885bb8 bytes 00013fd6
+ 008883a0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acdce1fd3637f6831ba3e917bdd70d3c"></a>

### [`00885c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885c00.md) → [`008883e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008883e8.md) FUN_008883e8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 75.00% / 新版 69.23%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00888400",
      "incomplete_value": false,
      "site": "0088840c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00885c18",
      "incomplete_value": false,
      "site": "00885c24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:f58:8"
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
      "0088840c",
      "DATA",
      [
        "storage",
        "00c81f58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088840c",
      "DATA",
      [
        "storage",
        "00c858f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00885c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885c00.md#insn-00885c14) · [`00885c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885c00.md#insn-00885c18) · [`00885c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885c00.md#insn-00885c48)
- 新版 [`008883fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008883e8.md#insn-008883fc) · [`00888400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008883e8.md#insn-00888400) · [`00888430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/008883e8.md#insn-00888430)

~~~diff
- 00885c14 ["COPY", "register:4040:8", ["const:c81000:8"]]
+ 008883fc ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00885c14 bytes e81f0090
+ 008883fc bytes e81f00b0
- 00885c18 ["COPY", "tmp:0:8", ["const:f58:8"]]
- 00885c18 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00885c18 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00885c18 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00888400 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 00888400 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00888400 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00888400 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00885c18 bytes 08613d91
+ 00888400 bytes 08e12391
- 00885c48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00885c48 ["INT_ADD", "register:40f0:8", ["const:885c48:8", "const:4:8"]]
- 00885c48 ["CALLIND", null, ["register:0:8"]]
+ 00888430 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888430 ["INT_ADD", "register:40f0:8", ["const:888430:8", "const:4:8"]]
+ 00888430 ["CALLIND", null, ["register:0:8"]]
- 00885c48 bytes 00013fd6
+ 00888430 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5c388d3d27a089a68dd9557458d4ebe"></a>

### [`00885c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885c8c.md) → [`00888474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888474.md) FUN_00888474

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 80.00% / 新版 72.73%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088849c",
      "incomplete_value": false,
      "site": "008884a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00885cb4",
      "incomplete_value": false,
      "site": "00885cb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:f58:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00885d0c"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "008884f4"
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
      "008884a0",
      "DATA",
      [
        "storage",
        "00c81f58",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00885d0c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "008884a0",
      "DATA",
      [
        "storage",
        "00c858f8",
        null,
        "undefined *"
      ]
    ],
    [
      "008884f4",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00885d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885c8c.md#insn-00885d0c) · [`00885ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885c8c.md#insn-00885ca0)
- 新版 [`008884f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888474.md#insn-008884f4) · [`00888488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888474.md#insn-00888488)

~~~diff
- 00885d0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00885d0c ["INT_ADD", "register:40f0:8", ["const:885d0c:8", "const:4:8"]]
- 00885d0c ["CALLIND", null, ["register:0:8"]]
- 00885d0c bytes 00013fd6
+ 008884f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008884f4 ["INT_ADD", "register:40f0:8", ["const:8884f4:8", "const:4:8"]]
+ 008884f4 ["CALLIND", null, ["register:0:8"]]
+ 008884f4 bytes 00013fd6
- 00885ca0 ["INT_ADD", "register:40f0:8", ["const:885ca0:8", "const:4:8"]]
- 00885ca0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00888488 ["INT_ADD", "register:40f0:8", ["const:888488:8", "const:4:8"]]
+ 00888488 ["CALL", null, ["callee:00c5cae0:8"]]
- 00885ca0 bytes 484d0f94
+ 00888488 bytes 96510f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2651310c88e5cd50cb188a0417c8d303"></a>

### [`00885d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885d3c.md) → [`00888524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888524.md) FUN_00888524

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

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
      "definition_site": "00888540",
      "incomplete_value": false,
      "site": "0088854c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:8f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00885d58",
      "incomplete_value": false,
      "site": "00885d64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:f58:8"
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
      "0088854c",
      "DATA",
      [
        "storage",
        "00c81f58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088854c",
      "DATA",
      [
        "storage",
        "00c858f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00885d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885d3c.md#insn-00885d54) · [`00885d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885d3c.md#insn-00885d58) · [`00885d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00885/00885d3c.md#insn-00885d78)
- 新版 [`0088853c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888524.md#insn-0088853c) · [`00888540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888524.md#insn-00888540) · [`00888560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888524.md#insn-00888560)

~~~diff
- 00885d54 ["COPY", "register:4048:8", ["const:c81000:8"]]
+ 0088853c ["COPY", "register:4048:8", ["const:c85000:8"]]
- 00885d54 bytes e91f0090
+ 0088853c bytes e91f00b0
- 00885d58 ["COPY", "tmp:0:8", ["const:f58:8"]]
- 00885d58 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00885d58 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00885d58 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00888540 ["COPY", "tmp:0:8", ["const:8f8:8"]]
+ 00888540 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00888540 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00888540 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00885d58 bytes 29613d91
+ 00888540 bytes 29e12391
- 00885d78 ["INT_ADD", "register:40f0:8", ["const:885d78:8", "const:4:8"]]
- 00885d78 ["CALL", null, ["callee:00c58920:8"]]
+ 00888560 ["INT_ADD", "register:40f0:8", ["const:888560:8", "const:4:8"]]
+ 00888560 ["CALL", null, ["callee:00c58920:8"]]
- 00885d78 bytes 9e3c0f94
+ 00888560 bytes f0400f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd35acbbcad2ccb03a56f359f7872cc1"></a>

### [`008862e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008862e0.md) → [`00888ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888ac8.md) FUN_00888ac8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 90.91% / 新版 83.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0088631c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008862e0.md#insn-0088631c) · [`00886330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008862e0.md#insn-00886330) · [`00886350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008862e0.md#insn-00886350)
- 新版 [`00888b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888ac8.md#insn-00888b04) · [`00888b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888ac8.md#insn-00888b18) · [`00888b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888ac8.md#insn-00888b38)

~~~diff
- 0088631c ["COPY", "register:0:8", ["register:4040:8"]]
- 0088631c ["INT_ADD", "register:40f0:8", ["const:88631c:8", "const:4:8"]]
- 0088631c ["CALLIND", null, ["register:0:8"]]
+ 00888b04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888b04 ["INT_ADD", "register:40f0:8", ["const:888b04:8", "const:4:8"]]
+ 00888b04 ["CALLIND", null, ["register:0:8"]]
- 0088631c bytes 00013fd6
+ 00888b04 bytes 00013fd6
- 00886330 ["INT_ADD", "register:40f0:8", ["const:886330:8", "const:4:8"]]
- 00886330 ["CALL", null, ["callee:00c58950:8"]]
+ 00888b18 ["INT_ADD", "register:40f0:8", ["const:888b18:8", "const:4:8"]]
+ 00888b18 ["CALL", null, ["callee:00c58950:8"]]
- 00886330 bytes 3c3b0f94
+ 00888b18 bytes 8e3f0f94
- 00886350 ["COPY", "register:0:8", ["register:4040:8"]]
- 00886350 ["INT_ADD", "register:40f0:8", ["const:886350:8", "const:4:8"]]
- 00886350 ["CALLIND", null, ["register:0:8"]]
+ 00888b38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888b38 ["INT_ADD", "register:40f0:8", ["const:888b38:8", "const:4:8"]]
+ 00888b38 ["CALLIND", null, ["register:0:8"]]
- 00886350 bytes 00013fd6
+ 00888b38 bytes 00013fd6
~~~


<a id="compare-e0b8c966090fcf0bca5282290d92dd21"></a>

### [`008863f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008863f4.md) → [`00888bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888bdc.md) FUN_00888bdc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 94.29% / 新版 94.29%

CFGの説明率　旧版 58.33% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00888bf4",
      "incomplete_value": false,
      "site": "00888c00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088640c",
      "incomplete_value": false,
      "site": "00886418",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:fc8:8"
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
    "new": null,
    "old": {
      "definition_site": "00886448",
      "incomplete_value": true,
      "site": "00886450",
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
            "const:8:8"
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
      "00888c00",
      "DATA",
      [
        "storage",
        "00c81fc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00888c00",
      "DATA",
      [
        "storage",
        "00c85968",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008863f4.md#insn-00886450) · [`00886408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008863f4.md#insn-00886408) · [`0088640c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008863f4.md#insn-0088640c)
- 新版 [`00888c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888bdc.md#insn-00888c38) · [`00888bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888bdc.md#insn-00888bf0) · [`00888bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888bdc.md#insn-00888bf4)

~~~diff
- 00886450 ["INT_ADD", "register:40f0:8", ["const:886450:8", "const:4:8"]]
- 00886450 ["CALL", null, ["callee:00c58950:8"]]
+ 00888c38 ["INT_ADD", "register:40f0:8", ["const:888c38:8", "const:4:8"]]
+ 00888c38 ["CALL", null, ["callee:00c58950:8"]]
- 00886450 bytes f43a0f94
+ 00888c38 bytes 463f0f94
- 00886408 ["COPY", "register:4040:8", ["const:c81000:8"]]
+ 00888bf0 ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00886408 bytes c81f00f0
+ 00888bf0 bytes e81f00b0
- 0088640c ["COPY", "tmp:0:8", ["const:fc8:8"]]
- 0088640c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088640c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088640c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00888bf4 ["COPY", "tmp:0:8", ["const:968:8"]]
+ 00888bf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00888bf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00888bf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088640c bytes 08213f91
+ 00888bf4 bytes 08a12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7f042cdc575571db624cedd2c873066"></a>

### [`00886480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886480.md) → [`00888c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888c68.md) FUN_00888c68

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00888c90",
      "incomplete_value": false,
      "site": "00888c94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:968:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008864a8",
      "incomplete_value": false,
      "site": "008864ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c81000:8"
          ],
          [
            "leaf",
            "const:fc8:8"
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
      "00888c94",
      "DATA",
      [
        "storage",
        "00c81fc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00888c94",
      "DATA",
      [
        "storage",
        "00c85968",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886480.md#insn-00886494) · [`008864a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886480.md#insn-008864a4) · [`008864a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886480.md#insn-008864a8)
- 新版 [`00888c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888c68.md#insn-00888c7c) · [`00888c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888c68.md#insn-00888c8c) · [`00888c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888c68.md#insn-00888c90)

~~~diff
- 00886494 ["INT_ADD", "register:40f0:8", ["const:886494:8", "const:4:8"]]
- 00886494 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00888c7c ["INT_ADD", "register:40f0:8", ["const:888c7c:8", "const:4:8"]]
+ 00888c7c ["CALL", null, ["callee:00c5cae0:8"]]
- 00886494 bytes 4b4b0f94
+ 00888c7c bytes 994f0f94
- 008864a4 ["COPY", "register:4048:8", ["const:c81000:8"]]
+ 00888c8c ["COPY", "register:4048:8", ["const:c85000:8"]]
- 008864a4 bytes c91f00f0
+ 00888c8c bytes e91f00b0
- 008864a8 ["COPY", "tmp:0:8", ["const:fc8:8"]]
- 008864a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 008864a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 008864a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00888c90 ["COPY", "tmp:0:8", ["const:968:8"]]
+ 00888c90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00888c90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00888c90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 008864a8 bytes 29213f91
+ 00888c90 bytes 29a12591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a7993308b4f2d2de0f9eabccfcdf707"></a>

### [`00886530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886530.md) → [`00888d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888d18.md) FUN_00888d18

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 30.00% / 新版 23.08%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886550"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886558"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00888d38"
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
      "unmatched:00886558",
      "DATA",
      [
        "storage",
        "00c81fc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00888d40",
      "DATA",
      [
        "storage",
        "00c85968",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886530.md#insn-00886550) · [`00886558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886530.md#insn-00886558) · [`008865ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886530.md#insn-008865ac)
- 新版 [`00888d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888d18.md#insn-00888d94)

~~~diff
- 00886550 ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:10:8"]]
- 00886550 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00886550 bytes 2004803d
- 00886558 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00886558 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00886558 bytes 290000f9
- 008865ac ["COPY", "register:0:8", ["register:4040:8"]]
- 008865ac ["INT_ADD", "register:40f0:8", ["const:8865ac:8", "const:4:8"]]
- 008865ac ["CALLIND", null, ["register:0:8"]]
+ 00888d94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00888d94 ["INT_ADD", "register:40f0:8", ["const:888d94:8", "const:4:8"]]
+ 00888d94 ["CALLIND", null, ["register:0:8"]]
- 008865ac bytes 00013fd6
+ 00888d94 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1be9f1dd84a6c6b8fc3666a851e23822"></a>

### [`008867ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008867ac.md) → [`00888f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888f94.md) FUN_00888f94

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00888fb0",
      "incomplete_value": false,
      "site": "00888fb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:9f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008867c8",
      "incomplete_value": false,
      "site": "008867d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:58:8"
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
      "00888fb8",
      "DATA",
      [
        "storage",
        "00c82058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00888fb8",
      "DATA",
      [
        "storage",
        "00c859f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008867c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008867ac.md#insn-008867c4) · [`008867c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008867ac.md#insn-008867c8) · [`008867e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008867ac.md#insn-008867e0)
- 新版 [`00888fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888f94.md#insn-00888fac) · [`00888fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888f94.md#insn-00888fb0) · [`00888fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00888/00888f94.md#insn-00888fc8)

~~~diff
- 008867c4 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 00888fac ["COPY", "register:4040:8", ["const:c85000:8"]]
- 008867c4 bytes e81f0090
+ 00888fac bytes e81f00b0
- 008867c8 ["COPY", "tmp:0:8", ["const:58:8"]]
- 008867c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008867c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008867c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00888fb0 ["COPY", "tmp:0:8", ["const:9f8:8"]]
+ 00888fb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00888fb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00888fb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008867c8 bytes 08610191
+ 00888fb0 bytes 08e12791
- 008867e0 ["INT_ADD", "register:40f0:8", ["const:8867e0:8", "const:4:8"]]
- 008867e0 ["CALL", null, ["callee:00c58950:8"]]
+ 00888fc8 ["INT_ADD", "register:40f0:8", ["const:888fc8:8", "const:4:8"]]
+ 00888fc8 ["CALL", null, ["callee:00c58950:8"]]
- 008867e0 bytes 103a0f94
+ 00888fc8 bytes 623e0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f325c95e5345b6843b6ac06bb4affdd6"></a>

### [`00886840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886840.md) → [`00889028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889028.md) FUN_00889028

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.78% / 新版 83.78%

CFGの説明率　旧版 60.00% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886840"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886840"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886844"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00886840",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00886844",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088686c",
      "DATA",
      [
        "storage",
        "00c82058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00889028",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0088902c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00889054",
      "DATA",
      [
        "storage",
        "00c859f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886840.md#insn-00886840) · [`00886844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886840.md#insn-00886844) · [`0088686c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886840.md#insn-0088686c)

~~~diff
- 00886840 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00886840 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00886840 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00886840 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00886840 bytes fd7bbea9
- 00886844 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00886844 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00886844 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00886844 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00886844 bytes f44f01a9
- 0088686c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 0088686c ["COPY", "tmp:1:8", ["register:4008:8"]]
- 0088686c ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 0088686c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0088686c bytes 280401f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e15701765273e7e3387834577a175982"></a>

### [`008868e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008868e8.md) → [`008890d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008890d0.md) FUN_008890d0

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 46.15% / 新版 60.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008868e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008868e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008868ec"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:008868e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:008868ec",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00886908",
      "DATA",
      [
        "storage",
        "00c82058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "008890d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008890d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "008890f0",
      "DATA",
      [
        "storage",
        "00c859f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008868e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008868e8.md#insn-008868e8) · [`008868ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008868e8.md#insn-008868ec) · [`00886908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/008868e8.md#insn-00886908)

~~~diff
- 008868e8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 008868e8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 008868e8 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 008868e8 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 008868e8 bytes fd7bbea9
- 008868ec ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 008868ec ["COPY", "tmp:1:8", ["register:4098:8"]]
- 008868ec ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 008868ec ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 008868ec bytes f44f01a9
- 00886908 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00886908 ["COPY", "tmp:1:8", ["register:4008:8"]]
- 00886908 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 00886908 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00886908 bytes 280401f8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98d8b5a5e2ebc0218819b8d25881613c"></a>

### [`00886978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886978.md) → [`00889160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889160.md) FUN_00889160

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 23.08% / 新版 23.08%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008869c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "008891b0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "008891a0",
      "incomplete_value": true,
      "site": "008891a4",
      "value": [
        "live",
        "register:40a0:8"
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
      "unmatched:008869c8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008891c0"
      ]
    ]
  ],
  "added": [
    [
      "008891b0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008891c0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008869bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886978.md#insn-008869bc) · [`008869c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886978.md#insn-008869c8)
- 新版 [`008891a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889160.md#insn-008891a4) · [`008891b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889160.md#insn-008891b0)

~~~diff
- 008869bc ["INT_ADD", "register:40f0:8", ["const:8869bc:8", "const:4:8"]]
- 008869bc ["CALL", null, ["callee:00c5cad0:8"]]
+ 008891a4 ["INT_ADD", "register:40f0:8", ["const:8891a4:8", "const:4:8"]]
+ 008891a4 ["CALL", null, ["callee:00c5cad0:8"]]
- 008869bc bytes fd490f94
+ 008891a4 bytes 4b4e0f94
- 008869c8 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 008869c8 bytes 80000054
+ 008891b0 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
+ 008891b0 bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8dcdbeacf36c9a56a648764dbf961a0"></a>

### [`00886a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a08.md) → [`008891f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008891f0.md) FUN_008891f0

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00882060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882060.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00884848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884848.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 38.46% / 新版 31.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00886a24"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00886a58"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0088920c"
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
      "unmatched:00886a24",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889238"
      ]
    ],
    [
      "unmatched:00886a58",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889250"
      ]
    ]
  ],
  "added": [
    [
      "0088920c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889238"
      ]
    ],
    [
      "00889240",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889250"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a08.md#insn-00886a24) · [`00886a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a08.md#insn-00886a30) · [`00886a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a08.md#insn-00886a58)
- 新版 [`00889218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008891f0.md#insn-00889218)

~~~diff
- 00886a24 ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00886a24 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00886a24 bytes 740100b4
- 00886a30 ["INT_ADD", "register:40f0:8", ["const:886a30:8", "const:4:8"]]
- 00886a30 ["CALL", null, ["callee:00c58950:8"]]
+ 00889218 ["INT_ADD", "register:40f0:8", ["const:889218:8", "const:4:8"]]
+ 00889218 ["CALL", null, ["callee:00c58950:8"]]
- 00886a30 bytes 7c390f94
+ 00889218 bytes ce3d0f94
- 00886a58 ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
- 00886a58 bytes 80000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-462928d2f45170efcad9443ec1904b63"></a>

### [`00886a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a90.md) → [`00889278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889278.md) FUN_00889278

採用 · 移動量 `+0x27e8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 11件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00768e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00768/00768e68.md) [`007692d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007692d0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00881a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/00881a14.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0076af14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076a/0076af14.md) [`0076b37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b37c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`008841fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/008841fc.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.93% / 新版 86.93%

CFGの説明率　旧版 41.25% / 新版 44.59%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886ab8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886c2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "008892a0"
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
      "unmatched:00886ab8",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00886ad0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008893a0"
      ]
    ],
    [
      "unmatched:00886af4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889344"
      ]
    ]
  ],
  "added": [
    [
      "008892a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "008892b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008893a0"
      ]
    ],
    [
      "008892dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889344"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a90.md#insn-00886ab8) · [`00886ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a90.md#insn-00886ad0) · [`00886af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886a90.md#insn-00886af4)

~~~diff
- 00886ab8 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00886ab8 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00886ab8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00886ab8 bytes a8831ff8
- 00886ad0 ["CBRANCH", null, ["local:b22:8", "register:101:1"]]
- 00886ad0 bytes 40070054
- 00886af4 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00886af4 ["CBRANCH", null, ["local:b15:8", "tmp:0:1"]]
- 00886af4 bytes 41030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71322925e175ede305ebf6fe7d5530ac"></a>

### [`00886dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886dfc.md) → [`008895e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008895e4.md) FUN_008895e4

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 23.08% / 新版 23.08%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886dfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886dfc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886e00"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00886dfc",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00886e00",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00886e38",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "008895e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "008895e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00889620",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886dfc.md#insn-00886dfc) · [`00886e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886dfc.md#insn-00886e00) · [`00886e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886dfc.md#insn-00886e38)

~~~diff
- 00886dfc ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00886dfc ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00886dfc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00886dfc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00886dfc bytes fd7bbea9
- 00886e00 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00886e00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4098:8"]]
- 00886e00 bytes f30b00f9
- 00886e38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00886e38 ["INT_ADD", "register:40f0:8", ["const:886e38:8", "const:4:8"]]
- 00886e38 ["CALLIND", null, ["register:0:8"]]
- 00886e38 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c5872be4e0649f7db28b7cf1c0a1927"></a>

### [`00886e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886e80.md) → [`00889668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889668.md) FUN_00889668

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 72.73% / 新版 61.54%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00889680",
      "incomplete_value": false,
      "site": "0088968c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:a68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00886e98",
      "incomplete_value": false,
      "site": "00886ea4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:c8:8"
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
    "new": null,
    "old": {
      "definition_site": "00886ed4",
      "incomplete_value": true,
      "site": "00886edc",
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
      "0088968c",
      "DATA",
      [
        "storage",
        "00c820c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088968c",
      "DATA",
      [
        "storage",
        "00c85a68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886e80.md#insn-00886edc) · [`00886e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886e80.md#insn-00886e94) · [`00886e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886e80.md#insn-00886e98)
- 新版 [`008896c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889668.md#insn-008896c4) · [`0088967c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889668.md#insn-0088967c) · [`00889680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889668.md#insn-00889680)

~~~diff
- 00886edc ["INT_ADD", "register:40f0:8", ["const:886edc:8", "const:4:8"]]
- 00886edc ["CALL", null, ["callee:00c58950:8"]]
+ 008896c4 ["INT_ADD", "register:40f0:8", ["const:8896c4:8", "const:4:8"]]
+ 008896c4 ["CALL", null, ["callee:00c58950:8"]]
- 00886edc bytes 51380f94
+ 008896c4 bytes a33c0f94
- 00886e94 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088967c ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00886e94 bytes e81f0090
+ 0088967c bytes e81f0090
- 00886e98 ["COPY", "tmp:0:8", ["const:c8:8"]]
- 00886e98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00886e98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00886e98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00889680 ["COPY", "tmp:0:8", ["const:a68:8"]]
+ 00889680 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00889680 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00889680 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00886e98 bytes 08210391
+ 00889680 bytes 08a12991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b03741c0976450460fbe4f9f9ec85cda"></a>

### [`00886f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886f10.md) → [`008896f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008896f8.md) FUN_008896f8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 69.23% / 新版 75.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00889710",
      "incomplete_value": false,
      "site": "0088971c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:a68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00886f28",
      "incomplete_value": false,
      "site": "00886f34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:c8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "00886f58"
    }
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": {
      "site": "00889740"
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
      "0088971c",
      "DATA",
      [
        "storage",
        "00c820c8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00886f58",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "0088971c",
      "DATA",
      [
        "storage",
        "00c85a68",
        null,
        "undefined *"
      ]
    ],
    [
      "00889740",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886f10.md#insn-00886f58) · [`00886f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886f10.md#insn-00886f24)
- 新版 [`00889740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008896f8.md#insn-00889740) · [`0088970c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008896f8.md#insn-0088970c)

~~~diff
- 00886f58 ["COPY", "register:0:8", ["register:4040:8"]]
- 00886f58 ["INT_ADD", "register:40f0:8", ["const:886f58:8", "const:4:8"]]
- 00886f58 ["CALLIND", null, ["register:0:8"]]
- 00886f58 bytes 00013fd6
+ 00889740 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00889740 ["INT_ADD", "register:40f0:8", ["const:889740:8", "const:4:8"]]
+ 00889740 ["CALLIND", null, ["register:0:8"]]
+ 00889740 bytes 00013fd6
- 00886f24 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088970c ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00886f24 bytes e81f0090
+ 0088970c bytes e81f0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80c68aef5874903fb93df7e3ae3231ba"></a>

### [`00886f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886f9c.md) → [`00889784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889784.md) FUN_00889784

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 83.78% / 新版 83.78%

CFGの説明率　旧版 35.71% / 新版 41.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886fc8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886fcc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00886fd0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00886fc8",
      "DATA",
      [
        "storage",
        "00c820c8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00886fd4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008897cc"
      ]
    ],
    [
      "unmatched:00886fe8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008897ec"
      ]
    ]
  ],
  "added": [
    [
      "008897b0",
      "DATA",
      [
        "storage",
        "00c85a68",
        null,
        "undefined *"
      ]
    ],
    [
      "008897bc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008897cc"
      ]
    ],
    [
      "008897d0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "008897ec"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00886fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886f9c.md#insn-00886fc8) · [`00886fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886f9c.md#insn-00886fcc) · [`00886fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00886/00886f9c.md#insn-00886fd0)

~~~diff
- 00886fc8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 00886fc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00886fc8 bytes 090000f9
- 00886fcc ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:10:8"]]
- 00886fcc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00886fcc bytes 0004803d
- 00886fd0 ["INT_ADD", "tmp:0:8", ["register:4000:8", "const:20:8"]]
- 00886fd0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00886fd0 bytes 081000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e01f01538b24bd7749d2ac70ce3f056"></a>

### [`0088704c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088704c.md) → [`00889834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889834.md) FUN_00889834

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 82.86% / 新版 82.86%

CFGの説明率　旧版 33.33% / 新版 36.36%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088706c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00887074"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00889854"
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
      "unmatched:00887074",
      "DATA",
      [
        "storage",
        "00c820c8",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088709c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088989c"
      ]
    ]
  ],
  "added": [
    [
      "0088985c",
      "DATA",
      [
        "storage",
        "00c85a68",
        null,
        "undefined *"
      ]
    ],
    [
      "00889884",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088989c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088706c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088704c.md#insn-0088706c) · [`00887074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088704c.md#insn-00887074) · [`00887088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088704c.md#insn-00887088)
- 新版 [`00889870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889834.md#insn-00889870)

~~~diff
- 0088706c ["INT_ADD", "tmp:0:8", ["register:4008:8", "const:10:8"]]
- 0088706c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0088706c bytes 2004803d
- 00887074 ["COPY", "tmp:0:8", ["register:4008:8"]]
- 00887074 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 00887074 bytes 290000f9
- 00887088 ["INT_ADD", "register:40f0:8", ["const:887088:8", "const:4:8"]]
- 00887088 ["CALL", null, ["callee:00c58920:8"]]
+ 00889870 ["INT_ADD", "register:40f0:8", ["const:889870:8", "const:4:8"]]
+ 00889870 ["CALL", null, ["callee:00c58920:8"]]
- 00887088 bytes da370f94
+ 00889870 bytes 2c3c0f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5674db3431b26a85ca26e83fc980e0b8"></a>

### [`008871f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008871f0.md) → [`008899d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/008899d8.md) FUN_008899d8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`00882060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00882/00882060.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00884848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00884/00884848.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00887200",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00884848"
      ]
    ]
  ],
  "added": [
    [
      "008899e8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00884848"
      ]
    ]
  ]
}
~~~


<a id="compare-f5f1828ffb99976bc03d4280ab92c1f4"></a>

### [`00887308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887308.md) → [`00889af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889af0.md) FUN_00889af0

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.72% / 新版 83.72%

CFGの説明率　旧版 53.85% / 新版 63.64%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00889b24",
      "incomplete_value": false,
      "site": "00889b24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:af8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088733c",
      "incomplete_value": false,
      "site": "0088733c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:158:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00887394"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00889b7c"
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
      "00889b24",
      "DATA",
      [
        "storage",
        "00c82158",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:00887374",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889b74"
      ]
    ],
    [
      "unmatched:0088739c",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ],
  "added": [
    [
      "00889b24",
      "DATA",
      [
        "storage",
        "00c85af8",
        null,
        "undefined *"
      ]
    ],
    [
      "00889b5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889b74"
      ]
    ],
    [
      "00889b84",
      "COMPUTED_CALL",
      [
        "unresolved_target",
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00887374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887308.md#insn-00887374) · [`00887394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887308.md#insn-00887394) · [`0088739c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887308.md#insn-0088739c)

~~~diff
- 00887374 ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
- 00887374 bytes c0000054
- 00887394 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:50:8"]]
- 00887394 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
- 00887394 bytes 612a00f9
- 0088739c ["COPY", "register:0:8", ["register:4040:8"]]
- 0088739c ["INT_ADD", "register:40f0:8", ["const:88739c:8", "const:4:8"]]
- 0088739c ["CALLIND", null, ["register:0:8"]]
- 0088739c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9621d8473b41a129d61062eb755f7fa4"></a>

### [`008873e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008873e0.md) → [`00889bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889bc8.md) FUN_00889bc8

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 86.05% / 新版 86.05%

CFGの説明率　旧版 50.00% / 新版 58.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00889be4",
      "incomplete_value": false,
      "site": "00889be4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:af8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008873fc",
      "incomplete_value": false,
      "site": "008873fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:158:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00887468"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00889c50"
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
      "00889be4",
      "DATA",
      [
        "storage",
        "00c82158",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088744c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889c4c"
      ]
    ]
  ],
  "added": [
    [
      "00889be4",
      "DATA",
      [
        "storage",
        "00c85af8",
        null,
        "undefined *"
      ]
    ],
    [
      "00889c34",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00889c4c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088744c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008873e0.md#insn-0088744c) · [`00887468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008873e0.md#insn-00887468) · [`00887478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008873e0.md#insn-00887478)
- 新版 [`00889c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889bc8.md#insn-00889c60)

~~~diff
- 0088744c ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
- 0088744c bytes c0000054
- 00887468 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:50:8"]]
- 00887468 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4008:8"]]
- 00887468 bytes 612a00f9
- 00887478 ["COPY", "register:0:8", ["register:4040:8"]]
- 00887478 ["INT_ADD", "register:40f0:8", ["const:887478:8", "const:4:8"]]
- 00887478 ["CALLIND", null, ["register:0:8"]]
+ 00889c60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00889c60 ["INT_ADD", "register:40f0:8", ["const:889c60:8", "const:4:8"]]
+ 00889c60 ["CALLIND", null, ["register:0:8"]]
- 00887478 bytes 00013fd6
+ 00889c60 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab0cec50c0fb87c96346ef80f45f2aa9"></a>

### [`0088756c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088756c.md) → [`00889d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889d54.md) FUN_00889d54

採用 · 移動量 `+0x27e8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 9件 [`0044fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md) [`00455b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00455/00455b4c.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00765320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765320.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00451e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md) [`00457d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00457/00457d7c.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`007673cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00767/007673cc.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 95.87% / 新版 95.87%

CFGの説明率　旧版 65.31% / 新版 71.11%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00887650"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00889e38"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00889d94",
      "value": [
        "leaf",
        "ram:7673cc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "008875ac",
      "value": [
        "leaf",
        "ram:765320:8"
      ]
    },
    "ordinal": 2,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00889d94",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00765320"
      ]
    ],
    [
      "unmatched:00887650",
      "DATA",
      [
        "storage",
        "00c821c8",
        null,
        "undefined *"
      ]
    ],
    [
      "00889eb4",
      "READ",
      [
        "storage",
        "00c821f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00889d94",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007673cc"
      ]
    ],
    [
      "00889e38",
      "DATA",
      [
        "storage",
        "00c85b68",
        null,
        "undefined *"
      ]
    ],
    [
      "00889eb4",
      "READ",
      [
        "storage",
        "00c85b90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008875ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088756c.md#insn-008875ac) · [`00887650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088756c.md#insn-00887650) · [`008876a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/0088756c.md#insn-008876a4)
- 新版 [`00889d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889d54.md#insn-00889d94) · [`00889e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00889/00889d54.md#insn-00889e8c)

~~~diff
- 008875ac ["INT_ADD", "register:40f0:8", ["const:8875ac:8", "const:4:8"]]
- 008875ac ["CALL", null, ["ram:765320:8"]]
+ 00889d94 ["INT_ADD", "register:40f0:8", ["const:889d94:8", "const:4:8"]]
+ 00889d94 ["CALL", null, ["ram:7673cc:8"]]
- 008875ac bytes 5d77fb97
+ 00889d94 bytes 8e75fb97
- 00887650 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00887650 ["COPY", "tmp:1:8", ["register:4008:8"]]
- 00887650 ["INT_ADD", "register:4008:8", ["register:4008:8", "const:10:8"]]
- 00887650 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00887650 bytes 280401f8
- 008876a4 ["INT_ADD", "register:40f0:8", ["const:8876a4:8", "const:4:8"]]
- 008876a4 ["CALL", null, ["callee:00457d7c:8"]]
+ 00889e8c ["INT_ADD", "register:40f0:8", ["const:889e8c:8", "const:4:8"]]
+ 00889e8c ["CALL", null, ["callee:00457d7c:8"]]
- 008876a4 bytes 2a39ef97
+ 00889e8c bytes bc37ef97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa8012b4333d1aae4e7c087131819b82"></a>

### [`00887884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887884.md) → [`0088a06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a06c.md) FUN_0088a06c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0088a084",
      "incomplete_value": false,
      "site": "0088a090",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088789c",
      "incomplete_value": false,
      "site": "008878a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:1c8:8"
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
      "0088a090",
      "DATA",
      [
        "storage",
        "00c821c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a090",
      "DATA",
      [
        "storage",
        "00c85b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00887898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887884.md#insn-00887898) · [`0088789c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887884.md#insn-0088789c) · [`008878cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887884.md#insn-008878cc)
- 新版 [`0088a080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a06c.md#insn-0088a080) · [`0088a084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a06c.md#insn-0088a084) · [`0088a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a06c.md#insn-0088a0b4)

~~~diff
- 00887898 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088a080 ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00887898 bytes c81f00f0
+ 0088a080 bytes c81f00f0
- 0088789c ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 0088789c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088789c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088789c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088a084 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 0088a084 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a084 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a084 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088789c bytes 08210791
+ 0088a084 bytes 08a12d91
- 008878cc ["COPY", "register:0:8", ["register:4040:8"]]
- 008878cc ["INT_ADD", "register:40f0:8", ["const:8878cc:8", "const:4:8"]]
- 008878cc ["CALLIND", null, ["register:0:8"]]
+ 0088a0b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088a0b4 ["INT_ADD", "register:40f0:8", ["const:88a0b4:8", "const:4:8"]]
+ 0088a0b4 ["CALLIND", null, ["register:0:8"]]
- 008878cc bytes 00013fd6
+ 0088a0b4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be93b3df320f543e4d92dd528ebae4df"></a>

### [`008878e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008878e0.md) → [`0088a0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a0c8.md) FUN_0088a0c8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0088a0f4",
      "incomplete_value": false,
      "site": "0088a0f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088790c",
      "incomplete_value": false,
      "site": "0088790c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:1c8:8"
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
      "0088a0f4",
      "DATA",
      [
        "storage",
        "00c821c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a0f4",
      "DATA",
      [
        "storage",
        "00c85b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008878f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008878e0.md#insn-008878f4) · [`00887900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008878e0.md#insn-00887900) · [`00887904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/008878e0.md#insn-00887904)
- 新版 [`0088a0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a0c8.md#insn-0088a0dc) · [`0088a0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a0c8.md#insn-0088a0e8) · [`0088a0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a0c8.md#insn-0088a0ec)

~~~diff
- 008878f4 ["INT_ADD", "register:40f0:8", ["const:8878f4:8", "const:4:8"]]
- 008878f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088a0dc ["INT_ADD", "register:40f0:8", ["const:88a0dc:8", "const:4:8"]]
+ 0088a0dc ["CALL", null, ["callee:00c5cae0:8"]]
- 008878f4 bytes 33460f94
+ 0088a0dc bytes 814a0f94
- 00887900 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088a0e8 ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00887900 bytes c81f00f0
+ 0088a0e8 bytes c81f00f0
- 00887904 ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 00887904 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00887904 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00887904 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088a0ec ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 0088a0ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a0ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a0ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00887904 bytes 08210791
+ 0088a0ec bytes 08a12d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96437e4fdd11a246f5dbe6b86422e5d6"></a>

### [`00887968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887968.md) → [`0088a150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a150.md) FUN_0088a150

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0088a16c",
      "incomplete_value": false,
      "site": "0088a16c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00887984",
      "incomplete_value": false,
      "site": "00887984",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:1c8:8"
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
      "0088a16c",
      "DATA",
      [
        "storage",
        "00c821c8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a16c",
      "DATA",
      [
        "storage",
        "00c85b68",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887968.md#insn-0088797c) · [`00887980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887968.md#insn-00887980) · [`008879a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887968.md#insn-008879a4)
- 新版 [`0088a164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a150.md#insn-0088a164) · [`0088a168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a150.md#insn-0088a168) · [`0088a18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a150.md#insn-0088a18c)

~~~diff
- 0088797c ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088a164 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 0088797c bytes c91f00f0
+ 0088a164 bytes c91f00f0
- 00887980 ["COPY", "tmp:0:8", ["const:1c8:8"]]
- 00887980 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00887980 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00887980 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088a168 ["COPY", "tmp:0:8", ["const:b68:8"]]
+ 0088a168 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a168 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a168 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00887980 bytes 29210791
+ 0088a168 bytes 29a12d91
- 008879a4 ["COPY", "register:0:8", ["register:4048:8"]]
- 008879a4 ["INT_ADD", "register:40f0:8", ["const:8879a4:8", "const:4:8"]]
- 008879a4 ["CALLIND", null, ["register:0:8"]]
+ 0088a18c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0088a18c ["INT_ADD", "register:40f0:8", ["const:88a18c:8", "const:4:8"]]
+ 0088a18c ["CALLIND", null, ["register:0:8"]]
- 008879a4 bytes 20013fd6
+ 0088a18c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-059caf5c8286c5f27c42f80b8ceb1302"></a>

### [`00887c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c24.md) → [`0088a40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a40c.md) FUN_0088a40c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0088a420",
      "incomplete_value": false,
      "site": "0088a424",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00887c38",
      "incomplete_value": false,
      "site": "00887c3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:268:8"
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
      "0088a424",
      "DATA",
      [
        "storage",
        "00c82268",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a424",
      "DATA",
      [
        "storage",
        "00c85c08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00887c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c24.md#insn-00887c34) · [`00887c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c24.md#insn-00887c38) · [`00887c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c24.md#insn-00887c4c)
- 新版 [`0088a41c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a40c.md#insn-0088a41c) · [`0088a420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a40c.md#insn-0088a420) · [`0088a434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a40c.md#insn-0088a434)

~~~diff
- 00887c34 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088a41c ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00887c34 bytes c81f00f0
+ 0088a41c bytes c81f00f0
- 00887c38 ["COPY", "tmp:0:8", ["const:268:8"]]
- 00887c38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00887c38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00887c38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088a420 ["COPY", "tmp:0:8", ["const:c08:8"]]
+ 0088a420 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a420 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a420 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00887c38 bytes 08a10991
+ 0088a420 bytes 08213091
- 00887c4c ["INT_ADD", "register:40f0:8", ["const:887c4c:8", "const:4:8"]]
- 00887c4c ["CALL", null, ["callee:00c58950:8"]]
+ 0088a434 ["INT_ADD", "register:40f0:8", ["const:88a434:8", "const:4:8"]]
+ 0088a434 ["CALL", null, ["callee:00c58950:8"]]
- 00887c4c bytes f5340f94
+ 0088a434 bytes 47390f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4afac51ffdeeed833afd906815ca30d5"></a>

### [`00887c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c80.md) → [`0088a468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a468.md) FUN_0088a468

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0088a480",
      "incomplete_value": false,
      "site": "0088a484",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00887c98",
      "incomplete_value": false,
      "site": "00887c9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:268:8"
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
      "0088a484",
      "DATA",
      [
        "storage",
        "00c82268",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a484",
      "DATA",
      [
        "storage",
        "00c85c08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00887c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c80.md#insn-00887c94) · [`00887c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c80.md#insn-00887c98) · [`00887cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887c80.md#insn-00887cac)
- 新版 [`0088a47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a468.md#insn-0088a47c) · [`0088a480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a468.md#insn-0088a480) · [`0088a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a468.md#insn-0088a494)

~~~diff
- 00887c94 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088a47c ["COPY", "register:4040:8", ["const:c85000:8"]]
- 00887c94 bytes c81f00f0
+ 0088a47c bytes c81f00f0
- 00887c98 ["COPY", "tmp:0:8", ["const:268:8"]]
- 00887c98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00887c98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00887c98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088a480 ["COPY", "tmp:0:8", ["const:c08:8"]]
+ 0088a480 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a480 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088a480 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00887c98 bytes 08a10991
+ 0088a480 bytes 08213091
- 00887cac ["INT_ADD", "register:40f0:8", ["const:887cac:8", "const:4:8"]]
- 00887cac ["CALL", null, ["callee:00c58950:8"]]
+ 0088a494 ["INT_ADD", "register:40f0:8", ["const:88a494:8", "const:4:8"]]
+ 0088a494 ["CALL", null, ["callee:00c58950:8"]]
- 00887cac bytes dd340f94
+ 0088a494 bytes 2f390f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa1b6412c8ac9135ffdb1514b460ca33"></a>

### [`00887cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887cdc.md) → [`0088a4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a4c4.md) FUN_0088a4c4

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "0088a4e8",
      "incomplete_value": false,
      "site": "0088a4ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00887d00",
      "incomplete_value": false,
      "site": "00887d04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:268:8"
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
      "0088a4ec",
      "DATA",
      [
        "storage",
        "00c82268",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a4ec",
      "DATA",
      [
        "storage",
        "00c85c08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00887cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887cdc.md#insn-00887cf0) · [`00887cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887cdc.md#insn-00887cfc) · [`00887d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887cdc.md#insn-00887d00)
- 新版 [`0088a4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a4c4.md#insn-0088a4d8) · [`0088a4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a4c4.md#insn-0088a4e4) · [`0088a4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a4c4.md#insn-0088a4e8)

~~~diff
- 00887cf0 ["INT_ADD", "register:40f0:8", ["const:887cf0:8", "const:4:8"]]
- 00887cf0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088a4d8 ["INT_ADD", "register:40f0:8", ["const:88a4d8:8", "const:4:8"]]
+ 0088a4d8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00887cf0 bytes 34450f94
+ 0088a4d8 bytes 82490f94
- 00887cfc ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088a4e4 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 00887cfc bytes c91f00f0
+ 0088a4e4 bytes c91f00f0
- 00887d00 ["COPY", "tmp:0:8", ["const:268:8"]]
- 00887d00 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00887d00 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00887d00 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088a4e8 ["COPY", "tmp:0:8", ["const:c08:8"]]
+ 0088a4e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a4e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a4e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00887d00 bytes 29a10991
+ 0088a4e8 bytes 29213091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef5fcc2a252bd521903e7c945bd25c82"></a>

### [`00887d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887d34.md) → [`0088a51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a51c.md) FUN_0088a51c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088a524",
      "incomplete_value": false,
      "site": "0088a528",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00887d3c",
      "incomplete_value": false,
      "site": "00887d40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:268:8"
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
      "0088a528",
      "DATA",
      [
        "storage",
        "00c82268",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a528",
      "DATA",
      [
        "storage",
        "00c85c08",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00887d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887d34.md#insn-00887d38) · [`00887d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887d34.md#insn-00887d3c) · [`00887d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887d34.md#insn-00887d64)
- 新版 [`0088a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a51c.md#insn-0088a520) · [`0088a524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a51c.md#insn-0088a524) · [`0088a54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a51c.md#insn-0088a54c)

~~~diff
- 00887d38 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088a520 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 00887d38 bytes c91f00f0
+ 0088a520 bytes c91f00f0
- 00887d3c ["COPY", "tmp:0:8", ["const:268:8"]]
- 00887d3c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00887d3c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00887d3c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088a524 ["COPY", "tmp:0:8", ["const:c08:8"]]
+ 0088a524 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a524 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a524 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00887d3c bytes 29a10991
+ 0088a524 bytes 29213091
- 00887d64 ["INT_ADD", "register:40f0:8", ["const:887d64:8", "const:4:8"]]
- 00887d64 ["CALL", null, ["callee:00c58920:8"]]
+ 0088a54c ["INT_ADD", "register:40f0:8", ["const:88a54c:8", "const:4:8"]]
+ 0088a54c ["CALL", null, ["callee:00c58920:8"]]
- 00887d64 bytes a3340f94
+ 0088a54c bytes f5380f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e900bace3049c091724c2673ab5eb297"></a>

### [`00887e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887e10.md) → [`0088a5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5f8.md) FUN_0088a5f8

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044f/0044fc50.md) [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) [`00464b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00464/00464b0c.md) [`0088827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088827c.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00451e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00451/00451e80.md) [`00458da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00458/00458da8.md) [`00466d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00466/00466d3c.md) [`0088aa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088aa64.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.63% / 新版 98.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088a788",
      "incomplete_value": false,
      "site": "0088a788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00887fa0",
      "incomplete_value": false,
      "site": "00887fa0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:2d8:8"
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
      "0088a788",
      "DATA",
      [
        "storage",
        "00c822d8",
        null,
        "undefined *"
      ]
    ],
    [
      "0088a7dc",
      "READ",
      [
        "storage",
        "00c82300",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a788",
      "DATA",
      [
        "storage",
        "00c85c78",
        null,
        "undefined *"
      ]
    ],
    [
      "0088a7dc",
      "READ",
      [
        "storage",
        "00c85ca0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00887f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887e10.md#insn-00887f34) · [`00887f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887e10.md#insn-00887f44) · [`00887f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00887/00887e10.md#insn-00887f48)
- 新版 [`0088a71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5f8.md#insn-0088a71c) · [`0088a72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5f8.md#insn-0088a72c) · [`0088a730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a5f8.md#insn-0088a730)

~~~diff
- 00887f34 ["COPY", "register:0:8", ["register:4040:8"]]
- 00887f34 ["INT_ADD", "register:40f0:8", ["const:887f34:8", "const:4:8"]]
- 00887f34 ["CALLIND", null, ["register:0:8"]]
+ 0088a71c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088a71c ["INT_ADD", "register:40f0:8", ["const:88a71c:8", "const:4:8"]]
+ 0088a71c ["CALLIND", null, ["register:0:8"]]
- 00887f34 bytes 00013fd6
+ 0088a71c bytes 00013fd6
- 00887f44 ["INT_ADD", "register:40f0:8", ["const:887f44:8", "const:4:8"]]
- 00887f44 ["CALL", null, ["callee:0043e0c0:8"]]
+ 0088a72c ["INT_ADD", "register:40f0:8", ["const:88a72c:8", "const:4:8"]]
+ 0088a72c ["CALL", null, ["callee:0043e0c0:8"]]
- 00887f44 bytes d3cfee97
+ 0088a72c bytes 65ceee97
- 00887f48 ["INT_ADD", "register:40f0:8", ["const:887f48:8", "const:4:8"]]
- 00887f48 ["CALL", null, ["callee:00451e80:8"]]
+ 0088a730 ["INT_ADD", "register:40f0:8", ["const:88a730:8", "const:4:8"]]
+ 0088a730 ["CALL", null, ["callee:00451e80:8"]]
- 00887f48 bytes 421fef97
+ 0088a730 bytes d41def97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a3203527788af5e6b478db4a0b9fede"></a>

### [`0088814c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088814c.md) → [`0088a934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a934.md) FUN_0088a934

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088a93c",
      "incomplete_value": false,
      "site": "0088a940",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00888154",
      "incomplete_value": false,
      "site": "00888158",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:2d8:8"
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
      "0088a940",
      "DATA",
      [
        "storage",
        "00c822d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a940",
      "DATA",
      [
        "storage",
        "00c85c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00888150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088814c.md#insn-00888150) · [`00888154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088814c.md#insn-00888154)
- 新版 [`0088a938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a934.md#insn-0088a938) · [`0088a93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a934.md#insn-0088a93c)

~~~diff
- 00888150 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088a938 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 00888150 bytes c91f00d0
+ 0088a938 bytes c91f00f0
- 00888154 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 00888154 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00888154 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00888154 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088a93c ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 0088a93c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a93c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a93c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00888154 bytes 29610b91
+ 0088a93c bytes 29e13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c2f2617bddade22156e2539baabf19e"></a>

### [`0088816c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088816c.md) → [`0088a954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a954.md) FUN_0088a954

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088a95c",
      "incomplete_value": false,
      "site": "0088a960",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00888174",
      "incomplete_value": false,
      "site": "00888178",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:2d8:8"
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
      "0088a960",
      "DATA",
      [
        "storage",
        "00c822d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a960",
      "DATA",
      [
        "storage",
        "00c85c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00888170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088816c.md#insn-00888170) · [`00888174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088816c.md#insn-00888174) · [`00888198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/0088816c.md#insn-00888198)
- 新版 [`0088a958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a954.md#insn-0088a958) · [`0088a95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a954.md#insn-0088a95c) · [`0088a980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a954.md#insn-0088a980)

~~~diff
- 00888170 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088a958 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 00888170 bytes c91f00d0
+ 0088a958 bytes c91f00f0
- 00888174 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 00888174 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00888174 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00888174 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088a95c ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 0088a95c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a95c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088a95c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00888174 bytes 29610b91
+ 0088a95c bytes 29e13191
- 00888198 ["INT_ADD", "register:40f0:8", ["const:888198:8", "const:4:8"]]
- 00888198 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0088a980 ["INT_ADD", "register:40f0:8", ["const:88a980:8", "const:4:8"]]
+ 0088a980 ["CALL", null, ["callee:00c5cb00:8"]]
- 00888198 bytes 12440f94
+ 0088a980 bytes 60480f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe4f3156af432708c0575b08307f4ffd"></a>

### [`008881ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008881ac.md) → [`0088a994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a994.md) FUN_0088a994

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088a9c4",
      "incomplete_value": false,
      "site": "0088a9c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008881dc",
      "incomplete_value": false,
      "site": "008881dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:2d8:8"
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
      "0088a9c4",
      "DATA",
      [
        "storage",
        "00c822d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088a9c4",
      "DATA",
      [
        "storage",
        "00c85c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008881c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008881ac.md#insn-008881c0) · [`008881cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008881ac.md#insn-008881cc) · [`008881d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008881ac.md#insn-008881d0)
- 新版 [`0088a9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a994.md#insn-0088a9a8) · [`0088a9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a994.md#insn-0088a9b4) · [`0088a9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088a994.md#insn-0088a9b8)

~~~diff
- 008881c0 ["INT_ADD", "register:40f0:8", ["const:8881c0:8", "const:4:8"]]
- 008881c0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088a9a8 ["INT_ADD", "register:40f0:8", ["const:88a9a8:8", "const:4:8"]]
+ 0088a9a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 008881c0 bytes 00440f94
+ 0088a9a8 bytes 4e480f94
- 008881cc ["COPY", "register:4058:8", ["const:c82000:8"]]
+ 0088a9b4 ["COPY", "register:4058:8", ["const:c85000:8"]]
- 008881cc bytes cb1f00d0
+ 0088a9b4 bytes cb1f00f0
- 008881d0 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 008881d0 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
- 008881d0 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
- 008881d0 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
+ 0088a9b8 ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 0088a9b8 ["INT_CARRY", "register:105:1", ["register:4058:8", "tmp:0:8"]]
+ 0088a9b8 ["INT_SCARRY", "register:106:1", ["register:4058:8", "tmp:0:8"]]
+ 0088a9b8 ["INT_ADD", "tmp:1:8", ["register:4058:8", "tmp:0:8"]]
- 008881d0 bytes 6b610b91
+ 0088a9b8 bytes 6be13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-83d1fce6dd72b7b38f8d48ebeee785df"></a>

### [`00888228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888228.md) → [`0088aa10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088aa10.md) FUN_0088aa10

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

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
      "definition_site": "0088aa1c",
      "incomplete_value": false,
      "site": "0088aa1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:c78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00888234",
      "incomplete_value": false,
      "site": "00888234",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:2d8:8"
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
      "0088aa1c",
      "DATA",
      [
        "storage",
        "00c822d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088aa1c",
      "DATA",
      [
        "storage",
        "00c85c78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088822c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888228.md#insn-0088822c) · [`00888230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888228.md#insn-00888230)
- 新版 [`0088aa14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088aa10.md#insn-0088aa14) · [`0088aa18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088aa10.md#insn-0088aa18)

~~~diff
- 0088822c ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088aa14 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 0088822c bytes c91f00d0
+ 0088aa14 bytes c91f00f0
- 00888230 ["COPY", "tmp:0:8", ["const:2d8:8"]]
- 00888230 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00888230 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00888230 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088aa18 ["COPY", "tmp:0:8", ["const:c78:8"]]
+ 0088aa18 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088aa18 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088aa18 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00888230 bytes 29610b91
+ 0088aa18 bytes 29e13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88553f64c00c6ecb39f99bf1a55db044"></a>

### [`00888454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888454.md) → [`0088ac3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088ac3c.md) _INIT_164

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 82.49% / 新版 82.49%

CFGの説明率　旧版 43.33% / 新版 37.14%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `store_destination` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0088ac78",
      "incomplete_value": true,
      "site": "0088ac94",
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
      "definition_site": "00888490",
      "incomplete_value": true,
      "site": "008884ac",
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
      "definition_site": "0088ac9c",
      "incomplete_value": true,
      "site": "0088acb8",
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
      "definition_site": "008884b4",
      "incomplete_value": true,
      "site": "008884d0",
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
      "definition_site": "0088acbc",
      "incomplete_value": true,
      "site": "0088acd8",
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
      "definition_site": "008884d4",
      "incomplete_value": true,
      "site": "008884f0",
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
      "0088ac78",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0088ac9c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0088acbc",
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
      "0088ac78",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0088ac9c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0088acbc",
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

- 旧版 [`008885b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888454.md#insn-008885b4) · [`00888688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888454.md#insn-00888688) · [`008886d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888454.md#insn-008886d4)
- 新版 [`0088ad9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088ac3c.md#insn-0088ad9c) · [`0088ae70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088ac3c.md#insn-0088ae70) · [`0088aebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088ac3c.md#insn-0088aebc)

~~~diff
- 008885b4 ["INT_ADD", "register:40f0:8", ["const:8885b4:8", "const:4:8"]]
- 008885b4 ["CALL", null, ["callee:0043dd98:8"]]
+ 0088ad9c ["INT_ADD", "register:40f0:8", ["const:88ad9c:8", "const:4:8"]]
+ 0088ad9c ["CALL", null, ["callee:0043dd98:8"]]
- 008885b4 bytes 6dcdee97
+ 0088ad9c bytes ffcbee97
- 00888688 ["INT_ADD", "register:40f0:8", ["const:888688:8", "const:4:8"]]
- 00888688 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0088ae70 ["INT_ADD", "register:40f0:8", ["const:88ae70:8", "const:4:8"]]
+ 0088ae70 ["CALL", null, ["callee:00c5ca80:8"]]
- 00888688 bytes b6420f94
+ 0088ae70 bytes 04470f94
- 008886d4 ["INT_ADD", "register:40f0:8", ["const:8886d4:8", "const:4:8"]]
- 008886d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0088aebc ["INT_ADD", "register:40f0:8", ["const:88aebc:8", "const:4:8"]]
+ 0088aebc ["CALL", null, ["callee:00c5cb00:8"]]
- 008886d4 bytes c3420f94
+ 0088aebc bytes 11470f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e65bdf7474c45a0eec19587f2d0ec4c0"></a>

### [`00888b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888b4c.md) → [`0088b334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b334.md) FUN_0088b334

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00a9c0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9c0c0.md) · 呼出先 4件 [`0088af08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088af08.md) [`0088af0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088af0c.md) [`00b386f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b386f0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a9f40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9f40c.md) · 呼出先 4件 [`0088d6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6f0.md) [`0088d6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6f4.md) [`00b3c02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3c/00b3c02c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 76.74% / 新版 76.74%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00888b68"
    }
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088b368",
      "incomplete_value": false,
      "site": "0088b368",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00888b80",
      "incomplete_value": false,
      "site": "00888b80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:740:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0088b350"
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
      "unmatched:00888b68",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:00888b70",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088b3b8"
      ]
    ],
    [
      "0088b368",
      "DATA",
      [
        "storage",
        "00c82740",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088b350",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0088b358",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088b3b8"
      ]
    ],
    [
      "0088b368",
      "DATA",
      [
        "storage",
        "00c860e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00888b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888b4c.md#insn-00888b68) · [`00888b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888b4c.md#insn-00888b70) · [`00888bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888b4c.md#insn-00888bc4)

~~~diff
- 00888b68 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00888b68 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00888b68 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00888b68 bytes a8831ff8
- 00888b70 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 00888b70 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00888b70 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00888b70 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:0:1"]]
- 00888b70 bytes 08030037
- 00888bc4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00888bc4 ["INT_ADD", "register:40f0:8", ["const:888bc4:8", "const:4:8"]]
- 00888bc4 ["CALLIND", null, ["register:0:8"]]
- 00888bc4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df7ff86187b2de75d9a703303e32bdaf"></a>

### [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) → [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) FUN_0088b42c

採用 · 移動量 `+0x27e8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 7件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`006b3c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3c24.md) [`0073cd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cd4c.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 24件 [`0043ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043ecbc.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0087fe2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087f/0087fe2c.md) [`00889398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889398.md)
- 新版 呼出元 7件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`006b5c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5c5c.md) [`0073ee64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073e/0073ee64.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 24件 [`00440eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440eec.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00882614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882614.md) [`0088bb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088bb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 92.60% / 新版 92.60%

CFGの説明率　旧版 73.05% / 新版 79.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00888c58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00888c58"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00888c6c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00888c58",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00888c6c",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "unmatched:00888c74",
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
      "0088b440",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "0088b454",
      "WRITE",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ],
    [
      "0088b45c",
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

- 旧版 [`00888c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md#insn-00888c58) · [`00888c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md#insn-00888c6c) · [`00888c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md#insn-00888c74)

~~~diff
- 00888c58 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00888c58 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00888c58 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:90:8"]]
- 00888c58 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00888c58 bytes f44f09a9
- 00888c6c ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00888c6c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe8:8"]]
- 00888c6c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00888c6c bytes a8831ef8
- 00888c74 ["COPY", "tmp:0:4", ["register:4008:4"]]
- 00888c74 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffe0:8"]]
- 00888c74 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:4"]]
- 00888c74 bytes a1031eb8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c5feb96d7ebd630578c78048af2d25b"></a>

### [`00889618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889618.md) → [`0088be00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088be00.md) FUN_0088be00

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 10件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) [`00616d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d50.md) [`006268c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00626/006268c4.md) [`006f28e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006f2/006f28e8.md) · 呼出先 1件 [`00b38d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b38d2c.md)
- 新版 呼出元 10件 [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`0061280c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00612/0061280c.md) [`00618d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/00618d9c.md) [`00628904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00628/00628904.md) [`006f49b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006f4/006f49b8.md) · 呼出先 1件 [`00b3c668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3c/00b3c668.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment

命令の説明率　旧版 96.39% / 新版 96.39%

CFGの説明率　旧版 75.93% / 新版 70.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00889690"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "008896d4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0088be78"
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
      "unmatched:00889690",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088be84"
      ]
    ],
    [
      "unmatched:008896d4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088bea0"
      ]
    ]
  ],
  "added": [
    [
      "0088be78",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088be84"
      ]
    ],
    [
      "0088bebc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088bea0"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00889690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889618.md#insn-00889690) · [`008896d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889618.md#insn-008896d4)
- 新版 [`0088be78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088be00.md#insn-0088be78)

~~~diff
- 00889690 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00889690 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00889690 ["CBRANCH", null, ["local:b12:8", "tmp:1:1"]]
- 00889690 bytes 68000054
- 008896d4 ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 008896d4 bytes 20ffff54
+ 0088be78 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
+ 0088be78 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
+ 0088be78 ["CBRANCH", null, ["local:b14:8", "tmp:1:1"]]
+ 0088be78 bytes 68000054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7b0616660a12a6b8f838fb904610e54"></a>

### [`00889bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889bc0.md) → [`0088c3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c3a8.md) FUN_0088c3a8

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`007fe6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6ec.md) · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)
- 新版 呼出元 1件 [`00800d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d6c.md) · 呼出先 4件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 91.95% / 新版 91.95%

CFGの説明率　旧版 68.09% / 新版 76.19%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00889c64"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0088c44c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0088c488",
      "incomplete_value": false,
      "site": "0088c498",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:df8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00889ca0",
      "incomplete_value": false,
      "site": "00889cb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:458:8"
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
      "unmatched:00889c64",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088c430"
      ]
    ],
    [
      "0088c488",
      "PARAM",
      [
        "storage",
        "00c82458",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0088c490",
      "PARAM",
      [
        "storage",
        "00c82468",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0088c44c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088c430"
      ]
    ],
    [
      "0088c488",
      "PARAM",
      [
        "storage",
        "00c85df8",
        null,
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "0088c490",
      "PARAM",
      [
        "storage",
        "00c85e08",
        null,
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00889c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889bc0.md#insn-00889c64) · [`00889cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889bc0.md#insn-00889cb0) · [`00889cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889bc0.md#insn-00889cf0)
- 新版 [`0088c498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c3a8.md#insn-0088c498)

~~~diff
- 00889c64 ["CBRANCH", null, ["local:b13:8", "register:101:1"]]
- 00889c64 bytes 20ffff54
- 00889cb0 ["INT_ADD", "register:40f0:8", ["const:889cb0:8", "const:4:8"]]
- 00889cb0 ["CALL", null, ["callee:00c5d260:8"]]
+ 0088c498 ["INT_ADD", "register:40f0:8", ["const:88c498:8", "const:4:8"]]
+ 0088c498 ["CALL", null, ["callee:00c5d260:8"]]
- 00889cb0 bytes 243f0f94
+ 0088c498 bytes 72430f94
- 00889cf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00889cf0 ["INT_ADD", "register:40f0:8", ["const:889cf0:8", "const:4:8"]]
- 00889cf0 ["CALLIND", null, ["register:0:8"]]
- 00889cf0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30e7a2239a5ad52a7b94aeed1d644303"></a>

### [`00889d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889d1c.md) → [`0088c504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c504.md) FUN_0088c504

採用 · 移動量 `+0x27e8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`006ffa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa54.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md)
- 新版 呼出元 2件 [`00701b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701b1c.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) · 呼出先 5件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d260.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.29% / 新版 74.29%

CFGの説明率　旧版 33.58% / 新版 35.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 12件, `unresolved_call_alignment` 6件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00889fa8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00889fa8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00889ffc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0088c534",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088c544"
      ]
    ],
    [
      "unmatched:00889e14",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088c81c"
      ]
    ],
    [
      "0088c62c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00889e50"
      ]
    ]
  ],
  "added": [
    [
      "0088c534",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088c574"
      ]
    ],
    [
      "0088c5fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088c81c"
      ]
    ],
    [
      "0088c62c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088c638"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00889e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889d1c.md#insn-00889e14) · [`00889e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889d1c.md#insn-00889e54) · [`00889e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00889/00889d1c.md#insn-00889e58)

~~~diff
- 00889e14 ["INT_EQUAL", "tmp:0:1", ["register:4098:8", "const:0:8"]]
- 00889e14 ["CBRANCH", null, ["local:b75:8", "tmp:0:1"]]
- 00889e14 bytes 131100b4
- 00889e54 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00889e54 ["CBRANCH", null, ["local:b27:8", "tmp:0:1"]]
- 00889e54 bytes 63000054
- 00889e58 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00889e58 ["INT_EQUAL", "tmp:1:1", ["register:4040:8", "const:0:8"]]
- 00889e58 ["CBRANCH", null, ["const:2:4", "tmp:1:1"]]
- 00889e58 ["INT_DIV", "tmp:0:8", ["register:4060:8", "register:4040:8"]]
- 00889e58 bytes 8d09c89a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1be7a0151ad5009846a5b4cdf3b6ba80"></a>

### [`0088a148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a148.md) → [`0088c930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c930.md) FUN_0088c930

採用 · 移動量 `+0x27e8` · 根拠 `leaf_bytes_and_unique_code_order` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

<a id="compare-278da0bb9da69aad5679c68176806045"></a>

### [`0088a154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a154.md) → [`0088c93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c93c.md) FUN_0088c93c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088c960",
      "incomplete_value": false,
      "site": "0088c960",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088a178",
      "incomplete_value": false,
      "site": "0088a178",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:520:8"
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
      "0088c960",
      "DATA",
      [
        "storage",
        "00c82520",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088c960",
      "DATA",
      [
        "storage",
        "00c85ec0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088a168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a154.md#insn-0088a168) · [`0088a170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a154.md#insn-0088a170) · [`0088a174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a154.md#insn-0088a174)
- 新版 [`0088c950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c93c.md#insn-0088c950) · [`0088c958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c93c.md#insn-0088c958) · [`0088c95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c93c.md#insn-0088c95c)

~~~diff
- 0088a168 ["INT_ADD", "register:40f0:8", ["const:88a168:8", "const:4:8"]]
- 0088a168 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088c950 ["INT_ADD", "register:40f0:8", ["const:88c950:8", "const:4:8"]]
+ 0088c950 ["CALL", null, ["callee:00c5cae0:8"]]
- 0088a168 bytes 163c0f94
+ 0088c950 bytes 64400f94
- 0088a170 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088c958 ["COPY", "register:4040:8", ["const:c85000:8"]]
- 0088a170 bytes c81f0090
+ 0088c958 bytes c81f00b0
- 0088a174 ["COPY", "tmp:0:8", ["const:520:8"]]
- 0088a174 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088a174 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088a174 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088c95c ["COPY", "tmp:0:8", ["const:ec0:8"]]
+ 0088c95c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088c95c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088c95c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088a174 bytes 08811491
+ 0088c95c bytes 08013b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8390595fe2d9816455bb2e69129f3bba"></a>

### [`0088a188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a188.md) → [`0088c970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c970.md) FUN_0088c970

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088c97c",
      "incomplete_value": false,
      "site": "0088c97c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088a194",
      "incomplete_value": false,
      "site": "0088a194",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:520:8"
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
      "0088c97c",
      "DATA",
      [
        "storage",
        "00c82520",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088c97c",
      "DATA",
      [
        "storage",
        "00c85ec0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088a18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a188.md#insn-0088a18c) · [`0088a190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a188.md#insn-0088a190)
- 新版 [`0088c974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c970.md#insn-0088c974) · [`0088c978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088c970.md#insn-0088c978)

~~~diff
- 0088a18c ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088c974 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 0088a18c bytes c91f0090
+ 0088c974 bytes c91f00b0
- 0088a190 ["COPY", "tmp:0:8", ["const:520:8"]]
- 0088a190 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088a190 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088a190 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088c978 ["COPY", "tmp:0:8", ["const:ec0:8"]]
+ 0088c978 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088c978 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088c978 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088a190 bytes 29811491
+ 0088c978 bytes 29013b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c93f4624d8020415f6453ead5a23899"></a>

### [`0088a388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a388.md) → [`0088cb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088cb70.md) FUN_0088cb70

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088cb7c",
      "incomplete_value": false,
      "site": "0088cb7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:f50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088a394",
      "incomplete_value": false,
      "site": "0088a394",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:5b0:8"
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
      "0088cb7c",
      "DATA",
      [
        "storage",
        "00c825b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088cb7c",
      "DATA",
      [
        "storage",
        "00c85f50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088a38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a388.md#insn-0088a38c) · [`0088a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a388.md#insn-0088a390)
- 新版 [`0088cb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088cb70.md#insn-0088cb74) · [`0088cb78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088cb70.md#insn-0088cb78)

~~~diff
- 0088a38c ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088cb74 ["COPY", "register:4048:8", ["const:c85000:8"]]
- 0088a38c bytes c91f0090
+ 0088cb74 bytes c91f00b0
- 0088a390 ["COPY", "tmp:0:8", ["const:5b0:8"]]
- 0088a390 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088a390 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088a390 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088cb78 ["COPY", "tmp:0:8", ["const:f50:8"]]
+ 0088cb78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088cb78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088cb78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088a390 bytes 29c11691
+ 0088cb78 bytes 29413d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb58ec96fda2187ea25317dcce1c0e8e"></a>

### [`0088a584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a584.md) → [`0088cd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088c/0088cd6c.md) FUN_0088cd6c

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) [`0066d4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066d4fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) [`0066f548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066f/0066f548.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 82.00% / 新版 82.00%

CFGの説明率　旧版 61.22% / 新版 51.72%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_condition` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 21件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088a588"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088a588"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088a58c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088a588",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088a58c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088a590",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0088cd70",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0088cd74",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0088cd78",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088a588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a584.md#insn-0088a588) · [`0088a58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a584.md#insn-0088a58c) · [`0088a590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a584.md#insn-0088a590)

~~~diff
- 0088a588 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0088a588 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0088a588 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 0088a588 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088a588 bytes fd7b0fa9
- 0088a58c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:100:8"]]
- 0088a58c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
- 0088a58c bytes fc8300f9
- 0088a590 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 0088a590 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 0088a590 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 0088a590 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088a590 bytes f85f11a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5acb4bc53df2ab01103f9cc15166ba3d"></a>

### [`0088a8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a8d8.md) → [`0088d0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d0c0.md) FUN_0088d0c0

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 2件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00b38e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b38e9c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00b3c7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3c/00b3c7d8.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 93.33% / 新版 87.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0088a944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a8d8.md#insn-0088a944) · [`0088a954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a8d8.md#insn-0088a954) · [`0088a974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088a8d8.md#insn-0088a974)
- 新版 [`0088d12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d0c0.md#insn-0088d12c) · [`0088d13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d0c0.md#insn-0088d13c) · [`0088d15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d0c0.md#insn-0088d15c)

~~~diff
- 0088a944 ["COPY", "register:0:8", ["register:4040:8"]]
- 0088a944 ["INT_ADD", "register:40f0:8", ["const:88a944:8", "const:4:8"]]
- 0088a944 ["CALLIND", null, ["register:0:8"]]
+ 0088d12c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088d12c ["INT_ADD", "register:40f0:8", ["const:88d12c:8", "const:4:8"]]
+ 0088d12c ["CALLIND", null, ["register:0:8"]]
- 0088a944 bytes 00013fd6
+ 0088d12c bytes 00013fd6
- 0088a954 ["COPY", "register:0:8", ["register:4040:8"]]
- 0088a954 ["INT_ADD", "register:40f0:8", ["const:88a954:8", "const:4:8"]]
- 0088a954 ["CALLIND", null, ["register:0:8"]]
+ 0088d13c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088d13c ["INT_ADD", "register:40f0:8", ["const:88d13c:8", "const:4:8"]]
+ 0088d13c ["CALLIND", null, ["register:0:8"]]
- 0088a954 bytes 00013fd6
+ 0088d13c bytes 00013fd6
- 0088a974 ["COPY", "register:0:8", ["register:4040:8"]]
- 0088a974 ["INT_ADD", "register:40f0:8", ["const:88a974:8", "const:4:8"]]
- 0088a974 ["CALLIND", null, ["register:0:8"]]
+ 0088d15c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088d15c ["INT_ADD", "register:40f0:8", ["const:88d15c:8", "const:4:8"]]
+ 0088d15c ["CALLIND", null, ["register:0:8"]]
- 0088a974 bytes 00013fd6
+ 0088d15c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca7201fac16481d0f31c63ae9955a780"></a>

### [`0088aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aa78.md) → [`0088d260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d260.md) FUN_0088d260

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088d26c",
      "incomplete_value": false,
      "site": "0088d26c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088aa84",
      "incomplete_value": false,
      "site": "0088aa84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:6c0:8"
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
      "0088d26c",
      "DATA",
      [
        "storage",
        "00c826c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088d26c",
      "DATA",
      [
        "storage",
        "00c86060",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088aa7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aa78.md#insn-0088aa7c) · [`0088aa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aa78.md#insn-0088aa80)
- 新版 [`0088d264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d260.md#insn-0088d264) · [`0088d268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d260.md#insn-0088d268)

~~~diff
- 0088aa7c ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088d264 ["COPY", "register:4048:8", ["const:c86000:8"]]
- 0088aa7c bytes c91f0090
+ 0088d264 bytes c91f00b0
- 0088aa80 ["COPY", "tmp:0:8", ["const:6c0:8"]]
- 0088aa80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088aa80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088aa80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088d268 ["COPY", "tmp:0:8", ["const:60:8"]]
+ 0088d268 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088d268 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088d268 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088aa80 bytes 29011b91
+ 0088d268 bytes 29810191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c127a75115ca60ad2776a68cd9bfa6c2"></a>

### [`0088aa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aa94.md) → [`0088d27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d27c.md) FUN_0088d27c

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) [`0066d4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066d4fc.md) [`00aa4748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4748.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) [`0066f548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066f/0066f548.md) [`00aa7a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7a8c.md)

変更の種類 branch_condition_or_target, call, cfg_edge_inventory, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 84.21% / 新版 84.21%

CFGの説明率　旧版 54.05% / 新版 59.70%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 5件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 18件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088aa98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088aa98"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088aa9c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088aa98",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088aa9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088aaa0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0088d280",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "0088d284",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0088d288",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088aa98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aa94.md#insn-0088aa98) · [`0088aa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aa94.md#insn-0088aa9c) · [`0088aaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aa94.md#insn-0088aaa0)

~~~diff
- 0088aa98 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0088aa98 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0088aa98 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 0088aa98 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088aa98 bytes fd7b10a9
- 0088aa9c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:110:8"]]
- 0088aa9c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
- 0088aa9c bytes fc8b00f9
- 0088aaa0 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 0088aaa0 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 0088aaa0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:120:8"]]
- 0088aaa0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088aaa0 bytes f85f12a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22d2a7cff57d5b169f230ed2a05030c8"></a>

### [`0088aec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aec0.md) → [`0088d6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6a8.md) FUN_0088d6a8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088d6cc",
      "incomplete_value": false,
      "site": "0088d6cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088aee4",
      "incomplete_value": false,
      "site": "0088aee4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:740:8"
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
      "0088d6cc",
      "DATA",
      [
        "storage",
        "00c82740",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088d6cc",
      "DATA",
      [
        "storage",
        "00c860e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088aed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aec0.md#insn-0088aed4) · [`0088aedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aec0.md#insn-0088aedc) · [`0088aee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aec0.md#insn-0088aee0)
- 新版 [`0088d6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6a8.md#insn-0088d6bc) · [`0088d6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6a8.md#insn-0088d6c4) · [`0088d6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6a8.md#insn-0088d6c8)

~~~diff
- 0088aed4 ["INT_ADD", "register:40f0:8", ["const:88aed4:8", "const:4:8"]]
- 0088aed4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088d6bc ["INT_ADD", "register:40f0:8", ["const:88d6bc:8", "const:4:8"]]
+ 0088d6bc ["CALL", null, ["callee:00c5cae0:8"]]
- 0088aed4 bytes bb380f94
+ 0088d6bc bytes 093d0f94
- 0088aedc ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088d6c4 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088aedc bytes c81f0090
+ 0088d6c4 bytes c81f00b0
- 0088aee0 ["COPY", "tmp:0:8", ["const:740:8"]]
- 0088aee0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088aee0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088aee0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088d6c8 ["COPY", "tmp:0:8", ["const:e0:8"]]
+ 0088d6c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088d6c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088d6c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088aee0 bytes 08011d91
+ 0088d6c8 bytes 08810391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7406f74df58c4678a0ff8701b1956d7"></a>

### [`0088aef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aef4.md) → [`0088d6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6dc.md) FUN_0088d6dc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088d6e8",
      "incomplete_value": false,
      "site": "0088d6e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088af00",
      "incomplete_value": false,
      "site": "0088af00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:740:8"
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
      "0088d6e8",
      "DATA",
      [
        "storage",
        "00c82740",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088d6e8",
      "DATA",
      [
        "storage",
        "00c860e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088aef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aef4.md#insn-0088aef8) · [`0088aefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088aef4.md#insn-0088aefc)
- 新版 [`0088d6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6dc.md#insn-0088d6e0) · [`0088d6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6dc.md#insn-0088d6e4)

~~~diff
- 0088aef8 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088d6e0 ["COPY", "register:4048:8", ["const:c86000:8"]]
- 0088aef8 bytes c91f0090
+ 0088d6e0 bytes c91f00b0
- 0088aefc ["COPY", "tmp:0:8", ["const:740:8"]]
- 0088aefc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088aefc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088aefc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088d6e4 ["COPY", "tmp:0:8", ["const:e0:8"]]
+ 0088d6e4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088d6e4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088d6e4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088aefc bytes 29011d91
+ 0088d6e4 bytes 29810391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b4204e7bc99b4cb8f8af65a84dc982d"></a>

### [`0088af10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088af10.md) → [`0088d6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6f8.md) FUN_0088d6f8

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`0088b0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0d4.md) [`0088b0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0d8.md) [`0088b4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d0.md) [`0088b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d4.md) [`00b38e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b38e9c.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0088d8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d8bc.md) [`0088d8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d8c0.md) [`0088dcb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dcb8.md) [`0088dcbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dcbc.md) [`00b3c7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b3c/00b3c7d8.md)

変更の種類 branch_condition_or_target, call, call_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment

命令の説明率　旧版 81.13% / 新版 81.13%

CFGの説明率　旧版 52.94% / 新版 52.94%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088d730",
      "incomplete_value": false,
      "site": "0088d730",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:150:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088af48",
      "incomplete_value": false,
      "site": "0088af48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:7b0:8"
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
      "definition_site": "0088d73c",
      "incomplete_value": false,
      "site": "0088d73c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:1d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088af54",
      "incomplete_value": false,
      "site": "0088af54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:830:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_position_unpaired",
    "new": null,
    "old": {
      "site": "0088afbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0088d730",
      "DATA",
      [
        "storage",
        "00c827b0",
        null,
        "undefined *"
      ]
    ],
    [
      "0088d73c",
      "DATA",
      [
        "storage",
        "00c82830",
        null,
        "undefined *"
      ]
    ],
    [
      "0088d79c",
      "READ",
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
      "0088d730",
      "DATA",
      [
        "storage",
        "00c86150",
        null,
        "undefined *"
      ]
    ],
    [
      "0088d73c",
      "DATA",
      [
        "storage",
        "00c861d0",
        null,
        "undefined *"
      ]
    ],
    [
      "0088d760",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "0088d76c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088afbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088af10.md#insn-0088afbc) · [`0088af24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088a/0088af10.md#insn-0088af24)
- 新版 [`0088d774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6f8.md#insn-0088d774) · [`0088d70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d6f8.md#insn-0088d70c)

~~~diff
- 0088afbc ["COPY", "register:0:8", ["register:4040:8"]]
- 0088afbc ["INT_ADD", "register:40f0:8", ["const:88afbc:8", "const:4:8"]]
- 0088afbc ["CALLIND", null, ["register:0:8"]]
- 0088afbc bytes 00013fd6
+ 0088d774 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088d774 ["INT_ADD", "register:40f0:8", ["const:88d774:8", "const:4:8"]]
+ 0088d774 ["CALLIND", null, ["register:0:8"]]
+ 0088d774 bytes 00013fd6
- 0088af24 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088d70c ["COPY", "register:4048:8", ["const:c86000:8"]]
- 0088af24 bytes c91f0090
+ 0088d70c bytes c91f00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee34a114ba6730952d8c87432292f6ec"></a>

### [`0088b08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b08c.md) → [`0088d874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d874.md) FUN_0088d874

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088d898",
      "incomplete_value": false,
      "site": "0088d898",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:150:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088b0b0",
      "incomplete_value": false,
      "site": "0088b0b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:7b0:8"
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
      "0088d898",
      "DATA",
      [
        "storage",
        "00c827b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088d898",
      "DATA",
      [
        "storage",
        "00c86150",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b08c.md#insn-0088b0a0) · [`0088b0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b08c.md#insn-0088b0a8) · [`0088b0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b08c.md#insn-0088b0ac)
- 新版 [`0088d888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d874.md#insn-0088d888) · [`0088d890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d874.md#insn-0088d890) · [`0088d894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d874.md#insn-0088d894)

~~~diff
- 0088b0a0 ["INT_ADD", "register:40f0:8", ["const:88b0a0:8", "const:4:8"]]
- 0088b0a0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088d888 ["INT_ADD", "register:40f0:8", ["const:88d888:8", "const:4:8"]]
+ 0088d888 ["CALL", null, ["callee:00c5cae0:8"]]
- 0088b0a0 bytes 48380f94
+ 0088d888 bytes 963c0f94
- 0088b0a8 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088d890 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088b0a8 bytes a81f00f0
+ 0088d890 bytes c81f00b0
- 0088b0ac ["COPY", "tmp:0:8", ["const:7b0:8"]]
- 0088b0ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088b0ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088b0ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088d894 ["COPY", "tmp:0:8", ["const:150:8"]]
+ 0088d894 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088d894 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088d894 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088b0ac bytes 08c11e91
+ 0088d894 bytes 08410591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0df562a46f40fa7c2e7a8bb36a1a193"></a>

### [`0088b0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0c0.md) → [`0088d8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d8a8.md) FUN_0088d8a8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088d8b4",
      "incomplete_value": false,
      "site": "0088d8b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:150:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088b0cc",
      "incomplete_value": false,
      "site": "0088b0cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:7b0:8"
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
      "0088d8b4",
      "DATA",
      [
        "storage",
        "00c827b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088d8b4",
      "DATA",
      [
        "storage",
        "00c86150",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088b0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0c0.md#insn-0088b0c4) · [`0088b0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0c0.md#insn-0088b0c8)
- 新版 [`0088d8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d8a8.md#insn-0088d8ac) · [`0088d8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d8a8.md#insn-0088d8b0)

~~~diff
- 0088b0c4 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088d8ac ["COPY", "register:4048:8", ["const:c86000:8"]]
- 0088b0c4 bytes a91f00f0
+ 0088d8ac bytes c91f00b0
- 0088b0c8 ["COPY", "tmp:0:8", ["const:7b0:8"]]
- 0088b0c8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088b0c8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088b0c8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088d8b0 ["COPY", "tmp:0:8", ["const:150:8"]]
+ 0088d8b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088d8b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088d8b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088b0c8 bytes 29c11e91
+ 0088d8b0 bytes 29410591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1b843889d3893c2047b1ce593b91dc0"></a>

### [`0088b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0dc.md) → [`0088d8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088d8c4.md) FUN_0088d8c4

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 10件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) [`0066d4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066d/0066d4fc.md) [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) [`0066f548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066f/0066f548.md) [`006a4fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.82% / 新版 89.82%

CFGの説明率　旧版 62.96% / 新版 62.96%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 2件, `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0088d95c",
      "incomplete_value": true,
      "site": "0088d95c",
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
                "const:322:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088b174",
      "incomplete_value": true,
      "site": "0088b174",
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
                "const:6a2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088b1f0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088b1f4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088b10c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088d938"
      ]
    ],
    [
      "0088d94c",
      "READ",
      [
        "storage",
        "002a06a2",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0088b1d8",
      "READ",
      [
        "storage",
        "002bb97d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0088d8f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088d938"
      ]
    ],
    [
      "0088d94c",
      "READ",
      [
        "storage",
        "002a1322",
        null,
        "string"
      ]
    ],
    [
      "0088d9c0",
      "READ",
      [
        "storage",
        "002bc690",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088b10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0dc.md#insn-0088b10c) · [`0088b1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0dc.md#insn-0088b1f0) · [`0088b1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b0dc.md#insn-0088b1f4)

~~~diff
- 0088b10c ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 0088b10c ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 0088b10c bytes 340200b4
- 0088b1f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:18:8"]]
- 0088b1f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0088b1f0 bytes 8082813c
- 0088b1f4 ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088b1f4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088b1f4 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088b1f4 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088b1f4 bytes ffff05a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77573be6a9e7f95058930d55a7811b47"></a>

### [`0088b488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b488.md) → [`0088dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dc70.md) FUN_0088dc70

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088dc94",
      "incomplete_value": false,
      "site": "0088dc94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:1d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088b4ac",
      "incomplete_value": false,
      "site": "0088b4ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:830:8"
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
      "0088dc94",
      "DATA",
      [
        "storage",
        "00c82830",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088dc94",
      "DATA",
      [
        "storage",
        "00c861d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088b49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b488.md#insn-0088b49c) · [`0088b4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b488.md#insn-0088b4a4) · [`0088b4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b488.md#insn-0088b4a8)
- 新版 [`0088dc84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dc70.md#insn-0088dc84) · [`0088dc8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dc70.md#insn-0088dc8c) · [`0088dc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dc70.md#insn-0088dc90)

~~~diff
- 0088b49c ["INT_ADD", "register:40f0:8", ["const:88b49c:8", "const:4:8"]]
- 0088b49c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088dc84 ["INT_ADD", "register:40f0:8", ["const:88dc84:8", "const:4:8"]]
+ 0088dc84 ["CALL", null, ["callee:00c5cae0:8"]]
- 0088b49c bytes 49370f94
+ 0088dc84 bytes 973b0f94
- 0088b4a4 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088dc8c ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088b4a4 bytes a81f00f0
+ 0088dc8c bytes c81f00b0
- 0088b4a8 ["COPY", "tmp:0:8", ["const:830:8"]]
- 0088b4a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088b4a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088b4a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088dc90 ["COPY", "tmp:0:8", ["const:1d0:8"]]
+ 0088dc90 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088dc90 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088dc90 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088b4a8 bytes 08c12091
+ 0088dc90 bytes 08410791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b28f09bf8f1894c1c95e922a31af9e0d"></a>

### [`0088b4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d8.md) → [`0088dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dcc0.md) FUN_0088dcc0

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 11件 [`0048d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c0.md) [`0069f32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069f/0069f32c.md) [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md) [`006a3160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3160.md) [`006a3164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a3/006a3164.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0048f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f3f0.md) [`006a1364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a1/006a1364.md) [`006a4fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a4/006a4fc8.md) [`006a5198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a5198.md) [`006a519c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a5/006a519c.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 92.41% / 新版 92.41%

CFGの説明率　旧版 30.00% / 新版 31.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088b580"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088b584"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "0088dd68"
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
      "unmatched:0088b534",
      "PARAM",
      [
        "storage",
        "006a3160",
        null,
        null
      ]
    ],
    [
      "unmatched:0088b580",
      "DATA",
      [
        "storage",
        "00c828a0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088b580",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0088dd1c",
      "PARAM",
      [
        "storage",
        "006a5198",
        null,
        null
      ]
    ],
    [
      "0088dd68",
      "DATA",
      [
        "storage",
        "00c86240",
        null,
        "undefined *"
      ]
    ],
    [
      "0088dd68",
      "WRITE",
      [
        "storage",
        "Stack[-0x70]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d8.md#insn-0088b540) · [`0088b580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d8.md#insn-0088b580) · [`0088b584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b4d8.md#insn-0088b584)
- 新版 [`0088dd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dcc0.md#insn-0088dd28)

~~~diff
- 0088b540 ["INT_ADD", "register:40f0:8", ["const:88b540:8", "const:4:8"]]
- 0088b540 ["CALL", null, ["callee:006a519c:8"]]
+ 0088dd28 ["INT_ADD", "register:40f0:8", ["const:88dd28:8", "const:4:8"]]
+ 0088dd28 ["CALL", null, ["callee:006a519c:8"]]
- 0088b540 bytes 095ff897
+ 0088dd28 bytes 1d5df897
- 0088b580 ["COPY", "tmp:0:8", ["register:8:8"]]
- 0088b580 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088b580 bytes e80300f9
- 0088b584 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 0088b584 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a0:8"]]
- 0088b584 bytes f41300f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49188111e3b023926edbae35cad8fe15"></a>

### [`0088b6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b6dc.md) → [`0088dec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dec4.md) FUN_0088dec4

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088dec8",
      "incomplete_value": false,
      "site": "0088decc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:240:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088b6e0",
      "incomplete_value": false,
      "site": "0088b6e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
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
      "0088decc",
      "DATA",
      [
        "storage",
        "00c828a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088decc",
      "DATA",
      [
        "storage",
        "00c86240",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088b6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b6dc.md#insn-0088b6dc) · [`0088b6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b6dc.md#insn-0088b6e0)
- 新版 [`0088dec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dec4.md#insn-0088dec4) · [`0088dec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088d/0088dec4.md#insn-0088dec8)

~~~diff
- 0088b6dc ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088dec4 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088b6dc bytes a81f00f0
+ 0088dec4 bytes c81f00b0
- 0088b6e0 ["COPY", "tmp:0:8", ["const:8a0:8"]]
- 0088b6e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088b6e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088b6e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088dec8 ["COPY", "tmp:0:8", ["const:240:8"]]
+ 0088dec8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088dec8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088dec8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088b6e0 bytes 08812291
+ 0088dec8 bytes 08010991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad501c9b1176d9db821277d9b422a61e"></a>

### [`0088b84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b84c.md) → [`0088e034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e034.md) FUN_0088e034

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 5件 [`0088b99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b99c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 5件 [`0088e184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e184.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 80.95% / 新版 80.95%

CFGの説明率　旧版 40.48% / 新版 34.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件, `store_condition` 1件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088b850"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088b850"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088b854"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088b850",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088b854",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088b858",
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
      "0088e038",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0088e03c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "0088e040",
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

- 旧版 [`0088b850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b84c.md#insn-0088b850) · [`0088b854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b84c.md#insn-0088b854) · [`0088b858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088b84c.md#insn-0088b858)

~~~diff
- 0088b850 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0088b850 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0088b850 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0088b850 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088b850 bytes fd7b02a9
- 0088b854 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 0088b854 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40a8:8"]]
- 0088b854 bytes f51b00f9
- 0088b858 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 0088b858 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 0088b858 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 0088b858 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088b858 bytes f44f04a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7015a2c99a97bbfaa77c898c2f234f04"></a>

### [`0088bb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bb3c.md) → [`0088e324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e324.md) FUN_0088e324

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 61.90% / 新版 61.90%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088bb7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088bb7c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088bb80"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088bb80",
      "DATA",
      [
        "storage",
        "00c82940",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088bb88",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "unmatched:0088bb98",
      "DATA",
      [
        "storage",
        "00c82388",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0088e368",
      "DATA",
      [
        "storage",
        "00c862e0",
        null,
        "undefined *"
      ]
    ],
    [
      "0088e370",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "0088e380",
      "DATA",
      [
        "storage",
        "00c85d28",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bb3c.md#insn-0088bb60) · [`0088bb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bb3c.md#insn-0088bb7c) · [`0088bb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bb3c.md#insn-0088bb80)
- 新版 [`0088e348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e324.md#insn-0088e348)

~~~diff
- 0088bb60 ["INT_ADD", "register:40f0:8", ["const:88bb60:8", "const:4:8"]]
- 0088bb60 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088e348 ["INT_ADD", "register:40f0:8", ["const:88e348:8", "const:4:8"]]
+ 0088e348 ["CALL", null, ["callee:00c5cae0:8"]]
- 0088bb60 bytes 98350f94
+ 0088e348 bytes e6390f94
- 0088bb7c ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088bb7c ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088bb7c ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088bb7c ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088bb7c bytes 1ffc00a9
- 0088bb80 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088bb80 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088bb80 bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfb8a0fe611bfe395bc933054f28205b"></a>

### [`0088bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bc10.md) → [`0088e3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e3f8.md) FUN_0088e3f8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088e3fc",
      "incomplete_value": false,
      "site": "0088e400",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:2e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088bc14",
      "incomplete_value": false,
      "site": "0088bc18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:940:8"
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
      "0088e400",
      "DATA",
      [
        "storage",
        "00c82940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088e400",
      "DATA",
      [
        "storage",
        "00c862e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bc10.md#insn-0088bc10) · [`0088bc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bc10.md#insn-0088bc14)
- 新版 [`0088e3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e3f8.md#insn-0088e3f8) · [`0088e3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e3f8.md#insn-0088e3fc)

~~~diff
- 0088bc10 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088e3f8 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088bc10 bytes a81f00f0
+ 0088e3f8 bytes c81f0090
- 0088bc14 ["COPY", "tmp:0:8", ["const:940:8"]]
- 0088bc14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088bc14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088bc14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088e3fc ["COPY", "tmp:0:8", ["const:2e0:8"]]
+ 0088e3fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088e3fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088e3fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088bc14 bytes 08012591
+ 0088e3fc bytes 08810b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98336dc8123488a90f6b7bb13212f7dd"></a>

### [`0088c0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c0d4.md) → [`0088e8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e8bc.md) FUN_0088e8bc

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change` · `reordered`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 48.84% / 新版 48.84%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c114"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c114"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c118"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088c118",
      "DATA",
      [
        "storage",
        "00c82990",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088c120",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "unmatched:0088c130",
      "DATA",
      [
        "storage",
        "00c823a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0088e900",
      "DATA",
      [
        "storage",
        "00c86330",
        null,
        "undefined *"
      ]
    ],
    [
      "0088e908",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "0088e918",
      "DATA",
      [
        "storage",
        "00c85d48",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c0d4.md#insn-0088c114) · [`0088c118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c0d4.md#insn-0088c118) · [`0088c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c0d4.md#insn-0088c120)

~~~diff
- 0088c114 ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088c114 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088c114 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088c114 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088c114 bytes 1ffc00a9
- 0088c118 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088c118 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088c118 bytes 080000f9
- 0088c120 ["INT_ADD", "register:40f0:8", ["const:88c120:8", "const:4:8"]]
- 0088c120 ["CALL", null, ["callee:0088afcc:8"]]
- 0088c120 bytes b1f1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2c52288e31fd6f1442a6e569bd88910"></a>

### [`0088c1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1ac.md) → [`0088e994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e994.md) FUN_0088e994

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088e998",
      "incomplete_value": false,
      "site": "0088e99c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c1b0",
      "incomplete_value": false,
      "site": "0088c1b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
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
      "0088e99c",
      "DATA",
      [
        "storage",
        "00c82990",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088e99c",
      "DATA",
      [
        "storage",
        "00c86330",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1ac.md#insn-0088c1ac) · [`0088c1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1ac.md#insn-0088c1b0)
- 新版 [`0088e994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e994.md#insn-0088e994) · [`0088e998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e994.md#insn-0088e998)

~~~diff
- 0088c1ac ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088e994 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c1ac bytes a81f00d0
+ 0088e994 bytes c81f0090
- 0088c1b0 ["COPY", "tmp:0:8", ["const:990:8"]]
- 0088c1b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c1b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c1b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088e998 ["COPY", "tmp:0:8", ["const:330:8"]]
+ 0088e998 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088e998 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088e998 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c1b0 bytes 08412691
+ 0088e998 bytes 08c10c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93992bf62d771d3ad86dee0ddf33a97e"></a>

### [`0088c1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1bc.md) → [`0088e9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e9a4.md) FUN_0088e9a4

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088e9b4",
      "incomplete_value": false,
      "site": "0088e9bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c1cc",
      "incomplete_value": false,
      "site": "0088c1d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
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
      "0088e9bc",
      "DATA",
      [
        "storage",
        "00c82990",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088e9bc",
      "DATA",
      [
        "storage",
        "00c86330",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1bc.md#insn-0088c1c8) · [`0088c1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1bc.md#insn-0088c1cc) · [`0088c1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1bc.md#insn-0088c1d8)
- 新版 [`0088e9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e9a4.md#insn-0088e9b0) · [`0088e9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e9a4.md#insn-0088e9b4) · [`0088e9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e9a4.md#insn-0088e9c0)

~~~diff
- 0088c1c8 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088e9b0 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c1c8 bytes a81f00d0
+ 0088e9b0 bytes c81f0090
- 0088c1cc ["COPY", "tmp:0:8", ["const:990:8"]]
- 0088c1cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c1cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c1cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088e9b4 ["COPY", "tmp:0:8", ["const:330:8"]]
+ 0088e9b4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088e9b4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088e9b4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c1cc bytes 08412691
+ 0088e9b4 bytes 08c10c91
- 0088c1d8 ["INT_ADD", "register:40f0:8", ["const:88c1d8:8", "const:4:8"]]
- 0088c1d8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0088e9c0 ["INT_ADD", "register:40f0:8", ["const:88e9c0:8", "const:4:8"]]
+ 0088e9c0 ["CALL", null, ["callee:00c5caf0:8"]]
- 0088c1d8 bytes fe330f94
+ 0088e9c0 bytes 4c380f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d9108a05b65c58f3552953449eb449e"></a>

### [`0088c1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1f8.md) → [`0088e9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e9e0.md) FUN_0088e9e0

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 67.44% / 新版 67.44%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c238"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c238"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c23c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088c23c",
      "DATA",
      [
        "storage",
        "00c829e0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088c254",
      "DATA",
      [
        "storage",
        "00c823c8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:0088c270",
      "PARAM",
      [
        "storage",
        "002b41cb",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0088ea24",
      "DATA",
      [
        "storage",
        "00c86380",
        null,
        "undefined *"
      ]
    ],
    [
      "0088ea3c",
      "DATA",
      [
        "storage",
        "00c85d68",
        null,
        "pointer"
      ]
    ],
    [
      "0088ea58",
      "PARAM",
      [
        "storage",
        "002b4f8a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1f8.md#insn-0088c21c) · [`0088c238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1f8.md#insn-0088c238) · [`0088c23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1f8.md#insn-0088c23c)
- 新版 [`0088ea04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e9e0.md#insn-0088ea04)

~~~diff
- 0088c21c ["INT_ADD", "register:40f0:8", ["const:88c21c:8", "const:4:8"]]
- 0088c21c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088ea04 ["INT_ADD", "register:40f0:8", ["const:88ea04:8", "const:4:8"]]
+ 0088ea04 ["CALL", null, ["callee:00c5cae0:8"]]
- 0088c21c bytes e9330f94
+ 0088ea04 bytes 37380f94
- 0088c238 ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088c238 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088c238 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088c238 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088c238 bytes 1ffc00a9
- 0088c23c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088c23c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088c23c bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a46f5369111bff8be4079c732e4799b5"></a>

### [`0088c2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c2d0.md) → [`0088eab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eab8.md) FUN_0088eab8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088eabc",
      "incomplete_value": false,
      "site": "0088eac0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:380:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c2d4",
      "incomplete_value": false,
      "site": "0088c2d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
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
      "0088eac0",
      "DATA",
      [
        "storage",
        "00c829e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088eac0",
      "DATA",
      [
        "storage",
        "00c86380",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c2d0.md#insn-0088c2d0) · [`0088c2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c2d0.md#insn-0088c2d4)
- 新版 [`0088eab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eab8.md#insn-0088eab8) · [`0088eabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eab8.md#insn-0088eabc)

~~~diff
- 0088c2d0 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088eab8 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c2d0 bytes a81f00d0
+ 0088eab8 bytes c81f0090
- 0088c2d4 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 0088c2d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c2d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c2d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088eabc ["COPY", "tmp:0:8", ["const:380:8"]]
+ 0088eabc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088eabc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088eabc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c2d4 bytes 08812791
+ 0088eabc bytes 08010e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f45b9605388d0a8aeb5d241286d264de"></a>

### [`0088c2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c2e0.md) → [`0088eac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eac8.md) FUN_0088eac8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088ead8",
      "incomplete_value": false,
      "site": "0088eae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:380:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c2f0",
      "incomplete_value": false,
      "site": "0088c2f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0088eae0",
      "DATA",
      [
        "storage",
        "00c829e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088eae0",
      "DATA",
      [
        "storage",
        "00c86380",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c2e0.md#insn-0088c2ec) · [`0088c2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c2e0.md#insn-0088c2f0) · [`0088c2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c2e0.md#insn-0088c2fc)
- 新版 [`0088ead4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eac8.md#insn-0088ead4) · [`0088ead8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eac8.md#insn-0088ead8) · [`0088eae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eac8.md#insn-0088eae4)

~~~diff
- 0088c2ec ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088ead4 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c2ec bytes a81f00d0
+ 0088ead4 bytes c81f0090
- 0088c2f0 ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 0088c2f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c2f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c2f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088ead8 ["COPY", "tmp:0:8", ["const:380:8"]]
+ 0088ead8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ead8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ead8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c2f0 bytes 08812791
+ 0088ead8 bytes 08010e91
- 0088c2fc ["INT_ADD", "register:40f0:8", ["const:88c2fc:8", "const:4:8"]]
- 0088c2fc ["CALL", null, ["callee:00c5caf0:8"]]
+ 0088eae4 ["INT_ADD", "register:40f0:8", ["const:88eae4:8", "const:4:8"]]
+ 0088eae4 ["CALL", null, ["callee:00c5caf0:8"]]
- 0088c2fc bytes b5330f94
+ 0088eae4 bytes 03380f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8658b70fa4f9ab6c24f920cfc674025"></a>

### [`0088c310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c310.md) → [`0088eaf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eaf8.md) FUN_0088eaf8

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`0088c680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0088ee68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ee68.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088c314",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088ee68"
      ]
    ]
  ],
  "added": [
    [
      "0088eafc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088ee68"
      ]
    ]
  ]
}
~~~


<a id="compare-093dcc01ada0c382b21771f356e570bd"></a>

### [`0088c31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c31c.md) → [`0088eb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eb04.md) FUN_0088eb04

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 48.84% / 新版 48.84%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c31c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c320"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c320"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088c31c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088c320",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088c324",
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
      "0088eb04",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "0088eb08",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "0088eb0c",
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

- 旧版 [`0088c31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c31c.md#insn-0088c31c) · [`0088c320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c31c.md#insn-0088c320) · [`0088c324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c31c.md#insn-0088c324)

~~~diff
- 0088c31c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffc0:8"]]
- 0088c31c ["STORE", null, ["const:1b1:8", "register:8:8", "register:5100:8"]]
- 0088c31c bytes e80f1cfc
- 0088c320 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0088c320 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0088c320 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 0088c320 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088c320 bytes fd7b01a9
- 0088c324 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 0088c324 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 0088c324 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 0088c324 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 0088c324 bytes f65702a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8039147b98e28032e80f6edd7ee1ce0b"></a>

### [`0088c404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c404.md) → [`0088ebec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ebec.md) FUN_0088ebec

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088ebfc",
      "incomplete_value": false,
      "site": "0088ec04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:3d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c414",
      "incomplete_value": false,
      "site": "0088c41c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:a30:8"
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
      "0088ec04",
      "DATA",
      [
        "storage",
        "00c82a30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088ec04",
      "DATA",
      [
        "storage",
        "00c863d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c404.md#insn-0088c410) · [`0088c414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c404.md#insn-0088c414) · [`0088c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c404.md#insn-0088c420)
- 新版 [`0088ebf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ebec.md#insn-0088ebf8) · [`0088ebfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ebec.md#insn-0088ebfc) · [`0088ec08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ebec.md#insn-0088ec08)

~~~diff
- 0088c410 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088ebf8 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c410 bytes a81f00d0
+ 0088ebf8 bytes c81f0090
- 0088c414 ["COPY", "tmp:0:8", ["const:a30:8"]]
- 0088c414 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c414 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c414 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088ebfc ["COPY", "tmp:0:8", ["const:3d0:8"]]
+ 0088ebfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ebfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ebfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c414 bytes 08c12891
+ 0088ebfc bytes 08410f91
- 0088c420 ["INT_ADD", "register:40f0:8", ["const:88c420:8", "const:4:8"]]
- 0088c420 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0088ec08 ["INT_ADD", "register:40f0:8", ["const:88ec08:8", "const:4:8"]]
+ 0088ec08 ["CALL", null, ["callee:00c5caf0:8"]]
- 0088c420 bytes 6c330f94
+ 0088ec08 bytes ba370f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5838cb7a35158811175d95cc2c674849"></a>

### [`0088c440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c440.md) → [`0088ec28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ec28.md) FUN_0088ec28

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 64.29% / 新版 64.29%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c480"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c480"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c484"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088c484",
      "DATA",
      [
        "storage",
        "00c82a80",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088c48c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "unmatched:0088c49c",
      "DATA",
      [
        "storage",
        "00c82428",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0088ec6c",
      "DATA",
      [
        "storage",
        "00c86420",
        null,
        "undefined *"
      ]
    ],
    [
      "0088ec74",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "0088ec84",
      "DATA",
      [
        "storage",
        "00c85dc8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c440.md#insn-0088c480) · [`0088c484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c440.md#insn-0088c484) · [`0088c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c440.md#insn-0088c48c)

~~~diff
- 0088c480 ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088c480 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088c480 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088c480 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088c480 bytes 1ffc00a9
- 0088c484 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088c484 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088c484 bytes 080000f9
- 0088c48c ["INT_ADD", "register:40f0:8", ["const:88c48c:8", "const:4:8"]]
- 0088c48c ["CALL", null, ["callee:0088afcc:8"]]
- 0088c48c bytes d6f0ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce586ae605fdb1927a4c45999bda9953"></a>

### [`0088c514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c514.md) → [`0088ecfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ecfc.md) FUN_0088ecfc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088ed00",
      "incomplete_value": false,
      "site": "0088ed04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c518",
      "incomplete_value": false,
      "site": "0088c51c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:a80:8"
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
      "0088ed04",
      "DATA",
      [
        "storage",
        "00c82a80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088ed04",
      "DATA",
      [
        "storage",
        "00c86420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c514.md#insn-0088c514) · [`0088c518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c514.md#insn-0088c518)
- 新版 [`0088ecfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ecfc.md#insn-0088ecfc) · [`0088ed00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ecfc.md#insn-0088ed00)

~~~diff
- 0088c514 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088ecfc ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c514 bytes a81f00d0
+ 0088ecfc bytes c81f0090
- 0088c518 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 0088c518 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c518 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c518 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088ed00 ["COPY", "tmp:0:8", ["const:420:8"]]
+ 0088ed00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ed00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ed00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c518 bytes 08012a91
+ 0088ed00 bytes 08811091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f1f646e963a9866ceeb45c6065159f2"></a>

### [`0088c524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c524.md) → [`0088ed0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ed0c.md) FUN_0088ed0c

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088ed1c",
      "incomplete_value": false,
      "site": "0088ed24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:420:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c534",
      "incomplete_value": false,
      "site": "0088c53c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:a80:8"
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
      "0088ed24",
      "DATA",
      [
        "storage",
        "00c82a80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088ed24",
      "DATA",
      [
        "storage",
        "00c86420",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c524.md#insn-0088c530) · [`0088c534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c524.md#insn-0088c534) · [`0088c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c524.md#insn-0088c540)
- 新版 [`0088ed18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ed0c.md#insn-0088ed18) · [`0088ed1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ed0c.md#insn-0088ed1c) · [`0088ed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ed0c.md#insn-0088ed28)

~~~diff
- 0088c530 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088ed18 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c530 bytes a81f00d0
+ 0088ed18 bytes c81f0090
- 0088c534 ["COPY", "tmp:0:8", ["const:a80:8"]]
- 0088c534 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c534 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c534 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088ed1c ["COPY", "tmp:0:8", ["const:420:8"]]
+ 0088ed1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ed1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088ed1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c534 bytes 08012a91
+ 0088ed1c bytes 08811091
- 0088c540 ["INT_ADD", "register:40f0:8", ["const:88c540:8", "const:4:8"]]
- 0088c540 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0088ed28 ["INT_ADD", "register:40f0:8", ["const:88ed28:8", "const:4:8"]]
+ 0088ed28 ["CALL", null, ["callee:00c5caf0:8"]]
- 0088c540 bytes 24330f94
+ 0088ed28 bytes 72370f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52e16903ea8d8e8c6b7ebe4a7709d860"></a>

### [`0088c560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c560.md) → [`0088ed48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ed48.md) FUN_0088ed48

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_value, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088ed80",
      "incomplete_value": false,
      "site": "0088ed8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:470:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c598",
      "incomplete_value": false,
      "site": "0088c5a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c5bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c5c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0088ed8c",
      "DATA",
      [
        "storage",
        "00c82ad0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088c5bc",
      "DATA",
      [
        "storage",
        "00c82408",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:0088c5d4",
      "PARAM",
      [
        "storage",
        "002b86de",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0088ed8c",
      "DATA",
      [
        "storage",
        "00c86470",
        null,
        "undefined *"
      ]
    ],
    [
      "0088eda4",
      "DATA",
      [
        "storage",
        "00c85da8",
        null,
        "pointer"
      ]
    ],
    [
      "0088edbc",
      "PARAM",
      [
        "storage",
        "002b93f1",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c560.md#insn-0088c5bc) · [`0088c5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c560.md#insn-0088c5c4) · [`0088c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c560.md#insn-0088c5c8)

~~~diff
- 0088c5bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:20:8"]]
- 0088c5bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088c5bc bytes 681200f9
- 0088c5c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:94:8"]]
- 0088c5c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:4"]]
- 0088c5c4 bytes 689600b9
- 0088c5c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:9c:8"]]
- 0088c5c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:4"]]
- 0088c5c8 bytes 769e00b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4536414688b79597a2ac25a982071b0"></a>

### [`0088c680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c680.md) → [`0088ee68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ee68.md) FUN_0088ee68

採用 · 移動量 `+0x27e8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 7件 [`0088bc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088b/0088bc50.md) [`0088c1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c1ec.md) [`0088c310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c310.md) [`0088c434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c434.md) [`0088c554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c554.md) · 呼出先 3件 [`0059823c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059823c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 7件 [`0088e438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e438.md) [`0088e9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088e9d4.md) [`0088eaf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088eaf8.md) [`0088ec1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ec1c.md) [`0088ed3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ed3c.md) · 呼出先 3件 [`0059a46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a46c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_value, unresolved_branch_alignment, unresolved_call_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 14.89% / 新版 14.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0088ee8c",
      "incomplete_value": false,
      "site": "0088ee90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c85000:8"
          ],
          [
            "leaf",
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c6a4",
      "incomplete_value": false,
      "site": "0088c6a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:368:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c7e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "0088efd0"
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
      "0088ee90",
      "DATA",
      [
        "storage",
        "00c82368",
        null,
        "pointer"
      ]
    ],
    [
      "0088eec0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0088c6e8"
      ]
    ],
    [
      "0088eef0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0088c718"
      ]
    ]
  ],
  "added": [
    [
      "0088ee90",
      "DATA",
      [
        "storage",
        "00c85d08",
        null,
        "pointer"
      ]
    ],
    [
      "0088eec0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088eed0"
      ]
    ],
    [
      "0088eef0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088ef00"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c680.md#insn-0088c728) · [`0088c7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c680.md#insn-0088c7e8)
- 新版 [`0088ef10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088ee68.md#insn-0088ef10)

~~~diff
- 0088c728 ["COPY", "register:0:8", ["register:4040:8"]]
- 0088c728 ["INT_ADD", "register:40f0:8", ["const:88c728:8", "const:4:8"]]
- 0088c728 ["CALLIND", null, ["register:0:8"]]
- 0088c728 bytes 00013fd6
- 0088c7e8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 0088c7e8 ["CBRANCH", null, ["local:b34:8", "tmp:0:1"]]
- 0088c7e8 bytes a1000054
+ 0088ef10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0088ef10 ["INT_ADD", "register:40f0:8", ["const:88ef10:8", "const:4:8"]]
+ 0088ef10 ["CALLIND", null, ["register:0:8"]]
+ 0088ef10 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a62a5168044e903c6e7b0c338a88146e"></a>

### [`0088c804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c804.md) → [`0088efec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088efec.md) FUN_0088efec

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 67.35% / 新版 67.35%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c858"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c858"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c85c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088c85c",
      "DATA",
      [
        "storage",
        "00c82b20",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088c864",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "unmatched:0088c874",
      "DATA",
      [
        "storage",
        "00c82448",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0088f044",
      "DATA",
      [
        "storage",
        "00c864c0",
        null,
        "undefined *"
      ]
    ],
    [
      "0088f04c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "0088f05c",
      "DATA",
      [
        "storage",
        "00c85de8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c804.md#insn-0088c834) · [`0088c858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c804.md#insn-0088c858) · [`0088c85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c804.md#insn-0088c85c)
- 新版 [`0088f01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088e/0088efec.md#insn-0088f01c)

~~~diff
- 0088c834 ["INT_ADD", "register:40f0:8", ["const:88c834:8", "const:4:8"]]
- 0088c834 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088f01c ["INT_ADD", "register:40f0:8", ["const:88f01c:8", "const:4:8"]]
+ 0088f01c ["CALL", null, ["callee:00c5cae0:8"]]
- 0088c834 bytes 63320f94
+ 0088f01c bytes b1360f94
- 0088c858 ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088c858 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088c858 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088c858 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088c858 bytes 1ffc00a9
- 0088c85c ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088c85c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088c85c bytes 080000f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0d26c9e033071a39b1f9283a759b9b6"></a>

### [`0088c8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c8f4.md) → [`0088f0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f0dc.md) FUN_0088f0dc

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088f0e0",
      "incomplete_value": false,
      "site": "0088f0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:4c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088c8f8",
      "incomplete_value": false,
      "site": "0088c8fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:b20:8"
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
      "0088f0e4",
      "DATA",
      [
        "storage",
        "00c82b20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088f0e4",
      "DATA",
      [
        "storage",
        "00c864c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c8f4.md#insn-0088c8f4) · [`0088c8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c8f4.md#insn-0088c8f8)
- 新版 [`0088f0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f0dc.md#insn-0088f0dc) · [`0088f0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f0dc.md#insn-0088f0e0)

~~~diff
- 0088c8f4 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088f0dc ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088c8f4 bytes a81f00d0
+ 0088f0dc bytes a81f00f0
- 0088c8f8 ["COPY", "tmp:0:8", ["const:b20:8"]]
- 0088c8f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088c8f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088c8f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088f0e0 ["COPY", "tmp:0:8", ["const:4c0:8"]]
+ 0088f0e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088f0e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088f0e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088c8f8 bytes 08812c91
+ 0088f0e0 bytes 08011391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b60790d3253af12ab16107c136137a61"></a>

### [`0088c9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c9b4.md) → [`0088f19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f19c.md) FUN_0088f19c

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 58.14% / 新版 58.14%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c9f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c9f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088c9f8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088c9f8",
      "DATA",
      [
        "storage",
        "00c82a80",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088ca10",
      "DATA",
      [
        "storage",
        "00c82428",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:0088ca2c",
      "PARAM",
      [
        "storage",
        "002b9568",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0088f1e0",
      "DATA",
      [
        "storage",
        "00c86420",
        null,
        "undefined *"
      ]
    ],
    [
      "0088f1f8",
      "DATA",
      [
        "storage",
        "00c85dc8",
        null,
        "pointer"
      ]
    ],
    [
      "0088f214",
      "PARAM",
      [
        "storage",
        "002ba29c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088c9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c9b4.md#insn-0088c9f4) · [`0088c9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c9b4.md#insn-0088c9f8) · [`0088ca00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088c9b4.md#insn-0088ca00)
- 新版 [`0088f1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f19c.md#insn-0088f1e8)

~~~diff
- 0088c9f4 ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088c9f4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088c9f4 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088c9f4 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088c9f4 bytes 1ffc00a9
- 0088c9f8 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088c9f8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088c9f8 bytes 080000f9
- 0088ca00 ["INT_ADD", "register:40f0:8", ["const:88ca00:8", "const:4:8"]]
- 0088ca00 ["CALL", null, ["callee:0088afcc:8"]]
+ 0088f1e8 ["INT_ADD", "register:40f0:8", ["const:88f1e8:8", "const:4:8"]]
+ 0088f1e8 ["CALL", null, ["callee:0088afcc:8"]]
- 0088ca00 bytes 79efff97
+ 0088f1e8 bytes 79efff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d543bf0b45af25c5f21ad83b33bb372d"></a>

### [`0088ca8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ca8c.md) → [`0088f274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f274.md) FUN_0088f274

採用 · 移動量 `+0x27e8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 58.14% / 新版 58.14%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088cacc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088cacc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088cad0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088cad0",
      "DATA",
      [
        "storage",
        "00c82ad0",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088cad8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "unmatched:0088cae8",
      "DATA",
      [
        "storage",
        "00c82408",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0088f2b8",
      "DATA",
      [
        "storage",
        "00c86470",
        null,
        "undefined *"
      ]
    ],
    [
      "0088f2c0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "0088f2d0",
      "DATA",
      [
        "storage",
        "00c85da8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088cacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ca8c.md#insn-0088cacc) · [`0088cad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ca8c.md#insn-0088cad0) · [`0088cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088ca8c.md#insn-0088cad8)

~~~diff
- 0088cacc ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088cacc ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088cacc ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088cacc ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088cacc bytes 1ffc00a9
- 0088cad0 ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088cad0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088cad0 bytes 080000f9
- 0088cad8 ["INT_ADD", "register:40f0:8", ["const:88cad8:8", "const:4:8"]]
- 0088cad8 ["CALL", null, ["callee:0088afcc:8"]]
- 0088cad8 bytes 43efff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-831ede7c573c55cc2ce8a4de97adf70f"></a>

### [`0088cb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cb64.md) → [`0088f34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f34c.md) FUN_0088f34c

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00888c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/00888c44.md) · 呼出先 3件 [`008887e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00888/008887e4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c594c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594c0.md)
- 新版 呼出元 1件 [`0088b42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088b/0088b42c.md) · 呼出先 3件 [`0088afcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088a/0088afcc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cde0.md)

変更の種類 call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 69.39% / 新版 69.39%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088cbb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088cbb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088cbbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088cbbc",
      "DATA",
      [
        "storage",
        "00c82b20",
        null,
        "undefined *"
      ]
    ],
    [
      "unmatched:0088cbc4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "unmatched:0088cbd4",
      "DATA",
      [
        "storage",
        "00c82448",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0088f3a4",
      "DATA",
      [
        "storage",
        "00c864c0",
        null,
        "undefined *"
      ]
    ],
    [
      "0088f3ac",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "0088afcc"
      ]
    ],
    [
      "0088f3bc",
      "DATA",
      [
        "storage",
        "00c85de8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088cbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cb64.md#insn-0088cbb8) · [`0088cbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cb64.md#insn-0088cbbc) · [`0088cbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cb64.md#insn-0088cbc4)

~~~diff
- 0088cbb8 ["COPY", "tmp:0:8", ["const:0:8"]]
- 0088cbb8 ["COPY", "tmp:1:8", ["const:0:8"]]
- 0088cbb8 ["COPY", "tmp:2:8", ["tmp:1:8"]]
- 0088cbb8 ["COPY", "tmp:3:8", ["tmp:0:8"]]
- 0088cbb8 bytes 1ffc00a9
- 0088cbbc ["COPY", "tmp:0:8", ["register:4000:8"]]
- 0088cbbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0088cbbc bytes 080000f9
- 0088cbc4 ["INT_ADD", "register:40f0:8", ["const:88cbc4:8", "const:4:8"]]
- 0088cbc4 ["CALL", null, ["callee:0088afcc:8"]]
- 0088cbc4 bytes 08efff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e92d0efca9b6a8cea1af876720c4b55"></a>

### [`0088cc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cc5c.md) → [`0088f444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f444.md) FUN_0088f444

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088f468",
      "incomplete_value": false,
      "site": "0088f468",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:510:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088cc80",
      "incomplete_value": false,
      "site": "0088cc80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:b70:8"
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
      "0088f468",
      "DATA",
      [
        "storage",
        "00c82b70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088f468",
      "DATA",
      [
        "storage",
        "00c86510",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cc5c.md#insn-0088cc70) · [`0088cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cc5c.md#insn-0088cc78) · [`0088cc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cc5c.md#insn-0088cc7c)
- 新版 [`0088f458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f444.md#insn-0088f458) · [`0088f460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f444.md#insn-0088f460) · [`0088f464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f444.md#insn-0088f464)

~~~diff
- 0088cc70 ["INT_ADD", "register:40f0:8", ["const:88cc70:8", "const:4:8"]]
- 0088cc70 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0088f458 ["INT_ADD", "register:40f0:8", ["const:88f458:8", "const:4:8"]]
+ 0088f458 ["CALL", null, ["callee:00c5cae0:8"]]
- 0088cc70 bytes 54310f94
+ 0088f458 bytes a2350f94
- 0088cc78 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 0088f460 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 0088cc78 bytes a81f00d0
+ 0088f460 bytes a81f00f0
- 0088cc7c ["COPY", "tmp:0:8", ["const:b70:8"]]
- 0088cc7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0088cc7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0088cc7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0088f464 ["COPY", "tmp:0:8", ["const:510:8"]]
+ 0088f464 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0088f464 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0088f464 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0088cc7c bytes 08c12d91
+ 0088f464 bytes 08411491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf3dea000f2e83e4fd17edd907e465d5"></a>

### [`0088cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cda0.md) → [`0088f588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f588.md) FUN_0088f588

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088f594",
      "incomplete_value": false,
      "site": "0088f594",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088cdac",
      "incomplete_value": false,
      "site": "0088cdac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:bf0:8"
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
      "0088f594",
      "DATA",
      [
        "storage",
        "00c82bf0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088f594",
      "DATA",
      [
        "storage",
        "00c86590",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088cda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cda0.md#insn-0088cda4) · [`0088cda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cda0.md#insn-0088cda8)
- 新版 [`0088f58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f588.md#insn-0088f58c) · [`0088f590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f588.md#insn-0088f590)

~~~diff
- 0088cda4 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088f58c ["COPY", "register:4048:8", ["const:c86000:8"]]
- 0088cda4 bytes a91f00d0
+ 0088f58c bytes a91f00f0
- 0088cda8 ["COPY", "tmp:0:8", ["const:bf0:8"]]
- 0088cda8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088cda8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088cda8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088f590 ["COPY", "tmp:0:8", ["const:590:8"]]
+ 0088f590 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088f590 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088f590 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088cda8 bytes 29c12f91
+ 0088f590 bytes 29411691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bb13ffb13a034e067d4388f4f50e3edf"></a>

### [`0088cf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cf3c.md) → [`0088f724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f724.md) FUN_0088f724

採用 · 移動量 `+0x27e8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0088f730",
      "incomplete_value": false,
      "site": "0088f730",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0088cf48",
      "incomplete_value": false,
      "site": "0088cf48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:cf0:8"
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
      "0088f730",
      "DATA",
      [
        "storage",
        "00c82cf0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0088f730",
      "DATA",
      [
        "storage",
        "00c86690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088cf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cf3c.md#insn-0088cf40) · [`0088cf44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088c/0088cf3c.md#insn-0088cf44)
- 新版 [`0088f728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f724.md#insn-0088f728) · [`0088f72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f724.md#insn-0088f72c)

~~~diff
- 0088cf40 ["COPY", "register:4048:8", ["const:c82000:8"]]
+ 0088f728 ["COPY", "register:4048:8", ["const:c86000:8"]]
- 0088cf40 bytes a91f00d0
+ 0088f728 bytes a91f00f0
- 0088cf44 ["COPY", "tmp:0:8", ["const:cf0:8"]]
- 0088cf44 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0088cf44 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0088cf44 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0088f72c ["COPY", "tmp:0:8", ["const:690:8"]]
+ 0088f72c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0088f72c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0088f72c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0088cf44 bytes 29c13391
+ 0088f72c bytes 29411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e6dcaebcbe900ee7dee4394f8bfd980"></a>

### [`0088d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d0fc.md) → [`0088f8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088f8e4.md) _INIT_165

採用 · 移動量 `+0x27e8` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 83.05% / 新版 83.05%

CFGの説明率　旧版 21.95% / 新版 28.12%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d12c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d154"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d178"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0088d12c",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "unmatched:0088d138",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:0088d154",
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
      "0088f914",
      "WRITE",
      [
        "storage",
        "Stack[-0x38]",
        null,
        null
      ]
    ],
    [
      "0088f920",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0088f93c",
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

- 旧版 [`0088d12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d0fc.md#insn-0088d12c) · [`0088d154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d0fc.md#insn-0088d154) · [`0088d178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d0fc.md#insn-0088d178)

~~~diff
- 0088d12c ["COPY", "tmp:0:8", ["register:4048:8"]]
- 0088d12c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 0088d12c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 0088d12c bytes a9831ff8
- 0088d154 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:11:8"]]
- 0088d154 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0088d154 bytes e013813c
- 0088d178 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:31:8"]]
- 0088d178 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 0088d178 bytes e013833c
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ca46d4c1964e74d9afb29ff1a4c60de"></a>

### [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) → [`0088fc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088fc74.md) FUN_0088fc74

採用 · 移動量 `+0x27e8` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 25件 [`00472e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md) [`00472f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f1c.md) [`00472f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f2c.md) [`00473114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473114.md) [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md)
- 新版 呼出元 0件  · 呼出先 25件 [`00475098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475098.md) [`0047514c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047514c.md) [`0047515c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047515c.md) [`00475344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475344.md) [`00475d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475d1c.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 56.15% / 新版 56.15%

CFGの説明率　旧版 25.35% / 新版 27.69%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 1件, `unresolved_branch_alignment` 11件, `unresolved_call_alignment` 17件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d5dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d69c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d6a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0088fc94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:0088d5cc"
      ]
    ],
    [
      "unmatched:0088d4c8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00475098"
      ]
    ],
    [
      "unmatched:0088d4cc",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ],
  "added": [
    [
      "0088fc94",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "0088fdb4"
      ]
    ],
    [
      "0088fcb0",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00475098"
      ]
    ],
    [
      "0088fcb4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00854db4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md#insn-0088d4dc) · [`0088d4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md#insn-0088d4ec) · [`0088d4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md#insn-0088d4f8)

~~~diff
- 0088d4dc ["INT_NOTEQUAL", "tmp:0:1", ["register:100:1", "register:103:1"]]
- 0088d4dc ["CBRANCH", null, ["local:b18:8", "tmp:0:1"]]
- 0088d4dc bytes 8b070054
- 0088d4ec ["INT_EQUAL", "tmp:0:1", ["register:40a0:4", "const:0:4"]]
- 0088d4ec ["CBRANCH", null, ["local:b26:8", "tmp:0:1"]]
- 0088d4ec bytes d4090034
- 0088d4f8 ["CBRANCH", null, ["local:b11:8", "register:101:1"]]
- 0088d4f8 bytes 20030054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-986e65c780d65342650115e5bdf1129a"></a>

### [`0088d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md) → [`00890000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/00890000.md) FUN_00890000

採用 · 移動量 `+0x27e8` · 根拠 `similar_code_calls_and_string` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 3件 [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) [`00890808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890808.md) [`008909e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008909e0.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0044cb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0044c/0044cb44.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md)
- 新版 呼出元 3件 [`0088fc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088fc74.md) [`00892fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892fe4.md) [`008931bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00893/008931bc.md) · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0044ed74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0044e/0044ed74.md) [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`0048f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f298.md) [`00490d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490d80.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 76.19% / 新版 76.19%

CFGの説明率　旧版 70.00% / 新版 47.19%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `call_target` 2件, `unresolved_branch_alignment` 3件, `unresolved_store_alignment` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d894"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d8a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0088d8b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00890024",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "0089002c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048d068"
      ]
    ],
    [
      "00890044",
      "READ",
      [
        "storage",
        "00ca6490",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00890024",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ],
    [
      "0089002c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0048f298"
      ]
    ],
    [
      "00890044",
      "READ",
      [
        "storage",
        "00caa1d0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0088d83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md#insn-0088d83c) · [`0088d844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md#insn-0088d844) · [`0088d894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d818.md#insn-0088d894)
- 新版 [`00890024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/00890000.md#insn-00890024) · [`0089002c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/00890000.md#insn-0089002c)

~~~diff
- 0088d83c ["INT_ADD", "register:40f0:8", ["const:88d83c:8", "const:4:8"]]
- 0088d83c ["CALL", null, ["ram:48d068:8"]]
+ 00890024 ["INT_ADD", "register:40f0:8", ["const:890024:8", "const:4:8"]]
+ 00890024 ["CALL", null, ["ram:48f298:8"]]
- 0088d83c bytes 0bfeef97
+ 00890024 bytes 9dfcef97
- 0088d844 ["INT_ADD", "register:40f0:8", ["const:88d844:8", "const:4:8"]]
- 0088d844 ["CALL", null, ["ram:48d068:8"]]
+ 0089002c ["INT_ADD", "register:40f0:8", ["const:89002c:8", "const:4:8"]]
+ 0089002c ["CALL", null, ["ram:48f298:8"]]
- 0088d844 bytes 09feef97
+ 0089002c bytes 9bfcef97
- 0088d894 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 0088d894 ["INT_ADD", "tmp:1:8", ["register:8:8", "const:48:8"]]
- 0088d894 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 0088d894 bytes e9230139
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ced275cc664c0cf92b6c435c5906bbca"></a>

### [`0089022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089022c.md) → [`00892a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892a08.md) FUN_00892a08

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 2件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 77.50% / 新版 77.50%

CFGの説明率　旧版 37.50% / 新版 31.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0089025c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00890260"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00890300"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00890298",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00892b3c"
      ]
    ]
  ],
  "added": [
    [
      "00892a74",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00892b3c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0089025c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089022c.md#insn-0089025c) · [`00890260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089022c.md#insn-00890260) · [`00890298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089022c.md#insn-00890298)

~~~diff
- 0089025c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:10:8"]]
- 0089025c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:8"]]
- 0089025c bytes 090900f9
- 00890260 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00890260 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00890260 bytes 0001803d
- 00890298 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00890298 ["BOOL_AND", "tmp:1:1", ["register:102:1", "tmp:0:1"]]
- 00890298 ["CBRANCH", null, ["local:b11:8", "tmp:1:1"]]
- 00890298 bytes 48060054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab7882b7a9de0db05f1f7181e012de35"></a>

### [`0089036c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089036c.md) → [`00892b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892b48.md) FUN_00892b48

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 81.25% / 新版 81.25%

CFGの説明率　旧版 43.48% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_store_alignment` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0089036c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "0089036c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00890370"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:0089036c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00890370",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00890374",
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
      "00892b48",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00892b4c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00892b50",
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

- 旧版 [`0089036c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089036c.md#insn-0089036c) · [`00890370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089036c.md#insn-00890370) · [`00890374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089036c.md#insn-00890374)

~~~diff
- 0089036c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 0089036c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 0089036c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 0089036c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 0089036c bytes fd7bbda9
- 00890370 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00890370 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00890370 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00890370 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00890370 bytes f65701a9
- 00890374 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00890374 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00890374 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00890374 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00890374 bytes f44f02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2759a2e2b35173e5a013f0c27707725"></a>

### [`0089042c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089042c.md) → [`00892c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892c08.md) FUN_00892c08

採用 · 移動量 `+0x27dc` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`006398bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00639/006398bc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0063b904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0063b/0063b904.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_store_alignment

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 27.27% / 新版 18.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `unresolved_store_alignment` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00890430"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00890430"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00890434"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00890430",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00890434",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00890438",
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
      "00892c0c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00892c10",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00892c14",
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

- 旧版 [`00890430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089042c.md#insn-00890430) · [`00890434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089042c.md#insn-00890434) · [`00890438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/0089042c.md#insn-00890438)

~~~diff
- 00890430 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00890430 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00890430 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00890430 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00890430 bytes fd7b01a9
- 00890434 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:20:8"]]
- 00890434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00890434 bytes f71300f9
- 00890438 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00890438 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00890438 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00890438 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00890438 bytes f65703a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abd5375165f733830ed54d52edc8c0ae"></a>

### [`00890504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890504.md) → [`00892ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892ce0.md) FUN_00892ce0

採用 · 移動量 `+0x27dc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, local_def_use, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 98.28% / 新版 98.28%

CFGの説明率　旧版 35.71% / 新版 41.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00892d74",
      "incomplete_value": true,
      "site": "00892d80",
      "value": [
        "live",
        "register:40a8:8"
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00892dac",
      "incomplete_value": true,
      "site": "00892dc4",
      "value": [
        "live",
        "register:4098:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`008905a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890504.md#insn-008905a4) · [`00890518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890504.md#insn-00890518) · [`00890540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890504.md#insn-00890540)
- 新版 [`00892d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892ce0.md#insn-00892d80) · [`00892d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892ce0.md#insn-00892d1c)

~~~diff
- 008905a4 ["INT_ADD", "register:40f0:8", ["const:8905a4:8", "const:4:8"]]
- 008905a4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00892d80 ["INT_ADD", "register:40f0:8", ["const:892d80:8", "const:4:8"]]
+ 00892d80 ["CALL", null, ["callee:00c5cca0:8"]]
- 008905a4 bytes 77230f94
+ 00892d80 bytes c8270f94
- 00890518 ["COPY", "register:40e8:8", ["register:8:8"]]
- 00890518 bytes fd030091
- 00890540 ["BRANCH", null, ["local:b3:8"]]
+ 00892d1c ["BRANCH", null, ["local:b4:8"]]
- 00890540 bytes 03000014
+ 00892d1c bytes 03000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca1c4a714b102abab50ac4f5a808a09c"></a>

### [`00890660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890660.md) → [`00892e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892e3c.md) FUN_00892e3c

採用 · 移動量 `+0x27dc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 2件 [`0046da1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046da1c.md) [`00564650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md)
- 新版 呼出元 1件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 2件 [`0046fc4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fc4c.md) [`00566880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566880.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 50.00% / 新版 40.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00890670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890660.md#insn-00890670) · [`0089067c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890660.md#insn-0089067c) · [`00890688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890660.md#insn-00890688)
- 新版 [`00892e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892e3c.md#insn-00892e4c) · [`00892e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892e3c.md#insn-00892e58) · [`00892e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892e3c.md#insn-00892e64)

~~~diff
- 00890670 ["INT_ADD", "register:40f0:8", ["const:890670:8", "const:4:8"]]
- 00890670 ["CALL", null, ["callee:0046fc4c:8"]]
+ 00892e4c ["INT_ADD", "register:40f0:8", ["const:892e4c:8", "const:4:8"]]
+ 00892e4c ["CALL", null, ["callee:0046fc4c:8"]]
- 00890670 bytes eb74ef97
+ 00892e4c bytes 8073ef97
- 0089067c ["CBRANCH", null, ["local:b2:8", "register:101:1"]]
+ 00892e58 ["CBRANCH", null, ["local:b3:8", "register:101:1"]]
- 0089067c bytes c0000054
+ 00892e58 bytes c0000054
- 00890688 ["INT_ADD", "register:40f0:8", ["const:890688:8", "const:4:8"]]
- 00890688 ["CALL", null, ["callee:00566880:8"]]
+ 00892e64 ["INT_ADD", "register:40f0:8", ["const:892e64:8", "const:4:8"]]
+ 00892e64 ["CALL", null, ["callee:00566880:8"]]
- 00890688 bytes f24ff397
+ 00892e64 bytes 874ef397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a3ef71cc890e0e8d66690bf595bc168"></a>

### [`008906a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008906a4.md) → [`00892e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892e80.md) FUN_00892e80

採用 · 移動量 `+0x27dc` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `equal` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) · 呼出先 1件 [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md)
- 新版 呼出元 2件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) [`00aa8450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa8/00aa8450.md) · 呼出先 1件 [`00c5f540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f540.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "008906bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00892e98"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00892e9c",
      "incomplete_value": true,
      "site": "00892ea4",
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
    "old": {
      "definition_site": "008906c0",
      "incomplete_value": true,
      "site": "008906c8",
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

- 旧版 [`008906bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008906a4.md#insn-008906bc) · [`008906c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008906a4.md#insn-008906c8) · [`008906d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008906a4.md#insn-008906d4)
- 新版 [`00892ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892e80.md#insn-00892ea4)

~~~diff
- 008906bc ["COPY", "tmp:0:4", ["const:0:4"]]
- 008906bc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 008906bc ["INT_ADD", "register:4098:8", ["register:4098:8", "const:8:8"]]
- 008906bc ["STORE", null, ["const:1b1:8", "register:4098:8", "tmp:1:4"]]
- 008906bc bytes 7f8e00b8
- 008906c8 ["INT_ADD", "register:40f0:8", ["const:8906c8:8", "const:4:8"]]
- 008906c8 ["CALL", null, ["callee:00c5f540:8"]]
+ 00892ea4 ["INT_ADD", "register:40f0:8", ["const:892ea4:8", "const:4:8"]]
+ 00892ea4 ["CALL", null, ["callee:00c5f540:8"]]
- 008906c8 bytes 562d0f94
+ 00892ea4 bytes a7310f94
- 008906d4 ["COPY", "register:0:8", ["register:40f0:8"]]
- 008906d4 ["RETURN", null, ["register:0:8"]]
- 008906d4 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a906d9a930863d194050ae91d47c890b"></a>

### [`008907e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008907e8.md) → [`00892fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892fc4.md) FUN_00892fc4

採用 · 移動量 `+0x27dc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00892fc8",
      "incomplete_value": false,
      "site": "00892fcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c86000:8"
          ],
          [
            "leaf",
            "const:758:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "008907ec",
      "incomplete_value": false,
      "site": "008907f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c82000:8"
          ],
          [
            "leaf",
            "const:db8:8"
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
      "00892fcc",
      "DATA",
      [
        "storage",
        "00c82db8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00892fcc",
      "DATA",
      [
        "storage",
        "00c86758",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`008907e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008907e8.md#insn-008907e8) · [`008907ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/008907e8.md#insn-008907ec)
- 新版 [`00892fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892fc4.md#insn-00892fc4) · [`00892fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00892/00892fc4.md#insn-00892fc8)

~~~diff
- 008907e8 ["COPY", "register:4040:8", ["const:c82000:8"]]
+ 00892fc4 ["COPY", "register:4040:8", ["const:c86000:8"]]
- 008907e8 bytes 881f00d0
+ 00892fc4 bytes a81f0090
- 008907ec ["COPY", "tmp:0:8", ["const:db8:8"]]
- 008907ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 008907ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 008907ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00892fc8 ["COPY", "tmp:0:8", ["const:758:8"]]
+ 00892fc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00892fc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00892fc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 008907ec bytes 08e13691
+ 00892fc8 bytes 08611d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

