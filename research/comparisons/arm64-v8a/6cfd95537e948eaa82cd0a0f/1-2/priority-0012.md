# v16.0.4 → v16.1.0 · 最優先の変更候補 (12)

[一覧の目次](README.md)

<a id="compare-910dff84db478f80821f0313626efae4"></a>

### [`00516a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md) → [`00518ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ca8.md) FUN_00518ca8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00518ce0",
      "incomplete_value": true,
      "site": "00518ce0",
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
                "const:be0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00516ab0",
      "incomplete_value": true,
      "site": "00516ab0",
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
                "const:29e000:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00518cd0",
      "READ",
      [
        "storage",
        "0029ef60",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00518cd0",
      "READ",
      [
        "storage",
        "0029fbe0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00516a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md#insn-00516a90) · [`00516a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md#insn-00516a94) · [`00516abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md#insn-00516abc)
- 新版 [`00518cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ca8.md#insn-00518cc0) · [`00518cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ca8.md#insn-00518cc4) · [`00518cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ca8.md#insn-00518cec)

~~~diff
- 00516a90 ["COPY", "register:4048:8", ["const:29e000:8"]]
+ 00518cc0 ["COPY", "register:4048:8", ["const:29f000:8"]]
- 00516a90 bytes 49ecff90
+ 00518cc0 bytes 29ecfff0
- 00516a94 ["COPY", "tmp:0:8", ["const:f60:8"]]
- 00516a94 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00516a94 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00516a94 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00518cc4 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 00518cc4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00518cc4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00518cc4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00516a94 bytes 29813d91
+ 00518cc4 bytes 29812f91
- 00516abc ["INT_ADD", "register:40f0:8", ["const:516abc:8", "const:4:8"]]
- 00516abc ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00518cec ["INT_ADD", "register:40f0:8", ["const:518cec:8", "const:4:8"]]
+ 00518cec ["CALL", null, ["callee:00c5d2e0:8"]]
- 00516abc bytes c10b1d94
+ 00518cec bytes 7d111d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-672c0464c7ae7d617a18ab7e45a4006a"></a>

### [`00516b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516b20.md) → [`00518d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518d50.md) FUN_00518d50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00518d88",
      "incomplete_value": true,
      "site": "00518d88",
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
                "const:438:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00516b58",
      "incomplete_value": true,
      "site": "00516b58",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:7fa:8"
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
      "00518d78",
      "READ",
      [
        "storage",
        "002a77fa",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00518d78",
      "READ",
      [
        "storage",
        "002a8438",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00516b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516b20.md#insn-00516b38) · [`00516b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516b20.md#insn-00516b3c) · [`00516b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516b20.md#insn-00516b64)
- 新版 [`00518d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518d50.md#insn-00518d68) · [`00518d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518d50.md#insn-00518d6c) · [`00518d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518d50.md#insn-00518d94)

~~~diff
- 00516b38 ["COPY", "register:4048:8", ["const:2a7000:8"]]
+ 00518d68 ["COPY", "register:4048:8", ["const:2a8000:8"]]
- 00516b38 bytes 89ecffb0
+ 00518d68 bytes 89ecff90
- 00516b3c ["COPY", "tmp:0:8", ["const:7fa:8"]]
- 00516b3c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00516b3c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00516b3c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00518d6c ["COPY", "tmp:0:8", ["const:438:8"]]
+ 00518d6c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00518d6c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00518d6c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00516b3c bytes 29e91f91
+ 00518d6c bytes 29e11091
- 00516b64 ["INT_ADD", "register:40f0:8", ["const:516b64:8", "const:4:8"]]
- 00516b64 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00518d94 ["INT_ADD", "register:40f0:8", ["const:518d94:8", "const:4:8"]]
+ 00518d94 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00516b64 bytes 970b1d94
+ 00518d94 bytes 53111d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88ee771f02eee1b3a3f72601f79c94bf"></a>

### [`00516bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516bc8.md) → [`00518df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518df8.md) FUN_00518df8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00518e30",
      "incomplete_value": true,
      "site": "00518e30",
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
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:1d7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00516c00",
      "incomplete_value": true,
      "site": "00516c00",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:4c4:8"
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
      "00518e20",
      "READ",
      [
        "storage",
        "002bc4c4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00518e20",
      "READ",
      [
        "storage",
        "002bd1d7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00516be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516bc8.md#insn-00516be0) · [`00516be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516bc8.md#insn-00516be4) · [`00516c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516bc8.md#insn-00516c0c)
- 新版 [`00518e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518df8.md#insn-00518e10) · [`00518e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518df8.md#insn-00518e14) · [`00518e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518df8.md#insn-00518e3c)

~~~diff
- 00516be0 ["COPY", "register:4048:8", ["const:2bc000:8"]]
+ 00518e10 ["COPY", "register:4048:8", ["const:2bd000:8"]]
- 00516be0 bytes 29edffd0
+ 00518e10 bytes 29edffb0
- 00516be4 ["COPY", "tmp:0:8", ["const:4c4:8"]]
- 00516be4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00516be4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00516be4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00518e14 ["COPY", "tmp:0:8", ["const:1d7:8"]]
+ 00518e14 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00518e14 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00518e14 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00516be4 bytes 29111391
+ 00518e14 bytes 295d0791
- 00516c0c ["INT_ADD", "register:40f0:8", ["const:516c0c:8", "const:4:8"]]
- 00516c0c ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00518e3c ["INT_ADD", "register:40f0:8", ["const:518e3c:8", "const:4:8"]]
+ 00518e3c ["CALL", null, ["callee:00c5d2e0:8"]]
- 00516c0c bytes 6d0b1d94
+ 00518e3c bytes 29111d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2924a78235d39af06bc377514f823137"></a>

### [`00516c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516c70.md) → [`00518ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ea0.md) FUN_00518ea0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00518ed8",
      "incomplete_value": true,
      "site": "00518ed8",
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
                "const:2ae000:8"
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
      "definition_site": "00516ca8",
      "incomplete_value": true,
      "site": "00516ca8",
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
                "const:727:8"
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
      "00518ec8",
      "READ",
      [
        "storage",
        "002ad727",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00518ec8",
      "READ",
      [
        "storage",
        "002ae3c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00516c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516c70.md#insn-00516c88) · [`00516c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516c70.md#insn-00516c8c) · [`00516cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516c70.md#insn-00516cb4)
- 新版 [`00518eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ea0.md#insn-00518eb8) · [`00518ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ea0.md#insn-00518ebc) · [`00518ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ea0.md#insn-00518ee4)

~~~diff
- 00516c88 ["COPY", "register:4048:8", ["const:2ad000:8"]]
+ 00518eb8 ["COPY", "register:4048:8", ["const:2ae000:8"]]
- 00516c88 bytes a9ecfff0
+ 00518eb8 bytes a9ecffd0
- 00516c8c ["COPY", "tmp:0:8", ["const:727:8"]]
- 00516c8c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00516c8c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00516c8c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00518ebc ["COPY", "tmp:0:8", ["const:3c8:8"]]
+ 00518ebc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00518ebc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00518ebc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00516c8c bytes 299d1c91
+ 00518ebc bytes 29210f91
- 00516cb4 ["INT_ADD", "register:40f0:8", ["const:516cb4:8", "const:4:8"]]
- 00516cb4 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00518ee4 ["INT_ADD", "register:40f0:8", ["const:518ee4:8", "const:4:8"]]
+ 00518ee4 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00516cb4 bytes 430b1d94
+ 00518ee4 bytes ff101d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa59bae8b264602da8fb656e7875e372"></a>

### [`00516d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516d18.md) → [`00518f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518f48.md) FUN_00518f48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00518f80",
      "incomplete_value": true,
      "site": "00518f80",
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
                "const:7d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00516d50",
      "incomplete_value": true,
      "site": "00516d50",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:3fd:8"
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
      "00518f70",
      "READ",
      [
        "storage",
        "002ab3fd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00518f70",
      "READ",
      [
        "storage",
        "002ac07d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00516d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516d18.md#insn-00516d30) · [`00516d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516d18.md#insn-00516d34) · [`00516d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516d18.md#insn-00516d5c)
- 新版 [`00518f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518f48.md#insn-00518f60) · [`00518f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518f48.md#insn-00518f64) · [`00518f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518f48.md#insn-00518f8c)

~~~diff
- 00516d30 ["COPY", "register:4048:8", ["const:2ab000:8"]]
+ 00518f60 ["COPY", "register:4048:8", ["const:2ac000:8"]]
- 00516d30 bytes a9ecffb0
+ 00518f60 bytes a9ecff90
- 00516d34 ["COPY", "tmp:0:8", ["const:3fd:8"]]
- 00516d34 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00516d34 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00516d34 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00518f64 ["COPY", "tmp:0:8", ["const:7d:8"]]
+ 00518f64 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00518f64 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00518f64 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00516d34 bytes 29f50f91
+ 00518f64 bytes 29f50191
- 00516d5c ["INT_ADD", "register:40f0:8", ["const:516d5c:8", "const:4:8"]]
- 00516d5c ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00518f8c ["INT_ADD", "register:40f0:8", ["const:518f8c:8", "const:4:8"]]
+ 00518f8c ["CALL", null, ["callee:00c5d2e0:8"]]
- 00516d5c bytes 190b1d94
+ 00518f8c bytes d5101d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f7ceeab338120c7f3823d091aa0f0d0"></a>

### [`00516dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516dc0.md) → [`00518ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ff0.md) FUN_00518ff0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00519018",
      "incomplete_value": true,
      "site": "00519028",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:73e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00516de8",
      "incomplete_value": true,
      "site": "00516df8",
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
                "const:2b0000:8"
              ],
              [
                "leaf",
                "const:a87:8"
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
      "00519018",
      "READ",
      [
        "storage",
        "002b0a87",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00519018",
      "READ",
      [
        "storage",
        "002b173e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00516dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516dc0.md#insn-00516dd8) · [`00516ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516dc0.md#insn-00516ddc) · [`00516e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516dc0.md#insn-00516e04)
- 新版 [`00519008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ff0.md#insn-00519008) · [`0051900c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ff0.md#insn-0051900c) · [`00519034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ff0.md#insn-00519034)

~~~diff
- 00516dd8 ["COPY", "register:4048:8", ["const:2b0000:8"]]
+ 00519008 ["COPY", "register:4048:8", ["const:2b1000:8"]]
- 00516dd8 bytes c9ecffd0
+ 00519008 bytes c9ecff90
- 00516ddc ["COPY", "tmp:0:8", ["const:a87:8"]]
- 00516ddc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00516ddc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00516ddc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0051900c ["COPY", "tmp:0:8", ["const:73e:8"]]
+ 0051900c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0051900c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0051900c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00516ddc bytes 291d2a91
+ 0051900c bytes 29f91c91
- 00516e04 ["INT_ADD", "register:40f0:8", ["const:516e04:8", "const:4:8"]]
- 00516e04 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00519034 ["INT_ADD", "register:40f0:8", ["const:519034:8", "const:4:8"]]
+ 00519034 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00516e04 bytes ef0a1d94
+ 00519034 bytes ab101d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fa8183c2ec7a07bcd523e07318e4ad3"></a>

### [`00516e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516e68.md) → [`00519098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519098.md) FUN_00519098

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 5件 [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 5件 [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005190e0",
      "incomplete_value": true,
      "site": "005190e0",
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
      "definition_site": "00516eb0",
      "incomplete_value": true,
      "site": "00516eb0",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005190e0",
      "incomplete_value": true,
      "site": "005190e0",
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
      "definition_site": "00516eb0",
      "incomplete_value": true,
      "site": "00516eb0",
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
      "005190c0",
      "READ",
      [
        "storage",
        "00c9c510",
        null,
        "pointer"
      ]
    ],
    [
      "005190cc",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "005190e0",
      "DATA",
      [
        "storage",
        "00c6a218",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "005190c0",
      "READ",
      [
        "storage",
        "00ca0230",
        null,
        "pointer"
      ]
    ],
    [
      "005190cc",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "005190e0",
      "DATA",
      [
        "storage",
        "00c6db38",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00516e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516e68.md#insn-00516e80) · [`00516e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516e68.md#insn-00516e84) · [`00516e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516e68.md#insn-00516e90)
- 新版 [`005190b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519098.md#insn-005190b0) · [`005190b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519098.md#insn-005190b4) · [`005190c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519098.md#insn-005190c0)

~~~diff
- 00516e80 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005190b0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00516e80 bytes 283c00d0
+ 005190b0 bytes 283c00f0
- 00516e84 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 005190b4 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00516e84 bytes 293c00d0
+ 005190b4 bytes 293c00d0
- 00516e90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:510:8"]]
- 00516e90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005190c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:230:8"]]
+ 005190c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00516e90 bytes 088942f9
+ 005190c0 bytes 081941f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6440be5e5b42770dd01f8a17b94a1f06"></a>

### [`0051715c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/0051715c.md) → [`0051938c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/0051938c.md) _ZNK5Botan10Extensions20get_extension_objectERKNS_3OIDE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5adf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adf0.md) · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 1件 [`00c5e710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e710.md) · 呼出先 1件 [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.37% / 新版 94.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00519484",
      "incomplete_value": false,
      "site": "005194a4",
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
            "const:977:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00517254",
      "incomplete_value": false,
      "site": "00517274",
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
            "const:d18:8"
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
      "definition_site": "0051948c",
      "incomplete_value": false,
      "site": "005194a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051725c",
      "incomplete_value": false,
      "site": "00517274",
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
            "const:3ce:8"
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
      "definition_site": "00519494",
      "incomplete_value": false,
      "site": "005194a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00517264",
      "incomplete_value": false,
      "site": "00517274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c1000:8"
          ],
          [
            "leaf",
            "const:341:8"
          ]
        ]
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
      "00519484",
      "PARAM",
      [
        "storage",
        "002a9d18",
        null,
        "string"
      ]
    ],
    [
      "0051948c",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "00519494",
      "PARAM",
      [
        "storage",
        "002c1341",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00519484",
      "PARAM",
      [
        "storage",
        "002aa977",
        null,
        "string"
      ]
    ],
    [
      "0051948c",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "00519494",
      "PARAM",
      [
        "storage",
        "002c200d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00517274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/0051715c.md#insn-00517274) · [`00517250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/0051715c.md#insn-00517250) · [`00517254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/0051715c.md#insn-00517254)
- 新版 [`005194a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/0051938c.md#insn-005194a4) · [`00519480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/0051938c.md#insn-00519480) · [`00519484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/0051938c.md#insn-00519484)

~~~diff
- 00517274 ["INT_ADD", "register:40f0:8", ["const:517274:8", "const:4:8"]]
- 00517274 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 005194a4 ["INT_ADD", "register:40f0:8", ["const:5194a4:8", "const:4:8"]]
+ 005194a4 ["CALL", null, ["callee:00c5d2a0:8"]]
- 00517274 bytes c3091d94
+ 005194a4 bytes 7f0f1d94
- 00517250 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00519480 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00517250 bytes 80ecffd0
+ 00519480 bytes 80ecffb0
- 00517254 ["COPY", "tmp:0:8", ["const:d18:8"]]
- 00517254 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00517254 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00517254 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00519484 ["COPY", "tmp:0:8", ["const:977:8"]]
+ 00519484 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00519484 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00519484 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00517254 bytes 00603491
+ 00519484 bytes 00dc2591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc164a386f3ba3ef83133d6fcd3651e6"></a>

### [`00517278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517278.md) → [`005194a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005194a8.md) _ZNK5Botan10Extensions10extensionsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b130.md) · 呼出先 3件 [`0054c45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c45c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 1件 [`00c5ea50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea50.md) · 呼出先 3件 [`0054e68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e68c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.06% / 新版 95.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005195c4",
      "incomplete_value": false,
      "site": "005195e4",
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
            "const:977:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00517394",
      "incomplete_value": false,
      "site": "005173b4",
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
            "const:d18:8"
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
      "definition_site": "005195cc",
      "incomplete_value": false,
      "site": "005195e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051739c",
      "incomplete_value": false,
      "site": "005173b4",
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
            "const:3ce:8"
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
      "definition_site": "005195d4",
      "incomplete_value": false,
      "site": "005195e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005173a4",
      "incomplete_value": false,
      "site": "005173b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c1000:8"
          ],
          [
            "leaf",
            "const:341:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005195c4",
      "PARAM",
      [
        "storage",
        "002a9d18",
        null,
        "string"
      ]
    ],
    [
      "005195cc",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "005195d4",
      "PARAM",
      [
        "storage",
        "002c1341",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005195c4",
      "PARAM",
      [
        "storage",
        "002aa977",
        null,
        "string"
      ]
    ],
    [
      "005195cc",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "005195d4",
      "PARAM",
      [
        "storage",
        "002c200d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005173b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517278.md#insn-005173b4) · [`005172f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517278.md#insn-005172f4) · [`0051732c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517278.md#insn-0051732c)
- 新版 [`005195e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005194a8.md#insn-005195e4) · [`00519524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005194a8.md#insn-00519524) · [`0051955c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/005194a8.md#insn-0051955c)

~~~diff
- 005173b4 ["INT_ADD", "register:40f0:8", ["const:5173b4:8", "const:4:8"]]
- 005173b4 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 005195e4 ["INT_ADD", "register:40f0:8", ["const:5195e4:8", "const:4:8"]]
+ 005195e4 ["CALL", null, ["callee:00c5d2a0:8"]]
- 005173b4 bytes 73091d94
+ 005195e4 bytes 2f0f1d94
- 005172f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005172f4 ["INT_ADD", "register:40f0:8", ["const:5172f4:8", "const:4:8"]]
- 005172f4 ["CALLIND", null, ["register:0:8"]]
+ 00519524 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00519524 ["INT_ADD", "register:40f0:8", ["const:519524:8", "const:4:8"]]
+ 00519524 ["CALLIND", null, ["register:0:8"]]
- 005172f4 bytes 00013fd6
+ 00519524 bytes 00013fd6
- 0051732c ["INT_ADD", "register:40f0:8", ["const:51732c:8", "const:4:8"]]
- 0051732c ["CALL", null, ["callee:0054e68c:8"]]
+ 0051955c ["INT_ADD", "register:40f0:8", ["const:51955c:8", "const:4:8"]]
+ 0051955c ["CALL", null, ["callee:0054e68c:8"]]
- 0051732c bytes 4cd40094
+ 0051955c bytes 4cd40094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-717cf929bdc2163f6a2ca66163e7e86f"></a>

### [`00517600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517600.md) → [`00519830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519830.md) _ZNK5Botan10Extensions11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0051244c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051244c.md) · 呼出先 9件 [`005177f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005177f8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0051467c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051467c.md) · 呼出先 9件 [`00519a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519a28.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.49% / 新版 96.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005199d0",
      "incomplete_value": false,
      "site": "005199f0",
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
            "const:977:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005177a0",
      "incomplete_value": false,
      "site": "005177c0",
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
            "const:d18:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005199d8",
      "incomplete_value": false,
      "site": "005199f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005177a8",
      "incomplete_value": false,
      "site": "005177c0",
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
            "const:3ce:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005199e0",
      "incomplete_value": false,
      "site": "005199f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005177b0",
      "incomplete_value": false,
      "site": "005177c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c1000:8"
          ],
          [
            "leaf",
            "const:341:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005199d0",
      "PARAM",
      [
        "storage",
        "002a9d18",
        null,
        "string"
      ]
    ],
    [
      "005199d8",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "005199e0",
      "PARAM",
      [
        "storage",
        "002c1341",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005199d0",
      "PARAM",
      [
        "storage",
        "002aa977",
        null,
        "string"
      ]
    ],
    [
      "005199d8",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "005199e0",
      "PARAM",
      [
        "storage",
        "002c200d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005177c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517600.md#insn-005177c0) · [`00517650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517600.md#insn-00517650) · [`00517664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517600.md#insn-00517664)
- 新版 [`005199f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519830.md#insn-005199f0) · [`00519880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519830.md#insn-00519880) · [`00519894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519830.md#insn-00519894)

~~~diff
- 005177c0 ["INT_ADD", "register:40f0:8", ["const:5177c0:8", "const:4:8"]]
- 005177c0 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 005199f0 ["INT_ADD", "register:40f0:8", ["const:5199f0:8", "const:4:8"]]
+ 005199f0 ["CALL", null, ["callee:00c5d2a0:8"]]
- 005177c0 bytes 70081d94
+ 005199f0 bytes 2c0e1d94
- 00517650 ["INT_ADD", "register:40f0:8", ["const:517650:8", "const:4:8"]]
- 00517650 ["CALL", null, ["callee:00519a28:8"]]
+ 00519880 ["INT_ADD", "register:40f0:8", ["const:519880:8", "const:4:8"]]
+ 00519880 ["CALL", null, ["callee:00519a28:8"]]
- 00517650 bytes 6a000094
+ 00519880 bytes 6a000094
- 00517664 ["COPY", "register:0:8", ["register:4040:8"]]
- 00517664 ["INT_ADD", "register:40f0:8", ["const:517664:8", "const:4:8"]]
- 00517664 ["CALLIND", null, ["register:0:8"]]
+ 00519894 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00519894 ["INT_ADD", "register:40f0:8", ["const:519894:8", "const:4:8"]]
+ 00519894 ["CALLIND", null, ["register:0:8"]]
- 00517664 bytes 00013fd6
+ 00519894 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbc89853ee65ecf51d19f3c106f399f8"></a>

### [`005177f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005177f8.md) → [`00519a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519a28.md) FUN_00519a28

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00517600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517600.md) [`0053c77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c77c.md) [`0054a634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a634.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 3件 [`00519830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519830.md) [`0053e9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e9ac.md) [`0054c864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c864.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.31% / 新版 95.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00519a64",
      "incomplete_value": true,
      "site": "00519a68",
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
      "definition_site": "00517834",
      "incomplete_value": true,
      "site": "00517838",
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
      "00519a54",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "00519a68",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00519a54",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "00519a68",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00517818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005177f8.md#insn-00517818) · [`00517824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005177f8.md#insn-00517824) · [`0051784c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005177f8.md#insn-0051784c)
- 新版 [`00519a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519a28.md#insn-00519a48) · [`00519a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519a28.md#insn-00519a54) · [`00519a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519a28.md#insn-00519a7c)

~~~diff
- 00517818 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00519a48 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00517818 bytes 283c00b0
+ 00519a48 bytes 283c00d0
- 00517824 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:70:8"]]
- 00517824 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00519a54 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d90:8"]]
+ 00519a54 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00517824 bytes 083940f9
+ 00519a54 bytes 08c946f9
- 0051784c ["INT_ADD", "register:40f0:8", ["const:51784c:8", "const:4:8"]]
- 0051784c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00519a7c ["INT_ADD", "register:40f0:8", ["const:519a7c:8", "const:4:8"]]
+ 00519a7c ["CALL", null, ["callee:00c5cae0:8"]]
- 0051784c bytes 5d061d94
+ 00519a7c bytes 190c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e69dacff42c10e67d2b767f9d4d64fd2"></a>

### [`005179c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md) → [`00519bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md) _ZN5Botan10Extensions11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00503adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md) [`00513620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513620.md) · 呼出先 21件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00517fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517fa4.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md)
- 新版 呼出元 2件 [`00505d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505d0c.md) [`00515850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515850.md) · 呼出先 21件 [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`0051a1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a1d4.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`0054dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.27% / 新版 97.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00519d60",
      "incomplete_value": true,
      "site": "00519d60",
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
                "register:40d0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00517b30",
      "incomplete_value": true,
      "site": "00517b30",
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
                "register:40d0:8"
              ],
              [
                "leaf",
                "const:a68:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "00519efc",
      "incomplete_value": true,
      "site": "00519efc",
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
                "register:40d0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00517ccc",
      "incomplete_value": true,
      "site": "00517ccc",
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
                "register:40d0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00519c78",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "00519d50",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00519da8",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00519c78",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "00519d50",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00519da8",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00517b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md#insn-00517b30) · [`00517ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md#insn-00517ccc) · [`00517a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md#insn-00517a1c)
- 新版 [`00519d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md#insn-00519d60) · [`00519efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md#insn-00519efc) · [`00519c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md#insn-00519c4c)

~~~diff
- 00517b30 ["COPY", "register:0:8", ["register:4048:8"]]
- 00517b30 ["INT_ADD", "register:40f0:8", ["const:517b30:8", "const:4:8"]]
- 00517b30 ["CALLIND", null, ["register:0:8"]]
+ 00519d60 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00519d60 ["INT_ADD", "register:40f0:8", ["const:519d60:8", "const:4:8"]]
+ 00519d60 ["CALLIND", null, ["register:0:8"]]
- 00517b30 bytes 20013fd6
+ 00519d60 bytes 20013fd6
- 00517ccc ["COPY", "register:0:8", ["register:4048:8"]]
- 00517ccc ["INT_ADD", "register:40f0:8", ["const:517ccc:8", "const:4:8"]]
- 00517ccc ["CALLIND", null, ["register:0:8"]]
+ 00519efc ["COPY", "register:0:8", ["register:4048:8"]]
+ 00519efc ["INT_ADD", "register:40f0:8", ["const:519efc:8", "const:4:8"]]
+ 00519efc ["CALLIND", null, ["register:0:8"]]
- 00517ccc bytes 20013fd6
+ 00519efc bytes 20013fd6
- 00517a1c ["INT_ADD", "register:40f0:8", ["const:517a1c:8", "const:4:8"]]
- 00517a1c ["CALL", null, ["callee:0053d9c4:8"]]
+ 00519c4c ["INT_ADD", "register:40f0:8", ["const:519c4c:8", "const:4:8"]]
+ 00519c4c ["CALL", null, ["callee:0053d9c4:8"]]
- 00517a1c bytes 5e8f0094
+ 00519c4c bytes 5e8f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f913547866c3fc7f414b4fd1d49f1d4"></a>

### [`00517fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517fa4.md) → [`0051a1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a1d4.md) FUN_0051a1d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005179c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00519bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md) · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.02% / 新版 93.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051a224",
      "incomplete_value": true,
      "site": "0051a224",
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
      "definition_site": "00517ff4",
      "incomplete_value": true,
      "site": "00517ff4",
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
      "0051a210",
      "READ",
      [
        "storage",
        "00c9c450",
        null,
        "pointer"
      ]
    ],
    [
      "0051a224",
      "DATA",
      [
        "storage",
        "00c6b768",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "0051a210",
      "READ",
      [
        "storage",
        "00ca0170",
        null,
        "pointer"
      ]
    ],
    [
      "0051a224",
      "DATA",
      [
        "storage",
        "00c6f088",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00517fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517fa4.md#insn-00517fd0) · [`00517fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517fa4.md#insn-00517fd8) · [`00517fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517fa4.md#insn-00517fe0)
- 新版 [`0051a200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a1d4.md#insn-0051a200) · [`0051a208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a1d4.md#insn-0051a208) · [`0051a210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a1d4.md#insn-0051a210)

~~~diff
- 00517fd0 ["INT_ADD", "register:40f0:8", ["const:517fd0:8", "const:4:8"]]
- 00517fd0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051a200 ["INT_ADD", "register:40f0:8", ["const:51a200:8", "const:4:8"]]
+ 0051a200 ["CALL", null, ["callee:00c5cae0:8"]]
- 00517fd0 bytes 7c041d94
+ 0051a200 bytes 380a1d94
- 00517fd8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0051a208 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00517fd8 bytes 283c00b0
+ 0051a208 bytes 283c00d0
- 00517fe0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:450:8"]]
- 00517fe0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0051a210 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:170:8"]]
+ 0051a210 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00517fe0 bytes 082942f9
+ 0051a210 bytes 08b940f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c00407623f69c706e9e024c31a5d1585"></a>

### [`00518098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518098.md) → [`0051a2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a2c8.md) _ZNK5Botan10Extensions11contents_toERNS_10Data_StoreES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b150.md) · 呼出先 6件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 1件 [`00c5ea70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea70.md) · 呼出先 6件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.28% / 新版 95.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051a448",
      "incomplete_value": false,
      "site": "0051a468",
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
            "const:977:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518218",
      "incomplete_value": false,
      "site": "00518238",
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
            "const:d18:8"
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
      "definition_site": "0051a450",
      "incomplete_value": false,
      "site": "0051a468",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518220",
      "incomplete_value": false,
      "site": "00518238",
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
            "const:3ce:8"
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
      "definition_site": "0051a458",
      "incomplete_value": false,
      "site": "0051a468",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c2000:8"
          ],
          [
            "leaf",
            "const:d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518228",
      "incomplete_value": false,
      "site": "00518238",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c1000:8"
          ],
          [
            "leaf",
            "const:341:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051a354",
      "PARAM",
      [
        "storage",
        "002b616e",
        null,
        "string"
      ]
    ],
    [
      "0051a448",
      "PARAM",
      [
        "storage",
        "002a9d18",
        null,
        "string"
      ]
    ],
    [
      "0051a450",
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
      "0051a354",
      "PARAM",
      [
        "storage",
        "002b6f4e",
        null,
        "string"
      ]
    ],
    [
      "0051a448",
      "PARAM",
      [
        "storage",
        "002aa977",
        null,
        "string"
      ]
    ],
    [
      "0051a450",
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

- 旧版 [`00518238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518098.md#insn-00518238) · [`005180d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518098.md#insn-005180d8) · [`00518104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518098.md#insn-00518104)
- 新版 [`0051a468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a2c8.md#insn-0051a468) · [`0051a308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a2c8.md#insn-0051a308) · [`0051a334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a2c8.md#insn-0051a334)

~~~diff
- 00518238 ["INT_ADD", "register:40f0:8", ["const:518238:8", "const:4:8"]]
- 00518238 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 0051a468 ["INT_ADD", "register:40f0:8", ["const:51a468:8", "const:4:8"]]
+ 0051a468 ["CALL", null, ["callee:00c5d2a0:8"]]
- 00518238 bytes d2051d94
+ 0051a468 bytes 8e0b1d94
- 005180d8 ["COPY", "tmp:0:8", ["const:16e:8"]]
- 005180d8 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
- 005180d8 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
- 005180d8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
+ 0051a308 ["COPY", "tmp:0:8", ["const:f4e:8"]]
+ 0051a308 ["INT_CARRY", "register:105:1", ["register:40a8:8", "tmp:0:8"]]
+ 0051a308 ["INT_SCARRY", "register:106:1", ["register:40a8:8", "tmp:0:8"]]
+ 0051a308 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "tmp:0:8"]]
- 005180d8 bytes b5ba0591
+ 0051a308 bytes b53a3d91
- 00518104 ["COPY", "register:0:8", ["register:4040:8"]]
- 00518104 ["INT_ADD", "register:40f0:8", ["const:518104:8", "const:4:8"]]
- 00518104 ["CALLIND", null, ["register:0:8"]]
+ 0051a334 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0051a334 ["INT_ADD", "register:40f0:8", ["const:51a334:8", "const:4:8"]]
+ 0051a334 ["CALLIND", null, ["register:0:8"]]
- 00518104 bytes 00013fd6
+ 0051a334 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8977fd5b2cf4c924af0eb193c23ef4a3"></a>

### [`00518510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518510.md) → [`0051a740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a740.md) _ZN5Botan14Cert_Extension17Basic_Constraints12decode_innerERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 8件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a30.md) [`00c59a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a40.md) [`00c59bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59bb0.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 8件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d350.md) [`00c5d360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d360.md) [`00c5d4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d4d0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.59% / 新版 93.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051a7a0",
      "incomplete_value": false,
      "site": "0051a7b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2cf000:8"
          ],
          [
            "leaf",
            "const:1f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518570",
      "incomplete_value": false,
      "site": "00518580",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ce000:8"
          ],
          [
            "leaf",
            "const:550:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 5
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051a7f4",
      "incomplete_value": true,
      "site": "0051a7f4",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005185c4",
      "incomplete_value": true,
      "site": "005185c4",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051a838",
      "incomplete_value": true,
      "site": "0051a838",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518608",
      "incomplete_value": true,
      "site": "00518608",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051a7a0",
      "PARAM",
      [
        "storage",
        "002ce550",
        null,
        null
      ]
    ],
    [
      "0051a7e4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0051a828",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051a7a0",
      "PARAM",
      [
        "storage",
        "002cf1f8",
        null,
        null
      ]
    ],
    [
      "0051a7e4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0051a828",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00518580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518510.md#insn-00518580) · [`005185c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518510.md#insn-005185c4) · [`00518608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518510.md#insn-00518608)
- 新版 [`0051a7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a740.md#insn-0051a7b0) · [`0051a7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a740.md#insn-0051a7f4) · [`0051a838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a740.md#insn-0051a838)

~~~diff
- 00518580 ["INT_ADD", "register:40f0:8", ["const:518580:8", "const:4:8"]]
- 00518580 ["CALL", null, ["callee:00c5e0b0:8"]]
+ 0051a7b0 ["INT_ADD", "register:40f0:8", ["const:51a7b0:8", "const:4:8"]]
+ 0051a7b0 ["CALL", null, ["callee:00c5e0b0:8"]]
- 00518580 bytes 84081d94
+ 0051a7b0 bytes 400e1d94
- 005185c4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005185c4 ["INT_ADD", "register:40f0:8", ["const:5185c4:8", "const:4:8"]]
- 005185c4 ["CALLIND", null, ["register:0:8"]]
+ 0051a7f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051a7f4 ["INT_ADD", "register:40f0:8", ["const:51a7f4:8", "const:4:8"]]
+ 0051a7f4 ["CALLIND", null, ["register:0:8"]]
- 005185c4 bytes 20013fd6
+ 0051a7f4 bytes 20013fd6
- 00518608 ["COPY", "register:0:8", ["register:4048:8"]]
- 00518608 ["INT_ADD", "register:40f0:8", ["const:518608:8", "const:4:8"]]
- 00518608 ["CALLIND", null, ["register:0:8"]]
+ 0051a838 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051a838 ["INT_ADD", "register:40f0:8", ["const:51a838:8", "const:4:8"]]
+ 0051a838 ["CALLIND", null, ["register:0:8"]]
- 00518608 bytes 20013fd6
+ 0051a838 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e85866c5a6c82e5454c895a27fff6ae1"></a>

### [`00518684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518684.md) → [`0051a8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a8b4.md) _ZNK5Botan14Cert_Extension17Basic_Constraints11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3e0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 79.49% / 新版 79.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051a8f0",
      "incomplete_value": true,
      "site": "0051a904",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:164:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005186c0",
      "incomplete_value": true,
      "site": "005186d4",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:451:8"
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
      "definition_site": "0051a8f4",
      "incomplete_value": true,
      "site": "0051a908",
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
      "definition_site": "005186c4",
      "incomplete_value": true,
      "site": "005186d8",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051a8f8",
      "incomplete_value": true,
      "site": "0051a90c",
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
      "definition_site": "005186c8",
      "incomplete_value": true,
      "site": "005186dc",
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
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051a8f0",
      "READ",
      [
        "storage",
        "002bb451",
        null,
        "string"
      ]
    ],
    [
      "0051a8f4",
      "READ",
      [
        "storage",
        "002bb45e",
        null,
        "string"
      ]
    ],
    [
      "0051a8f8",
      "READ",
      [
        "storage",
        "002c2be0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0051a8f0",
      "READ",
      [
        "storage",
        "002bc164",
        null,
        "string"
      ]
    ],
    [
      "0051a8f4",
      "READ",
      [
        "storage",
        "002bc171",
        null,
        "string"
      ]
    ],
    [
      "0051a8f8",
      "READ",
      [
        "storage",
        "002c3890",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005186b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518684.md#insn-005186b0) · [`005186b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518684.md#insn-005186b4) · [`005186b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518684.md#insn-005186b8)
- 新版 [`0051a8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a8b4.md#insn-0051a8e0) · [`0051a8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a8b4.md#insn-0051a8e4) · [`0051a8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051a8b4.md#insn-0051a8e8)

~~~diff
- 005186b0 ["INT_ADD", "register:40f0:8", ["const:5186b0:8", "const:4:8"]]
- 005186b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051a8e0 ["INT_ADD", "register:40f0:8", ["const:51a8e0:8", "const:4:8"]]
+ 0051a8e0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005186b0 bytes c4021d94
+ 0051a8e0 bytes 80081d94
- 005186b4 ["COPY", "register:4040:8", ["const:2bb000:8"]]
+ 0051a8e4 ["COPY", "register:4040:8", ["const:2bc000:8"]]
- 005186b4 bytes 08edfff0
+ 0051a8e4 bytes 08edffd0
- 005186b8 ["COPY", "tmp:0:8", ["const:451:8"]]
- 005186b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005186b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005186b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0051a8e8 ["COPY", "tmp:0:8", ["const:164:8"]]
+ 0051a8e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0051a8e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0051a8e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005186b8 bytes 08451191
+ 0051a8e8 bytes 08910591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe6345f68dd2a7531c9ad85e6ceb7655"></a>

### [`00518808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518808.md) → [`0051aa38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051aa38.md) _ZNK5Botan14Cert_Extension9Key_Usage12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.07% / 新版 99.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051ad00",
      "incomplete_value": false,
      "site": "0051ad08",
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
            "const:971:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518ad0",
      "incomplete_value": false,
      "site": "00518ad8",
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
            "const:cba:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051ad38",
      "incomplete_value": true,
      "site": "0051ad44",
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
                "const:de8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518b08",
      "incomplete_value": true,
      "site": "00518b14",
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
                "const:c8:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051ad34",
      "incomplete_value": false,
      "site": "0051ad44",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00518b04",
      "incomplete_value": false,
      "site": "00518b14",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 15,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051ad00",
      "PARAM",
      [
        "storage",
        "002b0cba",
        null,
        "string"
      ]
    ],
    [
      "0051ad34",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0051ad38",
      "READ",
      [
        "storage",
        "00c9c0c8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051ad00",
      "PARAM",
      [
        "storage",
        "002b1971",
        null,
        "string"
      ]
    ],
    [
      "0051ad34",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0051ad38",
      "READ",
      [
        "storage",
        "00c9fde8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00518ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518808.md#insn-00518ad8) · [`00518b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518808.md#insn-00518b14) · [`0051886c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518808.md#insn-0051886c)
- 新版 [`0051ad08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051aa38.md#insn-0051ad08) · [`0051ad44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051aa38.md#insn-0051ad44) · [`0051aa9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051aa38.md#insn-0051aa9c)

~~~diff
- 00518ad8 ["INT_ADD", "register:40f0:8", ["const:518ad8:8", "const:4:8"]]
- 00518ad8 ["CALL", null, ["callee:00440378:8"]]
+ 0051ad08 ["INT_ADD", "register:40f0:8", ["const:51ad08:8", "const:4:8"]]
+ 0051ad08 ["CALL", null, ["callee:00440378:8"]]
- 00518ad8 bytes 9c95fc97
+ 0051ad08 bytes 9c95fc97
- 00518b14 ["INT_ADD", "register:40f0:8", ["const:518b14:8", "const:4:8"]]
- 00518b14 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0051ad44 ["INT_ADD", "register:40f0:8", ["const:51ad44:8", "const:4:8"]]
+ 0051ad44 ["CALL", null, ["callee:00c5cb60:8"]]
- 00518b14 bytes cb011d94
+ 0051ad44 bytes 87071d94
- 0051886c ["INT_ADD", "register:40f0:8", ["const:51886c:8", "const:4:8"]]
- 0051886c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051aa9c ["INT_ADD", "register:40f0:8", ["const:51aa9c:8", "const:4:8"]]
+ 0051aa9c ["CALL", null, ["callee:00c5cae0:8"]]
- 0051886c bytes 55021d94
+ 0051aa9c bytes 11081d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3811bafb435a40d2411cf405380f478"></a>

### [`00518bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518bdc.md) → [`0051ae0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051ae0c.md) _ZN5Botan14Cert_Extension9Key_Usage12decode_innerERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 11件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 91.14% / 新版 91.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 2件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051b0c4",
      "incomplete_value": true,
      "site": "0051b0c4",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518e94",
      "incomplete_value": true,
      "site": "00518e94",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051b108",
      "incomplete_value": true,
      "site": "0051b108",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518ed8",
      "incomplete_value": true,
      "site": "00518ed8",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051b148",
      "incomplete_value": false,
      "site": "0051b150",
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
            "const:5f3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00518f18",
      "incomplete_value": false,
      "site": "00518f20",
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
            "const:93c:8"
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
      "0051aef8",
      "READ",
      [
        "storage",
        "002c2340",
        null,
        null
      ]
    ],
    [
      "0051af00",
      "READ",
      [
        "storage",
        "002c24f0",
        null,
        null
      ]
    ],
    [
      "0051af08",
      "READ",
      [
        "storage",
        "002c28d0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0051aef8",
      "READ",
      [
        "storage",
        "002c2ff0",
        null,
        null
      ]
    ],
    [
      "0051af00",
      "READ",
      [
        "storage",
        "002c31a0",
        null,
        null
      ]
    ],
    [
      "0051af08",
      "READ",
      [
        "storage",
        "002c3580",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00518e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518bdc.md#insn-00518e94) · [`00518ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518bdc.md#insn-00518ed8) · [`00518f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00518/00518bdc.md#insn-00518f20)
- 新版 [`0051b0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051ae0c.md#insn-0051b0c4) · [`0051b108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051ae0c.md#insn-0051b108) · [`0051b150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051a/0051ae0c.md#insn-0051b150)

~~~diff
- 00518e94 ["COPY", "register:0:8", ["register:4048:8"]]
- 00518e94 ["INT_ADD", "register:40f0:8", ["const:518e94:8", "const:4:8"]]
- 00518e94 ["CALLIND", null, ["register:0:8"]]
+ 0051b0c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051b0c4 ["INT_ADD", "register:40f0:8", ["const:51b0c4:8", "const:4:8"]]
+ 0051b0c4 ["CALLIND", null, ["register:0:8"]]
- 00518e94 bytes 20013fd6
+ 0051b0c4 bytes 20013fd6
- 00518ed8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00518ed8 ["INT_ADD", "register:40f0:8", ["const:518ed8:8", "const:4:8"]]
- 00518ed8 ["CALLIND", null, ["register:0:8"]]
+ 0051b108 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051b108 ["INT_ADD", "register:40f0:8", ["const:51b108:8", "const:4:8"]]
+ 0051b108 ["CALLIND", null, ["register:0:8"]]
- 00518ed8 bytes 20013fd6
+ 0051b108 bytes 20013fd6
- 00518f20 ["INT_ADD", "register:40f0:8", ["const:518f20:8", "const:4:8"]]
- 00518f20 ["CALL", null, ["callee:00440378:8"]]
+ 0051b150 ["INT_ADD", "register:40f0:8", ["const:51b150:8", "const:4:8"]]
+ 0051b150 ["CALL", null, ["callee:00440378:8"]]
- 00518f20 bytes 8a94fc97
+ 0051b150 bytes 8a94fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1e157531ac12bd5a0e9783c24f26fa0"></a>

### [`00519090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519090.md) → [`0051b2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b2c0.md) _ZNK5Botan14Cert_Extension9Key_Usage11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.80% / 新版 87.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051b2f8",
      "incomplete_value": true,
      "site": "0051b2f8",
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
                "const:82a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005190c8",
      "incomplete_value": true,
      "site": "005190c8",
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
                "const:bcb:8"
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
      "definition_site": "0051b2f0",
      "incomplete_value": true,
      "site": "0051b2fc",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005190c0",
      "incomplete_value": true,
      "site": "005190cc",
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
                "const:7:8"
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
      "0051b2e0",
      "READ",
      [
        "storage",
        "002a9bcb",
        null,
        "string"
      ]
    ],
    [
      "0051b2f0",
      "READ",
      [
        "storage",
        "002a9bd2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051b2e0",
      "READ",
      [
        "storage",
        "002aa82a",
        null,
        "string"
      ]
    ],
    [
      "0051b2f0",
      "READ",
      [
        "storage",
        "002aa831",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005190a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519090.md#insn-005190a4) · [`005190a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519090.md#insn-005190a8) · [`005190dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519090.md#insn-005190dc)
- 新版 [`0051b2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b2c0.md#insn-0051b2d4) · [`0051b2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b2c0.md#insn-0051b2d8) · [`0051b30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b2c0.md#insn-0051b30c)

~~~diff
- 005190a4 ["COPY", "register:4048:8", ["const:2a9000:8"]]
+ 0051b2d4 ["COPY", "register:4048:8", ["const:2aa000:8"]]
- 005190a4 bytes 89ecff90
+ 0051b2d4 bytes 69ecfff0
- 005190a8 ["COPY", "tmp:0:8", ["const:bcb:8"]]
- 005190a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005190a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005190a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0051b2d8 ["COPY", "tmp:0:8", ["const:82a:8"]]
+ 0051b2d8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0051b2d8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0051b2d8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005190a8 bytes 292d2f91
+ 0051b2d8 bytes 29a92091
- 005190dc ["INT_ADD", "register:40f0:8", ["const:5190dc:8", "const:4:8"]]
- 005190dc ["CALL", null, ["callee:00c5d3e0:8"]]
+ 0051b30c ["INT_ADD", "register:40f0:8", ["const:51b30c:8", "const:4:8"]]
+ 0051b30c ["CALL", null, ["callee:00c5d3e0:8"]]
- 005190dc bytes 79021d94
+ 0051b30c bytes 35081d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e889f06faf3df49f6e07bb5feb23a54"></a>

### [`00519360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519360.md) → [`0051b590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b590.md) _ZNK5Botan14Cert_Extension14Subject_Key_ID11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ae20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e740.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 80.49% / 新版 80.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051b5cc",
      "incomplete_value": true,
      "site": "0051b5dc",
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
                "const:729:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051939c",
      "incomplete_value": true,
      "site": "005193ac",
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
                "const:a25:8"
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
      "definition_site": "0051b5d0",
      "incomplete_value": true,
      "site": "0051b5e0",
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
                "const:b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005193a0",
      "incomplete_value": true,
      "site": "005193b0",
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
                "const:b:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0051b5d4",
      "incomplete_value": true,
      "site": "0051b5e4",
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
                "const:3c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005193a4",
      "incomplete_value": true,
      "site": "005193b4",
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
                "const:710:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051b5cc",
      "READ",
      [
        "storage",
        "002b2a25",
        null,
        "string"
      ]
    ],
    [
      "0051b5d0",
      "READ",
      [
        "storage",
        "002b2a30",
        null,
        "string"
      ]
    ],
    [
      "0051b5d4",
      "READ",
      [
        "storage",
        "002c2710",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0051b5cc",
      "READ",
      [
        "storage",
        "002b3729",
        null,
        "string"
      ]
    ],
    [
      "0051b5d0",
      "READ",
      [
        "storage",
        "002b3734",
        null,
        "string"
      ]
    ],
    [
      "0051b5d4",
      "READ",
      [
        "storage",
        "002c33c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051938c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519360.md#insn-0051938c) · [`00519390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519360.md#insn-00519390) · [`00519394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519360.md#insn-00519394)
- 新版 [`0051b5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b590.md#insn-0051b5bc) · [`0051b5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b590.md#insn-0051b5c0) · [`0051b5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b590.md#insn-0051b5c4)

~~~diff
- 0051938c ["INT_ADD", "register:40f0:8", ["const:51938c:8", "const:4:8"]]
- 0051938c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051b5bc ["INT_ADD", "register:40f0:8", ["const:51b5bc:8", "const:4:8"]]
+ 0051b5bc ["CALL", null, ["callee:00c5cae0:8"]]
- 0051938c bytes 8dff1c94
+ 0051b5bc bytes 49051d94
- 00519390 ["COPY", "register:4040:8", ["const:2b2000:8"]]
+ 0051b5c0 ["COPY", "register:4040:8", ["const:2b3000:8"]]
- 00519390 bytes c8ecffb0
+ 0051b5c0 bytes c8ecff90
- 00519394 ["COPY", "tmp:0:8", ["const:a25:8"]]
- 00519394 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00519394 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00519394 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0051b5c4 ["COPY", "tmp:0:8", ["const:729:8"]]
+ 0051b5c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0051b5c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0051b5c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00519394 bytes 08952891
+ 0051b5c4 bytes 08a51c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c7c4554dfe6a7acf302255f43433a47"></a>

### [`00519430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519430.md) → [`0051b660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b660.md) _ZN5Botan14Cert_Extension14Subject_Key_IDC2ERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEERKNS2_12basic_stringIcNS2_11char_traitsIcEENS4_IcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b070.md) · 呼出先 7件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5e990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e990.md) · 呼出先 7件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.46% / 新版 97.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051b6a0",
      "incomplete_value": true,
      "site": "0051b6a8",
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
      "definition_site": "00519470",
      "incomplete_value": true,
      "site": "00519478",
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
    "ordinal": 14,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051b69c",
      "READ",
      [
        "storage",
        "00c9c4e0",
        null,
        "pointer"
      ]
    ],
    [
      "0051b6a8",
      "DATA",
      [
        "storage",
        "00c68d58",
        null,
        "undefined1[96]"
      ]
    ]
  ],
  "added": [
    [
      "0051b69c",
      "READ",
      [
        "storage",
        "00ca0200",
        null,
        "pointer"
      ]
    ],
    [
      "0051b6a8",
      "DATA",
      [
        "storage",
        "00c6c678",
        null,
        "undefined1[96]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00519454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519430.md#insn-00519454) · [`0051946c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519430.md#insn-0051946c) · [`00519494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519430.md#insn-00519494)
- 新版 [`0051b684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b660.md#insn-0051b684) · [`0051b69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b660.md#insn-0051b69c) · [`0051b6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b660.md#insn-0051b6c4)

~~~diff
- 00519454 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0051b684 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00519454 bytes 093c00f0
+ 0051b684 bytes 293c00b0
- 0051946c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:4e0:8"]]
- 0051946c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0051b69c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:200:8"]]
+ 0051b69c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0051946c bytes 297142f9
+ 0051b69c bytes 290141f9
- 00519494 ["INT_ADD", "register:40f0:8", ["const:519494:8", "const:4:8"]]
- 00519494 ["CALL", null, ["callee:00c5dac0:8"]]
+ 0051b6c4 ["INT_ADD", "register:40f0:8", ["const:51b6c4:8", "const:4:8"]]
+ 0051b6c4 ["CALL", null, ["callee:00c5dac0:8"]]
- 00519494 bytes 43031d94
+ 0051b6c4 bytes ff081d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2e365149686c442179bfc86cb82f6b4"></a>

### [`00519790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519790.md) → [`0051b9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b9c0.md) _ZN5Botan14Cert_Extension16Authority_Key_ID12decode_innerERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0050b028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b028.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a30.md) [`00c59bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59bb0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0050d258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d258.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d350.md) [`00c5d4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d4d0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.03% / 新版 94.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051ba54",
      "incomplete_value": true,
      "site": "0051ba54",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00519824",
      "incomplete_value": true,
      "site": "00519824",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051ba98",
      "incomplete_value": true,
      "site": "0051ba98",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00519868",
      "incomplete_value": true,
      "site": "00519868",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051ba44",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0051ba88",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051ba44",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0051ba88",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00519824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519790.md#insn-00519824) · [`00519868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519790.md#insn-00519868) · [`005197b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519790.md#insn-005197b8)
- 新版 [`0051ba54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b9c0.md#insn-0051ba54) · [`0051ba98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b9c0.md#insn-0051ba98) · [`0051b9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051b9c0.md#insn-0051b9e8)

~~~diff
- 00519824 ["COPY", "register:0:8", ["register:4048:8"]]
- 00519824 ["INT_ADD", "register:40f0:8", ["const:519824:8", "const:4:8"]]
- 00519824 ["CALLIND", null, ["register:0:8"]]
+ 0051ba54 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051ba54 ["INT_ADD", "register:40f0:8", ["const:51ba54:8", "const:4:8"]]
+ 0051ba54 ["CALLIND", null, ["register:0:8"]]
- 00519824 bytes 20013fd6
+ 0051ba54 bytes 20013fd6
- 00519868 ["COPY", "register:0:8", ["register:4048:8"]]
- 00519868 ["INT_ADD", "register:40f0:8", ["const:519868:8", "const:4:8"]]
- 00519868 ["CALLIND", null, ["register:0:8"]]
+ 0051ba98 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051ba98 ["INT_ADD", "register:40f0:8", ["const:51ba98:8", "const:4:8"]]
+ 0051ba98 ["CALLIND", null, ["register:0:8"]]
- 00519868 bytes 20013fd6
+ 0051ba98 bytes 20013fd6
- 005197b8 ["INT_ADD", "register:40f0:8", ["const:5197b8:8", "const:4:8"]]
- 005197b8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 0051b9e8 ["INT_ADD", "register:40f0:8", ["const:51b9e8:8", "const:4:8"]]
+ 0051b9e8 ["CALL", null, ["callee:00c5d4d0:8"]]
- 005197b8 bytes fe001d94
+ 0051b9e8 bytes ba061d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2614bd02704c5a792d8c1c1d7112ccfe"></a>

### [`005198d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/005198d8.md) → [`0051bb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bb08.md) _ZNK5Botan14Cert_Extension16Authority_Key_ID11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ae20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e740.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051bb50",
      "incomplete_value": true,
      "site": "0051bb60",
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
                "const:2bd000:8"
              ],
              [
                "leaf",
                "const:1e1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00519920",
      "incomplete_value": true,
      "site": "00519930",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:4ce:8"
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
      "definition_site": "0051bb54",
      "incomplete_value": true,
      "site": "0051bb64",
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
      "definition_site": "00519924",
      "incomplete_value": true,
      "site": "00519934",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051bb58",
      "incomplete_value": true,
      "site": "0051bb68",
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
      "definition_site": "00519928",
      "incomplete_value": true,
      "site": "00519938",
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
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051bb50",
      "READ",
      [
        "storage",
        "002bc4ce",
        null,
        "string"
      ]
    ],
    [
      "0051bb54",
      "READ",
      [
        "storage",
        "002bc4db",
        null,
        "string"
      ]
    ],
    [
      "0051bb58",
      "READ",
      [
        "storage",
        "002c2be0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0051bb50",
      "READ",
      [
        "storage",
        "002bd1e1",
        null,
        "string"
      ]
    ],
    [
      "0051bb54",
      "READ",
      [
        "storage",
        "002bd1ee",
        null,
        "string"
      ]
    ],
    [
      "0051bb58",
      "READ",
      [
        "storage",
        "002c3890",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00519910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/005198d8.md#insn-00519910) · [`00519914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/005198d8.md#insn-00519914) · [`00519918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/005198d8.md#insn-00519918)
- 新版 [`0051bb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bb08.md#insn-0051bb40) · [`0051bb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bb08.md#insn-0051bb44) · [`0051bb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051b/0051bb08.md#insn-0051bb48)

~~~diff
- 00519910 ["INT_ADD", "register:40f0:8", ["const:519910:8", "const:4:8"]]
- 00519910 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051bb40 ["INT_ADD", "register:40f0:8", ["const:51bb40:8", "const:4:8"]]
+ 0051bb40 ["CALL", null, ["callee:00c5cae0:8"]]
- 00519910 bytes 2cfe1c94
+ 0051bb40 bytes e8031d94
- 00519914 ["COPY", "register:4040:8", ["const:2bc000:8"]]
+ 0051bb44 ["COPY", "register:4040:8", ["const:2bd000:8"]]
- 00519914 bytes 08edfff0
+ 0051bb44 bytes 08edffd0
- 00519918 ["COPY", "tmp:0:8", ["const:4ce:8"]]
- 00519918 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00519918 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00519918 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0051bb48 ["COPY", "tmp:0:8", ["const:1e1:8"]]
+ 0051bb48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0051bb48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0051bb48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00519918 bytes 08391391
+ 0051bb48 bytes 08850791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fce283e1ab6300a1b90906127a66e40"></a>

### [`0051a3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a3b8.md) → [`0051c5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c5e8.md) _ZNK5Botan14Cert_Extension18Extended_Key_Usage11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b30.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d450.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.54% / 新版 92.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051c62c",
      "incomplete_value": true,
      "site": "0051c644",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:f14:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a3fc",
      "incomplete_value": true,
      "site": "0051a414",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:1e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051c628",
      "incomplete_value": true,
      "site": "0051c644",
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
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a3f8",
      "incomplete_value": true,
      "site": "0051a414",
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
                "const:4e0:8"
              ]
            ]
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
      "0051c628",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ],
    [
      "0051c62c",
      "READ",
      [
        "storage",
        "002ba1e0",
        null,
        "string"
      ]
    ],
    [
      "0051c630",
      "READ",
      [
        "storage",
        "002ba1ef",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051c628",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ],
    [
      "0051c62c",
      "READ",
      [
        "storage",
        "002baf14",
        null,
        "string"
      ]
    ],
    [
      "0051c630",
      "READ",
      [
        "storage",
        "002baf23",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051a3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a3b8.md#insn-0051a3ec) · [`0051a3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a3b8.md#insn-0051a3f4) · [`0051a3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a3b8.md#insn-0051a3f8)
- 新版 [`0051c61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c5e8.md#insn-0051c61c) · [`0051c624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c5e8.md#insn-0051c624) · [`0051c628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c5e8.md#insn-0051c628)

~~~diff
- 0051a3ec ["COPY", "register:4040:8", ["const:2c2000:8"]]
+ 0051c61c ["COPY", "register:4040:8", ["const:2c3000:8"]]
- 0051a3ec bytes 48edff90
+ 0051c61c bytes 28edfff0
- 0051a3f4 ["COPY", "tmp:0:8", ["const:1e0:8"]]
- 0051a3f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0051a3f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0051a3f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0051c624 ["COPY", "tmp:0:8", ["const:f14:8"]]
+ 0051c624 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0051c624 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0051c624 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0051a3f4 bytes 29810791
+ 0051c624 bytes 29513c91
- 0051a3f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:4e0:8"]]
- 0051a3f8 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
- 0051a3f8 ["COPY", "register:5030:8", ["const:0:8"]]
- 0051a3f8 ["COPY", "register:5038:8", ["const:0:8"]]
+ 0051c628 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:190:8"]]
+ 0051c628 ["LOAD", "register:5020:16", ["const:1b1:8", "tmp:0:8"]]
+ 0051c628 ["COPY", "register:5030:8", ["const:0:8"]]
+ 0051c628 ["COPY", "register:5038:8", ["const:0:8"]]
- 0051a3f8 bytes 0139c13d
+ 0051c628 bytes 0165c03d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0acdc05cb148dc9c20123fbd7a297648"></a>

### [`0051a508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a508.md) → [`0051c738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c738.md) _ZNK5Botan14Cert_Extension16Name_Constraints12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 77.50% / 新版 77.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051c778",
      "incomplete_value": true,
      "site": "0051c78c",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:2ea:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a548",
      "incomplete_value": true,
      "site": "0051a55c",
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
                "const:2a5000:8"
              ],
              [
                "leaf",
                "const:640:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0051c77c",
      "incomplete_value": true,
      "site": "0051c790",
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
                "const:9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a54c",
      "incomplete_value": true,
      "site": "0051a560",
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
                "const:9:8"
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
      "definition_site": "0051c780",
      "incomplete_value": true,
      "site": "0051c794",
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
                "const:4d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a550",
      "incomplete_value": true,
      "site": "0051a564",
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
                "const:820:8"
              ]
            ]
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
      "0051c778",
      "READ",
      [
        "storage",
        "002a5640",
        null,
        "string"
      ]
    ],
    [
      "0051c77c",
      "READ",
      [
        "storage",
        "002a5649",
        null,
        "string"
      ]
    ],
    [
      "0051c780",
      "READ",
      [
        "storage",
        "002c2820",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0051c778",
      "READ",
      [
        "storage",
        "002a62ea",
        null,
        "string"
      ]
    ],
    [
      "0051c77c",
      "READ",
      [
        "storage",
        "002a62f3",
        null,
        "string"
      ]
    ],
    [
      "0051c780",
      "READ",
      [
        "storage",
        "002c34d0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051a5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a508.md#insn-0051a5a0) · [`0051a52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a508.md#insn-0051a52c) · [`0051a538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a508.md#insn-0051a538)
- 新版 [`0051c7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c738.md#insn-0051c7d0) · [`0051c75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c738.md#insn-0051c75c) · [`0051c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c738.md#insn-0051c768)

~~~diff
- 0051a5a0 ["INT_ADD", "register:40f0:8", ["const:51a5a0:8", "const:4:8"]]
- 0051a5a0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0051c7d0 ["INT_ADD", "register:40f0:8", ["const:51c7d0:8", "const:4:8"]]
+ 0051c7d0 ["CALL", null, ["callee:00c5cb60:8"]]
- 0051a5a0 bytes 28fb1c94
+ 0051c7d0 bytes e4001d94
- 0051a52c ["INT_ADD", "register:40f0:8", ["const:51a52c:8", "const:4:8"]]
- 0051a52c ["CALL", null, ["callee:00c5cb40:8"]]
+ 0051c75c ["INT_ADD", "register:40f0:8", ["const:51c75c:8", "const:4:8"]]
+ 0051c75c ["CALL", null, ["callee:00c5cb40:8"]]
- 0051a52c bytes 3dfb1c94
+ 0051c75c bytes f9001d94
- 0051a538 ["INT_ADD", "register:40f0:8", ["const:51a538:8", "const:4:8"]]
- 0051a538 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051c768 ["INT_ADD", "register:40f0:8", ["const:51c768:8", "const:4:8"]]
+ 0051c768 ["CALL", null, ["callee:00c5cae0:8"]]
- 0051a538 bytes 22fb1c94
+ 0051c768 bytes de001d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-596baf9e9434d4e93d56472d2a2c695a"></a>

### [`0051a5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md) → [`0051c820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c820.md) _ZN5Botan14Cert_Extension16Name_Constraints12decode_innerERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) · 呼出先 18件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0051ad44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051ad44.md) [`0051af0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051af0c.md) [`0051b034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)
- 新版 呼出元 1件 [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) · 呼出先 18件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0051cf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cf74.md) [`0051d13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d13c.md) [`0051d264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d264.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.51% / 新版 94.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 4件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051c978",
      "incomplete_value": true,
      "site": "0051c978",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a748",
      "incomplete_value": true,
      "site": "0051a748",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051c9a4",
      "incomplete_value": true,
      "site": "0051c9a4",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a774",
      "incomplete_value": true,
      "site": "0051a774",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051c9e8",
      "incomplete_value": true,
      "site": "0051c9e8",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051a7b8",
      "incomplete_value": true,
      "site": "0051a7b8",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051c968",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0051c994",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0051c9d8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051c968",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0051c994",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0051c9d8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051a748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md#insn-0051a748) · [`0051a774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md#insn-0051a774) · [`0051a7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a5f0.md#insn-0051a7b8)
- 新版 [`0051c978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c820.md#insn-0051c978) · [`0051c9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c820.md#insn-0051c9a4) · [`0051c9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c820.md#insn-0051c9e8)

~~~diff
- 0051a748 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051a748 ["INT_ADD", "register:40f0:8", ["const:51a748:8", "const:4:8"]]
- 0051a748 ["CALLIND", null, ["register:0:8"]]
+ 0051c978 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051c978 ["INT_ADD", "register:40f0:8", ["const:51c978:8", "const:4:8"]]
+ 0051c978 ["CALLIND", null, ["register:0:8"]]
- 0051a748 bytes 20013fd6
+ 0051c978 bytes 20013fd6
- 0051a774 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051a774 ["INT_ADD", "register:40f0:8", ["const:51a774:8", "const:4:8"]]
- 0051a774 ["CALLIND", null, ["register:0:8"]]
+ 0051c9a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051c9a4 ["INT_ADD", "register:40f0:8", ["const:51c9a4:8", "const:4:8"]]
+ 0051c9a4 ["CALLIND", null, ["register:0:8"]]
- 0051a774 bytes 20013fd6
+ 0051c9a4 bytes 20013fd6
- 0051a7b8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051a7b8 ["INT_ADD", "register:40f0:8", ["const:51a7b8:8", "const:4:8"]]
- 0051a7b8 ["CALLIND", null, ["register:0:8"]]
+ 0051c9e8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051c9e8 ["INT_ADD", "register:40f0:8", ["const:51c9e8:8", "const:4:8"]]
+ 0051c9e8 ["CALLIND", null, ["register:0:8"]]
- 0051a7b8 bytes 20013fd6
+ 0051c9e8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-731d272f6b519a9cade275b90f7f8edc"></a>

### [`0051b19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b19c.md) → [`0051d3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d3cc.md) _ZNK5Botan14Cert_Extension16Name_Constraints11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 12件 [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00509768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509768.md) [`005485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005485c8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`0050b998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b998.md) [`0054a7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a7f8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 91.50% / 新版 91.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 5件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051d420",
      "incomplete_value": true,
      "site": "0051d424",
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
                "const:4c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051b1f0",
      "incomplete_value": true,
      "site": "0051b1f4",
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
                "const:810:8"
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
      "definition_site": "0051d4ec",
      "incomplete_value": true,
      "site": "0051d4f0",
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
                "const:740:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051b2bc",
      "incomplete_value": true,
      "site": "0051b2c0",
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
                "const:a90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051d5b0",
      "incomplete_value": true,
      "site": "0051d5b8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051b380",
      "incomplete_value": true,
      "site": "0051b388",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
      "0051d420",
      "READ",
      [
        "storage",
        "002c2810",
        null,
        null
      ]
    ],
    [
      "0051d45c",
      "READ",
      [
        "storage",
        "002a8d3f",
        null,
        "string"
      ]
    ],
    [
      "0051d45c",
      "READ",
      [
        "storage",
        "002a8d4f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051d420",
      "READ",
      [
        "storage",
        "002c34c0",
        null,
        null
      ]
    ],
    [
      "0051d45c",
      "READ",
      [
        "storage",
        "002a999e",
        null,
        "string"
      ]
    ],
    [
      "0051d45c",
      "READ",
      [
        "storage",
        "002a99ae",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051b1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b19c.md#insn-0051b1d4) · [`0051b1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b19c.md#insn-0051b1e4) · [`0051b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b19c.md#insn-0051b1e8)
- 新版 [`0051d404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d3cc.md#insn-0051d404) · [`0051d414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d3cc.md#insn-0051d414) · [`0051d418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d3cc.md#insn-0051d418)

~~~diff
- 0051b1d4 ["INT_ADD", "register:40f0:8", ["const:51b1d4:8", "const:4:8"]]
- 0051b1d4 ["CALL", null, ["callee:00453e50:8"]]
+ 0051d404 ["INT_ADD", "register:40f0:8", ["const:51d404:8", "const:4:8"]]
+ 0051d404 ["CALL", null, ["callee:00453e50:8"]]
- 0051b1d4 bytes 93dafc97
+ 0051d404 bytes 93dafc97
- 0051b1e4 ["COPY", "register:4040:8", ["const:2c2000:8"]]
+ 0051d414 ["COPY", "register:4040:8", ["const:2c3000:8"]]
- 0051b1e4 bytes 28edfff0
+ 0051d414 bytes 28edffd0
- 0051b1e8 ["COPY", "register:40c8:8", ["const:2a8000:8"]]
+ 0051d418 ["COPY", "register:40c8:8", ["const:2a9000:8"]]
- 0051b1e8 bytes 79ecffb0
+ 0051d418 bytes 79ecff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d055e767f8c1d739ed7d82175719761"></a>

### [`0051b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b48c.md) → [`0051d6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d6bc.md) _ZN5Botan14Cert_Extension16Name_Constraints8validateERKNS_16X509_CertificateES4_RKNSt6__ndk16vectorINS5_10shared_ptrIS3_EENS5_9allocatorIS8_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00540c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c2c.md) [`0054cf0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf0c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00542e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e5c.md) [`0054f13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f13c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.95% / 新版 97.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051d8a4",
      "incomplete_value": true,
      "site": "0051d8a4",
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
      "definition_site": "0051b674",
      "incomplete_value": true,
      "site": "0051b674",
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
    "ordinal": 34,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051d8a4",
      "incomplete_value": true,
      "site": "0051d8a4",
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
      "definition_site": "0051b674",
      "incomplete_value": true,
      "site": "0051b674",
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
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051d92c",
      "incomplete_value": true,
      "site": "0051d92c",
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
      "definition_site": "0051b6fc",
      "incomplete_value": true,
      "site": "0051b6fc",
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
      "0051d734",
      "READ",
      [
        "storage",
        "002a5473",
        null,
        "string"
      ]
    ],
    [
      "0051d738",
      "READ",
      [
        "storage",
        "002a5481",
        null,
        "string"
      ]
    ],
    [
      "0051d830",
      "READ",
      [
        "storage",
        "002a5473",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051d734",
      "READ",
      [
        "storage",
        "002a611d",
        null,
        "string"
      ]
    ],
    [
      "0051d738",
      "READ",
      [
        "storage",
        "002a612b",
        null,
        "string"
      ]
    ],
    [
      "0051d830",
      "READ",
      [
        "storage",
        "002a611d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b48c.md#insn-0051b4f0) · [`0051b4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b48c.md#insn-0051b4f8) · [`0051b4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b48c.md#insn-0051b4fc)
- 新版 [`0051d720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d6bc.md#insn-0051d720) · [`0051d728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d6bc.md#insn-0051d728) · [`0051d72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d6bc.md#insn-0051d72c)

~~~diff
- 0051b4f0 ["INT_ADD", "register:40f0:8", ["const:51b4f0:8", "const:4:8"]]
- 0051b4f0 ["CALL", null, ["callee:00c5e640:8"]]
+ 0051d720 ["INT_ADD", "register:40f0:8", ["const:51d720:8", "const:4:8"]]
+ 0051d720 ["CALL", null, ["callee:00c5e640:8"]]
- 0051b4f0 bytes 0cfe1c94
+ 0051d720 bytes c8031d94
- 0051b4f8 ["COPY", "register:40a0:8", ["const:2a5000:8"]]
+ 0051d728 ["COPY", "register:40a0:8", ["const:2a6000:8"]]
- 0051b4f8 bytes 54ecffd0
+ 0051d728 bytes 54ecffb0
- 0051b4fc ["COPY", "tmp:0:8", ["const:473:8"]]
- 0051b4fc ["INT_CARRY", "register:105:1", ["register:40a0:8", "tmp:0:8"]]
- 0051b4fc ["INT_SCARRY", "register:106:1", ["register:40a0:8", "tmp:0:8"]]
- 0051b4fc ["INT_ADD", "tmp:1:8", ["register:40a0:8", "tmp:0:8"]]
+ 0051d72c ["COPY", "tmp:0:8", ["const:11d:8"]]
+ 0051d72c ["INT_CARRY", "register:105:1", ["register:40a0:8", "tmp:0:8"]]
+ 0051d72c ["INT_SCARRY", "register:106:1", ["register:40a0:8", "tmp:0:8"]]
+ 0051d72c ["INT_ADD", "tmp:1:8", ["register:40a0:8", "tmp:0:8"]]
- 0051b4fc bytes 94ce1191
+ 0051d72c bytes 94760491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad2a03a63f02104c58c30e05002db09a"></a>

### [`0051be58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be58.md) → [`0051e088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e088.md) _ZNK5Botan14Cert_Extension20Certificate_Policies12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`0054cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf90.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`0054f1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f1c0.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.17% / 新版 97.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051e0f4",
      "incomplete_value": true,
      "site": "0051e0fc",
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
      "definition_site": "0051bec4",
      "incomplete_value": true,
      "site": "0051becc",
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051e118",
      "incomplete_value": true,
      "site": "0051e118",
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
      "definition_site": "0051bee8",
      "incomplete_value": true,
      "site": "0051bee8",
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
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051e24c",
      "incomplete_value": true,
      "site": "0051e24c",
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
      "definition_site": "0051c01c",
      "incomplete_value": true,
      "site": "0051c01c",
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
    "ordinal": 40,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051e0d8",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0051e0fc",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0051e108",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051e0d8",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0051e0fc",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0051e108",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051c1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be58.md#insn-0051c1f4) · [`0051bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be58.md#insn-0051bea0) · [`0051bea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be58.md#insn-0051bea8)
- 新版 [`0051e424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e088.md#insn-0051e424) · [`0051e0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e088.md#insn-0051e0d0) · [`0051e0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e088.md#insn-0051e0d8)

~~~diff
- 0051c1f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051c1f4 ["INT_ADD", "register:40f0:8", ["const:51c1f4:8", "const:4:8"]]
- 0051c1f4 ["CALLIND", null, ["register:0:8"]]
+ 0051e424 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051e424 ["INT_ADD", "register:40f0:8", ["const:51e424:8", "const:4:8"]]
+ 0051e424 ["CALLIND", null, ["register:0:8"]]
- 0051c1f4 bytes 20013fd6
+ 0051e424 bytes 20013fd6
- 0051bea0 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0051e0d0 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 0051bea0 bytes 093c00b0
+ 0051e0d0 bytes 093c00b0
- 0051bea8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:70:8"]]
- 0051bea8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0051e0d8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d90:8"]]
+ 0051e0d8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0051bea8 bytes 293940f9
+ 0051e0d8 bytes 29c946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88047baa7516378f6a200ff1bd22dc83"></a>

### [`0051c3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c3d8.md) → [`0051e608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e608.md) _ZN5Botan14Cert_Extension20Certificate_Policies12decode_innerERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 16件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0053dd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053dd7c.md) [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md)
- 新版 呼出元 0件  · 呼出先 16件 [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`0053ffac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053ffac.md) [`0054dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.69% / 新版 97.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051e690",
      "incomplete_value": true,
      "site": "0051e690",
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
      "definition_site": "0051c460",
      "incomplete_value": true,
      "site": "0051c460",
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051e924",
      "incomplete_value": true,
      "site": "0051e924",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051c6f4",
      "incomplete_value": true,
      "site": "0051c6f4",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051e968",
      "incomplete_value": true,
      "site": "0051e968",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051c738",
      "incomplete_value": true,
      "site": "0051c738",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051e670",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0051e690",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0051e6bc",
      "DATA",
      [
        "storage",
        "00c6b7b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051e670",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0051e690",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0051e6bc",
      "DATA",
      [
        "storage",
        "00c6f0d8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051c6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c3d8.md#insn-0051c6f4) · [`0051c738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c3d8.md#insn-0051c738) · [`0051c418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c3d8.md#insn-0051c418)
- 新版 [`0051e924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e608.md#insn-0051e924) · [`0051e968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e608.md#insn-0051e968) · [`0051e648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e608.md#insn-0051e648)

~~~diff
- 0051c6f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051c6f4 ["INT_ADD", "register:40f0:8", ["const:51c6f4:8", "const:4:8"]]
- 0051c6f4 ["CALLIND", null, ["register:0:8"]]
+ 0051e924 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051e924 ["INT_ADD", "register:40f0:8", ["const:51e924:8", "const:4:8"]]
+ 0051e924 ["CALLIND", null, ["register:0:8"]]
- 0051c6f4 bytes 20013fd6
+ 0051e924 bytes 20013fd6
- 0051c738 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051c738 ["INT_ADD", "register:40f0:8", ["const:51c738:8", "const:4:8"]]
- 0051c738 ["CALLIND", null, ["register:0:8"]]
+ 0051e968 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051e968 ["INT_ADD", "register:40f0:8", ["const:51e968:8", "const:4:8"]]
+ 0051e968 ["CALLIND", null, ["register:0:8"]]
- 0051c738 bytes 20013fd6
+ 0051e968 bytes 20013fd6
- 0051c418 ["INT_ADD", "register:40f0:8", ["const:51c418:8", "const:4:8"]]
- 0051c418 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 0051e648 ["INT_ADD", "register:40f0:8", ["const:51e648:8", "const:4:8"]]
+ 0051e648 ["CALL", null, ["callee:00c5d4d0:8"]]
- 0051c418 bytes e6f51c94
+ 0051e648 bytes a2fb1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0703796df3f7a0e59db8fe32a17e98da"></a>

### [`0051ca2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ca2c.md) → [`0051ec5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ec5c.md) _ZNK5Botan14Cert_Extension20Certificate_Policies11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b30.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d450.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.04% / 新版 91.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051ec9c",
      "incomplete_value": true,
      "site": "0051ecb0",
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
                "const:2af000:8"
              ],
              [
                "leaf",
                "const:484:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051ca6c",
      "incomplete_value": true,
      "site": "0051ca80",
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
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:7cd:8"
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
      "definition_site": "0051ec98",
      "incomplete_value": true,
      "site": "0051ecb0",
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
                "const:7d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051ca68",
      "incomplete_value": true,
      "site": "0051ca80",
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
                "const:b20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051ecb4",
      "incomplete_value": true,
      "site": "0051ecb8",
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
                "const:a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051ca84",
      "incomplete_value": true,
      "site": "0051ca88",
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
                "const:a:8"
              ]
            ]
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
      "0051ec98",
      "READ",
      [
        "storage",
        "002c2b20",
        null,
        null
      ]
    ],
    [
      "0051ec9c",
      "READ",
      [
        "storage",
        "002ae7cd",
        null,
        "string"
      ]
    ],
    [
      "0051ecb4",
      "READ",
      [
        "storage",
        "002ae7d7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051ec98",
      "READ",
      [
        "storage",
        "002c37d0",
        null,
        null
      ]
    ],
    [
      "0051ec9c",
      "READ",
      [
        "storage",
        "002af484",
        null,
        "string"
      ]
    ],
    [
      "0051ecb4",
      "READ",
      [
        "storage",
        "002af48e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051ca5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ca2c.md#insn-0051ca5c) · [`0051ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ca2c.md#insn-0051ca60) · [`0051ca64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ca2c.md#insn-0051ca64)
- 新版 [`0051ec8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ec5c.md#insn-0051ec8c) · [`0051ec90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ec5c.md#insn-0051ec90) · [`0051ec94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051ec5c.md#insn-0051ec94)

~~~diff
- 0051ca5c ["COPY", "register:4040:8", ["const:2c2000:8"]]
+ 0051ec8c ["COPY", "register:4040:8", ["const:2c3000:8"]]
- 0051ca5c bytes 28edffd0
+ 0051ec8c bytes 28edffb0
- 0051ca60 ["COPY", "register:4048:8", ["const:2ae000:8"]]
+ 0051ec90 ["COPY", "register:4048:8", ["const:2af000:8"]]
- 0051ca60 bytes 89ecffd0
+ 0051ec90 bytes 89ecffb0
- 0051ca64 ["COPY", "tmp:0:8", ["const:7cd:8"]]
- 0051ca64 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0051ca64 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0051ca64 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0051ec94 ["COPY", "tmp:0:8", ["const:484:8"]]
+ 0051ec94 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0051ec94 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0051ec94 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0051ca64 bytes 29351f91
+ 0051ec94 bytes 29111291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-350b4af5a113943f8b797b4f360bbe99"></a>

### [`0051ce20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ce20.md) → [`0051f050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f050.md) _ZNK5Botan14Cert_Extension28Authority_Information_Access12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 0件  · 呼出先 11件 [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.37% / 新版 97.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051f0d0",
      "incomplete_value": true,
      "site": "0051f0d0",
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
                "const:d2c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051cea0",
      "incomplete_value": true,
      "site": "0051cea0",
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
                "const:f4c:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "0051f1c4",
      "incomplete_value": true,
      "site": "0051f1c4",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051cf94",
      "incomplete_value": true,
      "site": "0051cf94",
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
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051f0c0",
      "READ",
      [
        "storage",
        "002b5f4c",
        null,
        "string"
      ]
    ],
    [
      "0051f1b4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051f0c0",
      "READ",
      [
        "storage",
        "002b6d2c",
        null,
        "string"
      ]
    ],
    [
      "0051f1b4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051cf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ce20.md#insn-0051cf94) · [`0051ce54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ce20.md#insn-0051ce54) · [`0051ce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051ce20.md#insn-0051ce70)
- 新版 [`0051f1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f050.md#insn-0051f1c4) · [`0051f084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f050.md#insn-0051f084) · [`0051f0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f050.md#insn-0051f0a0)

~~~diff
- 0051cf94 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051cf94 ["INT_ADD", "register:40f0:8", ["const:51cf94:8", "const:4:8"]]
- 0051cf94 ["CALLIND", null, ["register:0:8"]]
+ 0051f1c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051f1c4 ["INT_ADD", "register:40f0:8", ["const:51f1c4:8", "const:4:8"]]
+ 0051f1c4 ["CALLIND", null, ["register:0:8"]]
- 0051cf94 bytes 20013fd6
+ 0051f1c4 bytes 20013fd6
- 0051ce54 ["INT_ADD", "register:40f0:8", ["const:51ce54:8", "const:4:8"]]
- 0051ce54 ["CALL", null, ["callee:00c5e5b0:8"]]
+ 0051f084 ["INT_ADD", "register:40f0:8", ["const:51f084:8", "const:4:8"]]
+ 0051f084 ["CALL", null, ["callee:00c5e5b0:8"]]
- 0051ce54 bytes 8ff71c94
+ 0051f084 bytes 4bfd1c94
- 0051ce70 ["INT_ADD", "register:40f0:8", ["const:51ce70:8", "const:4:8"]]
- 0051ce70 ["CALL", null, ["callee:00c5d300:8"]]
+ 0051f0a0 ["INT_ADD", "register:40f0:8", ["const:51f0a0:8", "const:4:8"]]
+ 0051f0a0 ["CALL", null, ["callee:00c5d300:8"]]
- 0051ce70 bytes dcf21c94
+ 0051f0a0 bytes 98f81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64da5a221bcbd1ec882979e3f1630600"></a>

### [`0051d04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d04c.md) → [`0051f27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f27c.md) _ZN5Botan14Cert_Extension28Authority_Information_Access12decode_innerERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.90% / 新版 95.90%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 5件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051f32c",
      "incomplete_value": true,
      "site": "0051f348",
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
                "const:4c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051d0fc",
      "incomplete_value": true,
      "site": "0051d118",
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
                "const:810:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "0051f308",
      "incomplete_value": true,
      "site": "0051f308",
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051d0d8",
      "incomplete_value": true,
      "site": "0051d0d8",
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051f5a8",
      "incomplete_value": true,
      "site": "0051f5a8",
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051d378",
      "incomplete_value": true,
      "site": "0051d378",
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
                "register:40c0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051f2f8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0051f32c",
      "READ",
      [
        "storage",
        "002c2810",
        null,
        null
      ]
    ],
    [
      "0051f3b8",
      "READ",
      [
        "storage",
        "002b5f4c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051f2f8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0051f32c",
      "READ",
      [
        "storage",
        "002c34c0",
        null,
        null
      ]
    ],
    [
      "0051f3b8",
      "READ",
      [
        "storage",
        "002b6d2c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051d0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d04c.md#insn-0051d0d8) · [`0051d378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d04c.md#insn-0051d378) · [`0051d63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d04c.md#insn-0051d63c)
- 新版 [`0051f308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f27c.md#insn-0051f308) · [`0051f5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f27c.md#insn-0051f5a8) · [`0051f86c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051f27c.md#insn-0051f86c)

~~~diff
- 0051d0d8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051d0d8 ["INT_ADD", "register:40f0:8", ["const:51d0d8:8", "const:4:8"]]
- 0051d0d8 ["CALLIND", null, ["register:0:8"]]
+ 0051f308 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051f308 ["INT_ADD", "register:40f0:8", ["const:51f308:8", "const:4:8"]]
+ 0051f308 ["CALLIND", null, ["register:0:8"]]
- 0051d0d8 bytes 20013fd6
+ 0051f308 bytes 20013fd6
- 0051d378 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051d378 ["INT_ADD", "register:40f0:8", ["const:51d378:8", "const:4:8"]]
- 0051d378 ["CALLIND", null, ["register:0:8"]]
+ 0051f5a8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051f5a8 ["INT_ADD", "register:40f0:8", ["const:51f5a8:8", "const:4:8"]]
+ 0051f5a8 ["CALLIND", null, ["register:0:8"]]
- 0051d378 bytes 20013fd6
+ 0051f5a8 bytes 20013fd6
- 0051d63c ["COPY", "register:0:8", ["register:4048:8"]]
- 0051d63c ["INT_ADD", "register:40f0:8", ["const:51d63c:8", "const:4:8"]]
- 0051d63c ["CALLIND", null, ["register:0:8"]]
+ 0051f86c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051f86c ["INT_ADD", "register:40f0:8", ["const:51f86c:8", "const:4:8"]]
+ 0051f86c ["CALLIND", null, ["register:0:8"]]
- 0051d63c bytes 20013fd6
+ 0051f86c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1c76c8e0bfc3acecc9154b62397e1dd"></a>

### [`0051d878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d878.md) → [`0051faa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051faa8.md) _ZNK5Botan14Cert_Extension28Authority_Information_Access11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.14% / 新版 85.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051fb08",
      "incomplete_value": true,
      "site": "0051fb08",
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
                "const:ef6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051d8d8",
      "incomplete_value": true,
      "site": "0051d8d8",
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
                "const:22a:8"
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
      "definition_site": "0051fb0c",
      "incomplete_value": true,
      "site": "0051fb0c",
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
      "definition_site": "0051d8dc",
      "incomplete_value": true,
      "site": "0051d8dc",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051fb44",
      "incomplete_value": true,
      "site": "0051fb4c",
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
                "const:78e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051d914",
      "incomplete_value": true,
      "site": "0051d91c",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:acc:8"
              ]
            ]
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
      "0051faf8",
      "READ",
      [
        "storage",
        "002c122a",
        null,
        "string"
      ]
    ],
    [
      "0051fafc",
      "READ",
      [
        "storage",
        "002c1230",
        null,
        "string"
      ]
    ],
    [
      "0051fb44",
      "READ",
      [
        "storage",
        "002b1acc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051faf8",
      "READ",
      [
        "storage",
        "002c1ef6",
        null,
        "string"
      ]
    ],
    [
      "0051fafc",
      "READ",
      [
        "storage",
        "002c1efc",
        null,
        "string"
      ]
    ],
    [
      "0051fb44",
      "READ",
      [
        "storage",
        "002b278e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051d8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d878.md#insn-0051d8c0) · [`0051d8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d878.md#insn-0051d8e8) · [`0051d8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d878.md#insn-0051d8f8)
- 新版 [`0051faf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051faa8.md#insn-0051faf0) · [`0051fb18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051faa8.md#insn-0051fb18) · [`0051fb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051faa8.md#insn-0051fb28)

~~~diff
- 0051d8c0 ["COPY", "tmp:0:8", ["const:22a:8"]]
- 0051d8c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0051d8c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0051d8c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0051faf0 ["COPY", "tmp:0:8", ["const:ef6:8"]]
+ 0051faf0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0051faf0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0051faf0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0051d8c0 bytes 29a90891
+ 0051faf0 bytes 29d93b91
- 0051d8e8 ["INT_ADD", "register:40f0:8", ["const:51d8e8:8", "const:4:8"]]
- 0051d8e8 ["CALL", null, ["callee:00501740:8"]]
+ 0051fb18 ["INT_ADD", "register:40f0:8", ["const:51fb18:8", "const:4:8"]]
+ 0051fb18 ["CALL", null, ["callee:00501740:8"]]
- 0051d8e8 bytes 0a87ff97
+ 0051fb18 bytes 0a87ff97
- 0051d8f8 ["INT_ADD", "register:40f0:8", ["const:51d8f8:8", "const:4:8"]]
- 0051d8f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0051fb28 ["INT_ADD", "register:40f0:8", ["const:51fb28:8", "const:4:8"]]
+ 0051fb28 ["CALL", null, ["callee:00c5cb00:8"]]
- 0051d8f8 bytes 3aee1c94
+ 0051fb28 bytes f6f31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bfd8a329be41cf0924a1f8e3068e5ae"></a>

### [`0051d9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d9d0.md) → [`0051fc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fc00.md) _ZNK5Botan14Cert_Extension10CRL_Number14get_crl_numberEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0e0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5ea00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea00.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051fc64",
      "incomplete_value": false,
      "site": "0051fc6c",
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
            "const:733:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051da34",
      "incomplete_value": false,
      "site": "0051da3c",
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
            "const:a7c:8"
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
      "definition_site": "0051fca0",
      "incomplete_value": true,
      "site": "0051fcac",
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
                "const:d98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051da70",
      "incomplete_value": true,
      "site": "0051da7c",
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
                "const:78:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051fc9c",
      "incomplete_value": false,
      "site": "0051fcac",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0051da6c",
      "incomplete_value": false,
      "site": "0051da7c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051fc64",
      "PARAM",
      [
        "storage",
        "002afa7c",
        null,
        "string"
      ]
    ],
    [
      "0051fc9c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0051fca0",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051fc64",
      "PARAM",
      [
        "storage",
        "002b0733",
        null,
        "string"
      ]
    ],
    [
      "0051fc9c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0051fca0",
      "READ",
      [
        "storage",
        "00c9fd98",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051da3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d9d0.md#insn-0051da3c) · [`0051da7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d9d0.md#insn-0051da7c) · [`0051da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051d9d0.md#insn-0051da28)
- 新版 [`0051fc6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fc00.md#insn-0051fc6c) · [`0051fcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fc00.md#insn-0051fcac) · [`0051fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fc00.md#insn-0051fc58)

~~~diff
- 0051da3c ["INT_ADD", "register:40f0:8", ["const:51da3c:8", "const:4:8"]]
- 0051da3c ["CALL", null, ["callee:00440378:8"]]
+ 0051fc6c ["INT_ADD", "register:40f0:8", ["const:51fc6c:8", "const:4:8"]]
+ 0051fc6c ["CALL", null, ["callee:00440378:8"]]
- 0051da3c bytes c381fc97
+ 0051fc6c bytes c381fc97
- 0051da7c ["INT_ADD", "register:40f0:8", ["const:51da7c:8", "const:4:8"]]
- 0051da7c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0051fcac ["INT_ADD", "register:40f0:8", ["const:51fcac:8", "const:4:8"]]
+ 0051fcac ["CALL", null, ["callee:00c5cb60:8"]]
- 0051da7c bytes f1ed1c94
+ 0051fcac bytes adf31c94
- 0051da28 ["INT_ADD", "register:40f0:8", ["const:51da28:8", "const:4:8"]]
- 0051da28 ["CALL", null, ["callee:00c5cb40:8"]]
+ 0051fc58 ["INT_ADD", "register:40f0:8", ["const:51fc58:8", "const:4:8"]]
+ 0051fc58 ["CALL", null, ["callee:00c5cb40:8"]]
- 0051da28 bytes feed1c94
+ 0051fc58 bytes baf31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13cbb49cda55ad5e2ce6eba3b16bcfdf"></a>

### [`0051dad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dad0.md) → [`0051fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fd00.md) _ZNK5Botan14Cert_Extension10CRL_Number4copyEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051fd48",
      "incomplete_value": true,
      "site": "0051fd50",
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
      "definition_site": "0051db18",
      "incomplete_value": true,
      "site": "0051db20",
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
      "definition_site": "0051fd8c",
      "incomplete_value": false,
      "site": "0051fd94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:1d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051db5c",
      "incomplete_value": false,
      "site": "0051db64",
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
            "const:2c8:8"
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
      "definition_site": "0051fdc8",
      "incomplete_value": true,
      "site": "0051fdd4",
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
                "const:d98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051db98",
      "incomplete_value": true,
      "site": "0051dba4",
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
                "const:78:8"
              ]
            ]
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
      "0051fd3c",
      "READ",
      [
        "storage",
        "00c9c4d0",
        null,
        "pointer"
      ]
    ],
    [
      "0051fd50",
      "DATA",
      [
        "storage",
        "00c69ff0",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "0051fd8c",
      "PARAM",
      [
        "storage",
        "002b82c8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0051fd3c",
      "READ",
      [
        "storage",
        "00ca01f0",
        null,
        "pointer"
      ]
    ],
    [
      "0051fd50",
      "DATA",
      [
        "storage",
        "00c6d910",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "0051fd8c",
      "PARAM",
      [
        "storage",
        "002b901d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051db64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dad0.md#insn-0051db64) · [`0051dba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dad0.md#insn-0051dba4) · [`0051db00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dad0.md#insn-0051db00)
- 新版 [`0051fd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fd00.md#insn-0051fd94) · [`0051fdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fd00.md#insn-0051fdd4) · [`0051fd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fd00.md#insn-0051fd30)

~~~diff
- 0051db64 ["INT_ADD", "register:40f0:8", ["const:51db64:8", "const:4:8"]]
- 0051db64 ["CALL", null, ["callee:00440378:8"]]
+ 0051fd94 ["INT_ADD", "register:40f0:8", ["const:51fd94:8", "const:4:8"]]
+ 0051fd94 ["CALL", null, ["callee:00440378:8"]]
- 0051db64 bytes 7981fc97
+ 0051fd94 bytes 7981fc97
- 0051dba4 ["INT_ADD", "register:40f0:8", ["const:51dba4:8", "const:4:8"]]
- 0051dba4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0051fdd4 ["INT_ADD", "register:40f0:8", ["const:51fdd4:8", "const:4:8"]]
+ 0051fdd4 ["CALL", null, ["callee:00c5cb60:8"]]
- 0051dba4 bytes a7ed1c94
+ 0051fdd4 bytes 63f31c94
- 0051db00 ["INT_ADD", "register:40f0:8", ["const:51db00:8", "const:4:8"]]
- 0051db00 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0051fd30 ["INT_ADD", "register:40f0:8", ["const:51fd30:8", "const:4:8"]]
+ 0051fd30 ["CALL", null, ["callee:00c5cae0:8"]]
- 0051db00 bytes b0ed1c94
+ 0051fd30 bytes 6cf31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-547f755501cd3b6b418fd161820300e4"></a>

### [`0051dbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dbf8.md) → [`0051fe28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fe28.md) _ZNK5Botan14Cert_Extension10CRL_Number12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051fea0",
      "incomplete_value": true,
      "site": "0051fea0",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051dc70",
      "incomplete_value": true,
      "site": "0051dc70",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0051ff18",
      "incomplete_value": true,
      "site": "0051ff18",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051dce8",
      "incomplete_value": true,
      "site": "0051dce8",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0051fe90",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0051ff08",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0051fe90",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0051ff08",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dbf8.md#insn-0051dc70) · [`0051dce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dbf8.md#insn-0051dce8) · [`0051dc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051dbf8.md#insn-0051dc34)
- 新版 [`0051fea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fe28.md#insn-0051fea0) · [`0051ff18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fe28.md#insn-0051ff18) · [`0051fe64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051f/0051fe28.md#insn-0051fe64)

~~~diff
- 0051dc70 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051dc70 ["INT_ADD", "register:40f0:8", ["const:51dc70:8", "const:4:8"]]
- 0051dc70 ["CALLIND", null, ["register:0:8"]]
+ 0051fea0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051fea0 ["INT_ADD", "register:40f0:8", ["const:51fea0:8", "const:4:8"]]
+ 0051fea0 ["CALLIND", null, ["register:0:8"]]
- 0051dc70 bytes 20013fd6
+ 0051fea0 bytes 20013fd6
- 0051dce8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051dce8 ["INT_ADD", "register:40f0:8", ["const:51dce8:8", "const:4:8"]]
- 0051dce8 ["CALLIND", null, ["register:0:8"]]
+ 0051ff18 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051ff18 ["INT_ADD", "register:40f0:8", ["const:51ff18:8", "const:4:8"]]
+ 0051ff18 ["CALLIND", null, ["register:0:8"]]
- 0051dce8 bytes 20013fd6
+ 0051ff18 bytes 20013fd6
- 0051dc34 ["INT_ADD", "register:40f0:8", ["const:51dc34:8", "const:4:8"]]
- 0051dc34 ["CALL", null, ["callee:00c5d570:8"]]
+ 0051fe64 ["INT_ADD", "register:40f0:8", ["const:51fe64:8", "const:4:8"]]
+ 0051fe64 ["CALL", null, ["callee:00c5d570:8"]]
- 0051dc34 bytes 07f01c94
+ 0051fe64 bytes c3f51c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7fc40fa3c1bc9879ea5fd8b10005eb6d"></a>

### [`0051de3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051de3c.md) → [`0052006c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052006c.md) _ZNK5Botan14Cert_Extension10CRL_Number11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3e0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052008c",
      "incomplete_value": true,
      "site": "005200a8",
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
                "const:62:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051de5c",
      "incomplete_value": true,
      "site": "0051de78",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:3e2:8"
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
      "0052008c",
      "READ",
      [
        "storage",
        "002ab3e2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0052008c",
      "READ",
      [
        "storage",
        "002ac062",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051de50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051de3c.md#insn-0051de50) · [`0051de54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051de3c.md#insn-0051de54) · [`0051de80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051de3c.md#insn-0051de80)
- 新版 [`00520080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052006c.md#insn-00520080) · [`00520084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052006c.md#insn-00520084) · [`005200b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052006c.md#insn-005200b0)

~~~diff
- 0051de50 ["COPY", "register:4048:8", ["const:2ab000:8"]]
+ 00520080 ["COPY", "register:4048:8", ["const:2ac000:8"]]
- 0051de50 bytes 69ecffd0
+ 00520080 bytes 69ecff90
- 0051de54 ["COPY", "tmp:0:8", ["const:3e2:8"]]
- 0051de54 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0051de54 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0051de54 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00520084 ["COPY", "tmp:0:8", ["const:62:8"]]
+ 00520084 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00520084 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00520084 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0051de54 bytes 29890f91
+ 00520084 bytes 29890191
- 0051de80 ["INT_ADD", "register:40f0:8", ["const:51de80:8", "const:4:8"]]
- 0051de80 ["CALL", null, ["callee:00c5d3e0:8"]]
+ 005200b0 ["INT_ADD", "register:40f0:8", ["const:5200b0:8", "const:4:8"]]
+ 005200b0 ["CALL", null, ["callee:00c5d3e0:8"]]
- 0051de80 bytes 10ef1c94
+ 005200b0 bytes ccf41c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d27b6bdbe581896c64747305227efa3a"></a>

### [`0051df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051df14.md) → [`00520144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520144.md) _ZNK5Botan14Cert_Extension14CRL_ReasonCode12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005201bc",
      "incomplete_value": true,
      "site": "005201bc",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051df8c",
      "incomplete_value": true,
      "site": "0051df8c",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00520234",
      "incomplete_value": true,
      "site": "00520234",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e004",
      "incomplete_value": true,
      "site": "0051e004",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005201ac",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00520224",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005201ac",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00520224",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051df8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051df14.md#insn-0051df8c) · [`0051e004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051df14.md#insn-0051e004) · [`0051df50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051d/0051df14.md#insn-0051df50)
- 新版 [`005201bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520144.md#insn-005201bc) · [`00520234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520144.md#insn-00520234) · [`00520180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520144.md#insn-00520180)

~~~diff
- 0051df8c ["COPY", "register:0:8", ["register:4048:8"]]
- 0051df8c ["INT_ADD", "register:40f0:8", ["const:51df8c:8", "const:4:8"]]
- 0051df8c ["CALLIND", null, ["register:0:8"]]
+ 005201bc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005201bc ["INT_ADD", "register:40f0:8", ["const:5201bc:8", "const:4:8"]]
+ 005201bc ["CALLIND", null, ["register:0:8"]]
- 0051df8c bytes 20013fd6
+ 005201bc bytes 20013fd6
- 0051e004 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051e004 ["INT_ADD", "register:40f0:8", ["const:51e004:8", "const:4:8"]]
- 0051e004 ["CALLIND", null, ["register:0:8"]]
+ 00520234 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00520234 ["INT_ADD", "register:40f0:8", ["const:520234:8", "const:4:8"]]
+ 00520234 ["CALLIND", null, ["register:0:8"]]
- 0051e004 bytes 20013fd6
+ 00520234 bytes 20013fd6
- 0051df50 ["INT_ADD", "register:40f0:8", ["const:51df50:8", "const:4:8"]]
- 0051df50 ["CALL", null, ["callee:00c5d570:8"]]
+ 00520180 ["INT_ADD", "register:40f0:8", ["const:520180:8", "const:4:8"]]
+ 00520180 ["CALL", null, ["callee:00c5d570:8"]]
- 0051df50 bytes 40ef1c94
+ 00520180 bytes fcf41c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbb355a4859f84e75e5f602d4ea1d2d6"></a>

### [`0051e15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e15c.md) → [`0052038c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052038c.md) _ZNK5Botan14Cert_Extension14CRL_ReasonCode11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ac0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3e0.md)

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
      "definition_site": "005203ac",
      "incomplete_value": true,
      "site": "005203d4",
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
                "const:37:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e17c",
      "incomplete_value": true,
      "site": "0051e1a4",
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
                "const:2e2:8"
              ]
            ]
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
      "005203ac",
      "READ",
      [
        "storage",
        "002b82e2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005203ac",
      "READ",
      [
        "storage",
        "002b9037",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051e170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e15c.md#insn-0051e170) · [`0051e174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e15c.md#insn-0051e174) · [`0051e1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e15c.md#insn-0051e1ac)
- 新版 [`005203a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052038c.md#insn-005203a0) · [`005203a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052038c.md#insn-005203a4) · [`005203dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/0052038c.md#insn-005203dc)

~~~diff
- 0051e170 ["COPY", "register:4050:8", ["const:2b8000:8"]]
+ 005203a0 ["COPY", "register:4050:8", ["const:2b9000:8"]]
- 0051e170 bytes caecffd0
+ 005203a0 bytes caecffb0
- 0051e174 ["COPY", "tmp:0:8", ["const:2e2:8"]]
- 0051e174 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0051e174 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0051e174 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005203a4 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 005203a4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005203a4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005203a4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0051e174 bytes 4a890b91
+ 005203a4 bytes 4add0091
- 0051e1ac ["INT_ADD", "register:40f0:8", ["const:51e1ac:8", "const:4:8"]]
- 0051e1ac ["CALL", null, ["callee:00c5d3e0:8"]]
+ 005203dc ["INT_ADD", "register:40f0:8", ["const:5203dc:8", "const:4:8"]]
+ 005203dc ["CALL", null, ["callee:00c5d3e0:8"]]
- 0051e1ac bytes 45ee1c94
+ 005203dc bytes 01f41c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de51d93cc27af4043614d75dc624d79d"></a>

### [`0051e240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e240.md) → [`00520470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520470.md) _ZNK5Botan14Cert_Extension23CRL_Distribution_Points12encode_innerEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 81.58% / 新版 81.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005204b4",
      "incomplete_value": true,
      "site": "005204c0",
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
                "const:4c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e284",
      "incomplete_value": true,
      "site": "0051e290",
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
                "const:810:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "005204b0",
      "incomplete_value": true,
      "site": "005204c4",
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
                "const:1b1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e280",
      "incomplete_value": true,
      "site": "0051e294",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:531:8"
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
      "definition_site": "005204b0",
      "incomplete_value": true,
      "site": "005204c4",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e280",
      "incomplete_value": true,
      "site": "0051e294",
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
                "const:10:8"
              ]
            ]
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
      "005204b0",
      "READ",
      [
        "storage",
        "002ab531",
        null,
        "string"
      ]
    ],
    [
      "005204b0",
      "READ",
      [
        "storage",
        "002ab541",
        null,
        "string"
      ]
    ],
    [
      "005204b4",
      "READ",
      [
        "storage",
        "002c2810",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005204b0",
      "READ",
      [
        "storage",
        "002ac1b1",
        null,
        "string"
      ]
    ],
    [
      "005204b0",
      "READ",
      [
        "storage",
        "002ac1c1",
        null,
        "string"
      ]
    ],
    [
      "005204b4",
      "READ",
      [
        "storage",
        "002c34c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051e2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e240.md#insn-0051e2d0) · [`0051e264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e240.md#insn-0051e264) · [`0051e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e240.md#insn-0051e270)
- 新版 [`00520500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520470.md#insn-00520500) · [`00520494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520470.md#insn-00520494) · [`005204a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520470.md#insn-005204a0)

~~~diff
- 0051e2d0 ["INT_ADD", "register:40f0:8", ["const:51e2d0:8", "const:4:8"]]
- 0051e2d0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00520500 ["INT_ADD", "register:40f0:8", ["const:520500:8", "const:4:8"]]
+ 00520500 ["CALL", null, ["callee:00c5cb60:8"]]
- 0051e2d0 bytes dceb1c94
+ 00520500 bytes 98f11c94
- 0051e264 ["INT_ADD", "register:40f0:8", ["const:51e264:8", "const:4:8"]]
- 0051e264 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00520494 ["INT_ADD", "register:40f0:8", ["const:520494:8", "const:4:8"]]
+ 00520494 ["CALL", null, ["callee:00c5cb40:8"]]
- 0051e264 bytes efeb1c94
+ 00520494 bytes abf11c94
- 0051e270 ["INT_ADD", "register:40f0:8", ["const:51e270:8", "const:4:8"]]
- 0051e270 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005204a0 ["INT_ADD", "register:40f0:8", ["const:5204a0:8", "const:4:8"]]
+ 005204a0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0051e270 bytes d4eb1c94
+ 005204a0 bytes 90f11c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c50f6fb81aef0e4c93f0d97fed5f96ee"></a>

### [`0051e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e320.md) → [`00520550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520550.md) _ZN5Botan14Cert_Extension23CRL_Distribution_Points12decode_innerERKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 19件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md)
- 新版 呼出元 0件  · 呼出先 19件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md)

変更の種類 call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 95.52% / 新版 95.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

アドレスに依存する影響 `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052081c",
      "incomplete_value": true,
      "site": "00520824",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e5ec",
      "incomplete_value": true,
      "site": "0051e5f4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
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
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0052082c",
      "incomplete_value": true,
      "site": "0052082c",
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
                "register:8:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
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
      "definition_site": "0051e5fc",
      "incomplete_value": true,
      "site": "0051e5fc",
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
                "register:8:8"
              ],
              [
                "leaf",
                "const:20:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052082c",
      "incomplete_value": true,
      "site": "0052082c",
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e5fc",
      "incomplete_value": true,
      "site": "0051e5fc",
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005205cc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00520690",
      "PARAM",
      [
        "storage",
        "002bd764",
        null,
        null
      ]
    ],
    [
      "005206bc",
      "PARAM",
      [
        "storage",
        "002a0fba",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005205cc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00520690",
      "PARAM",
      [
        "storage",
        "002be506",
        null,
        null
      ]
    ],
    [
      "005206bc",
      "PARAM",
      [
        "storage",
        "002a1c3a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051e3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e320.md#insn-0051e3ac) · [`0051e354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e320.md#insn-0051e354) · [`0051e368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e320.md#insn-0051e368)
- 新版 [`005205dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520550.md#insn-005205dc) · [`00520584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520550.md#insn-00520584) · [`00520598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520550.md#insn-00520598)

~~~diff
- 0051e3ac ["COPY", "register:0:8", ["register:4048:8"]]
- 0051e3ac ["INT_ADD", "register:40f0:8", ["const:51e3ac:8", "const:4:8"]]
- 0051e3ac ["CALLIND", null, ["register:0:8"]]
+ 005205dc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005205dc ["INT_ADD", "register:40f0:8", ["const:5205dc:8", "const:4:8"]]
+ 005205dc ["CALLIND", null, ["register:0:8"]]
- 0051e3ac bytes 20013fd6
+ 005205dc bytes 20013fd6
- 0051e354 ["INT_ADD", "register:40f0:8", ["const:51e354:8", "const:4:8"]]
- 0051e354 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00520584 ["INT_ADD", "register:40f0:8", ["const:520584:8", "const:4:8"]]
+ 00520584 ["CALL", null, ["callee:00c5d4d0:8"]]
- 0051e354 bytes 17ee1c94
+ 00520584 bytes d3f31c94
- 0051e368 ["INT_ADD", "register:40f0:8", ["const:51e368:8", "const:4:8"]]
- 0051e368 ["CALL", null, ["callee:00c5eab0:8"]]
+ 00520598 ["INT_ADD", "register:40f0:8", ["const:520598:8", "const:4:8"]]
+ 00520598 ["CALL", null, ["callee:00c5eab0:8"]]
- 0051e368 bytes 8af31c94
+ 00520598 bytes 46f91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7066bb71e237162ac0959c10747e57a6"></a>

### [`0051e708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md) → [`00520938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520938.md) _ZN5Botan11BER_Decoder11decode_listINS_14Cert_Extension23CRL_Distribution_Points18Distribution_PointEEERS0_RNSt6__ndk16vectorIT_NS6_9allocat

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b190.md) · 呼出先 11件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`0053cdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053cdf8.md) [`0053d8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053d8dc.md)
- 新版 呼出元 1件 [`00c5eab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eab0.md) · 呼出先 11件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d044.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0053f028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053f028.md) [`0053fb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fb0c.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.73% / 新版 96.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052099c",
      "incomplete_value": true,
      "site": "005209a4",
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
      "definition_site": "0051e76c",
      "incomplete_value": true,
      "site": "0051e774",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00520b54",
      "incomplete_value": true,
      "site": "00520b54",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051e924",
      "incomplete_value": true,
      "site": "0051e924",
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
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052098c",
      "READ",
      [
        "storage",
        "00c9c518",
        null,
        "pointer"
      ]
    ],
    [
      "00520990",
      "READ",
      [
        "storage",
        "00c9c3f8",
        null,
        "pointer"
      ]
    ],
    [
      "005209a4",
      "DATA",
      [
        "storage",
        "00c6a158",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "0052098c",
      "READ",
      [
        "storage",
        "00ca0238",
        null,
        "pointer"
      ]
    ],
    [
      "00520990",
      "READ",
      [
        "storage",
        "00ca0118",
        null,
        "pointer"
      ]
    ],
    [
      "005209a4",
      "DATA",
      [
        "storage",
        "00c6da78",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051e924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md#insn-0051e924) · [`0051e74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md#insn-0051e74c) · [`0051e750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md#insn-0051e750)
- 新版 [`00520b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520938.md#insn-00520b54) · [`0052097c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520938.md#insn-0052097c) · [`00520980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520938.md#insn-00520980)

~~~diff
- 0051e924 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051e924 ["INT_ADD", "register:40f0:8", ["const:51e924:8", "const:4:8"]]
- 0051e924 ["CALLIND", null, ["register:0:8"]]
+ 00520b54 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00520b54 ["INT_ADD", "register:40f0:8", ["const:520b54:8", "const:4:8"]]
+ 00520b54 ["CALLIND", null, ["register:0:8"]]
- 0051e924 bytes 20013fd6
+ 00520b54 bytes 20013fd6
- 0051e74c ["INT_ADD", "register:40f0:8", ["const:51e74c:8", "const:4:8"]]
- 0051e74c ["CALL", null, ["callee:00c5d350:8"]]
+ 0052097c ["INT_ADD", "register:40f0:8", ["const:52097c:8", "const:4:8"]]
+ 0052097c ["CALL", null, ["callee:00c5d350:8"]]
- 0051e74c bytes b9ec1c94
+ 0052097c bytes 75f21c94
- 0051e750 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00520980 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0051e750 bytes e83b00d0
+ 00520980 bytes 083c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-918bcbaec4831852a2a8cd0dc6ad22db"></a>

### [`0051e9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e9e4.md) → [`00520c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520c14.md) _ZNK5Botan14Cert_Extension23CRL_Distribution_Points11contents_toERNS_10Data_StoreES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.31% / 新版 92.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00520c54",
      "incomplete_value": true,
      "site": "00520c68",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:10d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051ea24",
      "incomplete_value": true,
      "site": "0051ea38",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:3d9:8"
              ]
            ]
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
      "00520c54",
      "READ",
      [
        "storage",
        "002ba3d9",
        null,
        "string"
      ]
    ],
    [
      "00520c58",
      "READ",
      [
        "storage",
        "002ba3e6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00520c54",
      "READ",
      [
        "storage",
        "002bb10d",
        null,
        "string"
      ]
    ],
    [
      "00520c58",
      "READ",
      [
        "storage",
        "002bb11a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051ea18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e9e4.md#insn-0051ea18) · [`0051ea1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e9e4.md#insn-0051ea1c) · [`0051ea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e9e4.md#insn-0051ea6c)
- 新版 [`00520c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520c14.md#insn-00520c48) · [`00520c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520c14.md#insn-00520c4c) · [`00520c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520c14.md#insn-00520c9c)

~~~diff
- 0051ea18 ["COPY", "register:4040:8", ["const:2ba000:8"]]
+ 00520c48 ["COPY", "register:4040:8", ["const:2bb000:8"]]
- 0051ea18 bytes e8ecff90
+ 00520c48 bytes c8ecfff0
- 0051ea1c ["COPY", "tmp:0:8", ["const:3d9:8"]]
- 0051ea1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0051ea1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0051ea1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00520c4c ["COPY", "tmp:0:8", ["const:10d:8"]]
+ 00520c4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00520c4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00520c4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0051ea1c bytes 08650f91
+ 00520c4c bytes 08350491
- 0051ea6c ["INT_ADD", "register:40f0:8", ["const:51ea6c:8", "const:4:8"]]
- 0051ea6c ["CALL", null, ["callee:00501740:8"]]
+ 00520c9c ["INT_ADD", "register:40f0:8", ["const:520c9c:8", "const:4:8"]]
+ 00520c9c ["CALL", null, ["callee:00501740:8"]]
- 0051ea6c bytes a982ff97
+ 00520c9c bytes a982ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0afe5a7b9b24206a64184c1ae8ff0dbd"></a>

### [`0051eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051eae0.md) → [`00520d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520d10.md) _ZNK5Botan14Cert_Extension23CRL_Distribution_Points18Distribution_Point11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 81.58% / 新版 81.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00520d54",
      "incomplete_value": true,
      "site": "00520d60",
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
                "const:4c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051eb24",
      "incomplete_value": true,
      "site": "0051eb30",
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
                "const:810:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00520d50",
      "incomplete_value": true,
      "site": "00520d64",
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
                "const:1b1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051eb20",
      "incomplete_value": true,
      "site": "0051eb34",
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
                "const:2ab000:8"
              ],
              [
                "leaf",
                "const:531:8"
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
      "definition_site": "00520d50",
      "incomplete_value": true,
      "site": "00520d64",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051eb20",
      "incomplete_value": true,
      "site": "0051eb34",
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
                "const:10:8"
              ]
            ]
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
      "00520d50",
      "READ",
      [
        "storage",
        "002ab531",
        null,
        "string"
      ]
    ],
    [
      "00520d50",
      "READ",
      [
        "storage",
        "002ab541",
        null,
        "string"
      ]
    ],
    [
      "00520d54",
      "READ",
      [
        "storage",
        "002c2810",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00520d50",
      "READ",
      [
        "storage",
        "002ac1b1",
        null,
        "string"
      ]
    ],
    [
      "00520d50",
      "READ",
      [
        "storage",
        "002ac1c1",
        null,
        "string"
      ]
    ],
    [
      "00520d54",
      "READ",
      [
        "storage",
        "002c34c0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051eb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051eae0.md#insn-0051eb70) · [`0051eb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051eae0.md#insn-0051eb04) · [`0051eb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051eae0.md#insn-0051eb10)
- 新版 [`00520da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520d10.md#insn-00520da0) · [`00520d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520d10.md#insn-00520d34) · [`00520d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520d10.md#insn-00520d40)

~~~diff
- 0051eb70 ["INT_ADD", "register:40f0:8", ["const:51eb70:8", "const:4:8"]]
- 0051eb70 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00520da0 ["INT_ADD", "register:40f0:8", ["const:520da0:8", "const:4:8"]]
+ 00520da0 ["CALL", null, ["callee:00c5cb60:8"]]
- 0051eb70 bytes b4e91c94
+ 00520da0 bytes 70ef1c94
- 0051eb04 ["INT_ADD", "register:40f0:8", ["const:51eb04:8", "const:4:8"]]
- 0051eb04 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00520d34 ["INT_ADD", "register:40f0:8", ["const:520d34:8", "const:4:8"]]
+ 00520d34 ["CALL", null, ["callee:00c5cb40:8"]]
- 0051eb04 bytes c7e91c94
+ 00520d34 bytes 83ef1c94
- 0051eb10 ["INT_ADD", "register:40f0:8", ["const:51eb10:8", "const:4:8"]]
- 0051eb10 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00520d40 ["INT_ADD", "register:40f0:8", ["const:520d40:8", "const:4:8"]]
+ 00520d40 ["CALL", null, ["callee:00c5cae0:8"]]
- 0051eb10 bytes ace91c94
+ 00520d40 bytes 68ef1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f9db5e4bd5f0cac708fe6aad4c0ccf1"></a>

### [`0051ebc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ebc0.md) → [`00520df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520df0.md) _ZN5Botan14Cert_Extension23CRL_Distribution_Points18Distribution_Point11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.49% / 新版 96.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00520f0c",
      "incomplete_value": true,
      "site": "00520f0c",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051ecdc",
      "incomplete_value": true,
      "site": "0051ecdc",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00520f50",
      "incomplete_value": true,
      "site": "00520f50",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051ed20",
      "incomplete_value": true,
      "site": "0051ed20",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00520efc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00520f40",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00520efc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00520f40",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051ecdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ebc0.md#insn-0051ecdc) · [`0051ed20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ebc0.md#insn-0051ed20) · [`0051ebf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ebc0.md#insn-0051ebf4)
- 新版 [`00520f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520df0.md#insn-00520f0c) · [`00520f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520df0.md#insn-00520f50) · [`00520e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520df0.md#insn-00520e24)

~~~diff
- 0051ecdc ["COPY", "register:0:8", ["register:4048:8"]]
- 0051ecdc ["INT_ADD", "register:40f0:8", ["const:51ecdc:8", "const:4:8"]]
- 0051ecdc ["CALLIND", null, ["register:0:8"]]
+ 00520f0c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00520f0c ["INT_ADD", "register:40f0:8", ["const:520f0c:8", "const:4:8"]]
+ 00520f0c ["CALLIND", null, ["register:0:8"]]
- 0051ecdc bytes 20013fd6
+ 00520f0c bytes 20013fd6
- 0051ed20 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051ed20 ["INT_ADD", "register:40f0:8", ["const:51ed20:8", "const:4:8"]]
- 0051ed20 ["CALLIND", null, ["register:0:8"]]
+ 00520f50 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00520f50 ["INT_ADD", "register:40f0:8", ["const:520f50:8", "const:4:8"]]
+ 00520f50 ["CALLIND", null, ["register:0:8"]]
- 0051ed20 bytes 20013fd6
+ 00520f50 bytes 20013fd6
- 0051ebf4 ["INT_ADD", "register:40f0:8", ["const:51ebf4:8", "const:4:8"]]
- 0051ebf4 ["CALL", null, ["callee:00c5d350:8"]]
+ 00520e24 ["INT_ADD", "register:40f0:8", ["const:520e24:8", "const:4:8"]]
+ 00520e24 ["CALL", null, ["callee:00c5d350:8"]]
- 0051ebf4 bytes 8feb1c94
+ 00520e24 bytes 4bf11c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fb783fe6172abb9867b515b88893505"></a>

### [`0051ef7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ef7c.md) → [`005211ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005211ac.md) FUN_005211ac

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 77.50% / 新版 77.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005211f0",
      "incomplete_value": true,
      "site": "00521200",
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
                "const:a0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051efc0",
      "incomplete_value": true,
      "site": "0051efd0",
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
                "const:3f0:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "005211ec",
      "incomplete_value": true,
      "site": "00521204",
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
                "const:900:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051efbc",
      "incomplete_value": true,
      "site": "0051efd4",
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
                "const:bfc:8"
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
      "definition_site": "005211ec",
      "incomplete_value": true,
      "site": "00521204",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051efbc",
      "incomplete_value": true,
      "site": "0051efd4",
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
                "const:10:8"
              ]
            ]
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
      "005211ec",
      "READ",
      [
        "storage",
        "002b2bfc",
        null,
        "string"
      ]
    ],
    [
      "005211ec",
      "READ",
      [
        "storage",
        "002b2c0c",
        null,
        "string"
      ]
    ],
    [
      "005211f0",
      "READ",
      [
        "storage",
        "002c23f0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005211ec",
      "READ",
      [
        "storage",
        "002b3900",
        null,
        "string"
      ]
    ],
    [
      "005211ec",
      "READ",
      [
        "storage",
        "002b3910",
        null,
        "string"
      ]
    ],
    [
      "005211f0",
      "READ",
      [
        "storage",
        "002c30a0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051f014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ef7c.md#insn-0051f014) · [`0051efa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ef7c.md#insn-0051efa0) · [`0051efac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ef7c.md#insn-0051efac)
- 新版 [`00521244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005211ac.md#insn-00521244) · [`005211d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005211ac.md#insn-005211d0) · [`005211dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/005211ac.md#insn-005211dc)

~~~diff
- 0051f014 ["INT_ADD", "register:40f0:8", ["const:51f014:8", "const:4:8"]]
- 0051f014 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00521244 ["INT_ADD", "register:40f0:8", ["const:521244:8", "const:4:8"]]
+ 00521244 ["CALL", null, ["callee:00c5cb60:8"]]
- 0051f014 bytes 8be81c94
+ 00521244 bytes 47ee1c94
- 0051efa0 ["INT_ADD", "register:40f0:8", ["const:51efa0:8", "const:4:8"]]
- 0051efa0 ["CALL", null, ["callee:00c5cb40:8"]]
+ 005211d0 ["INT_ADD", "register:40f0:8", ["const:5211d0:8", "const:4:8"]]
+ 005211d0 ["CALL", null, ["callee:00c5cb40:8"]]
- 0051efa0 bytes a0e81c94
+ 005211d0 bytes 5cee1c94
- 0051efac ["INT_ADD", "register:40f0:8", ["const:51efac:8", "const:4:8"]]
- 0051efac ["CALL", null, ["callee:00c5cae0:8"]]
+ 005211dc ["INT_ADD", "register:40f0:8", ["const:5211dc:8", "const:4:8"]]
+ 005211dc ["CALL", null, ["callee:00c5cae0:8"]]
- 0051efac bytes 85e81c94
+ 005211dc bytes 41ee1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0586737d58d9cbb7c9476f863d86b6c"></a>

### [`0051f13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f13c.md) → [`0052136c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/0052136c.md) FUN_0052136c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 87.88% / 新版 87.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 6件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00521488",
      "incomplete_value": true,
      "site": "0052149c",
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
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051f258",
      "incomplete_value": true,
      "site": "0051f26c",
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
                "const:330:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00521484",
      "incomplete_value": true,
      "site": "005214a0",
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
                "const:2bf000:8"
              ],
              [
                "leaf",
                "const:a40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051f254",
      "incomplete_value": true,
      "site": "0051f270",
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
                "const:2be000:8"
              ],
              [
                "leaf",
                "const:d32:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00521484",
      "incomplete_value": true,
      "site": "005214a0",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051f254",
      "incomplete_value": true,
      "site": "0051f270",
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
                "const:10:8"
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
      "00521408",
      "PARAM",
      [
        "storage",
        "002bd764",
        null,
        null
      ]
    ],
    [
      "00521434",
      "PARAM",
      [
        "storage",
        "002a0fba",
        null,
        null
      ]
    ],
    [
      "00521484",
      "READ",
      [
        "storage",
        "002bed32",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00521408",
      "PARAM",
      [
        "storage",
        "002be506",
        null,
        null
      ]
    ],
    [
      "00521434",
      "PARAM",
      [
        "storage",
        "002a1c3a",
        null,
        null
      ]
    ],
    [
      "00521484",
      "READ",
      [
        "storage",
        "002bfa40",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051f174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f13c.md#insn-0051f174) · [`0051f17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f13c.md#insn-0051f17c) · [`0051f190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f13c.md#insn-0051f190)
- 新版 [`005213a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/0052136c.md#insn-005213a4) · [`005213ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/0052136c.md#insn-005213ac) · [`005213c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/0052136c.md#insn-005213c0)

~~~diff
- 0051f174 ["INT_ADD", "register:40f0:8", ["const:51f174:8", "const:4:8"]]
- 0051f174 ["CALL", null, ["callee:00c5e5c0:8"]]
+ 005213a4 ["INT_ADD", "register:40f0:8", ["const:5213a4:8", "const:4:8"]]
+ 005213a4 ["CALL", null, ["callee:00c5e5c0:8"]]
- 0051f174 bytes cbee1c94
+ 005213a4 bytes 87f41c94
- 0051f17c ["INT_ADD", "register:40f0:8", ["const:51f17c:8", "const:4:8"]]
- 0051f17c ["CALL", null, ["callee:00453e50:8"]]
+ 005213ac ["INT_ADD", "register:40f0:8", ["const:5213ac:8", "const:4:8"]]
+ 005213ac ["CALL", null, ["callee:00453e50:8"]]
- 0051f17c bytes a9cafc97
+ 005213ac bytes a9cafc97
- 0051f190 ["COPY", "register:40a0:8", ["const:2bd000:8"]]
+ 005213c0 ["COPY", "register:40a0:8", ["const:2be000:8"]]
- 0051f190 bytes f4ecffd0
+ 005213c0 bytes f4ecffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1d5dd9cc03b34f973422ac5c22f40bf"></a>

### [`0051f564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f564.md) → [`00521794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521794.md) _ZN5Botan11X509_Object11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`004a5cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a30.md) [`00c59a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a40.md)
- 新版 呼出元 0件  · 呼出先 7件 [`004a7f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7f20.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d350.md) [`00c5d360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d360.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00521864",
      "incomplete_value": true,
      "site": "00521864",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051f634",
      "incomplete_value": true,
      "site": "0051f634",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005218a8",
      "incomplete_value": true,
      "site": "005218a8",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051f678",
      "incomplete_value": true,
      "site": "0051f678",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00521854",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00521898",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00521854",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00521898",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051f634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f564.md#insn-0051f634) · [`0051f678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f564.md#insn-0051f678) · [`0051f598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f564.md#insn-0051f598)
- 新版 [`00521864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521794.md#insn-00521864) · [`005218a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521794.md#insn-005218a8) · [`005217c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521794.md#insn-005217c8)

~~~diff
- 0051f634 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051f634 ["INT_ADD", "register:40f0:8", ["const:51f634:8", "const:4:8"]]
- 0051f634 ["CALLIND", null, ["register:0:8"]]
+ 00521864 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00521864 ["INT_ADD", "register:40f0:8", ["const:521864:8", "const:4:8"]]
+ 00521864 ["CALLIND", null, ["register:0:8"]]
- 0051f634 bytes 20013fd6
+ 00521864 bytes 20013fd6
- 0051f678 ["COPY", "register:0:8", ["register:4048:8"]]
- 0051f678 ["INT_ADD", "register:40f0:8", ["const:51f678:8", "const:4:8"]]
- 0051f678 ["CALLIND", null, ["register:0:8"]]
+ 005218a8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005218a8 ["INT_ADD", "register:40f0:8", ["const:5218a8:8", "const:4:8"]]
+ 005218a8 ["CALLIND", null, ["register:0:8"]]
- 0051f678 bytes 20013fd6
+ 005218a8 bytes 20013fd6
- 0051f598 ["INT_ADD", "register:40f0:8", ["const:51f598:8", "const:4:8"]]
- 0051f598 ["CALL", null, ["callee:00c5d350:8"]]
+ 005217c8 ["INT_ADD", "register:40f0:8", ["const:5217c8:8", "const:4:8"]]
+ 005217c8 ["CALL", null, ["callee:00c5d350:8"]]
- 0051f598 bytes 26e91c94
+ 005217c8 bytes e2ee1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4dc3febe8990ccc3e88f6decf6dfe9f3"></a>

### [`0051f8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f8f4.md) → [`00521b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521b24.md) _ZNK5Botan11X509_Object23hash_used_for_signatureEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1c0.md) · 呼出先 16件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0051fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051fd80.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md)
- 新版 呼出元 1件 [`00c5eae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eae0.md) · 呼出先 16件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00521fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521fb0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0054a10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a10c.md) [`0054a110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a110.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.25% / 新版 97.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00521b60",
      "incomplete_value": false,
      "site": "00521b68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051f930",
      "incomplete_value": false,
      "site": "0051f938",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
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
      "definition_site": "00521dc4",
      "incomplete_value": false,
      "site": "00521dd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b3000:8"
          ],
          [
            "leaf",
            "const:928:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051fb94",
      "incomplete_value": false,
      "site": "0051fba0",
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
            "const:c24:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00521e18",
      "incomplete_value": true,
      "site": "00521e24",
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
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0051fbe8",
      "incomplete_value": true,
      "site": "0051fbf4",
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
                "const:128:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00521b68",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00521bac",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "00521bac",
      "READ",
      [
        "storage",
        "00c6ba08",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00521b68",
      "DATA",
      [
        "storage",
        "00c6f300",
        null,
        "undefined *"
      ]
    ],
    [
      "00521bac",
      "READ",
      [
        "storage",
        "00c6f320",
        null,
        "pointer"
      ]
    ],
    [
      "00521bac",
      "READ",
      [
        "storage",
        "00c6f328",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0051fba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f8f4.md#insn-0051fba0) · [`0051fbf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f8f4.md#insn-0051fbf4) · [`0051fc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f8f4.md#insn-0051fc1c)
- 新版 [`00521dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521b24.md#insn-00521dd0) · [`00521e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521b24.md#insn-00521e24) · [`00521e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521b24.md#insn-00521e4c)

~~~diff
- 0051fba0 ["INT_ADD", "register:40f0:8", ["const:51fba0:8", "const:4:8"]]
- 0051fba0 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 00521dd0 ["INT_ADD", "register:40f0:8", ["const:521dd0:8", "const:4:8"]]
+ 00521dd0 ["CALL", null, ["callee:00c5cbb0:8"]]
- 0051fba0 bytes bce51c94
+ 00521dd0 bytes 78eb1c94
- 0051fbf4 ["INT_ADD", "register:40f0:8", ["const:51fbf4:8", "const:4:8"]]
- 0051fbf4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00521e24 ["INT_ADD", "register:40f0:8", ["const:521e24:8", "const:4:8"]]
+ 00521e24 ["CALL", null, ["callee:00c5cb60:8"]]
- 0051fbf4 bytes 93e51c94
+ 00521e24 bytes 4feb1c94
- 0051fc1c ["INT_ADD", "register:40f0:8", ["const:51fc1c:8", "const:4:8"]]
- 0051fc1c ["CALL", null, ["callee:00c5cd00:8"]]
+ 00521e4c ["INT_ADD", "register:40f0:8", ["const:521e4c:8", "const:4:8"]]
+ 00521e4c ["CALL", null, ["callee:00c5cd00:8"]]
- 0051fc1c bytes f1e51c94
+ 00521e4c bytes adeb1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ace3d141de5b1a762fb7aa17e0b5678"></a>

### [`0051fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051fd80.md) → [`00521fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521fb0.md) FUN_00521fb0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0051f8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f8f4.md) [`005203c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203c0.md) · 呼出先 15件 [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00521b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521b24.md) [`005225f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225f0.md) · 呼出先 15件 [`004a7d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7d1c.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.01% / 新版 96.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00521ff0",
      "incomplete_value": true,
      "site": "00521ff0",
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
      "definition_site": "0051fdc0",
      "incomplete_value": true,
      "site": "0051fdc0",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00522298",
      "incomplete_value": true,
      "site": "00522298",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00520068",
      "incomplete_value": true,
      "site": "00520068",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0052231c",
      "incomplete_value": true,
      "site": "0052231c",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005200ec",
      "incomplete_value": true,
      "site": "005200ec",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 33,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00521fd8",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00521ff0",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0052201c",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00521fd8",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00521ff0",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0052201c",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00520068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051fd80.md#insn-00520068) · [`005200ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051fd80.md#insn-005200ec) · [`00520130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051fd80.md#insn-00520130)
- 新版 [`00522298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521fb0.md#insn-00522298) · [`0052231c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521fb0.md#insn-0052231c) · [`00522360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521fb0.md#insn-00522360)

~~~diff
- 00520068 ["COPY", "register:0:8", ["register:4048:8"]]
- 00520068 ["INT_ADD", "register:40f0:8", ["const:520068:8", "const:4:8"]]
- 00520068 ["CALLIND", null, ["register:0:8"]]
+ 00522298 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00522298 ["INT_ADD", "register:40f0:8", ["const:522298:8", "const:4:8"]]
+ 00522298 ["CALLIND", null, ["register:0:8"]]
- 00520068 bytes 20013fd6
+ 00522298 bytes 20013fd6
- 005200ec ["COPY", "register:0:8", ["register:4048:8"]]
- 005200ec ["INT_ADD", "register:40f0:8", ["const:5200ec:8", "const:4:8"]]
- 005200ec ["CALLIND", null, ["register:0:8"]]
+ 0052231c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0052231c ["INT_ADD", "register:40f0:8", ["const:52231c:8", "const:4:8"]]
+ 0052231c ["CALLIND", null, ["register:0:8"]]
- 005200ec bytes 20013fd6
+ 0052231c bytes 20013fd6
- 00520130 ["COPY", "register:0:8", ["register:4048:8"]]
- 00520130 ["INT_ADD", "register:40f0:8", ["const:520130:8", "const:4:8"]]
- 00520130 ["CALLIND", null, ["register:0:8"]]
+ 00522360 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00522360 ["INT_ADD", "register:40f0:8", ["const:522360:8", "const:4:8"]]
+ 00522360 ["CALLIND", null, ["register:0:8"]]
- 00520130 bytes 20013fd6
+ 00522360 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95d9e5b8efb50f4bf21e309ff8b7ae75"></a>

### [`005203c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203c0.md) → [`005225f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225f0.md) _ZNK5Botan11X509_Object16verify_signatureERKNS_10Public_KeyE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5afe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5afe0.md) · 呼出先 19件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6f8c.md) [`004acf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md) [`0051fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051fd80.md) [`00547e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547e84.md)
- 新版 呼出元 1件 [`00c5e900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e900.md) · 呼出先 19件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004a91bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a91bc.md) [`004af1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004af1c4.md) [`00521fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521fb0.md) [`0054a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0b4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.25% / 新版 98.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00522638",
      "incomplete_value": false,
      "site": "00522638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00520408",
      "incomplete_value": false,
      "site": "00520408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005229cc",
      "incomplete_value": false,
      "site": "005229d4",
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
            "const:86f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052079c",
      "incomplete_value": false,
      "site": "005207a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:c10:8"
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
      "definition_site": "005229e0",
      "incomplete_value": false,
      "site": "005229e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bb000:8"
          ],
          [
            "leaf",
            "const:fe3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005207b0",
      "incomplete_value": false,
      "site": "005207b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2bb000:8"
          ],
          [
            "leaf",
            "const:2d0:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00522638",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "0052267c",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "0052267c",
      "READ",
      [
        "storage",
        "00c6ba08",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00522638",
      "DATA",
      [
        "storage",
        "00c6f300",
        null,
        "undefined *"
      ]
    ],
    [
      "0052267c",
      "READ",
      [
        "storage",
        "00c6f320",
        null,
        "pointer"
      ]
    ],
    [
      "0052267c",
      "READ",
      [
        "storage",
        "00c6f328",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005207a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203c0.md#insn-005207a4) · [`005207b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203c0.md#insn-005207b8) · [`00520874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203c0.md#insn-00520874)
- 新版 [`005229d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225f0.md#insn-005229d4) · [`005229e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225f0.md#insn-005229e8) · [`00522aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225f0.md#insn-00522aa4)

~~~diff
- 005207a4 ["INT_ADD", "register:40f0:8", ["const:5207a4:8", "const:4:8"]]
- 005207a4 ["CALL", null, ["callee:004af1c4:8"]]
+ 005229d4 ["INT_ADD", "register:40f0:8", ["const:5229d4:8", "const:4:8"]]
+ 005229d4 ["CALL", null, ["callee:004af1c4:8"]]
- 005207a4 bytes fc31fe97
+ 005229d4 bytes fc31fe97
- 005207b8 ["INT_ADD", "register:40f0:8", ["const:5207b8:8", "const:4:8"]]
- 005207b8 ["CALL", null, ["callee:004af1c4:8"]]
+ 005229e8 ["INT_ADD", "register:40f0:8", ["const:5229e8:8", "const:4:8"]]
+ 005229e8 ["CALL", null, ["callee:004af1c4:8"]]
- 005207b8 bytes f731fe97
+ 005229e8 bytes f731fe97
- 00520874 ["INT_ADD", "register:40f0:8", ["const:520874:8", "const:4:8"]]
- 00520874 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00522aa4 ["INT_ADD", "register:40f0:8", ["const:522aa4:8", "const:4:8"]]
+ 00522aa4 ["CALL", null, ["callee:00c5cd00:8"]]
- 00520874 bytes dbe21c94
+ 00522aa4 bytes 97e81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac2efe8303c4415e429fcf9a17f071e3"></a>

### [`00520d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520d54.md) → [`00522f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522f84.md) _ZNK5Botan16X509_Certificate9PEM_labelEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "00522fa8",
      "incomplete_value": true,
      "site": "00522fa8",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:123:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00520d78",
      "incomplete_value": true,
      "site": "00520d78",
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
                "const:2ba000:8"
              ],
              [
                "leaf",
                "const:3ef:8"
              ]
            ]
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
      "00522f98",
      "READ",
      [
        "storage",
        "002ba3ef",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00522f98",
      "READ",
      [
        "storage",
        "002bb123",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00520d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520d54.md#insn-00520d58) · [`00520d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520d54.md#insn-00520d5c)
- 新版 [`00522f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522f84.md#insn-00522f88) · [`00522f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522f84.md#insn-00522f8c)

~~~diff
- 00520d58 ["COPY", "register:4050:8", ["const:2ba000:8"]]
+ 00522f88 ["COPY", "register:4050:8", ["const:2bb000:8"]]
- 00520d58 bytes caecffd0
+ 00522f88 bytes caecffb0
- 00520d5c ["COPY", "tmp:0:8", ["const:3ef:8"]]
- 00520d5c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00520d5c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00520d5c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00522f8c ["COPY", "tmp:0:8", ["const:123:8"]]
+ 00522f8c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00522f8c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00522f8c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00520d5c bytes 4abd0f91
+ 00522f8c bytes 4a8d0491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01804e1f76f769f940f27564a5e80863"></a>

### [`00520d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520d80.md) → [`00522fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522fb0.md) _ZNK5Botan16X509_Certificate20alternate_PEM_labelsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00522fd4",
      "incomplete_value": true,
      "site": "00522fe4",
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
                "const:a19:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00520da4",
      "incomplete_value": true,
      "site": "00520db4",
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
                "const:2b1000:8"
              ],
              [
                "leaf",
                "const:d57:8"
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
      "00522fd4",
      "READ",
      [
        "storage",
        "002b1d57",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00522fd4",
      "READ",
      [
        "storage",
        "002b2a19",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00520d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520d80.md#insn-00520d94) · [`00520d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520d80.md#insn-00520d98) · [`00520dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520d80.md#insn-00520dc4)
- 新版 [`00522fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522fb0.md#insn-00522fc4) · [`00522fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522fb0.md#insn-00522fc8) · [`00522ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/00522fb0.md#insn-00522ff4)

~~~diff
- 00520d94 ["COPY", "register:4048:8", ["const:2b1000:8"]]
+ 00522fc4 ["COPY", "register:4048:8", ["const:2b2000:8"]]
- 00520d94 bytes 89ecffb0
+ 00522fc4 bytes 89ecff90
- 00520d98 ["COPY", "tmp:0:8", ["const:d57:8"]]
- 00520d98 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00520d98 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00520d98 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00522fc8 ["COPY", "tmp:0:8", ["const:a19:8"]]
+ 00522fc8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00522fc8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00522fc8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00520d98 bytes 295d3591
+ 00522fc8 bytes 29652891
- 00520dc4 ["INT_ADD", "register:40f0:8", ["const:520dc4:8", "const:4:8"]]
- 00520dc4 ["CALL", null, ["callee:00475ae0:8"]]
+ 00522ff4 ["INT_ADD", "register:40f0:8", ["const:522ff4:8", "const:4:8"]]
+ 00522ff4 ["CALL", null, ["callee:00475ae0:8"]]
- 00520dc4 bytes bb4afd97
+ 00522ff4 bytes bb4afd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3af91cc547d364b24acc567222412d0f"></a>

### [`00520e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520e28.md) → [`00523058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523058.md) _ZN5Botan16X509_CertificateC1ERNS_10DataSourceE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md) [`00c5afb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5afb0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md) [`00c5e8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e8d0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00523098",
      "incomplete_value": true,
      "site": "00523098",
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
      "definition_site": "00520e68",
      "incomplete_value": true,
      "site": "00520e68",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00523098",
      "incomplete_value": true,
      "site": "00523098",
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
      "definition_site": "00520e68",
      "incomplete_value": true,
      "site": "00520e68",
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
    "kind": "store_value",
    "new": {
      "definition_site": "005230d8",
      "incomplete_value": true,
      "site": "005230e0",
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
      "definition_site": "00520ea8",
      "incomplete_value": true,
      "site": "00520eb0",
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
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00523078",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "00523080",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00523098",
      "DATA",
      [
        "storage",
        "00c6ad50",
        null,
        "undefined1[72]"
      ]
    ]
  ],
  "added": [
    [
      "00523078",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "00523080",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00523098",
      "DATA",
      [
        "storage",
        "00c6e670",
        null,
        "undefined1[72]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00520e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520e28.md#insn-00520e40) · [`00520e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520e28.md#insn-00520e44) · [`00520e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520e28.md#insn-00520e48)
- 新版 [`00523070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523058.md#insn-00523070) · [`00523074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523058.md#insn-00523074) · [`00523078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523058.md#insn-00523078)

~~~diff
- 00520e40 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00523070 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00520e40 bytes e83b0090
+ 00523070 bytes e83b00b0
- 00520e44 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 00523074 ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 00520e44 bytes ea3b0090
+ 00523074 bytes ea3b0090
- 00520e48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 00520e48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00523078 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 00523078 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00520e48 bytes 084542f9
+ 00523078 bytes 08d540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d232f92472c125ac894364303d80512"></a>

### [`00520f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f7c.md) → [`005231ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/005231ac.md) _ZN5Botan16X509_CertificateC1ERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aef0.md) · 呼出先 7件 [`00540738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540738.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00c5e810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e810.md) · 呼出先 7件 [`00542968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542968.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 84.72% / 新版 84.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005231ec",
      "incomplete_value": true,
      "site": "005231ec",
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
      "definition_site": "00520fbc",
      "incomplete_value": true,
      "site": "00520fbc",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005231ec",
      "incomplete_value": true,
      "site": "005231ec",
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
      "definition_site": "00520fbc",
      "incomplete_value": true,
      "site": "00520fbc",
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
    "kind": "store_value",
    "new": {
      "definition_site": "00523234",
      "incomplete_value": true,
      "site": "00523240",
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
      "definition_site": "00521004",
      "incomplete_value": true,
      "site": "00521010",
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
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005231cc",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "005231d4",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "005231ec",
      "DATA",
      [
        "storage",
        "00c6ad50",
        null,
        "undefined1[72]"
      ]
    ]
  ],
  "added": [
    [
      "005231cc",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "005231d4",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "005231ec",
      "DATA",
      [
        "storage",
        "00c6e670",
        null,
        "undefined1[72]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00521068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f7c.md#insn-00521068) · [`00520f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f7c.md#insn-00520f94) · [`00520f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/00520f7c.md#insn-00520f98)
- 新版 [`00523298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/005231ac.md#insn-00523298) · [`005231c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/005231ac.md#insn-005231c4) · [`005231c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/005231ac.md#insn-005231c8)

~~~diff
- 00521068 ["COPY", "register:0:8", ["register:4048:8"]]
- 00521068 ["INT_ADD", "register:40f0:8", ["const:521068:8", "const:4:8"]]
- 00521068 ["CALLIND", null, ["register:0:8"]]
+ 00523298 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00523298 ["INT_ADD", "register:40f0:8", ["const:523298:8", "const:4:8"]]
+ 00523298 ["CALLIND", null, ["register:0:8"]]
- 00521068 bytes 20013fd6
+ 00523298 bytes 20013fd6
- 00520f94 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005231c4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00520f94 bytes e83b0090
+ 005231c4 bytes e83b00b0
- 00520f98 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 005231c8 ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 00520f98 bytes ea3b0090
+ 005231c8 bytes ea3b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1616aabeade3b2bf37f86e67792b371b"></a>

### [`005210f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/005210f4.md) → [`00523324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523324.md) _ZN5Botan16X509_CertificateC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ad90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad90.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md)
- 新版 呼出元 1件 [`00c5e6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6b0.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md) [`00c5e2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2b0.md) [`00c5e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.19% / 新版 85.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00523364",
      "incomplete_value": true,
      "site": "00523364",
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
      "definition_site": "00521134",
      "incomplete_value": true,
      "site": "00521134",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00523364",
      "incomplete_value": true,
      "site": "00523364",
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
      "definition_site": "00521134",
      "incomplete_value": true,
      "site": "00521134",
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
    "kind": "store_value",
    "new": {
      "definition_site": "005233a4",
      "incomplete_value": true,
      "site": "005233ac",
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
      "definition_site": "00521174",
      "incomplete_value": true,
      "site": "0052117c",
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
    "ordinal": 17,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00523344",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "0052334c",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00523364",
      "DATA",
      [
        "storage",
        "00c6ad50",
        null,
        "undefined1[72]"
      ]
    ]
  ],
  "added": [
    [
      "00523344",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "0052334c",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00523364",
      "DATA",
      [
        "storage",
        "00c6e670",
        null,
        "undefined1[72]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052110c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/005210f4.md#insn-0052110c) · [`00521110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/005210f4.md#insn-00521110) · [`00521114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/005210f4.md#insn-00521114)
- 新版 [`0052333c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523324.md#insn-0052333c) · [`00523340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523324.md#insn-00523340) · [`00523344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523324.md#insn-00523344)

~~~diff
- 0052110c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0052333c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0052110c bytes c83b00f0
+ 0052333c bytes e83b00b0
- 00521110 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 00523340 ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 00521110 bytes ca3b00f0
+ 00523340 bytes ea3b0090
- 00521114 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 00521114 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00523344 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 00523344 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00521114 bytes 084542f9
+ 00523344 bytes 08d540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89e950533bd2586c9233451185bc6a31"></a>

### [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) → [`00523450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md) _ZN5Botan16X509_Certificate12force_decodeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 68件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md)
- 新版 呼出元 0件  · 呼出先 68件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004a7d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7d1c.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.59% / 新版 94.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 16件, `call_target` 8件, `store_value` 14件

アドレスに依存する影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005236f4",
      "incomplete_value": true,
      "site": "005236f8",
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
      "definition_site": "005214c4",
      "incomplete_value": true,
      "site": "005214c8",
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
    "ordinal": 44,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005237c0",
      "incomplete_value": false,
      "site": "005237c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6f000:8"
          ],
          [
            "leaf",
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00521590",
      "incomplete_value": false,
      "site": "00521590",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6b000:8"
          ],
          [
            "leaf",
            "const:9e0:8"
          ]
        ]
      ]
    },
    "ordinal": 50,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00523c08",
      "incomplete_value": true,
      "site": "00523c08",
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
                "const:47a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005219d8",
      "incomplete_value": true,
      "site": "005219d8",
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
                "const:2ae000:8"
              ],
              [
                "leaf",
                "const:7c3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 71,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005235c8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005236ec",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "005236f8",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "005235c8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005236ec",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "005236f8",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005213a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md#insn-005213a8) · [`0052156c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md#insn-0052156c) · [`005216d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md#insn-005216d4)
- 新版 [`005235d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md#insn-005235d8) · [`0052379c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md#insn-0052379c) · [`00523904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00523/00523450.md#insn-00523904)

~~~diff
- 005213a8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005213a8 ["INT_ADD", "register:40f0:8", ["const:5213a8:8", "const:4:8"]]
- 005213a8 ["CALLIND", null, ["register:0:8"]]
+ 005235d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005235d8 ["INT_ADD", "register:40f0:8", ["const:5235d8:8", "const:4:8"]]
+ 005235d8 ["CALLIND", null, ["register:0:8"]]
- 005213a8 bytes 20013fd6
+ 005235d8 bytes 20013fd6
- 0052156c ["COPY", "register:0:8", ["register:4048:8"]]
- 0052156c ["INT_ADD", "register:40f0:8", ["const:52156c:8", "const:4:8"]]
- 0052156c ["CALLIND", null, ["register:0:8"]]
+ 0052379c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0052379c ["INT_ADD", "register:40f0:8", ["const:52379c:8", "const:4:8"]]
+ 0052379c ["CALLIND", null, ["register:0:8"]]
- 0052156c bytes 20013fd6
+ 0052379c bytes 20013fd6
- 005216d4 ["INT_ADD", "register:40f0:8", ["const:5216d4:8", "const:4:8"]]
- 005216d4 ["CALL", null, ["callee:00440378:8"]]
+ 00523904 ["INT_ADD", "register:40f0:8", ["const:523904:8", "const:4:8"]]
+ 00523904 ["CALL", null, ["callee:00440378:8"]]
- 005216d4 bytes 9d72fc97
+ 00523904 bytes 9d72fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70cab85577c43132c4df36c5770815c8"></a>

### [`00522bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522bd4.md) → [`00524e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524e04.md) _ZNK5Botan16X509_Certificate4dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.45% / 新版 95.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00524e64",
      "incomplete_value": false,
      "site": "00524e6c",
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
            "const:996:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00522c34",
      "incomplete_value": false,
      "site": "00522c3c",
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
            "const:cdf:8"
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
      "definition_site": "00524ea0",
      "incomplete_value": true,
      "site": "00524eac",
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
                "const:d98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00522c70",
      "incomplete_value": true,
      "site": "00522c7c",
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
                "const:78:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00524e9c",
      "incomplete_value": false,
      "site": "00524eac",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00522c6c",
      "incomplete_value": false,
      "site": "00522c7c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00524e64",
      "PARAM",
      [
        "storage",
        "002b0cdf",
        null,
        "string"
      ]
    ],
    [
      "00524e9c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00524ea0",
      "READ",
      [
        "storage",
        "00c9c078",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00524e64",
      "PARAM",
      [
        "storage",
        "002b1996",
        null,
        "string"
      ]
    ],
    [
      "00524e9c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00524ea0",
      "READ",
      [
        "storage",
        "00c9fd98",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00522c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522bd4.md#insn-00522c3c) · [`00522c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522bd4.md#insn-00522c7c) · [`00522c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522bd4.md#insn-00522c28)
- 新版 [`00524e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524e04.md#insn-00524e6c) · [`00524eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524e04.md#insn-00524eac) · [`00524e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524e04.md#insn-00524e58)

~~~diff
- 00522c3c ["INT_ADD", "register:40f0:8", ["const:522c3c:8", "const:4:8"]]
- 00522c3c ["CALL", null, ["callee:00440378:8"]]
+ 00524e6c ["INT_ADD", "register:40f0:8", ["const:524e6c:8", "const:4:8"]]
+ 00524e6c ["CALL", null, ["callee:00440378:8"]]
- 00522c3c bytes 436dfc97
+ 00524e6c bytes 436dfc97
- 00522c7c ["INT_ADD", "register:40f0:8", ["const:522c7c:8", "const:4:8"]]
- 00522c7c ["CALL", null, ["callee:00c5cb60:8"]]
+ 00524eac ["INT_ADD", "register:40f0:8", ["const:524eac:8", "const:4:8"]]
+ 00524eac ["CALL", null, ["callee:00c5cb60:8"]]
- 00522c7c bytes 71d91c94
+ 00524eac bytes 2ddf1c94
- 00522c28 ["INT_ADD", "register:40f0:8", ["const:522c28:8", "const:4:8"]]
- 00522c28 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00524e58 ["INT_ADD", "register:40f0:8", ["const:524e58:8", "const:4:8"]]
+ 00524e58 ["CALL", null, ["callee:00c5cb40:8"]]
- 00522c28 bytes 7ed91c94
+ 00524e58 bytes 3adf1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-151534bf24032756d6f9d621db0e1dcf"></a>

### [`00522ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ed0.md) → [`00525100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525100.md) _ZNK5Botan16X509_Certificate13allowed_usageENS_10Usage_TypeE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1d0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md) [`00c5af70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af70.md)
- 新版 呼出元 1件 [`00c5eaf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eaf0.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md) [`00c5e890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e890.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.30% / 新版 90.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052518c",
      "incomplete_value": true,
      "site": "00525198",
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
                "const:a69:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00522f5c",
      "incomplete_value": true,
      "site": "00522f68",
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
                "const:2b4000:8"
              ],
              [
                "leaf",
                "const:caa:8"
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
      "definition_site": "00525234",
      "incomplete_value": true,
      "site": "00525234",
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
                "const:9dd:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00523004",
      "incomplete_value": true,
      "site": "00523004",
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
                "const:2be000:8"
              ],
              [
                "leaf",
                "const:ccf:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00525228",
      "incomplete_value": true,
      "site": "00525238",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00522ff8",
      "incomplete_value": true,
      "site": "00523008",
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
                "const:7:8"
              ]
            ]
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
      "0052518c",
      "READ",
      [
        "storage",
        "002b4caa",
        null,
        "string"
      ]
    ],
    [
      "00525224",
      "READ",
      [
        "storage",
        "002beccf",
        null,
        "string"
      ]
    ],
    [
      "00525228",
      "READ",
      [
        "storage",
        "002becd6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0052518c",
      "READ",
      [
        "storage",
        "002b5a69",
        null,
        "string"
      ]
    ],
    [
      "00525224",
      "READ",
      [
        "storage",
        "002bf9dd",
        null,
        "string"
      ]
    ],
    [
      "00525228",
      "READ",
      [
        "storage",
        "002bf9e4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00522f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ed0.md#insn-00522f14) · [`00522f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ed0.md#insn-00522f24) · [`00522f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522ed0.md#insn-00522f34)
- 新版 [`00525144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525100.md#insn-00525144) · [`00525154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525100.md#insn-00525154) · [`00525164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525100.md#insn-00525164)

~~~diff
- 00522f14 ["INT_ADD", "register:40f0:8", ["const:522f14:8", "const:4:8"]]
- 00522f14 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525144 ["INT_ADD", "register:40f0:8", ["const:525144:8", "const:4:8"]]
+ 00525144 ["CALL", null, ["callee:00c5e640:8"]]
- 00522f14 bytes 83df1c94
+ 00525144 bytes 3fe51c94
- 00522f24 ["INT_ADD", "register:40f0:8", ["const:522f24:8", "const:4:8"]]
- 00522f24 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525154 ["INT_ADD", "register:40f0:8", ["const:525154:8", "const:4:8"]]
+ 00525154 ["CALL", null, ["callee:00c5e640:8"]]
- 00522f24 bytes 7fdf1c94
+ 00525154 bytes 3be51c94
- 00522f34 ["INT_ADD", "register:40f0:8", ["const:522f34:8", "const:4:8"]]
- 00522f34 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525164 ["INT_ADD", "register:40f0:8", ["const:525164:8", "const:4:8"]]
+ 00525164 ["CALL", null, ["callee:00c5e640:8"]]
- 00522f34 bytes 7bdf1c94
+ 00525164 bytes 37e51c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7461cbf3f7bba96f9fa7bc0894d29b66"></a>

### [`0052343c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052343c.md) → [`0052566c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052566c.md) _ZNK5Botan16X509_Certificate12subject_infoERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1e0.md) · 呼出先 16件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5eb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb00.md) · 呼出先 16件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444434.md) [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`0054a638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.64% / 新版 98.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005259a0",
      "incomplete_value": false,
      "site": "005259a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ac000:8"
          ],
          [
            "leaf",
            "const:1d2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00523770",
      "incomplete_value": false,
      "site": "00523778",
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
            "const:552:8"
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005259dc",
      "incomplete_value": false,
      "site": "005259e4",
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
            "const:c54:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005237ac",
      "incomplete_value": false,
      "site": "005237b4",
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
            "const:e95:8"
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
      "definition_site": "00525a18",
      "incomplete_value": false,
      "site": "00525a20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:e7c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005237e8",
      "incomplete_value": false,
      "site": "005237f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a1000:8"
          ],
          [
            "leaf",
            "const:1fc:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005259a0",
      "PARAM",
      [
        "storage",
        "002ab552",
        null,
        "string"
      ]
    ],
    [
      "005259dc",
      "PARAM",
      [
        "storage",
        "002b4e95",
        null,
        "string"
      ]
    ],
    [
      "00525a18",
      "PARAM",
      [
        "storage",
        "002a11fc",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005259a0",
      "PARAM",
      [
        "storage",
        "002ac1d2",
        null,
        "string"
      ]
    ],
    [
      "005259dc",
      "PARAM",
      [
        "storage",
        "002b5c54",
        null,
        "string"
      ]
    ],
    [
      "00525a18",
      "PARAM",
      [
        "storage",
        "002a1e7c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00523778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052343c.md#insn-00523778) · [`005237b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052343c.md#insn-005237b4) · [`005237f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052343c.md#insn-005237f0)
- 新版 [`005259a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052566c.md#insn-005259a8) · [`005259e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052566c.md#insn-005259e4) · [`00525a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052566c.md#insn-00525a20)

~~~diff
- 00523778 ["INT_ADD", "register:40f0:8", ["const:523778:8", "const:4:8"]]
- 00523778 ["CALL", null, ["callee:00444434:8"]]
+ 005259a8 ["INT_ADD", "register:40f0:8", ["const:5259a8:8", "const:4:8"]]
+ 005259a8 ["CALL", null, ["callee:00444434:8"]]
- 00523778 bytes a37afc97
+ 005259a8 bytes a37afc97
- 005237b4 ["INT_ADD", "register:40f0:8", ["const:5237b4:8", "const:4:8"]]
- 005237b4 ["CALL", null, ["callee:00444434:8"]]
+ 005259e4 ["INT_ADD", "register:40f0:8", ["const:5259e4:8", "const:4:8"]]
+ 005259e4 ["CALL", null, ["callee:00444434:8"]]
- 005237b4 bytes 947afc97
+ 005259e4 bytes 947afc97
- 005237f0 ["INT_ADD", "register:40f0:8", ["const:5237f0:8", "const:4:8"]]
- 005237f0 ["CALL", null, ["callee:00444434:8"]]
+ 00525a20 ["INT_ADD", "register:40f0:8", ["const:525a20:8", "const:4:8"]]
+ 00525a20 ["CALL", null, ["callee:00444434:8"]]
- 005237f0 bytes 857afc97
+ 00525a20 bytes 857afc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfbe6457f08c033bfad5c58e7dc8c1e2"></a>

### [`00524d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524d50.md) → [`00526f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f80.md) _ZNK5Botan16X509_Certificate9to_stringEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 27件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0053f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f1e0.md)
- 新版 呼出元 0件  · 呼出先 27件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00541410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541410.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 92.84% / 新版 92.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 47件, `store_destination` 2件, `store_value` 8件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00526fc4",
      "incomplete_value": true,
      "site": "00526fd8",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00524d94",
      "incomplete_value": true,
      "site": "00524da8",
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
            "const:40:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00526fd0",
      "incomplete_value": true,
      "site": "00526fdc",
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
      "definition_site": "00524da0",
      "incomplete_value": true,
      "site": "00524dac",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00526fe4",
      "incomplete_value": true,
      "site": "00526fe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_SUB",
              [
                "leaf",
                "const:e0:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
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
      "definition_site": "00524db4",
      "incomplete_value": true,
      "site": "00524db4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "INT_ADD",
            "8",
            [
              "INT_SUB",
              [
                "leaf",
                "const:e0:8"
              ]
            ]
          ],
          [
            "INT_LEFT",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00526fac",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "00526fbc",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "00526fd0",
      "READ",
      [
        "storage",
        "00c94538",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "00526fac",
      "READ",
      [
        "storage",
        "00c9fcd8",
        null,
        "pointer"
      ]
    ],
    [
      "00526fbc",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ],
    [
      "00526fd0",
      "READ",
      [
        "storage",
        "00c98258",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00524e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524d50.md#insn-00524e24) · [`00524e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524d50.md#insn-00524e4c) · [`00524e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524d50.md#insn-00524e60)
- 新版 [`00527054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f80.md#insn-00527054) · [`0052707c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f80.md#insn-0052707c) · [`00527090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f80.md#insn-00527090)

~~~diff
- 00524e24 ["INT_ADD", "register:40f0:8", ["const:524e24:8", "const:4:8"]]
- 00524e24 ["CALL", null, ["callee:0045ba70:8"]]
+ 00527054 ["INT_ADD", "register:40f0:8", ["const:527054:8", "const:4:8"]]
+ 00527054 ["CALL", null, ["callee:0045ba70:8"]]
- 00524e24 bytes 87d2fc97
+ 00527054 bytes 87d2fc97
- 00524e4c ["INT_ADD", "register:40f0:8", ["const:524e4c:8", "const:4:8"]]
- 00524e4c ["CALL", null, ["callee:0045ba70:8"]]
+ 0052707c ["INT_ADD", "register:40f0:8", ["const:52707c:8", "const:4:8"]]
+ 0052707c ["CALL", null, ["callee:0045ba70:8"]]
- 00524e4c bytes 7dd2fc97
+ 0052707c bytes 7dd2fc97
- 00524e60 ["INT_ADD", "register:40f0:8", ["const:524e60:8", "const:4:8"]]
- 00524e60 ["CALL", null, ["callee:0045ba70:8"]]
+ 00527090 ["INT_ADD", "register:40f0:8", ["const:527090:8", "const:4:8"]]
+ 00527090 ["CALL", null, ["callee:0045ba70:8"]]
- 00524e60 bytes 78d2fc97
+ 00527090 bytes 78d2fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0fef6a931b0819b77bd8740f66552c1d"></a>

### [`00526650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526650.md) → [`00528880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528880.md) _ZN5Botan17X509_Cert_Options17add_ex_constraintERKNS_3OIDE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`0054dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.23% / 新版 94.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005288c0",
      "incomplete_value": true,
      "site": "005288c4",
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
      "definition_site": "00526690",
      "incomplete_value": true,
      "site": "00526694",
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
      "005288b4",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "005288c4",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "005288b4",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "005288c4",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052667c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526650.md#insn-0052667c) · [`00526684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526650.md#insn-00526684) · [`005266a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526650.md#insn-005266a8)
- 新版 [`005288ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528880.md#insn-005288ac) · [`005288b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528880.md#insn-005288b4) · [`005288d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528880.md#insn-005288d8)

~~~diff
- 0052667c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005288ac ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052667c bytes a83b00d0
+ 005288ac bytes a83b00f0
- 00526684 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:70:8"]]
- 00526684 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005288b4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d90:8"]]
+ 005288b4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00526684 bytes 083940f9
+ 005288b4 bytes 08c946f9
- 005266a8 ["INT_ADD", "register:40f0:8", ["const:5266a8:8", "const:4:8"]]
- 005266a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005288d8 ["INT_ADD", "register:40f0:8", ["const:5288d8:8", "const:4:8"]]
+ 005288d8 ["CALL", null, ["callee:00c5cae0:8"]]
- 005266a8 bytes c6ca1c94
+ 005288d8 bytes 82d01c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65947167b4178c5b4c2c5fb20b5fffef"></a>

### [`00526720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526720.md) → [`00528950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528950.md) _ZN5Botan17X509_Cert_Options17add_ex_constraintERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`0054dbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dbb4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0054fde4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054fde4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005289a0",
      "incomplete_value": true,
      "site": "005289a8",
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
      "definition_site": "00526770",
      "incomplete_value": true,
      "site": "00526778",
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
    "ordinal": 9,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00528998",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "005289a8",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00528998",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "005289a8",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00526748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526720.md#insn-00526748) · [`0052675c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526720.md#insn-0052675c) · [`00526768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526720.md#insn-00526768)
- 新版 [`00528978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528950.md#insn-00528978) · [`0052898c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528950.md#insn-0052898c) · [`00528998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528950.md#insn-00528998)

~~~diff
- 00526748 ["INT_ADD", "register:40f0:8", ["const:526748:8", "const:4:8"]]
- 00526748 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 00528978 ["INT_ADD", "register:40f0:8", ["const:528978:8", "const:4:8"]]
+ 00528978 ["CALL", null, ["callee:00c5d2d0:8"]]
- 00526748 bytes 9acc1c94
+ 00528978 bytes 56d21c94
- 0052675c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0052898c ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 0052675c bytes a93b00d0
+ 0052898c bytes a93b00f0
- 00526768 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:70:8"]]
- 00526768 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00528998 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d90:8"]]
+ 00528998 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00526768 bytes 293940f9
+ 00528998 bytes 29c946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc08becd2e7dadb665aa576b15651534"></a>

### [`0052681c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/0052681c.md) → [`00528a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528a4c.md) _ZN5Botan17X509_Cert_OptionsC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0054a10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a10c.md) [`0054a110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a110.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.00% / 新版 94.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00528ac8",
      "incomplete_value": true,
      "site": "00528ac8",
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
      "definition_site": "00526898",
      "incomplete_value": true,
      "site": "00526898",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00528ad0",
      "incomplete_value": true,
      "site": "00528ad0",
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
      "definition_site": "005268a0",
      "incomplete_value": true,
      "site": "005268a0",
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
    "ordinal": 34,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00528af8",
      "incomplete_value": true,
      "site": "00528af8",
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
      "definition_site": "005268c8",
      "incomplete_value": true,
      "site": "005268c8",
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
    "ordinal": 48,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00528ab4",
      "READ",
      [
        "storage",
        "00c9c0e0",
        null,
        "pointer"
      ]
    ],
    [
      "00528ac8",
      "DATA",
      [
        "storage",
        "00c676a8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00528ad0",
      "DATA",
      [
        "storage",
        "00c676a8",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00528ab4",
      "READ",
      [
        "storage",
        "00c9fe00",
        null,
        "pointer"
      ]
    ],
    [
      "00528ac8",
      "DATA",
      [
        "storage",
        "00c6afc8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00528ad0",
      "DATA",
      [
        "storage",
        "00c6afc8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005268ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/0052681c.md#insn-005268ec) · [`00526af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/0052681c.md#insn-00526af8) · [`00526b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/0052681c.md#insn-00526b34)
- 新版 [`00528b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528a4c.md#insn-00528b1c) · [`00528d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528a4c.md#insn-00528d28) · [`00528d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528a4c.md#insn-00528d64)

~~~diff
- 005268ec ["INT_ADD", "register:40f0:8", ["const:5268ec:8", "const:4:8"]]
- 005268ec ["CALL", null, ["callee:00c5cde0:8"]]
+ 00528b1c ["INT_ADD", "register:40f0:8", ["const:528b1c:8", "const:4:8"]]
+ 00528b1c ["CALL", null, ["callee:00c5cde0:8"]]
- 005268ec bytes f5ca1c94
+ 00528b1c bytes b1d01c94
- 00526af8 ["INT_ADD", "register:40f0:8", ["const:526af8:8", "const:4:8"]]
- 00526af8 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00528d28 ["INT_ADD", "register:40f0:8", ["const:528d28:8", "const:4:8"]]
+ 00528d28 ["CALL", null, ["callee:00c5cd00:8"]]
- 00526af8 bytes 3aca1c94
+ 00528d28 bytes f6cf1c94
- 00526b34 ["INT_ADD", "register:40f0:8", ["const:526b34:8", "const:4:8"]]
- 00526b34 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00528d64 ["INT_ADD", "register:40f0:8", ["const:528d64:8", "const:4:8"]]
+ 00528d64 ["CALL", null, ["callee:00c5cb60:8"]]
- 00526b34 bytes c3c91c94
+ 00528d64 bytes 7fcf1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f63fffce46aaeb541391a33629676505"></a>

### [`00526d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md) → [`00528f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528f70.md) _ZN5Botan4PKIX11check_chainERKNSt6__ndk16vectorINS1_10shared_ptrIKNS_16X509_CertificateEEENS1_9allocatorIS6_EEEENS1_6chrono10time_pointINSC_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b210.md) · 呼出先 29件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00511594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md) [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)
- 新版 呼出元 1件 [`00c5eb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb30.md) · 呼出先 29件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`005137c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md) [`0052a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a35c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.42% / 新版 99.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00529508",
      "incomplete_value": true,
      "site": "0052950c",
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
                "register:4050:8"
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
      "definition_site": "005272d8",
      "incomplete_value": true,
      "site": "005272dc",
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
                "register:4050:8"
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
    "ordinal": 58,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052a19c",
      "incomplete_value": false,
      "site": "0052a1a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b9000:8"
          ],
          [
            "leaf",
            "const:d09:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00527f6c",
      "incomplete_value": false,
      "site": "00527f74",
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
            "const:ff6:8"
          ]
        ]
      ]
    },
    "ordinal": 86,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052a1d8",
      "incomplete_value": true,
      "site": "0052a1e4",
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
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00527fa8",
      "incomplete_value": true,
      "site": "00527fb4",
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
                "const:60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 88,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00529464",
      "READ",
      [
        "storage",
        "00ca66e8",
        null,
        "undefined8"
      ]
    ],
    [
      "0052960c",
      "READ",
      [
        "storage",
        "00ca66e8",
        null,
        "undefined8"
      ]
    ],
    [
      "0052a19c",
      "PARAM",
      [
        "storage",
        "002b8ff6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00529464",
      "READ",
      [
        "storage",
        "00caa428",
        null,
        "undefined8"
      ]
    ],
    [
      "0052960c",
      "READ",
      [
        "storage",
        "00caa428",
        null,
        "undefined8"
      ]
    ],
    [
      "0052a19c",
      "PARAM",
      [
        "storage",
        "002b9d09",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00527f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md#insn-00527f74) · [`00527fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md#insn-00527fb4) · [`00526d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md#insn-00526d9c)
- 新版 [`0052a1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528f70.md#insn-0052a1a4) · [`0052a1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528f70.md#insn-0052a1e4) · [`00528fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528f70.md#insn-00528fcc)

~~~diff
- 00527f74 ["INT_ADD", "register:40f0:8", ["const:527f74:8", "const:4:8"]]
- 00527f74 ["CALL", null, ["callee:00440378:8"]]
+ 0052a1a4 ["INT_ADD", "register:40f0:8", ["const:52a1a4:8", "const:4:8"]]
+ 0052a1a4 ["CALL", null, ["callee:00440378:8"]]
- 00527f74 bytes 7558fc97
+ 0052a1a4 bytes 7558fc97
- 00527fb4 ["INT_ADD", "register:40f0:8", ["const:527fb4:8", "const:4:8"]]
- 00527fb4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052a1e4 ["INT_ADD", "register:40f0:8", ["const:52a1e4:8", "const:4:8"]]
+ 0052a1e4 ["CALL", null, ["callee:00c5cb60:8"]]
- 00527fb4 bytes a3c41c94
+ 0052a1e4 bytes 5fca1c94
- 00526d9c ["INT_ADD", "register:40f0:8", ["const:526d9c:8", "const:4:8"]]
- 00526d9c ["CALL", null, ["callee:00c5e6c0:8"]]
+ 00528fcc ["INT_ADD", "register:40f0:8", ["const:528fcc:8", "const:4:8"]]
+ 00528fcc ["CALL", null, ["callee:00c5e6c0:8"]]
- 00526d9c bytes 01d01c94
+ 00528fcc bytes bdd51c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7c6598be5a5b6696bf60a848c70d724"></a>

### [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) → [`0052a3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md) _ZN5Botan4PKIX10check_ocspERKNSt6__ndk16vectorINS1_10shared_ptrIKNS_16X509_CertificateEEENS1_9allocatorIS6_EEEERKNS2_INS3_IKNS_4OCSP8Respons

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b220.md) · 呼出先 21件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00501960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501960.md) [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)
- 新版 呼出元 1件 [`00c5eb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb40.md) · 呼出先 21件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00503b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b90.md) [`0052a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a35c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.36% / 新版 99.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052a834",
      "incomplete_value": false,
      "site": "0052a83c",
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
            "const:61a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00528604",
      "incomplete_value": false,
      "site": "0052860c",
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
            "const:963:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052a870",
      "incomplete_value": true,
      "site": "0052a87c",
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
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00528640",
      "incomplete_value": true,
      "site": "0052864c",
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
                "const:60:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052a86c",
      "incomplete_value": false,
      "site": "0052a87c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0052863c",
      "incomplete_value": false,
      "site": "0052864c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 22,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052a834",
      "PARAM",
      [
        "storage",
        "002ae963",
        null,
        "string"
      ]
    ],
    [
      "0052a86c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0052a870",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0052a834",
      "PARAM",
      [
        "storage",
        "002af61a",
        null,
        "string"
      ]
    ],
    [
      "0052a86c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0052a870",
      "READ",
      [
        "storage",
        "00c9fd80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052860c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md#insn-0052860c) · [`0052864c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md#insn-0052864c) · [`0052821c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md#insn-0052821c)
- 新版 [`0052a83c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md#insn-0052a83c) · [`0052a87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md#insn-0052a87c) · [`0052a44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md#insn-0052a44c)

~~~diff
- 0052860c ["INT_ADD", "register:40f0:8", ["const:52860c:8", "const:4:8"]]
- 0052860c ["CALL", null, ["callee:00440378:8"]]
+ 0052a83c ["INT_ADD", "register:40f0:8", ["const:52a83c:8", "const:4:8"]]
+ 0052a83c ["CALL", null, ["callee:00440378:8"]]
- 0052860c bytes cf56fc97
+ 0052a83c bytes cf56fc97
- 0052864c ["INT_ADD", "register:40f0:8", ["const:52864c:8", "const:4:8"]]
- 0052864c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052a87c ["INT_ADD", "register:40f0:8", ["const:52a87c:8", "const:4:8"]]
+ 0052a87c ["CALL", null, ["callee:00c5cb60:8"]]
- 0052864c bytes fdc21c94
+ 0052a87c bytes b9c81c94
- 0052821c ["INT_ADD", "register:40f0:8", ["const:52821c:8", "const:4:8"]]
- 0052821c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0052a44c ["INT_ADD", "register:40f0:8", ["const:52a44c:8", "const:4:8"]]
+ 0052a44c ["CALL", null, ["callee:00c5cae0:8"]]
- 0052821c bytes e9c31c94
+ 0052a44c bytes a5c91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3248bbd5d4d09f0e3bd8ba7905ab51fa"></a>

### [`00528714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528714.md) → [`0052a944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a944.md) _ZN5Botan4PKIX9check_crlERKNSt6__ndk16vectorINS1_10shared_ptrIKNS_16X509_CertificateEEENS1_9allocatorIS6_EEEERKNS2_INS3_IKNS_8X509_CRLEEENS7

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b230.md) · 呼出先 29件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md)
- 新版 呼出元 1件 [`00c5eb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb50.md) · 呼出先 29件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.72% / 新版 99.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052b39c",
      "incomplete_value": false,
      "site": "0052b3a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:f35:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052916c",
      "incomplete_value": false,
      "site": "00529174",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:26a:8"
          ]
        ]
      ]
    },
    "ordinal": 56,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052b3d8",
      "incomplete_value": true,
      "site": "0052b3e4",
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
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005291a8",
      "incomplete_value": true,
      "site": "005291b4",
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
                "const:60:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052b3d4",
      "incomplete_value": false,
      "site": "0052b3e4",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "005291a4",
      "incomplete_value": false,
      "site": "005291b4",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 58,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052b39c",
      "PARAM",
      [
        "storage",
        "002a426a",
        null,
        "string"
      ]
    ],
    [
      "0052b3d4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0052b3d8",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0052b39c",
      "PARAM",
      [
        "storage",
        "002a4f35",
        null,
        "string"
      ]
    ],
    [
      "0052b3d4",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0052b3d8",
      "READ",
      [
        "storage",
        "00c9fd80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00529174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528714.md#insn-00529174) · [`005291b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528714.md#insn-005291b4) · [`00528798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528714.md#insn-00528798)
- 新版 [`0052b3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a944.md#insn-0052b3a4) · [`0052b3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a944.md#insn-0052b3e4) · [`0052a9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a944.md#insn-0052a9c8)

~~~diff
- 00529174 ["INT_ADD", "register:40f0:8", ["const:529174:8", "const:4:8"]]
- 00529174 ["CALL", null, ["callee:00440378:8"]]
+ 0052b3a4 ["INT_ADD", "register:40f0:8", ["const:52b3a4:8", "const:4:8"]]
+ 0052b3a4 ["CALL", null, ["callee:00440378:8"]]
- 00529174 bytes f553fc97
+ 0052b3a4 bytes f553fc97
- 005291b4 ["INT_ADD", "register:40f0:8", ["const:5291b4:8", "const:4:8"]]
- 005291b4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052b3e4 ["INT_ADD", "register:40f0:8", ["const:52b3e4:8", "const:4:8"]]
+ 0052b3e4 ["CALL", null, ["callee:00c5cb60:8"]]
- 005291b4 bytes 23c01c94
+ 0052b3e4 bytes dfc51c94
- 00528798 ["INT_ADD", "register:40f0:8", ["const:528798:8", "const:4:8"]]
- 00528798 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0052a9c8 ["INT_ADD", "register:40f0:8", ["const:52a9c8:8", "const:4:8"]]
+ 0052a9c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00528798 bytes 8ac21c94
+ 0052a9c8 bytes 46c81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1c788a5f6ef689611a265925635b920"></a>

### [`005292f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005292f0.md) → [`0052b520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b520.md) _ZN5Botan4PKIX9check_crlERKNSt6__ndk16vectorINS1_10shared_ptrIKNS_16X509_CertificateEEENS1_9allocatorIS6_EEEERKNS2_IPNS_17Certificate_StoreE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b240.md) · 呼出先 16件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054908c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/0054908c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`00c5eb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb60.md) · 呼出先 16件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0054b2bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b2bc.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.44% / 新版 96.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052b768",
      "incomplete_value": false,
      "site": "0052b788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:417:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00529538",
      "incomplete_value": false,
      "site": "00529558",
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
            "const:74c:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052b770",
      "incomplete_value": false,
      "site": "0052b788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a7000:8"
          ],
          [
            "leaf",
            "const:99:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00529540",
      "incomplete_value": false,
      "site": "00529558",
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
            "const:3ce:8"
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
      "definition_site": "0052b778",
      "incomplete_value": false,
      "site": "0052b788",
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
            "const:f5b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00529548",
      "incomplete_value": false,
      "site": "00529558",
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
            "const:17b:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052b768",
      "PARAM",
      [
        "storage",
        "002a674c",
        null,
        "string"
      ]
    ],
    [
      "0052b770",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "0052b778",
      "PARAM",
      [
        "storage",
        "002b617b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0052b768",
      "PARAM",
      [
        "storage",
        "002a7417",
        null,
        "string"
      ]
    ],
    [
      "0052b770",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "0052b778",
      "PARAM",
      [
        "storage",
        "002b6f5b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00529558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005292f0.md#insn-00529558) · [`00529574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005292f0.md#insn-00529574) · [`005295b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005292f0.md#insn-005295b0)
- 新版 [`0052b788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b520.md#insn-0052b788) · [`0052b7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b520.md#insn-0052b7a4) · [`0052b7e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b520.md#insn-0052b7e0)

~~~diff
- 00529558 ["INT_ADD", "register:40f0:8", ["const:529558:8", "const:4:8"]]
- 00529558 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 0052b788 ["INT_ADD", "register:40f0:8", ["const:52b788:8", "const:4:8"]]
+ 0052b788 ["CALL", null, ["callee:00c5d2a0:8"]]
- 00529558 bytes 0ac11c94
+ 0052b788 bytes c6c61c94
- 00529574 ["INT_ADD", "register:40f0:8", ["const:529574:8", "const:4:8"]]
- 00529574 ["CALL", null, ["callee:00440378:8"]]
+ 0052b7a4 ["INT_ADD", "register:40f0:8", ["const:52b7a4:8", "const:4:8"]]
+ 0052b7a4 ["CALL", null, ["callee:00440378:8"]]
- 00529574 bytes f552fc97
+ 0052b7a4 bytes f552fc97
- 005295b0 ["INT_ADD", "register:40f0:8", ["const:5295b0:8", "const:4:8"]]
- 005295b0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052b7e0 ["INT_ADD", "register:40f0:8", ["const:52b7e0:8", "const:4:8"]]
+ 0052b7e0 ["CALL", null, ["callee:00c5cb60:8"]]
- 005295b0 bytes 24bf1c94
+ 0052b7e0 bytes e0c41c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87fd95edd70b7d59695dbd165f8a8c4e"></a>

### [`005296a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md) → [`0052b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md) _ZN5Botan4PKIX22build_certificate_pathERNSt6__ndk16vectorINS1_10shared_ptrIKNS_16X509_CertificateEEENS1_9allocatorIS6_EEEERKNS2_IPNS_17Certi

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 20件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00540c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c40.md)
- 新版 呼出元 0件  · 呼出先 20件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00504d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00542e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.43% / 新版 99.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052bb3c",
      "incomplete_value": true,
      "site": "0052bb3c",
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
      "definition_site": "0052990c",
      "incomplete_value": true,
      "site": "0052990c",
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
    "ordinal": 37,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052bb30",
      "READ",
      [
        "storage",
        "00c9c428",
        null,
        "pointer"
      ]
    ],
    [
      "0052bb3c",
      "DATA",
      [
        "storage",
        "00c68ac8",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "0052bb30",
      "READ",
      [
        "storage",
        "00ca0148",
        null,
        "pointer"
      ]
    ],
    [
      "0052bb3c",
      "DATA",
      [
        "storage",
        "00c6c3e8",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005296e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md#insn-005296e8) · [`00529734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md#insn-00529734) · [`00529748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md#insn-00529748)
- 新版 [`0052b918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md#insn-0052b918) · [`0052b964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md#insn-0052b964) · [`0052b978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md#insn-0052b978)

~~~diff
- 005296e8 ["INT_ADD", "register:40f0:8", ["const:5296e8:8", "const:4:8"]]
- 005296e8 ["CALL", null, ["callee:00c5e640:8"]]
+ 0052b918 ["INT_ADD", "register:40f0:8", ["const:52b918:8", "const:4:8"]]
+ 0052b918 ["CALL", null, ["callee:00c5e640:8"]]
- 005296e8 bytes 8ec51c94
+ 0052b918 bytes 4acb1c94
- 00529734 ["INT_ADD", "register:40f0:8", ["const:529734:8", "const:4:8"]]
- 00529734 ["CALL", null, ["callee:00c58920:8"]]
+ 0052b964 ["INT_ADD", "register:40f0:8", ["const:52b964:8", "const:4:8"]]
+ 0052b964 ["CALL", null, ["callee:00c58920:8"]]
- 00529734 bytes 2fae1c94
+ 0052b964 bytes efb31c94
- 00529748 ["INT_ADD", "register:40f0:8", ["const:529748:8", "const:4:8"]]
- 00529748 ["CALL", null, ["callee:0054ab38:8"]]
+ 0052b978 ["INT_ADD", "register:40f0:8", ["const:52b978:8", "const:4:8"]]
+ 0052b978 ["CALL", null, ["callee:0054ab38:8"]]
- 00529748 bytes 707c0094
+ 0052b978 bytes 707c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf327fa3d9caca60769d9d9a3b2fd596"></a>

### [`0052b498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b498.md) → [`0052d6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d6c8.md) _ZN5Botan4PKIX23merge_revocation_statusERNSt6__ndk16vectorINS1_3setINS_23Certificate_Status_CodeENS1_4lessIS4_EENS1_9allocatorIS4_EEEENS7_IS

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b250.md) · 呼出先 8件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5eb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb70.md) · 呼出先 8件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.29% / 新版 99.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052dad8",
      "incomplete_value": false,
      "site": "0052dae0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:f55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052b8a8",
      "incomplete_value": false,
      "site": "0052b8b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a4000:8"
          ],
          [
            "leaf",
            "const:28a:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052db14",
      "incomplete_value": true,
      "site": "0052db20",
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
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052b8e4",
      "incomplete_value": true,
      "site": "0052b8f0",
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
                "const:60:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052db10",
      "incomplete_value": false,
      "site": "0052db20",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0052b8e0",
      "incomplete_value": false,
      "site": "0052b8f0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 9,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052dad8",
      "PARAM",
      [
        "storage",
        "002a428a",
        null,
        "string"
      ]
    ],
    [
      "0052db10",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0052db14",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0052dad8",
      "PARAM",
      [
        "storage",
        "002a4f55",
        null,
        "string"
      ]
    ],
    [
      "0052db10",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0052db14",
      "READ",
      [
        "storage",
        "00c9fd80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052b8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b498.md#insn-0052b8b0) · [`0052b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b498.md#insn-0052b8f0) · [`0052b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b498.md#insn-0052b540)
- 新版 [`0052dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d6c8.md#insn-0052dae0) · [`0052db20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d6c8.md#insn-0052db20) · [`0052d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d6c8.md#insn-0052d770)

~~~diff
- 0052b8b0 ["INT_ADD", "register:40f0:8", ["const:52b8b0:8", "const:4:8"]]
- 0052b8b0 ["CALL", null, ["callee:00440378:8"]]
+ 0052dae0 ["INT_ADD", "register:40f0:8", ["const:52dae0:8", "const:4:8"]]
+ 0052dae0 ["CALL", null, ["callee:00440378:8"]]
- 0052b8b0 bytes 264afc97
+ 0052dae0 bytes 264afc97
- 0052b8f0 ["INT_ADD", "register:40f0:8", ["const:52b8f0:8", "const:4:8"]]
- 0052b8f0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052db20 ["INT_ADD", "register:40f0:8", ["const:52db20:8", "const:4:8"]]
+ 0052db20 ["CALL", null, ["callee:00c5cb60:8"]]
- 0052b8f0 bytes 54b61c94
+ 0052db20 bytes 10bc1c94
- 0052b540 ["INT_ADD", "register:40f0:8", ["const:52b540:8", "const:4:8"]]
- 0052b540 ["CALL", null, ["callee:0043e144:8"]]
+ 0052d770 ["INT_ADD", "register:40f0:8", ["const:52d770:8", "const:4:8"]]
+ 0052d770 ["CALL", null, ["callee:0043e144:8"]]
- 0052b540 bytes 7542fc97
+ 0052d770 bytes 7542fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47aed86b1bf3a9ee25a35fceb94ae5f4"></a>

### [`0052b944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b944.md) → [`0052db74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052db74.md) _ZN5Botan4PKIX14overall_statusERKNSt6__ndk16vectorINS1_3setINS_23Certificate_Status_CodeENS1_4lessIS4_EENS1_9allocatorIS4_EEEENS7_IS9_EEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b260.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5eb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb80.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052dc3c",
      "incomplete_value": false,
      "site": "0052dc44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2b3000:8"
          ],
          [
            "leaf",
            "const:981:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052ba0c",
      "incomplete_value": false,
      "site": "0052ba14",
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
            "const:c7d:8"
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
      "definition_site": "0052dc78",
      "incomplete_value": true,
      "site": "0052dc84",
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
                "const:d80:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052ba48",
      "incomplete_value": true,
      "site": "0052ba54",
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
                "const:60:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052dc74",
      "incomplete_value": false,
      "site": "0052dc84",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0052ba44",
      "incomplete_value": false,
      "site": "0052ba54",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052dc3c",
      "PARAM",
      [
        "storage",
        "002b2c7d",
        null,
        "string"
      ]
    ],
    [
      "0052dc74",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0052dc78",
      "READ",
      [
        "storage",
        "00c9c060",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0052dc3c",
      "PARAM",
      [
        "storage",
        "002b3981",
        null,
        "string"
      ]
    ],
    [
      "0052dc74",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0052dc78",
      "READ",
      [
        "storage",
        "00c9fd80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052ba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b944.md#insn-0052ba14) · [`0052ba54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b944.md#insn-0052ba54) · [`0052ba00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b944.md#insn-0052ba00)
- 新版 [`0052dc44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052db74.md#insn-0052dc44) · [`0052dc84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052db74.md#insn-0052dc84) · [`0052dc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052db74.md#insn-0052dc30)

~~~diff
- 0052ba14 ["INT_ADD", "register:40f0:8", ["const:52ba14:8", "const:4:8"]]
- 0052ba14 ["CALL", null, ["callee:00440378:8"]]
+ 0052dc44 ["INT_ADD", "register:40f0:8", ["const:52dc44:8", "const:4:8"]]
+ 0052dc44 ["CALL", null, ["callee:00440378:8"]]
- 0052ba14 bytes cd49fc97
+ 0052dc44 bytes cd49fc97
- 0052ba54 ["INT_ADD", "register:40f0:8", ["const:52ba54:8", "const:4:8"]]
- 0052ba54 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052dc84 ["INT_ADD", "register:40f0:8", ["const:52dc84:8", "const:4:8"]]
+ 0052dc84 ["CALL", null, ["callee:00c5cb60:8"]]
- 0052ba54 bytes fbb51c94
+ 0052dc84 bytes b7bb1c94
- 0052ba00 ["INT_ADD", "register:40f0:8", ["const:52ba00:8", "const:4:8"]]
- 0052ba00 ["CALL", null, ["callee:00c5cb40:8"]]
+ 0052dc30 ["INT_ADD", "register:40f0:8", ["const:52dc30:8", "const:4:8"]]
+ 0052dc30 ["CALL", null, ["callee:00c5cb40:8"]]
- 0052ba00 bytes 08b61c94
+ 0052dc30 bytes c4bb1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84ad83b1d209253e43ae6209e734cc01"></a>

### [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) → [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) _ZN5Botan18x509_path_validateERKNSt6__ndk16vectorINS_16X509_CertificateENS0_9allocatorIS2_EEEERKNS_28Path_Validation_RestrictionsERKNS1_IPNS

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b270.md) · 呼出先 28件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) [`0052c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md) [`0052c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md)
- 新版 呼出元 1件 [`00c5eb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb90.md) · 呼出先 28件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) [`0052e7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md) [`0052e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md)

変更の種類 call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.03% / 新版 99.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052dd50",
      "incomplete_value": true,
      "site": "0052dd54",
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
      "definition_site": "0052bb20",
      "incomplete_value": true,
      "site": "0052bb24",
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
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052dd74",
      "incomplete_value": true,
      "site": "0052dd78",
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
      "definition_site": "0052bb44",
      "incomplete_value": true,
      "site": "0052bb48",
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
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0052dec0",
      "value": [
        "leaf",
        "ram:52c358:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0052bc90",
      "value": [
        "leaf",
        "ram:52a128:8"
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
      "0052dd48",
      "READ",
      [
        "storage",
        "00c9c408",
        null,
        "pointer"
      ]
    ],
    [
      "0052dd54",
      "DATA",
      [
        "storage",
        "00c6ba70",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "0052dd70",
      "READ",
      [
        "storage",
        "00c9c410",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0052dd48",
      "READ",
      [
        "storage",
        "00ca0128",
        null,
        "pointer"
      ]
    ],
    [
      "0052dd54",
      "DATA",
      [
        "storage",
        "00c6f390",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "0052dd70",
      "READ",
      [
        "storage",
        "00ca0130",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052bc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md#insn-0052bc90) · [`0052c414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md#insn-0052c414) · [`0052c454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md#insn-0052c454)
- 新版 [`0052dec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md#insn-0052dec0) · [`0052e644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md#insn-0052e644) · [`0052e684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md#insn-0052e684)

~~~diff
- 0052bc90 ["INT_ADD", "register:40f0:8", ["const:52bc90:8", "const:4:8"]]
- 0052bc90 ["CALL", null, ["ram:52a128:8"]]
+ 0052dec0 ["INT_ADD", "register:40f0:8", ["const:52dec0:8", "const:4:8"]]
+ 0052dec0 ["CALL", null, ["ram:52c358:8"]]
- 0052bc90 bytes 26f9ff97
+ 0052dec0 bytes 26f9ff97
- 0052c414 ["INT_ADD", "register:40f0:8", ["const:52c414:8", "const:4:8"]]
- 0052c414 ["CALL", null, ["callee:00440378:8"]]
+ 0052e644 ["INT_ADD", "register:40f0:8", ["const:52e644:8", "const:4:8"]]
+ 0052e644 ["CALL", null, ["callee:00440378:8"]]
- 0052c414 bytes 4d47fc97
+ 0052e644 bytes 4d47fc97
- 0052c454 ["INT_ADD", "register:40f0:8", ["const:52c454:8", "const:4:8"]]
- 0052c454 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052e684 ["INT_ADD", "register:40f0:8", ["const:52e684:8", "const:4:8"]]
+ 0052e684 ["CALL", null, ["callee:00c5cb60:8"]]
- 0052c454 bytes 7bb31c94
+ 0052e684 bytes 37b91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63c9d5f93c29aef93152b2098d7b63c0"></a>

### [`0052d484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d484.md) → [`0052f6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f6b4.md) _ZNK5Botan22Path_Validation_Result10trust_rootEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052f724",
      "incomplete_value": false,
      "site": "0052f72c",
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
            "const:bce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052d4f4",
      "incomplete_value": false,
      "site": "0052d4fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2be000:8"
          ],
          [
            "leaf",
            "const:ec0:8"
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
      "definition_site": "0052f760",
      "incomplete_value": true,
      "site": "0052f76c",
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
                "const:dd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052d530",
      "incomplete_value": true,
      "site": "0052d53c",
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
                "const:b8:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0052f75c",
      "incomplete_value": false,
      "site": "0052f76c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0052d52c",
      "incomplete_value": false,
      "site": "0052d53c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 3,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052f724",
      "PARAM",
      [
        "storage",
        "002beec0",
        null,
        "string"
      ]
    ],
    [
      "0052f75c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0052f760",
      "READ",
      [
        "storage",
        "00c9c0b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0052f724",
      "PARAM",
      [
        "storage",
        "002bfbce",
        null,
        "string"
      ]
    ],
    [
      "0052f75c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0052f760",
      "READ",
      [
        "storage",
        "00c9fdd8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052d4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d484.md#insn-0052d4fc) · [`0052d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d484.md#insn-0052d53c) · [`0052d560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d484.md#insn-0052d560)
- 新版 [`0052f72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f6b4.md#insn-0052f72c) · [`0052f76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f6b4.md#insn-0052f76c) · [`0052f790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f6b4.md#insn-0052f790)

~~~diff
- 0052d4fc ["INT_ADD", "register:40f0:8", ["const:52d4fc:8", "const:4:8"]]
- 0052d4fc ["CALL", null, ["callee:00440378:8"]]
+ 0052f72c ["INT_ADD", "register:40f0:8", ["const:52f72c:8", "const:4:8"]]
+ 0052f72c ["CALL", null, ["callee:00440378:8"]]
- 0052d4fc bytes 1343fc97
+ 0052f72c bytes 1343fc97
- 0052d53c ["INT_ADD", "register:40f0:8", ["const:52d53c:8", "const:4:8"]]
- 0052d53c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0052f76c ["INT_ADD", "register:40f0:8", ["const:52f76c:8", "const:4:8"]]
+ 0052f76c ["CALL", null, ["callee:00c5cb60:8"]]
- 0052d53c bytes 41af1c94
+ 0052f76c bytes fdb41c94
- 0052d560 ["INT_ADD", "register:40f0:8", ["const:52d560:8", "const:4:8"]]
- 0052d560 ["CALL", null, ["callee:00440378:8"]]
+ 0052f790 ["INT_ADD", "register:40f0:8", ["const:52f790:8", "const:4:8"]]
+ 0052f790 ["CALL", null, ["callee:00440378:8"]]
- 0052d560 bytes fa42fc97
+ 0052f790 bytes fa42fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-892f256d14c7f0dda35172c15c890ccf"></a>

### [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) → [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) _ZN5Botan4X50923create_self_signed_certERKNS_17X509_Cert_OptionsERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS7_11char_traitsIcEENS7_9al

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 27件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`004c0de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0de8.md) [`0050127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md) [`00505644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505644.md) [`005103d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md)
- 新版 呼出元 0件  · 呼出先 27件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`004c3018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3018.md) [`005034ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034ac.md) [`00507874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507874.md) [`00512600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.23% / 新版 95.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 6件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052fb04",
      "incomplete_value": true,
      "site": "0052fb04",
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
      "definition_site": "0052d8d4",
      "incomplete_value": true,
      "site": "0052d8d4",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052fb50",
      "incomplete_value": true,
      "site": "0052fb50",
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
      "definition_site": "0052d920",
      "incomplete_value": true,
      "site": "0052d920",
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
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0052fcb8",
      "incomplete_value": true,
      "site": "0052fcc0",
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
      "definition_site": "0052da88",
      "incomplete_value": true,
      "site": "0052da90",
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
    "ordinal": 33,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0052faec",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "0052fb04",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0052fb3c",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0052faec",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "0052fb04",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0052fb3c",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052d984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md#insn-0052d984) · [`0052d8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md#insn-0052d8a8) · [`0052d8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md#insn-0052d8bc)
- 新版 [`0052fbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md#insn-0052fbb4) · [`0052fad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md#insn-0052fad8) · [`0052faec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md#insn-0052faec)

~~~diff
- 0052d984 ["INT_ADD", "register:40f0:8", ["const:52d984:8", "const:4:8"]]
- 0052d984 ["CALL", null, ["callee:005301ac:8"]]
+ 0052fbb4 ["INT_ADD", "register:40f0:8", ["const:52fbb4:8", "const:4:8"]]
+ 0052fbb4 ["CALL", null, ["callee:005301ac:8"]]
- 0052d984 bytes 7e010094
+ 0052fbb4 bytes 7e010094
- 0052d8a8 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0052fad8 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 0052d8a8 bytes 693b00f0
+ 0052fad8 bytes 893b0090
- 0052d8bc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:68:8"]]
- 0052d8bc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0052faec ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d88:8"]]
+ 0052faec ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0052d8bc bytes 293540f9
+ 0052faec bytes 29c546f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c88a28406094e6b5a4e23c5a39aed5f"></a>

### [`0052e18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e18c.md) → [`005303bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005303bc.md) FUN_005303bc

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 10件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 10件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0050191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.54% / 新版 87.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00530404",
      "incomplete_value": true,
      "site": "00530404",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:22d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052e1d4",
      "incomplete_value": true,
      "site": "0052e1d4",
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
                "const:2a6000:8"
              ],
              [
                "leaf",
                "const:562:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005303fc",
      "incomplete_value": true,
      "site": "00530408",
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052e1cc",
      "incomplete_value": true,
      "site": "0052e1d8",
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
                "const:7:8"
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
      "definition_site": "0053046c",
      "incomplete_value": true,
      "site": "0053046c",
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
                "const:2bc000:8"
              ],
              [
                "leaf",
                "const:24:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052e23c",
      "incomplete_value": true,
      "site": "0052e23c",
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
                "const:2bb000:8"
              ],
              [
                "leaf",
                "const:311:8"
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
      "005303e4",
      "READ",
      [
        "storage",
        "002a6562",
        null,
        "string"
      ]
    ],
    [
      "005303fc",
      "READ",
      [
        "storage",
        "002a6569",
        null,
        "string"
      ]
    ],
    [
      "00530458",
      "READ",
      [
        "storage",
        "002bb311",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005303e4",
      "READ",
      [
        "storage",
        "002a722d",
        null,
        "string"
      ]
    ],
    [
      "005303fc",
      "READ",
      [
        "storage",
        "002a7234",
        null,
        "string"
      ]
    ],
    [
      "00530458",
      "READ",
      [
        "storage",
        "002bc024",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052e1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e18c.md#insn-0052e1a8) · [`0052e1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e18c.md#insn-0052e1ac) · [`0052e1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e18c.md#insn-0052e1e8)
- 新版 [`005303d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005303bc.md#insn-005303d8) · [`005303dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005303bc.md#insn-005303dc) · [`00530418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005303bc.md#insn-00530418)

~~~diff
- 0052e1a8 ["COPY", "register:4048:8", ["const:2a6000:8"]]
+ 005303d8 ["COPY", "register:4048:8", ["const:2a7000:8"]]
- 0052e1a8 bytes c9ebff90
+ 005303d8 bytes a9ebfff0
- 0052e1ac ["COPY", "tmp:0:8", ["const:562:8"]]
- 0052e1ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0052e1ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0052e1ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005303dc ["COPY", "tmp:0:8", ["const:22d:8"]]
+ 005303dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005303dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005303dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0052e1ac bytes 29891591
+ 005303dc bytes 29b50891
- 0052e1e8 ["INT_ADD", "register:40f0:8", ["const:52e1e8:8", "const:4:8"]]
- 0052e1e8 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 00530418 ["INT_ADD", "register:40f0:8", ["const:530418:8", "const:4:8"]]
+ 00530418 ["CALL", null, ["callee:00c5d2d0:8"]]
- 0052e1e8 bytes f2ad1c94
+ 00530418 bytes aeb31c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7e6596296b5956dfacc4123011b3884"></a>

### [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) → [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) _ZN5Botan4X50915create_cert_reqERKNS_17X509_Cert_OptionsERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorI

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 42件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004c0de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0de8.md) [`0050127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md) [`00505644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505644.md)
- 新版 呼出元 0件  · 呼出先 42件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`004c3018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3018.md) [`005034ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034ac.md) [`00507874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507874.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.73% / 新版 93.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 5件, `store_value` 11件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00530928",
      "incomplete_value": true,
      "site": "00530928",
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
      "definition_site": "0052e6f8",
      "incomplete_value": true,
      "site": "0052e6f8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00530974",
      "incomplete_value": true,
      "site": "00530974",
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
      "definition_site": "0052e744",
      "incomplete_value": true,
      "site": "0052e744",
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
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00530ad8",
      "incomplete_value": true,
      "site": "00530ae0",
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
      "definition_site": "0052e8a8",
      "incomplete_value": true,
      "site": "0052e8b0",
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
    "ordinal": 33,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00530910",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00530928",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00530960",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00530910",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00530928",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00530960",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052e7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md#insn-0052e7a8) · [`0052ea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md#insn-0052ea58) · [`0052ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md#insn-0052ecd0)
- 新版 [`005309d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md#insn-005309d8) · [`00530c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md#insn-00530c88) · [`00530f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md#insn-00530f00)

~~~diff
- 0052e7a8 ["INT_ADD", "register:40f0:8", ["const:52e7a8:8", "const:4:8"]]
- 0052e7a8 ["CALL", null, ["callee:005301ac:8"]]
+ 005309d8 ["INT_ADD", "register:40f0:8", ["const:5309d8:8", "const:4:8"]]
+ 005309d8 ["CALL", null, ["callee:005301ac:8"]]
- 0052e7a8 bytes f5fdff97
+ 005309d8 bytes f5fdff97
- 0052ea58 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052ea58 ["INT_ADD", "register:40f0:8", ["const:52ea58:8", "const:4:8"]]
- 0052ea58 ["CALLIND", null, ["register:0:8"]]
+ 00530c88 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00530c88 ["INT_ADD", "register:40f0:8", ["const:530c88:8", "const:4:8"]]
+ 00530c88 ["CALLIND", null, ["register:0:8"]]
- 0052ea58 bytes 20013fd6
+ 00530c88 bytes 20013fd6
- 0052ecd0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052ecd0 ["INT_ADD", "register:40f0:8", ["const:52ecd0:8", "const:4:8"]]
- 0052ecd0 ["CALLIND", null, ["register:0:8"]]
+ 00530f00 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00530f00 ["INT_ADD", "register:40f0:8", ["const:530f00:8", "const:4:8"]]
+ 00530f00 ["CALLIND", null, ["register:0:8"]]
- 0052ecd0 bytes 20013fd6
+ 00530f00 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08afaa64a09878ca17e615e85112efea"></a>

### [`0052f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f330.md) → [`00531560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531560.md) FUN_00531560

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0052f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f424.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00531654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531654.md) · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 85.96% / 新版 85.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00531598",
      "incomplete_value": true,
      "site": "00531598",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f368",
      "incomplete_value": true,
      "site": "0052f368",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005315c4",
      "incomplete_value": true,
      "site": "005315c4",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f394",
      "incomplete_value": true,
      "site": "0052f394",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005315f0",
      "incomplete_value": true,
      "site": "005315f0",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f3c0",
      "incomplete_value": true,
      "site": "0052f3c0",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00531588",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005315b4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005315e0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00531588",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005315b4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005315e0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052f368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f330.md#insn-0052f368) · [`0052f394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f330.md#insn-0052f394) · [`0052f3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f330.md#insn-0052f3c0)
- 新版 [`00531598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531560.md#insn-00531598) · [`005315c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531560.md#insn-005315c4) · [`005315f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531560.md#insn-005315f0)

~~~diff
- 0052f368 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f368 ["INT_ADD", "register:40f0:8", ["const:52f368:8", "const:4:8"]]
- 0052f368 ["CALLIND", null, ["register:0:8"]]
+ 00531598 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531598 ["INT_ADD", "register:40f0:8", ["const:531598:8", "const:4:8"]]
+ 00531598 ["CALLIND", null, ["register:0:8"]]
- 0052f368 bytes 20013fd6
+ 00531598 bytes 20013fd6
- 0052f394 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f394 ["INT_ADD", "register:40f0:8", ["const:52f394:8", "const:4:8"]]
- 0052f394 ["CALLIND", null, ["register:0:8"]]
+ 005315c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005315c4 ["INT_ADD", "register:40f0:8", ["const:5315c4:8", "const:4:8"]]
+ 005315c4 ["CALLIND", null, ["register:0:8"]]
- 0052f394 bytes 20013fd6
+ 005315c4 bytes 20013fd6
- 0052f3c0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f3c0 ["INT_ADD", "register:40f0:8", ["const:52f3c0:8", "const:4:8"]]
- 0052f3c0 ["CALLIND", null, ["register:0:8"]]
+ 005315f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005315f0 ["INT_ADD", "register:40f0:8", ["const:5315f0:8", "const:4:8"]]
+ 005315f0 ["CALLIND", null, ["register:0:8"]]
- 0052f3c0 bytes 20013fd6
+ 005315f0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d46a202eed56597f286f812a405a5e5a"></a>

### [`0052f5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f5d8.md) → [`00531808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531808.md) FUN_00531808

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00531824",
      "incomplete_value": true,
      "site": "00531828",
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
      "definition_site": "0052f5f4",
      "incomplete_value": true,
      "site": "0052f5f8",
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
      "00531820",
      "READ",
      [
        "storage",
        "00c9c140",
        null,
        "pointer"
      ]
    ],
    [
      "00531828",
      "DATA",
      [
        "storage",
        "00c68e00",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00531820",
      "READ",
      [
        "storage",
        "00c9fe60",
        null,
        "pointer"
      ]
    ],
    [
      "00531828",
      "DATA",
      [
        "storage",
        "00c6c720",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052f5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f5d8.md#insn-0052f5e4) · [`0052f5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f5d8.md#insn-0052f5e8) · [`0052f5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f5d8.md#insn-0052f5f0)
- 新版 [`00531814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531808.md#insn-00531814) · [`00531818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531808.md#insn-00531818) · [`00531820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531808.md#insn-00531820)

~~~diff
- 0052f5e4 ["INT_ADD", "register:40f0:8", ["const:52f5e4:8", "const:4:8"]]
- 0052f5e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00531814 ["INT_ADD", "register:40f0:8", ["const:531814:8", "const:4:8"]]
+ 00531814 ["CALL", null, ["callee:00c5cae0:8"]]
- 0052f5e4 bytes f7a61c94
+ 00531814 bytes b3ac1c94
- 0052f5e8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00531818 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052f5e8 bytes 683b00b0
+ 00531818 bytes 683b00d0
- 0052f5f0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:140:8"]]
- 0052f5f0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00531820 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e60:8"]]
+ 00531820 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0052f5f0 bytes 08a140f9
+ 00531820 bytes 083147f9
~~~


<a id="compare-e5530f58ef788a634ef63eee7325ab55"></a>

### [`0052f61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f61c.md) → [`0053184c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/0053184c.md) FUN_0053184c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0052f710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f710.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00531940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531940.md) · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 85.96% / 新版 85.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00531884",
      "incomplete_value": true,
      "site": "00531884",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f654",
      "incomplete_value": true,
      "site": "0052f654",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005318b0",
      "incomplete_value": true,
      "site": "005318b0",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f680",
      "incomplete_value": true,
      "site": "0052f680",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005318dc",
      "incomplete_value": true,
      "site": "005318dc",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f6ac",
      "incomplete_value": true,
      "site": "0052f6ac",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00531874",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005318a0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005318cc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00531874",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005318a0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005318cc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052f654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f61c.md#insn-0052f654) · [`0052f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f61c.md#insn-0052f680) · [`0052f6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f61c.md#insn-0052f6ac)
- 新版 [`00531884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/0053184c.md#insn-00531884) · [`005318b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/0053184c.md#insn-005318b0) · [`005318dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/0053184c.md#insn-005318dc)

~~~diff
- 0052f654 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f654 ["INT_ADD", "register:40f0:8", ["const:52f654:8", "const:4:8"]]
- 0052f654 ["CALLIND", null, ["register:0:8"]]
+ 00531884 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531884 ["INT_ADD", "register:40f0:8", ["const:531884:8", "const:4:8"]]
+ 00531884 ["CALLIND", null, ["register:0:8"]]
- 0052f654 bytes 20013fd6
+ 00531884 bytes 20013fd6
- 0052f680 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f680 ["INT_ADD", "register:40f0:8", ["const:52f680:8", "const:4:8"]]
- 0052f680 ["CALLIND", null, ["register:0:8"]]
+ 005318b0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005318b0 ["INT_ADD", "register:40f0:8", ["const:5318b0:8", "const:4:8"]]
+ 005318b0 ["CALLIND", null, ["register:0:8"]]
- 0052f680 bytes 20013fd6
+ 005318b0 bytes 20013fd6
- 0052f6ac ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f6ac ["INT_ADD", "register:40f0:8", ["const:52f6ac:8", "const:4:8"]]
- 0052f6ac ["CALLIND", null, ["register:0:8"]]
+ 005318dc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005318dc ["INT_ADD", "register:40f0:8", ["const:5318dc:8", "const:4:8"]]
+ 005318dc ["CALLIND", null, ["register:0:8"]]
- 0052f6ac bytes 20013fd6
+ 005318dc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4689c58e1ed77a9d24f758c4032f5b0"></a>

### [`0052f8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f8c4.md) → [`00531af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531af4.md) FUN_00531af4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00531b10",
      "incomplete_value": true,
      "site": "00531b14",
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
      "definition_site": "0052f8e0",
      "incomplete_value": true,
      "site": "0052f8e4",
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
      "00531b0c",
      "READ",
      [
        "storage",
        "00c9c148",
        null,
        "pointer"
      ]
    ],
    [
      "00531b14",
      "DATA",
      [
        "storage",
        "00c68ed8",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00531b0c",
      "READ",
      [
        "storage",
        "00c9fe68",
        null,
        "pointer"
      ]
    ],
    [
      "00531b14",
      "DATA",
      [
        "storage",
        "00c6c7f8",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052f8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f8c4.md#insn-0052f8d0) · [`0052f8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f8c4.md#insn-0052f8d4) · [`0052f8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f8c4.md#insn-0052f8dc)
- 新版 [`00531b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531af4.md#insn-00531b00) · [`00531b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531af4.md#insn-00531b04) · [`00531b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531af4.md#insn-00531b0c)

~~~diff
- 0052f8d0 ["INT_ADD", "register:40f0:8", ["const:52f8d0:8", "const:4:8"]]
- 0052f8d0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00531b00 ["INT_ADD", "register:40f0:8", ["const:531b00:8", "const:4:8"]]
+ 00531b00 ["CALL", null, ["callee:00c5cae0:8"]]
- 0052f8d0 bytes 3ca61c94
+ 00531b00 bytes f8ab1c94
- 0052f8d4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00531b04 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052f8d4 bytes 683b00b0
+ 00531b04 bytes 683b00d0
- 0052f8dc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:148:8"]]
- 0052f8dc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00531b0c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e68:8"]]
+ 00531b0c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0052f8dc bytes 08a540f9
+ 00531b0c bytes 083547f9
~~~


<a id="compare-f9a64fa9feaddbf8b837b15b1e4e390b"></a>

### [`0052f908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f908.md) → [`00531b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531b38.md) FUN_00531b38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0052f9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f9fc.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00531c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531c2c.md) · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 85.96% / 新版 85.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00531b70",
      "incomplete_value": true,
      "site": "00531b70",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f940",
      "incomplete_value": true,
      "site": "0052f940",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00531b9c",
      "incomplete_value": true,
      "site": "00531b9c",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f96c",
      "incomplete_value": true,
      "site": "0052f96c",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00531bc8",
      "incomplete_value": true,
      "site": "00531bc8",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052f998",
      "incomplete_value": true,
      "site": "0052f998",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00531b60",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00531b8c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00531bb8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00531b60",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00531b8c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00531bb8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052f940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f908.md#insn-0052f940) · [`0052f96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f908.md#insn-0052f96c) · [`0052f998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f908.md#insn-0052f998)
- 新版 [`00531b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531b38.md#insn-00531b70) · [`00531b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531b38.md#insn-00531b9c) · [`00531bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531b38.md#insn-00531bc8)

~~~diff
- 0052f940 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f940 ["INT_ADD", "register:40f0:8", ["const:52f940:8", "const:4:8"]]
- 0052f940 ["CALLIND", null, ["register:0:8"]]
+ 00531b70 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531b70 ["INT_ADD", "register:40f0:8", ["const:531b70:8", "const:4:8"]]
+ 00531b70 ["CALLIND", null, ["register:0:8"]]
- 0052f940 bytes 20013fd6
+ 00531b70 bytes 20013fd6
- 0052f96c ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f96c ["INT_ADD", "register:40f0:8", ["const:52f96c:8", "const:4:8"]]
- 0052f96c ["CALLIND", null, ["register:0:8"]]
+ 00531b9c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531b9c ["INT_ADD", "register:40f0:8", ["const:531b9c:8", "const:4:8"]]
+ 00531b9c ["CALLIND", null, ["register:0:8"]]
- 0052f96c bytes 20013fd6
+ 00531b9c bytes 20013fd6
- 0052f998 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052f998 ["INT_ADD", "register:40f0:8", ["const:52f998:8", "const:4:8"]]
- 0052f998 ["CALLIND", null, ["register:0:8"]]
+ 00531bc8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531bc8 ["INT_ADD", "register:40f0:8", ["const:531bc8:8", "const:4:8"]]
+ 00531bc8 ["CALLIND", null, ["register:0:8"]]
- 0052f998 bytes 20013fd6
+ 00531bc8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3834cf919379d1c65cac23471a0cd371"></a>

### [`0052fbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fbb0.md) → [`00531de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531de0.md) FUN_00531de0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00531dfc",
      "incomplete_value": true,
      "site": "00531e00",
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
      "definition_site": "0052fbcc",
      "incomplete_value": true,
      "site": "0052fbd0",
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
      "00531df8",
      "READ",
      [
        "storage",
        "00c9c150",
        null,
        "pointer"
      ]
    ],
    [
      "00531e00",
      "DATA",
      [
        "storage",
        "00c68f88",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00531df8",
      "READ",
      [
        "storage",
        "00c9fe70",
        null,
        "pointer"
      ]
    ],
    [
      "00531e00",
      "DATA",
      [
        "storage",
        "00c6c8a8",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052fbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fbb0.md#insn-0052fbbc) · [`0052fbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fbb0.md#insn-0052fbc0) · [`0052fbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fbb0.md#insn-0052fbc8)
- 新版 [`00531dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531de0.md#insn-00531dec) · [`00531df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531de0.md#insn-00531df0) · [`00531df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531de0.md#insn-00531df8)

~~~diff
- 0052fbbc ["INT_ADD", "register:40f0:8", ["const:52fbbc:8", "const:4:8"]]
- 0052fbbc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00531dec ["INT_ADD", "register:40f0:8", ["const:531dec:8", "const:4:8"]]
+ 00531dec ["CALL", null, ["callee:00c5cae0:8"]]
- 0052fbbc bytes 81a51c94
+ 00531dec bytes 3dab1c94
- 0052fbc0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00531df0 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052fbc0 bytes 683b00b0
+ 00531df0 bytes 683b00d0
- 0052fbc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:150:8"]]
- 0052fbc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00531df8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e70:8"]]
+ 00531df8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0052fbc8 bytes 08a940f9
+ 00531df8 bytes 083947f9
~~~


<a id="compare-1a80ee526d7e43fa74333ff8178e736d"></a>

### [`0052fc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc0c.md) → [`00531e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531e3c.md) FUN_00531e3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00531e70",
      "incomplete_value": true,
      "site": "00531e70",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052fc40",
      "incomplete_value": true,
      "site": "0052fc40",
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
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00531e60",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00531e60",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052fc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc0c.md#insn-0052fc40) · [`0052fc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc0c.md#insn-0052fc28) · [`0052fc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc0c.md#insn-0052fc30)
- 新版 [`00531e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531e3c.md#insn-00531e70) · [`00531e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531e3c.md#insn-00531e58) · [`00531e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531e3c.md#insn-00531e60)

~~~diff
- 0052fc40 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052fc40 ["INT_ADD", "register:40f0:8", ["const:52fc40:8", "const:4:8"]]
- 0052fc40 ["CALLIND", null, ["register:0:8"]]
+ 00531e70 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531e70 ["INT_ADD", "register:40f0:8", ["const:531e70:8", "const:4:8"]]
+ 00531e70 ["CALLIND", null, ["register:0:8"]]
- 0052fc40 bytes 20013fd6
+ 00531e70 bytes 20013fd6
- 0052fc28 ["COPY", "register:4048:8", ["const:c68000:8"]]
+ 00531e58 ["COPY", "register:4048:8", ["const:c6c000:8"]]
- 0052fc28 bytes c93900b0
+ 00531e58 bytes c93900f0
- 0052fc30 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:a68:8"]]
- 0052fc30 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00531e60 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:388:8"]]
+ 00531e60 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0052fc30 bytes 293545f9
+ 00531e60 bytes 29c541f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc3383f484a833e2df1a7762dc82ac9b"></a>

### [`0052fc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc90.md) → [`00531ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531ec0.md) FUN_00531ec0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00531edc",
      "incomplete_value": true,
      "site": "00531ee0",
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
      "definition_site": "0052fcac",
      "incomplete_value": true,
      "site": "0052fcb0",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00531f04",
      "incomplete_value": true,
      "site": "00531f04",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052fcd4",
      "incomplete_value": true,
      "site": "0052fcd4",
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
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00531ed4",
      "READ",
      [
        "storage",
        "00c9c160",
        null,
        "pointer"
      ]
    ],
    [
      "00531ee0",
      "DATA",
      [
        "storage",
        "00c67750",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00531ef4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00531ed4",
      "READ",
      [
        "storage",
        "00c9fe80",
        null,
        "pointer"
      ]
    ],
    [
      "00531ee0",
      "DATA",
      [
        "storage",
        "00c6b070",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00531ef4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052fcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc90.md#insn-0052fcd4) · [`0052fc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc90.md#insn-0052fc9c) · [`0052fca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fc90.md#insn-0052fca4)
- 新版 [`00531f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531ec0.md#insn-00531f04) · [`00531ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531ec0.md#insn-00531ecc) · [`00531ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531ec0.md#insn-00531ed4)

~~~diff
- 0052fcd4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052fcd4 ["INT_ADD", "register:40f0:8", ["const:52fcd4:8", "const:4:8"]]
- 0052fcd4 ["CALLIND", null, ["register:0:8"]]
+ 00531f04 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531f04 ["INT_ADD", "register:40f0:8", ["const:531f04:8", "const:4:8"]]
+ 00531f04 ["CALLIND", null, ["register:0:8"]]
- 0052fcd4 bytes 20013fd6
+ 00531f04 bytes 20013fd6
- 0052fc9c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00531ecc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052fc9c bytes 683b00b0
+ 00531ecc bytes 683b00d0
- 0052fca4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:160:8"]]
- 0052fca4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00531ed4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e80:8"]]
+ 00531ed4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0052fca4 bytes 08b140f9
+ 00531ed4 bytes 084147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-323d32e47e5fb8a76fe48b7524ff33d1"></a>

### [`0052fd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fd24.md) → [`00531f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531f54.md) FUN_00531f54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.89% / 新版 91.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00531f70",
      "incomplete_value": true,
      "site": "00531f74",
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
      "definition_site": "0052fd40",
      "incomplete_value": true,
      "site": "0052fd44",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00531f98",
      "incomplete_value": true,
      "site": "00531f98",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052fd68",
      "incomplete_value": true,
      "site": "0052fd68",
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
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00531f68",
      "READ",
      [
        "storage",
        "00c9c160",
        null,
        "pointer"
      ]
    ],
    [
      "00531f74",
      "DATA",
      [
        "storage",
        "00c67750",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00531f88",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00531f68",
      "READ",
      [
        "storage",
        "00c9fe80",
        null,
        "pointer"
      ]
    ],
    [
      "00531f74",
      "DATA",
      [
        "storage",
        "00c6b070",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00531f88",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052fd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fd24.md#insn-0052fd68) · [`0052fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fd24.md#insn-0052fd30) · [`0052fd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fd24.md#insn-0052fd38)
- 新版 [`00531f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531f54.md#insn-00531f98) · [`00531f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531f54.md#insn-00531f60) · [`00531f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531f54.md#insn-00531f68)

~~~diff
- 0052fd68 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052fd68 ["INT_ADD", "register:40f0:8", ["const:52fd68:8", "const:4:8"]]
- 0052fd68 ["CALLIND", null, ["register:0:8"]]
+ 00531f98 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00531f98 ["INT_ADD", "register:40f0:8", ["const:531f98:8", "const:4:8"]]
+ 00531f98 ["CALLIND", null, ["register:0:8"]]
- 0052fd68 bytes 20013fd6
+ 00531f98 bytes 20013fd6
- 0052fd30 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00531f60 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052fd30 bytes 683b00b0
+ 00531f60 bytes 683b00d0
- 0052fd38 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:160:8"]]
- 0052fd38 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00531f68 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e80:8"]]
+ 00531f68 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0052fd38 bytes 08b140f9
+ 00531f68 bytes 084147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-198adf934f3140088caf446030c3bd2c"></a>

### [`0052fdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fdbc.md) → [`00531fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531fec.md) FUN_00531fec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532008",
      "incomplete_value": true,
      "site": "0053200c",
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
      "definition_site": "0052fdd8",
      "incomplete_value": true,
      "site": "0052fddc",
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
    "kind": "call_target",
    "new": {
      "definition_site": "00532030",
      "incomplete_value": true,
      "site": "00532030",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052fe00",
      "incomplete_value": true,
      "site": "0052fe00",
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
                "const:c68000:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00532000",
      "READ",
      [
        "storage",
        "00c9c160",
        null,
        "pointer"
      ]
    ],
    [
      "0053200c",
      "DATA",
      [
        "storage",
        "00c67750",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00532020",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00532000",
      "READ",
      [
        "storage",
        "00c9fe80",
        null,
        "pointer"
      ]
    ],
    [
      "0053200c",
      "DATA",
      [
        "storage",
        "00c6b070",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00532020",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052fe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fdbc.md#insn-0052fe00) · [`0052fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fdbc.md#insn-0052fdc8) · [`0052fdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fdbc.md#insn-0052fdd0)
- 新版 [`00532030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531fec.md#insn-00532030) · [`00531ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531fec.md#insn-00531ff8) · [`00532000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531fec.md#insn-00532000)

~~~diff
- 0052fe00 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052fe00 ["INT_ADD", "register:40f0:8", ["const:52fe00:8", "const:4:8"]]
- 0052fe00 ["CALLIND", null, ["register:0:8"]]
+ 00532030 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532030 ["INT_ADD", "register:40f0:8", ["const:532030:8", "const:4:8"]]
+ 00532030 ["CALLIND", null, ["register:0:8"]]
- 0052fe00 bytes 20013fd6
+ 00532030 bytes 20013fd6
- 0052fdc8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00531ff8 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052fdc8 bytes 683b00b0
+ 00531ff8 bytes 683b00d0
- 0052fdd0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:160:8"]]
- 0052fdd0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00532000 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e80:8"]]
+ 00532000 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0052fdd0 bytes 08b140f9
+ 00532000 bytes 084147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c17dc79f99007eff1997eca0d2ff641"></a>

### [`0052fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fe50.md) → [`00532080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532080.md) FUN_00532080

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005320a4",
      "incomplete_value": true,
      "site": "005320a8",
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
      "definition_site": "0052fe74",
      "incomplete_value": true,
      "site": "0052fe78",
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005320e0",
      "incomplete_value": true,
      "site": "005320e4",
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
      "definition_site": "0052feb0",
      "incomplete_value": true,
      "site": "0052feb4",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005320c8",
      "incomplete_value": true,
      "site": "005320c8",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052fe98",
      "incomplete_value": true,
      "site": "0052fe98",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "0053209c",
      "READ",
      [
        "storage",
        "00c9c2c8",
        null,
        "pointer"
      ]
    ],
    [
      "005320a8",
      "DATA",
      [
        "storage",
        "00c69250",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "005320b8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0053209c",
      "READ",
      [
        "storage",
        "00c9ffe8",
        null,
        "pointer"
      ]
    ],
    [
      "005320a8",
      "DATA",
      [
        "storage",
        "00c6cb70",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "005320b8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052fe98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fe50.md#insn-0052fe98) · [`0052fed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fe50.md#insn-0052fed4) · [`0052fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052fe50.md#insn-0052fe60)
- 新版 [`005320c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532080.md#insn-005320c8) · [`00532104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532080.md#insn-00532104) · [`00532090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532080.md#insn-00532090)

~~~diff
- 0052fe98 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052fe98 ["INT_ADD", "register:40f0:8", ["const:52fe98:8", "const:4:8"]]
- 0052fe98 ["CALLIND", null, ["register:0:8"]]
+ 005320c8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005320c8 ["INT_ADD", "register:40f0:8", ["const:5320c8:8", "const:4:8"]]
+ 005320c8 ["CALLIND", null, ["register:0:8"]]
- 0052fe98 bytes 20013fd6
+ 005320c8 bytes 20013fd6
- 0052fed4 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052fed4 ["INT_ADD", "register:40f0:8", ["const:52fed4:8", "const:4:8"]]
- 0052fed4 ["CALLIND", null, ["register:0:8"]]
+ 00532104 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532104 ["INT_ADD", "register:40f0:8", ["const:532104:8", "const:4:8"]]
+ 00532104 ["CALLIND", null, ["register:0:8"]]
- 0052fed4 bytes 20013fd6
+ 00532104 bytes 20013fd6
- 0052fe60 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00532090 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052fe60 bytes 683b00b0
+ 00532090 bytes 683b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22ec4b0ecdbb6c20e38ea1cc69f829a4"></a>

### [`0052ff2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052ff2c.md) → [`0053215c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053215c.md) FUN_0053215c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.27% / 新版 87.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532180",
      "incomplete_value": true,
      "site": "00532184",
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
      "definition_site": "0052ff50",
      "incomplete_value": true,
      "site": "0052ff54",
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005321bc",
      "incomplete_value": true,
      "site": "005321c0",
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
      "definition_site": "0052ff8c",
      "incomplete_value": true,
      "site": "0052ff90",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005321a4",
      "incomplete_value": true,
      "site": "005321a4",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0052ff74",
      "incomplete_value": true,
      "site": "0052ff74",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00532178",
      "READ",
      [
        "storage",
        "00c9c2c8",
        null,
        "pointer"
      ]
    ],
    [
      "00532184",
      "DATA",
      [
        "storage",
        "00c69250",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00532194",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00532178",
      "READ",
      [
        "storage",
        "00c9ffe8",
        null,
        "pointer"
      ]
    ],
    [
      "00532184",
      "DATA",
      [
        "storage",
        "00c6cb70",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00532194",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0052ff74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052ff2c.md#insn-0052ff74) · [`0052ffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052ff2c.md#insn-0052ffb0) · [`0052ff3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052ff2c.md#insn-0052ff3c)
- 新版 [`005321a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053215c.md#insn-005321a4) · [`005321e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053215c.md#insn-005321e0) · [`0053216c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053215c.md#insn-0053216c)

~~~diff
- 0052ff74 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052ff74 ["INT_ADD", "register:40f0:8", ["const:52ff74:8", "const:4:8"]]
- 0052ff74 ["CALLIND", null, ["register:0:8"]]
+ 005321a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005321a4 ["INT_ADD", "register:40f0:8", ["const:5321a4:8", "const:4:8"]]
+ 005321a4 ["CALLIND", null, ["register:0:8"]]
- 0052ff74 bytes 20013fd6
+ 005321a4 bytes 20013fd6
- 0052ffb0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0052ffb0 ["INT_ADD", "register:40f0:8", ["const:52ffb0:8", "const:4:8"]]
- 0052ffb0 ["CALLIND", null, ["register:0:8"]]
+ 005321e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005321e0 ["INT_ADD", "register:40f0:8", ["const:5321e0:8", "const:4:8"]]
+ 005321e0 ["CALLIND", null, ["register:0:8"]]
- 0052ffb0 bytes 20013fd6
+ 005321e0 bytes 20013fd6
- 0052ff3c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0053216c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0052ff3c bytes 683b00b0
+ 0053216c bytes 683b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd6e9187f069a174b0cdde042cea5cb8"></a>

### [`00530010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530010.md) → [`00532240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532240.md) FUN_00532240

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532264",
      "incomplete_value": true,
      "site": "00532268",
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
      "definition_site": "00530034",
      "incomplete_value": true,
      "site": "00530038",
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005322a0",
      "incomplete_value": true,
      "site": "005322a4",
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
      "definition_site": "00530070",
      "incomplete_value": true,
      "site": "00530074",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532288",
      "incomplete_value": true,
      "site": "00532288",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530058",
      "incomplete_value": true,
      "site": "00530058",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "0053225c",
      "READ",
      [
        "storage",
        "00c9c2c8",
        null,
        "pointer"
      ]
    ],
    [
      "00532268",
      "DATA",
      [
        "storage",
        "00c69250",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00532278",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0053225c",
      "READ",
      [
        "storage",
        "00c9ffe8",
        null,
        "pointer"
      ]
    ],
    [
      "00532268",
      "DATA",
      [
        "storage",
        "00c6cb70",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "00532278",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530010.md#insn-00530058) · [`00530094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530010.md#insn-00530094) · [`00530020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530010.md#insn-00530020)
- 新版 [`00532288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532240.md#insn-00532288) · [`005322c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532240.md#insn-005322c4) · [`00532250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532240.md#insn-00532250)

~~~diff
- 00530058 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530058 ["INT_ADD", "register:40f0:8", ["const:530058:8", "const:4:8"]]
- 00530058 ["CALLIND", null, ["register:0:8"]]
+ 00532288 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532288 ["INT_ADD", "register:40f0:8", ["const:532288:8", "const:4:8"]]
+ 00532288 ["CALLIND", null, ["register:0:8"]]
- 00530058 bytes 20013fd6
+ 00532288 bytes 20013fd6
- 00530094 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530094 ["INT_ADD", "register:40f0:8", ["const:530094:8", "const:4:8"]]
- 00530094 ["CALLIND", null, ["register:0:8"]]
+ 005322c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005322c4 ["INT_ADD", "register:40f0:8", ["const:5322c4:8", "const:4:8"]]
+ 005322c4 ["CALLIND", null, ["register:0:8"]]
- 00530094 bytes 20013fd6
+ 005322c4 bytes 20013fd6
- 00530020 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00532250 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00530020 bytes 683b0090
+ 00532250 bytes 683b00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d394ab9627af08152e1856f39ae6eb6c"></a>

### [`005301e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301e4.md) → [`00532414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532414.md) FUN_00532414

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532434",
      "incomplete_value": true,
      "site": "00532438",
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
      "definition_site": "00530204",
      "incomplete_value": true,
      "site": "00530208",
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
      "00532428",
      "READ",
      [
        "storage",
        "00c9c178",
        null,
        "pointer"
      ]
    ],
    [
      "00532438",
      "DATA",
      [
        "storage",
        "00c67808",
        null,
        "undefined1[160]"
      ]
    ]
  ],
  "added": [
    [
      "00532428",
      "READ",
      [
        "storage",
        "00c9fe98",
        null,
        "pointer"
      ]
    ],
    [
      "00532438",
      "DATA",
      [
        "storage",
        "00c6b128",
        null,
        "undefined1[160]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005301f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301e4.md#insn-005301f0) · [`005301f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301e4.md#insn-005301f8) · [`00530218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301e4.md#insn-00530218)
- 新版 [`00532420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532414.md#insn-00532420) · [`00532428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532414.md#insn-00532428) · [`00532448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532414.md#insn-00532448)

~~~diff
- 005301f0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00532420 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005301f0 bytes 683b0090
+ 00532420 bytes 683b00b0
- 005301f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:178:8"]]
- 005301f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00532428 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e98:8"]]
+ 00532428 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005301f8 bytes 08bd40f9
+ 00532428 bytes 084d47f9
- 00530218 ["COPY", "register:0:8", ["register:4040:8"]]
- 00530218 ["INT_ADD", "register:40f0:8", ["const:530218:8", "const:4:8"]]
- 00530218 ["CALLIND", null, ["register:0:8"]]
+ 00532448 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00532448 ["INT_ADD", "register:40f0:8", ["const:532448:8", "const:4:8"]]
+ 00532448 ["CALLIND", null, ["register:0:8"]]
- 00530218 bytes 00013fd6
+ 00532448 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d17e73f74f45ca2a8d33ffdabe2f17c2"></a>

### [`00530244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530244.md) → [`00532474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532474.md) FUN_00532474

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "00532494",
      "incomplete_value": true,
      "site": "00532498",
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
      "definition_site": "00530264",
      "incomplete_value": true,
      "site": "00530268",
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
      "00532488",
      "READ",
      [
        "storage",
        "00c9c178",
        null,
        "pointer"
      ]
    ],
    [
      "00532498",
      "DATA",
      [
        "storage",
        "00c67808",
        null,
        "undefined1[160]"
      ]
    ]
  ],
  "added": [
    [
      "00532488",
      "READ",
      [
        "storage",
        "00c9fe98",
        null,
        "pointer"
      ]
    ],
    [
      "00532498",
      "DATA",
      [
        "storage",
        "00c6b128",
        null,
        "undefined1[160]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530244.md#insn-00530250) · [`00530258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530244.md#insn-00530258) · [`00530278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530244.md#insn-00530278)
- 新版 [`00532480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532474.md#insn-00532480) · [`00532488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532474.md#insn-00532488) · [`005324a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532474.md#insn-005324a8)

~~~diff
- 00530250 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00532480 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00530250 bytes 683b0090
+ 00532480 bytes 683b00b0
- 00530258 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:178:8"]]
- 00530258 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00532488 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e98:8"]]
+ 00532488 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00530258 bytes 08bd40f9
+ 00532488 bytes 084d47f9
- 00530278 ["COPY", "register:0:8", ["register:4040:8"]]
- 00530278 ["INT_ADD", "register:40f0:8", ["const:530278:8", "const:4:8"]]
- 00530278 ["CALLIND", null, ["register:0:8"]]
+ 005324a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005324a8 ["INT_ADD", "register:40f0:8", ["const:5324a8:8", "const:4:8"]]
+ 005324a8 ["CALLIND", null, ["register:0:8"]]
- 00530278 bytes 00013fd6
+ 005324a8 bytes 00013fd6
~~~


<a id="compare-80bc736a76125aced494e70357dc0313"></a>

### [`005302a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005302a8.md) → [`005324d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005324d8.md) FUN_005324d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005324f8",
      "incomplete_value": true,
      "site": "005324fc",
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
      "definition_site": "005302c8",
      "incomplete_value": true,
      "site": "005302cc",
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
      "005324ec",
      "READ",
      [
        "storage",
        "00c9c178",
        null,
        "pointer"
      ]
    ],
    [
      "005324fc",
      "DATA",
      [
        "storage",
        "00c67808",
        null,
        "undefined1[160]"
      ]
    ]
  ],
  "added": [
    [
      "005324ec",
      "READ",
      [
        "storage",
        "00c9fe98",
        null,
        "pointer"
      ]
    ],
    [
      "005324fc",
      "DATA",
      [
        "storage",
        "00c6b128",
        null,
        "undefined1[160]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005302b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005302a8.md#insn-005302b4) · [`005302bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005302a8.md#insn-005302bc) · [`005302dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005302a8.md#insn-005302dc)
- 新版 [`005324e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005324d8.md#insn-005324e4) · [`005324ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005324d8.md#insn-005324ec) · [`0053250c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005324d8.md#insn-0053250c)

~~~diff
- 005302b4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005324e4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005302b4 bytes 683b0090
+ 005324e4 bytes 683b00b0
- 005302bc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:178:8"]]
- 005302bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005324ec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e98:8"]]
+ 005324ec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005302bc bytes 08bd40f9
+ 005324ec bytes 084d47f9
- 005302dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005302dc ["INT_ADD", "register:40f0:8", ["const:5302dc:8", "const:4:8"]]
- 005302dc ["CALLIND", null, ["register:0:8"]]
+ 0053250c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053250c ["INT_ADD", "register:40f0:8", ["const:53250c:8", "const:4:8"]]
+ 0053250c ["CALLIND", null, ["register:0:8"]]
- 005302dc bytes 00013fd6
+ 0053250c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-054b717666ab371d90c8f449a40d74a3"></a>

### [`00530658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530658.md) → [`00532888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532888.md) FUN_00532888

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0053072c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053072c.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`0053295c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053295c.md) · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532904",
      "incomplete_value": true,
      "site": "00532908",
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
      "definition_site": "005306d4",
      "incomplete_value": true,
      "site": "005306d8",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005328c0",
      "incomplete_value": true,
      "site": "005328c0",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530690",
      "incomplete_value": true,
      "site": "00530690",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005328ec",
      "incomplete_value": true,
      "site": "005328ec",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005306bc",
      "incomplete_value": true,
      "site": "005306bc",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "005328b0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005328dc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005328fc",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005328b0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005328dc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005328fc",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530658.md#insn-00530690) · [`005306bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530658.md#insn-005306bc) · [`005306f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530658.md#insn-005306f8)
- 新版 [`005328c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532888.md#insn-005328c0) · [`005328ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532888.md#insn-005328ec) · [`00532928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532888.md#insn-00532928)

~~~diff
- 00530690 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530690 ["INT_ADD", "register:40f0:8", ["const:530690:8", "const:4:8"]]
- 00530690 ["CALLIND", null, ["register:0:8"]]
+ 005328c0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005328c0 ["INT_ADD", "register:40f0:8", ["const:5328c0:8", "const:4:8"]]
+ 005328c0 ["CALLIND", null, ["register:0:8"]]
- 00530690 bytes 20013fd6
+ 005328c0 bytes 20013fd6
- 005306bc ["COPY", "register:0:8", ["register:4048:8"]]
- 005306bc ["INT_ADD", "register:40f0:8", ["const:5306bc:8", "const:4:8"]]
- 005306bc ["CALLIND", null, ["register:0:8"]]
+ 005328ec ["COPY", "register:0:8", ["register:4048:8"]]
+ 005328ec ["INT_ADD", "register:40f0:8", ["const:5328ec:8", "const:4:8"]]
+ 005328ec ["CALLIND", null, ["register:0:8"]]
- 005306bc bytes 20013fd6
+ 005328ec bytes 20013fd6
- 005306f8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005306f8 ["INT_ADD", "register:40f0:8", ["const:5306f8:8", "const:4:8"]]
- 005306f8 ["CALLIND", null, ["register:0:8"]]
+ 00532928 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532928 ["INT_ADD", "register:40f0:8", ["const:532928:8", "const:4:8"]]
+ 00532928 ["CALLIND", null, ["register:0:8"]]
- 005306f8 bytes 20013fd6
+ 00532928 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfb8af2a9246ba265492ad795c70903e"></a>

### [`005307e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307e8.md) → [`00532a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a18.md) FUN_00532a18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532a5c",
      "incomplete_value": true,
      "site": "00532a5c",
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
      "definition_site": "0053082c",
      "incomplete_value": true,
      "site": "0053082c",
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
      "00532a54",
      "READ",
      [
        "storage",
        "00c9c2f8",
        null,
        "pointer"
      ]
    ],
    [
      "00532a5c",
      "DATA",
      [
        "storage",
        "00c69860",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "00532a54",
      "READ",
      [
        "storage",
        "00ca0018",
        null,
        "pointer"
      ]
    ],
    [
      "00532a5c",
      "DATA",
      [
        "storage",
        "00c6d180",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005307fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307e8.md#insn-005307fc) · [`00530814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307e8.md#insn-00530814) · [`00530818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307e8.md#insn-00530818)
- 新版 [`00532a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a18.md#insn-00532a2c) · [`00532a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a18.md#insn-00532a44) · [`00532a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a18.md#insn-00532a48)

~~~diff
- 005307fc ["INT_ADD", "register:40f0:8", ["const:5307fc:8", "const:4:8"]]
- 005307fc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00532a2c ["INT_ADD", "register:40f0:8", ["const:532a2c:8", "const:4:8"]]
+ 00532a2c ["CALL", null, ["callee:00c5cae0:8"]]
- 005307fc bytes 71a21c94
+ 00532a2c bytes 2da81c94
- 00530814 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530814 ["INT_ADD", "register:40f0:8", ["const:530814:8", "const:4:8"]]
- 00530814 ["CALLIND", null, ["register:0:8"]]
+ 00532a44 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532a44 ["INT_ADD", "register:40f0:8", ["const:532a44:8", "const:4:8"]]
+ 00532a44 ["CALLIND", null, ["register:0:8"]]
- 00530814 bytes 20013fd6
+ 00532a44 bytes 20013fd6
- 00530818 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00532a48 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00530818 bytes 693b0090
+ 00532a48 bytes 693b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0546a853e1451842a7be4adaac6f98ab"></a>

### [`00530850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530850.md) → [`00532a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a80.md) FUN_00532a80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00532ab8",
      "incomplete_value": false,
      "site": "00532ac4",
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
            "const:94a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530888",
      "incomplete_value": false,
      "site": "00530894",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a8000:8"
          ],
          [
            "leaf",
            "const:ceb:8"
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
      "definition_site": "00532ae4",
      "incomplete_value": false,
      "site": "00532aec",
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
            "const:f98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005308b4",
      "incomplete_value": false,
      "site": "005308bc",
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
            "const:318:8"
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
      "00532ab8",
      "PARAM",
      [
        "storage",
        "002a8ceb",
        null,
        "string"
      ]
    ],
    [
      "00532ae4",
      "PARAM",
      [
        "storage",
        "002ab318",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00532ab8",
      "PARAM",
      [
        "storage",
        "002a994a",
        null,
        "string"
      ]
    ],
    [
      "00532ae4",
      "PARAM",
      [
        "storage",
        "002abf98",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530850.md#insn-00530894) · [`005308bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530850.md#insn-005308bc) · [`00530880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530850.md#insn-00530880)
- 新版 [`00532ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a80.md#insn-00532ac4) · [`00532aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a80.md#insn-00532aec) · [`00532ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532a80.md#insn-00532ab0)

~~~diff
- 00530894 ["INT_ADD", "register:40f0:8", ["const:530894:8", "const:4:8"]]
- 00530894 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 00532ac4 ["INT_ADD", "register:40f0:8", ["const:532ac4:8", "const:4:8"]]
+ 00532ac4 ["CALL", null, ["callee:00c5cbb0:8"]]
- 00530894 bytes 7fa21c94
+ 00532ac4 bytes 3ba81c94
- 005308bc ["INT_ADD", "register:40f0:8", ["const:5308bc:8", "const:4:8"]]
- 005308bc ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00532aec ["INT_ADD", "register:40f0:8", ["const:532aec:8", "const:4:8"]]
+ 00532aec ["CALL", null, ["callee:00c5cbc0:8"]]
- 005308bc bytes 79a21c94
+ 00532aec bytes 35a81c94
- 00530880 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530880 ["INT_ADD", "register:40f0:8", ["const:530880:8", "const:4:8"]]
- 00530880 ["CALLIND", null, ["register:0:8"]]
+ 00532ab0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532ab0 ["INT_ADD", "register:40f0:8", ["const:532ab0:8", "const:4:8"]]
+ 00532ab0 ["CALLIND", null, ["register:0:8"]]
- 00530880 bytes 20013fd6
+ 00532ab0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-137f307d038faf424919be301448d473"></a>

### [`005309d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005309d4.md) → [`00532c04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532c04.md) FUN_00532c04

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 82.05% / 新版 82.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532c28",
      "incomplete_value": true,
      "site": "00532c2c",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005309f8",
      "incomplete_value": true,
      "site": "005309fc",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532c4c",
      "incomplete_value": true,
      "site": "00532c4c",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530a1c",
      "incomplete_value": true,
      "site": "00530a1c",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532c78",
      "incomplete_value": true,
      "site": "00532c78",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530a48",
      "incomplete_value": true,
      "site": "00530a48",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00532c20",
      "READ",
      [
        "storage",
        "00c9c308",
        null,
        "pointer"
      ]
    ],
    [
      "00532c2c",
      "DATA",
      [
        "storage",
        "00c683d8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00532c3c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00532c20",
      "READ",
      [
        "storage",
        "00ca0028",
        null,
        "pointer"
      ]
    ],
    [
      "00532c2c",
      "DATA",
      [
        "storage",
        "00c6bcf8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00532c3c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005309d4.md#insn-00530a1c) · [`00530a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005309d4.md#insn-00530a48) · [`005309e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005309d4.md#insn-005309e4)
- 新版 [`00532c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532c04.md#insn-00532c4c) · [`00532c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532c04.md#insn-00532c78) · [`00532c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532c04.md#insn-00532c14)

~~~diff
- 00530a1c ["COPY", "register:0:8", ["register:4048:8"]]
- 00530a1c ["INT_ADD", "register:40f0:8", ["const:530a1c:8", "const:4:8"]]
- 00530a1c ["CALLIND", null, ["register:0:8"]]
+ 00532c4c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532c4c ["INT_ADD", "register:40f0:8", ["const:532c4c:8", "const:4:8"]]
+ 00532c4c ["CALLIND", null, ["register:0:8"]]
- 00530a1c bytes 20013fd6
+ 00532c4c bytes 20013fd6
- 00530a48 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530a48 ["INT_ADD", "register:40f0:8", ["const:530a48:8", "const:4:8"]]
- 00530a48 ["CALLIND", null, ["register:0:8"]]
+ 00532c78 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532c78 ["INT_ADD", "register:40f0:8", ["const:532c78:8", "const:4:8"]]
+ 00532c78 ["CALLIND", null, ["register:0:8"]]
- 00530a48 bytes 20013fd6
+ 00532c78 bytes 20013fd6
- 005309e4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00532c14 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005309e4 bytes 683b0090
+ 00532c14 bytes 683b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c97f40caba2b8707bf4b045fdd2ca679"></a>

### [`00530a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530a78.md) → [`00532ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532ca8.md) FUN_00532ca8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.08% / 新版 81.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532ccc",
      "incomplete_value": true,
      "site": "00532cd0",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530a9c",
      "incomplete_value": true,
      "site": "00530aa0",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532cf0",
      "incomplete_value": true,
      "site": "00532cf0",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530ac0",
      "incomplete_value": true,
      "site": "00530ac0",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532d1c",
      "incomplete_value": true,
      "site": "00532d1c",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530aec",
      "incomplete_value": true,
      "site": "00530aec",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00532cc4",
      "READ",
      [
        "storage",
        "00c9c308",
        null,
        "pointer"
      ]
    ],
    [
      "00532cd0",
      "DATA",
      [
        "storage",
        "00c683d8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00532ce0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00532cc4",
      "READ",
      [
        "storage",
        "00ca0028",
        null,
        "pointer"
      ]
    ],
    [
      "00532cd0",
      "DATA",
      [
        "storage",
        "00c6bcf8",
        null,
        "undefined1[240]"
      ]
    ],
    [
      "00532ce0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530a78.md#insn-00530ac0) · [`00530aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530a78.md#insn-00530aec) · [`00530a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530a78.md#insn-00530a88)
- 新版 [`00532cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532ca8.md#insn-00532cf0) · [`00532d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532ca8.md#insn-00532d1c) · [`00532cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532ca8.md#insn-00532cb8)

~~~diff
- 00530ac0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530ac0 ["INT_ADD", "register:40f0:8", ["const:530ac0:8", "const:4:8"]]
- 00530ac0 ["CALLIND", null, ["register:0:8"]]
+ 00532cf0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532cf0 ["INT_ADD", "register:40f0:8", ["const:532cf0:8", "const:4:8"]]
+ 00532cf0 ["CALLIND", null, ["register:0:8"]]
- 00530ac0 bytes 20013fd6
+ 00532cf0 bytes 20013fd6
- 00530aec ["COPY", "register:0:8", ["register:4048:8"]]
- 00530aec ["INT_ADD", "register:40f0:8", ["const:530aec:8", "const:4:8"]]
- 00530aec ["CALLIND", null, ["register:0:8"]]
+ 00532d1c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532d1c ["INT_ADD", "register:40f0:8", ["const:532d1c:8", "const:4:8"]]
+ 00532d1c ["CALLIND", null, ["register:0:8"]]
- 00530aec bytes 20013fd6
+ 00532d1c bytes 20013fd6
- 00530a88 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00532cb8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00530a88 bytes 683b0090
+ 00532cb8 bytes 683b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abe1a44a296c593fcb19b5bbee048a5b"></a>

### [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) → [`00532d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md) FUN_00532d6c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`004c7f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7f94.md) [`004c7fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md) [`00530c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530c28.md) [`00530cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530cb4.md) [`00530cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530cbc.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 6件 [`004ca1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca1c4.md) [`004ca200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca200.md) [`00532e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532e58.md) [`00532ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532ee4.md) [`00532eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532eec.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.98% / 新版 92.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532da4",
      "incomplete_value": true,
      "site": "00532da8",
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
      "definition_site": "00530b74",
      "incomplete_value": true,
      "site": "00530b78",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532dd8",
      "incomplete_value": true,
      "site": "00532dd8",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530ba8",
      "incomplete_value": true,
      "site": "00530ba8",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532e2c",
      "incomplete_value": true,
      "site": "00532e2c",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530bfc",
      "incomplete_value": true,
      "site": "00530bfc",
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
                "register:40b0:8"
              ],
              [
                "leaf",
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00532d98",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "00532da8",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00532dc8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00532d98",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "00532da8",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00532dc8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md#insn-00530ba8) · [`00530bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md#insn-00530bfc) · [`00530b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md#insn-00530b58)
- 新版 [`00532dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md#insn-00532dd8) · [`00532e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md#insn-00532e2c) · [`00532d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md#insn-00532d88)

~~~diff
- 00530ba8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530ba8 ["INT_ADD", "register:40f0:8", ["const:530ba8:8", "const:4:8"]]
- 00530ba8 ["CALLIND", null, ["register:0:8"]]
+ 00532dd8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532dd8 ["INT_ADD", "register:40f0:8", ["const:532dd8:8", "const:4:8"]]
+ 00532dd8 ["CALLIND", null, ["register:0:8"]]
- 00530ba8 bytes 20013fd6
+ 00532dd8 bytes 20013fd6
- 00530bfc ["COPY", "register:0:8", ["register:4048:8"]]
- 00530bfc ["INT_ADD", "register:40f0:8", ["const:530bfc:8", "const:4:8"]]
- 00530bfc ["CALLIND", null, ["register:0:8"]]
+ 00532e2c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532e2c ["INT_ADD", "register:40f0:8", ["const:532e2c:8", "const:4:8"]]
+ 00532e2c ["CALLIND", null, ["register:0:8"]]
- 00530bfc bytes 20013fd6
+ 00532e2c bytes 20013fd6
- 00530b58 ["COPY", "register:40b0:8", ["const:c68000:8"]]
+ 00532d88 ["COPY", "register:40b0:8", ["const:c6c000:8"]]
- 00530b58 bytes d6390090
+ 00532d88 bytes d63900d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad235551f5c26c095ace2b26a1194820"></a>

### [`00530ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ce4.md) → [`00532f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532f14.md) FUN_00532f14

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00530db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530db8.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00532fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532fe8.md) · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00532f90",
      "incomplete_value": true,
      "site": "00532f94",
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
      "definition_site": "00530d60",
      "incomplete_value": true,
      "site": "00530d64",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532f4c",
      "incomplete_value": true,
      "site": "00532f4c",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530d1c",
      "incomplete_value": true,
      "site": "00530d1c",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00532f78",
      "incomplete_value": true,
      "site": "00532f78",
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00530d48",
      "incomplete_value": true,
      "site": "00530d48",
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
                "const:a68:8"
              ]
            ]
          ]
        ]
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
      "00532f3c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00532f68",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00532f88",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00532f3c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00532f68",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00532f88",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00530d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ce4.md#insn-00530d1c) · [`00530d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ce4.md#insn-00530d48) · [`00530d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ce4.md#insn-00530d84)
- 新版 [`00532f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532f14.md#insn-00532f4c) · [`00532f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532f14.md#insn-00532f78) · [`00532fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532f14.md#insn-00532fb4)

~~~diff
- 00530d1c ["COPY", "register:0:8", ["register:4048:8"]]
- 00530d1c ["INT_ADD", "register:40f0:8", ["const:530d1c:8", "const:4:8"]]
- 00530d1c ["CALLIND", null, ["register:0:8"]]
+ 00532f4c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532f4c ["INT_ADD", "register:40f0:8", ["const:532f4c:8", "const:4:8"]]
+ 00532f4c ["CALLIND", null, ["register:0:8"]]
- 00530d1c bytes 20013fd6
+ 00532f4c bytes 20013fd6
- 00530d48 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530d48 ["INT_ADD", "register:40f0:8", ["const:530d48:8", "const:4:8"]]
- 00530d48 ["CALLIND", null, ["register:0:8"]]
+ 00532f78 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532f78 ["INT_ADD", "register:40f0:8", ["const:532f78:8", "const:4:8"]]
+ 00532f78 ["CALLIND", null, ["register:0:8"]]
- 00530d48 bytes 20013fd6
+ 00532f78 bytes 20013fd6
- 00530d84 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530d84 ["INT_ADD", "register:40f0:8", ["const:530d84:8", "const:4:8"]]
- 00530d84 ["CALLIND", null, ["register:0:8"]]
+ 00532fb4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532fb4 ["INT_ADD", "register:40f0:8", ["const:532fb4:8", "const:4:8"]]
+ 00532fb4 ["CALLIND", null, ["register:0:8"]]
- 00530d84 bytes 20013fd6
+ 00532fb4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

