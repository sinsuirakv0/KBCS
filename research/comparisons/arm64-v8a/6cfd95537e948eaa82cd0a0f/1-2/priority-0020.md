# v16.0.4 → v16.1.0 · 最優先の変更候補 (20)

[一覧の目次](README.md)

<a id="compare-f4f20be95fdb0e8fb95fa7309e7abb18"></a>

### [`0059a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md) → [`0059c3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3f4.md) FUN_0059c3f4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0059a2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2a8.md) [`005ad884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad884.md) [`005ad910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad910.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 3件 [`0059c4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c4d8.md) [`005afab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afab4.md) [`005afb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afb40.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.49% / 新版 96.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059c40c",
      "incomplete_value": false,
      "site": "0059c410",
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
            "const:378:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a1dc",
      "incomplete_value": false,
      "site": "0059a1e0",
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
            "const:a58:8"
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
      "0059c410",
      "DATA",
      [
        "storage",
        "00c6ea58",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059c410",
      "DATA",
      [
        "storage",
        "00c72378",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md#insn-0059a1d8) · [`0059a1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md#insn-0059a1dc) · [`0059a1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md#insn-0059a1f0)
- 新版 [`0059c408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3f4.md#insn-0059c408) · [`0059c40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3f4.md#insn-0059c40c) · [`0059c420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3f4.md#insn-0059c420)

~~~diff
- 0059a1d8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059c408 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059a1d8 bytes a8360090
+ 0059c408 bytes a83600d0
- 0059a1dc ["COPY", "tmp:0:8", ["const:a58:8"]]
- 0059a1dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059a1dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059a1dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059c40c ["COPY", "tmp:0:8", ["const:378:8"]]
+ 0059c40c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059c40c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059c40c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059a1dc bytes 08612991
+ 0059c40c bytes 08e10d91
- 0059a1f0 ["INT_ADD", "register:40f0:8", ["const:59a1f0:8", "const:4:8"]]
- 0059a1f0 ["CALL", null, ["callee:00c58950:8"]]
+ 0059c420 ["INT_ADD", "register:40f0:8", ["const:59c420:8", "const:4:8"]]
+ 0059c420 ["CALL", null, ["callee:00c58950:8"]]
- 0059a1f0 bytes 8ceb1a94
+ 0059c420 bytes 4cf11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38d2ae7f4d76ac00a8ffa27948df498e"></a>

### [`0059a2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2cc.md) → [`0059c4fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c4fc.md) FUN_0059c4fc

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
      "definition_site": "0059c508",
      "incomplete_value": false,
      "site": "0059c514",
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
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a2d8",
      "incomplete_value": false,
      "site": "0059a2e4",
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
            "const:ac0:8"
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
      "0059c514",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059c514",
      "DATA",
      [
        "storage",
        "00c723e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2cc.md#insn-0059a2d4) · [`0059a2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2cc.md#insn-0059a2d8)
- 新版 [`0059c504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c4fc.md#insn-0059c504) · [`0059c508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c4fc.md#insn-0059c508)

~~~diff
- 0059a2d4 ["COPY", "register:4050:8", ["const:c6e000:8"]]
+ 0059c504 ["COPY", "register:4050:8", ["const:c72000:8"]]
- 0059a2d4 bytes aa360090
+ 0059c504 bytes aa3600d0
- 0059a2d8 ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 0059a2d8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0059a2d8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0059a2d8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0059c508 ["COPY", "tmp:0:8", ["const:3e0:8"]]
+ 0059c508 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0059c508 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0059c508 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0059a2d8 bytes 4a012b91
+ 0059c508 bytes 4a810f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b557475b3e5ef1ed902d5a876e18208"></a>

### [`0059a310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a310.md) → [`0059c540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c540.md) FUN_0059c540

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
      "definition_site": "0059c558",
      "incomplete_value": false,
      "site": "0059c564",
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
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a328",
      "incomplete_value": false,
      "site": "0059a334",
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
            "const:ac0:8"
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
      "0059c564",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059c564",
      "DATA",
      [
        "storage",
        "00c723e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a310.md#insn-0059a324) · [`0059a328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a310.md#insn-0059a328) · [`0059a358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a310.md#insn-0059a358)
- 新版 [`0059c554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c540.md#insn-0059c554) · [`0059c558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c540.md#insn-0059c558) · [`0059c588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c540.md#insn-0059c588)

~~~diff
- 0059a324 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059c554 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059a324 bytes a8360090
+ 0059c554 bytes a83600d0
- 0059a328 ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 0059a328 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059a328 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059a328 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059c558 ["COPY", "tmp:0:8", ["const:3e0:8"]]
+ 0059c558 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059c558 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059c558 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059a328 bytes 08012b91
+ 0059c558 bytes 08810f91
- 0059a358 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a358 ["INT_ADD", "register:40f0:8", ["const:59a358:8", "const:4:8"]]
- 0059a358 ["CALLIND", null, ["register:0:8"]]
+ 0059c588 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c588 ["INT_ADD", "register:40f0:8", ["const:59c588:8", "const:4:8"]]
+ 0059c588 ["CALLIND", null, ["register:0:8"]]
- 0059a358 bytes 00013fd6
+ 0059c588 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c674404fd84c1fe8e49bbcd514cb339"></a>

### [`0059a36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a36c.md) → [`0059c59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c59c.md) FUN_0059c59c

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
      "definition_site": "0059c5c8",
      "incomplete_value": false,
      "site": "0059c5c8",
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
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a398",
      "incomplete_value": false,
      "site": "0059a398",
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
            "const:ac0:8"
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
      "0059c5c8",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059c5c8",
      "DATA",
      [
        "storage",
        "00c723e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a36c.md#insn-0059a380) · [`0059a38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a36c.md#insn-0059a38c) · [`0059a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a36c.md#insn-0059a390)
- 新版 [`0059c5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c59c.md#insn-0059c5b0) · [`0059c5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c59c.md#insn-0059c5bc) · [`0059c5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c59c.md#insn-0059c5c0)

~~~diff
- 0059a380 ["INT_ADD", "register:40f0:8", ["const:59a380:8", "const:4:8"]]
- 0059a380 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059c5b0 ["INT_ADD", "register:40f0:8", ["const:59c5b0:8", "const:4:8"]]
+ 0059c5b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059a380 bytes 90fb1a94
+ 0059c5b0 bytes 4c011b94
- 0059a38c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059c5bc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059a38c bytes a8360090
+ 0059c5bc bytes a83600d0
- 0059a390 ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 0059a390 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059a390 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059a390 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059c5c0 ["COPY", "tmp:0:8", ["const:3e0:8"]]
+ 0059c5c0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059c5c0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059c5c0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059a390 bytes 08012b91
+ 0059c5c0 bytes 08810f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62d100820292eb63176e4e17b96e5f75"></a>

### [`0059a3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a3f4.md) → [`0059c624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c624.md) FUN_0059c624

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
      "definition_site": "0059c640",
      "incomplete_value": false,
      "site": "0059c640",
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
            "const:3e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a410",
      "incomplete_value": false,
      "site": "0059a410",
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
            "const:ac0:8"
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
      "0059c640",
      "DATA",
      [
        "storage",
        "00c6eac0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059c640",
      "DATA",
      [
        "storage",
        "00c723e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a3f4.md#insn-0059a408) · [`0059a40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a3f4.md#insn-0059a40c) · [`0059a430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a3f4.md#insn-0059a430)
- 新版 [`0059c638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c624.md#insn-0059c638) · [`0059c63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c624.md#insn-0059c63c) · [`0059c660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c624.md#insn-0059c660)

~~~diff
- 0059a408 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059c638 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059a408 bytes a9360090
+ 0059c638 bytes a93600d0
- 0059a40c ["COPY", "tmp:0:8", ["const:ac0:8"]]
- 0059a40c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059a40c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059a40c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059c63c ["COPY", "tmp:0:8", ["const:3e0:8"]]
+ 0059c63c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059c63c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059c63c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059a40c bytes 29012b91
+ 0059c63c bytes 29810f91
- 0059a430 ["COPY", "register:0:8", ["register:4048:8"]]
- 0059a430 ["INT_ADD", "register:40f0:8", ["const:59a430:8", "const:4:8"]]
- 0059a430 ["CALLIND", null, ["register:0:8"]]
+ 0059c660 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059c660 ["INT_ADD", "register:40f0:8", ["const:59c660:8", "const:4:8"]]
+ 0059c660 ["CALLIND", null, ["register:0:8"]]
- 0059a430 bytes 20013fd6
+ 0059c660 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-070c5bce8a36c0733d040d2c723cc3bd"></a>

### [`0059a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a808.md) → [`0059ca38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca38.md) FUN_0059ca38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00599130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md) [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) · 呼出先 3件 [`00bf16e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16e8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 2件 [`0059b360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md) [`005af074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md) · 呼出先 3件 [`00bf5024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf5/00bf5024.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 61.54% / 新版 61.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059ca58",
      "incomplete_value": true,
      "site": "0059ca5c",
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
      "definition_site": "0059a828",
      "incomplete_value": true,
      "site": "0059a82c",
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0059ca60",
      "incomplete_value": true,
      "site": "0059ca68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:360:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a830",
      "incomplete_value": true,
      "site": "0059a838",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:640:8"
              ]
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
      "definition_site": "0059ca64",
      "incomplete_value": true,
      "site": "0059ca68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:368:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a834",
      "incomplete_value": true,
      "site": "0059a838",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:648:8"
              ]
            ]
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
      "0059ca54",
      "READ",
      [
        "storage",
        "00c9c638",
        null,
        "pointer"
      ]
    ],
    [
      "0059ca5c",
      "DATA",
      [
        "storage",
        "00c93d38",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "0059ca60",
      "READ",
      [
        "storage",
        "00c9c640",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0059ca54",
      "READ",
      [
        "storage",
        "00ca0358",
        null,
        "pointer"
      ]
    ],
    [
      "0059ca5c",
      "DATA",
      [
        "storage",
        "00c97a58",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "0059ca60",
      "READ",
      [
        "storage",
        "00ca0360",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a808.md#insn-0059a838) · [`0059a814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a808.md#insn-0059a814) · [`0059a818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a808.md#insn-0059a818)
- 新版 [`0059ca68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca38.md#insn-0059ca68) · [`0059ca44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca38.md#insn-0059ca44) · [`0059ca48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca38.md#insn-0059ca48)

~~~diff
- 0059a838 ["INT_ADD", "register:40f0:8", ["const:59a838:8", "const:4:8"]]
- 0059a838 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0059ca68 ["INT_ADD", "register:40f0:8", ["const:59ca68:8", "const:4:8"]]
+ 0059ca68 ["CALL", null, ["callee:00c5cb60:8"]]
- 0059a838 bytes 82fa1a94
+ 0059ca68 bytes 3e001b94
- 0059a814 ["INT_ADD", "register:40f0:8", ["const:59a814:8", "const:4:8"]]
- 0059a814 ["CALL", null, ["callee:00c5cb40:8"]]
+ 0059ca44 ["INT_ADD", "register:40f0:8", ["const:59ca44:8", "const:4:8"]]
+ 0059ca44 ["CALL", null, ["callee:00c5cb40:8"]]
- 0059a814 bytes 83fa1a94
+ 0059ca44 bytes 3f001b94
- 0059a818 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0059ca48 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0059a818 bytes 083800d0
+ 0059ca48 bytes 28380090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1857413e1a8606bc3f2162832a49a0fe"></a>

### [`0059a83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a83c.md) → [`0059ca6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca6c.md) FUN_0059ca6c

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
      "definition_site": "0059ca84",
      "incomplete_value": false,
      "site": "0059ca88",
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
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a854",
      "incomplete_value": false,
      "site": "0059a858",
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
            "const:bb0:8"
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
      "0059ca88",
      "DATA",
      [
        "storage",
        "00c6ebb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059ca88",
      "DATA",
      [
        "storage",
        "00c724d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a83c.md#insn-0059a850) · [`0059a854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a83c.md#insn-0059a854) · [`0059a864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a83c.md#insn-0059a864)
- 新版 [`0059ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca6c.md#insn-0059ca80) · [`0059ca84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca6c.md#insn-0059ca84) · [`0059ca94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059ca6c.md#insn-0059ca94)

~~~diff
- 0059a850 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059ca80 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059a850 bytes a9360090
+ 0059ca80 bytes a93600d0
- 0059a854 ["COPY", "tmp:0:8", ["const:bb0:8"]]
- 0059a854 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059a854 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059a854 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059ca84 ["COPY", "tmp:0:8", ["const:4d0:8"]]
+ 0059ca84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059ca84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059ca84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059a854 bytes 29c12e91
+ 0059ca84 bytes 29411391
- 0059a864 ["INT_ADD", "register:40f0:8", ["const:59a864:8", "const:4:8"]]
- 0059a864 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059ca94 ["INT_ADD", "register:40f0:8", ["const:59ca94:8", "const:4:8"]]
+ 0059ca94 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059a864 bytes 5ffa1a94
+ 0059ca94 bytes 1b001b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48460be87493fe1e3ad064de14a27c20"></a>

### [`0059a888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a888.md) → [`0059cab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cab8.md) FUN_0059cab8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059cad0",
      "incomplete_value": false,
      "site": "0059cad4",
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
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a8a0",
      "incomplete_value": false,
      "site": "0059a8a4",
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
            "const:bb0:8"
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
      "0059cad4",
      "DATA",
      [
        "storage",
        "00c6ebb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059cad4",
      "DATA",
      [
        "storage",
        "00c724d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a888.md#insn-0059a89c) · [`0059a8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a888.md#insn-0059a8a0) · [`0059a8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a888.md#insn-0059a8b0)
- 新版 [`0059cacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cab8.md#insn-0059cacc) · [`0059cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cab8.md#insn-0059cad0) · [`0059cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cab8.md#insn-0059cae0)

~~~diff
- 0059a89c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059cacc ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059a89c bytes a9360090
+ 0059cacc bytes a93600d0
- 0059a8a0 ["COPY", "tmp:0:8", ["const:bb0:8"]]
- 0059a8a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059a8a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059a8a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059cad0 ["COPY", "tmp:0:8", ["const:4d0:8"]]
+ 0059cad0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059cad0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059cad0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059a8a0 bytes 29c12e91
+ 0059cad0 bytes 29411391
- 0059a8b0 ["INT_ADD", "register:40f0:8", ["const:59a8b0:8", "const:4:8"]]
- 0059a8b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059cae0 ["INT_ADD", "register:40f0:8", ["const:59cae0:8", "const:4:8"]]
+ 0059cae0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059a8b0 bytes 4cfa1a94
+ 0059cae0 bytes 08001b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c98b3c6d069f42e8eb5a581d1dc21e6"></a>

### [`0059a8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a8d0.md) → [`0059cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cb00.md) FUN_0059cb00

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0059cb28",
      "incomplete_value": false,
      "site": "0059cb28",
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
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a8f8",
      "incomplete_value": false,
      "site": "0059a8f8",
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
            "const:bb0:8"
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
      "0059cb28",
      "DATA",
      [
        "storage",
        "00c6ebb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059cb28",
      "DATA",
      [
        "storage",
        "00c724d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a8d0.md#insn-0059a8e4) · [`0059a8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a8d0.md#insn-0059a8f0) · [`0059a8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a8d0.md#insn-0059a8f4)
- 新版 [`0059cb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cb00.md#insn-0059cb14) · [`0059cb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cb00.md#insn-0059cb20) · [`0059cb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cb00.md#insn-0059cb24)

~~~diff
- 0059a8e4 ["INT_ADD", "register:40f0:8", ["const:59a8e4:8", "const:4:8"]]
- 0059a8e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059cb14 ["INT_ADD", "register:40f0:8", ["const:59cb14:8", "const:4:8"]]
+ 0059cb14 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059a8e4 bytes 37fa1a94
+ 0059cb14 bytes f3ff1a94
- 0059a8f0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059cb20 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059a8f0 bytes a9360090
+ 0059cb20 bytes a93600d0
- 0059a8f4 ["COPY", "tmp:0:8", ["const:bb0:8"]]
- 0059a8f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059a8f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059a8f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059cb24 ["COPY", "tmp:0:8", ["const:4d0:8"]]
+ 0059cb24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059cb24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059cb24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059a8f4 bytes 29c12e91
+ 0059cb24 bytes 29411391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab4f6cf74b89a9229b1bbb06f73caf39"></a>

### [`0059a970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a970.md) → [`0059cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cba0.md) FUN_0059cba0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0059cbc0",
      "incomplete_value": false,
      "site": "0059cbc0",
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
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059a990",
      "incomplete_value": false,
      "site": "0059a990",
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
            "const:bb0:8"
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
      "0059cbc0",
      "DATA",
      [
        "storage",
        "00c6ebb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059cbc0",
      "DATA",
      [
        "storage",
        "00c724d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059a988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a970.md#insn-0059a988) · [`0059a98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a970.md#insn-0059a98c) · [`0059a9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a970.md#insn-0059a9a4)
- 新版 [`0059cbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cba0.md#insn-0059cbb8) · [`0059cbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cba0.md#insn-0059cbbc) · [`0059cbd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cba0.md#insn-0059cbd4)

~~~diff
- 0059a988 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059cbb8 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059a988 bytes a9360090
+ 0059cbb8 bytes a93600d0
- 0059a98c ["COPY", "tmp:0:8", ["const:bb0:8"]]
- 0059a98c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059a98c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059a98c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059cbbc ["COPY", "tmp:0:8", ["const:4d0:8"]]
+ 0059cbbc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059cbbc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059cbbc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059a98c bytes 29c12e91
+ 0059cbbc bytes 29411391
- 0059a9a4 ["INT_ADD", "register:40f0:8", ["const:59a9a4:8", "const:4:8"]]
- 0059a9a4 ["CALL", null, ["callee:00c58920:8"]]
+ 0059cbd4 ["INT_ADD", "register:40f0:8", ["const:59cbd4:8", "const:4:8"]]
+ 0059cbd4 ["CALL", null, ["callee:00c58920:8"]]
- 0059a9a4 bytes 93e91a94
+ 0059cbd4 bytes 53ef1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70013cd8418307efe973965d2af405de"></a>

### [`0059aea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aea8.md) → [`0059d0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d0d8.md) FUN_0059d0d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059d0f0",
      "incomplete_value": false,
      "site": "0059d0f4",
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
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059aec0",
      "incomplete_value": false,
      "site": "0059aec4",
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
            "const:c30:8"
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
      "0059d0f4",
      "DATA",
      [
        "storage",
        "00c6ec30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d0f4",
      "DATA",
      [
        "storage",
        "00c72550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059aebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aea8.md#insn-0059aebc) · [`0059aec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aea8.md#insn-0059aec0) · [`0059aed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aea8.md#insn-0059aed0)
- 新版 [`0059d0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d0d8.md#insn-0059d0ec) · [`0059d0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d0d8.md#insn-0059d0f0) · [`0059d100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d0d8.md#insn-0059d100)

~~~diff
- 0059aebc ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059d0ec ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059aebc bytes a9360090
+ 0059d0ec bytes a93600b0
- 0059aec0 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 0059aec0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059aec0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059aec0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059d0f0 ["COPY", "tmp:0:8", ["const:550:8"]]
+ 0059d0f0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d0f0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d0f0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059aec0 bytes 29c13091
+ 0059d0f0 bytes 29411591
- 0059aed0 ["INT_ADD", "register:40f0:8", ["const:59aed0:8", "const:4:8"]]
- 0059aed0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059d100 ["INT_ADD", "register:40f0:8", ["const:59d100:8", "const:4:8"]]
+ 0059d100 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059aed0 bytes c4f81a94
+ 0059d100 bytes 80fe1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa7843ca17c786df1188694109e5c000"></a>

### [`0059af18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af18.md) → [`0059d148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d148.md) FUN_0059d148

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0059d160",
      "incomplete_value": false,
      "site": "0059d164",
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
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059af30",
      "incomplete_value": false,
      "site": "0059af34",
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
            "const:c30:8"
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
      "0059d164",
      "DATA",
      [
        "storage",
        "00c6ec30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d164",
      "DATA",
      [
        "storage",
        "00c72550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059af2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af18.md#insn-0059af2c) · [`0059af30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af18.md#insn-0059af30) · [`0059af40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af18.md#insn-0059af40)
- 新版 [`0059d15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d148.md#insn-0059d15c) · [`0059d160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d148.md#insn-0059d160) · [`0059d170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d148.md#insn-0059d170)

~~~diff
- 0059af2c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059d15c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059af2c bytes a9360090
+ 0059d15c bytes a93600b0
- 0059af30 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 0059af30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059af30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059af30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059d160 ["COPY", "tmp:0:8", ["const:550:8"]]
+ 0059d160 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d160 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d160 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059af30 bytes 29c13091
+ 0059d160 bytes 29411591
- 0059af40 ["INT_ADD", "register:40f0:8", ["const:59af40:8", "const:4:8"]]
- 0059af40 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059d170 ["INT_ADD", "register:40f0:8", ["const:59d170:8", "const:4:8"]]
+ 0059d170 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059af40 bytes a8f81a94
+ 0059d170 bytes 64fe1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed9c03b60acaada045e76fcdeaec4094"></a>

### [`0059af84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af84.md) → [`0059d1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d1b4.md) FUN_0059d1b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059d1d4",
      "incomplete_value": false,
      "site": "0059d1dc",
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
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059afa4",
      "incomplete_value": false,
      "site": "0059afac",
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
            "const:c30:8"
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
      "0059d1dc",
      "DATA",
      [
        "storage",
        "00c6ec30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d1dc",
      "DATA",
      [
        "storage",
        "00c72550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059af9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af84.md#insn-0059af9c) · [`0059afa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af84.md#insn-0059afa0) · [`0059afa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059af84.md#insn-0059afa4)
- 新版 [`0059d1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d1b4.md#insn-0059d1cc) · [`0059d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d1b4.md#insn-0059d1d0) · [`0059d1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d1b4.md#insn-0059d1d4)

~~~diff
- 0059af9c ["INT_ADD", "register:40f0:8", ["const:59af9c:8", "const:4:8"]]
- 0059af9c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059d1cc ["INT_ADD", "register:40f0:8", ["const:59d1cc:8", "const:4:8"]]
+ 0059d1cc ["CALL", null, ["callee:00c5cae0:8"]]
- 0059af9c bytes 89f81a94
+ 0059d1cc bytes 45fe1a94
- 0059afa0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059d1d0 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059afa0 bytes a8360090
+ 0059d1d0 bytes a83600b0
- 0059afa4 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 0059afa4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059afa4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059afa4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059d1d4 ["COPY", "tmp:0:8", ["const:550:8"]]
+ 0059d1d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d1d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d1d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059afa4 bytes 08c13091
+ 0059d1d4 bytes 08411591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2cdcabe29766db09b976e3c313a15690"></a>

### [`0059b02c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b02c.md) → [`0059d25c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d25c.md) FUN_0059d25c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0059d270",
      "incomplete_value": false,
      "site": "0059d278",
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
            "const:550:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059b040",
      "incomplete_value": false,
      "site": "0059b048",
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
            "const:c30:8"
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
      "0059d278",
      "DATA",
      [
        "storage",
        "00c6ec30",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d278",
      "DATA",
      [
        "storage",
        "00c72550",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059b03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b02c.md#insn-0059b03c) · [`0059b040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b02c.md#insn-0059b040) · [`0059b070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b02c.md#insn-0059b070)
- 新版 [`0059d26c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d25c.md#insn-0059d26c) · [`0059d270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d25c.md#insn-0059d270) · [`0059d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d25c.md#insn-0059d2a0)

~~~diff
- 0059b03c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059d26c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059b03c bytes 883600f0
+ 0059d26c bytes a83600b0
- 0059b040 ["COPY", "tmp:0:8", ["const:c30:8"]]
- 0059b040 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059b040 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059b040 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059d270 ["COPY", "tmp:0:8", ["const:550:8"]]
+ 0059d270 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d270 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d270 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059b040 bytes 08c13091
+ 0059d270 bytes 08411591
- 0059b070 ["INT_ADD", "register:40f0:8", ["const:59b070:8", "const:4:8"]]
- 0059b070 ["CALL", null, ["callee:00c58920:8"]]
+ 0059d2a0 ["INT_ADD", "register:40f0:8", ["const:59d2a0:8", "const:4:8"]]
+ 0059d2a0 ["CALL", null, ["callee:00c58920:8"]]
- 0059b070 bytes e0e71a94
+ 0059d2a0 bytes a0ed1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-12d3d987e463e77663106152124ea7e0"></a>

### [`0059b574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b574.md) → [`0059d7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d7a4.md) FUN_0059d7a4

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
      "definition_site": "0059d7b8",
      "incomplete_value": false,
      "site": "0059d7bc",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059b588",
      "incomplete_value": false,
      "site": "0059b58c",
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
      "0059d7bc",
      "DATA",
      [
        "storage",
        "00c6ecb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d7bc",
      "DATA",
      [
        "storage",
        "00c725d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059b584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b574.md#insn-0059b584) · [`0059b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b574.md#insn-0059b588) · [`0059b59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b574.md#insn-0059b59c)
- 新版 [`0059d7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d7a4.md#insn-0059d7b4) · [`0059d7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d7a4.md#insn-0059d7b8) · [`0059d7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d7a4.md#insn-0059d7cc)

~~~diff
- 0059b584 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059d7b4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059b584 bytes 883600f0
+ 0059d7b4 bytes a83600b0
- 0059b588 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0059b588 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059b588 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059b588 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059d7b8 ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0059d7b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d7b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d7b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059b588 bytes 08c13291
+ 0059d7b8 bytes 08411791
- 0059b59c ["INT_ADD", "register:40f0:8", ["const:59b59c:8", "const:4:8"]]
- 0059b59c ["CALL", null, ["callee:00c58950:8"]]
+ 0059d7cc ["INT_ADD", "register:40f0:8", ["const:59d7cc:8", "const:4:8"]]
+ 0059d7cc ["CALL", null, ["callee:00c58950:8"]]
- 0059b59c bytes a1e61a94
+ 0059d7cc bytes 61ec1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af6651ea3226989f9f7741bd42ffa7e7"></a>

### [`0059b5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b5d0.md) → [`0059d800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d800.md) FUN_0059d800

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
      "definition_site": "0059d818",
      "incomplete_value": false,
      "site": "0059d81c",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059b5e8",
      "incomplete_value": false,
      "site": "0059b5ec",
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
      "0059d81c",
      "DATA",
      [
        "storage",
        "00c6ecb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d81c",
      "DATA",
      [
        "storage",
        "00c725d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b5d0.md#insn-0059b5e4) · [`0059b5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b5d0.md#insn-0059b5e8) · [`0059b5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b5d0.md#insn-0059b5fc)
- 新版 [`0059d814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d800.md#insn-0059d814) · [`0059d818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d800.md#insn-0059d818) · [`0059d82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d800.md#insn-0059d82c)

~~~diff
- 0059b5e4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059d814 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059b5e4 bytes 883600f0
+ 0059d814 bytes a83600b0
- 0059b5e8 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0059b5e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059b5e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059b5e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059d818 ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0059d818 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d818 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059d818 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059b5e8 bytes 08c13291
+ 0059d818 bytes 08411791
- 0059b5fc ["INT_ADD", "register:40f0:8", ["const:59b5fc:8", "const:4:8"]]
- 0059b5fc ["CALL", null, ["callee:00c58950:8"]]
+ 0059d82c ["INT_ADD", "register:40f0:8", ["const:59d82c:8", "const:4:8"]]
+ 0059d82c ["CALL", null, ["callee:00c58950:8"]]
- 0059b5fc bytes 89e61a94
+ 0059d82c bytes 49ec1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e49cdf9ea65431d1e8730c443f9adff"></a>

### [`0059b62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b62c.md) → [`0059d85c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d85c.md) FUN_0059d85c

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
      "definition_site": "0059d880",
      "incomplete_value": false,
      "site": "0059d880",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059b650",
      "incomplete_value": false,
      "site": "0059b650",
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
      "0059d880",
      "DATA",
      [
        "storage",
        "00c6ecb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d880",
      "DATA",
      [
        "storage",
        "00c725d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059b640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b62c.md#insn-0059b640) · [`0059b648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b62c.md#insn-0059b648) · [`0059b64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b62c.md#insn-0059b64c)
- 新版 [`0059d870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d85c.md#insn-0059d870) · [`0059d878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d85c.md#insn-0059d878) · [`0059d87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d85c.md#insn-0059d87c)

~~~diff
- 0059b640 ["INT_ADD", "register:40f0:8", ["const:59b640:8", "const:4:8"]]
- 0059b640 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059d870 ["INT_ADD", "register:40f0:8", ["const:59d870:8", "const:4:8"]]
+ 0059d870 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059b640 bytes e0f61a94
+ 0059d870 bytes 9cfc1a94
- 0059b648 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059d878 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059b648 bytes 893600f0
+ 0059d878 bytes a93600b0
- 0059b64c ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0059b64c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059b64c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059b64c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059d87c ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0059d87c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d87c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d87c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059b64c bytes 29c13291
+ 0059d87c bytes 29411791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75779bcd9c3335f370627d72d9f01741"></a>

### [`0059b67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b67c.md) → [`0059d8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8ac.md) FUN_0059d8ac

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
      "definition_site": "0059d8b8",
      "incomplete_value": false,
      "site": "0059d8b8",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059b688",
      "incomplete_value": false,
      "site": "0059b688",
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
      "0059d8b8",
      "DATA",
      [
        "storage",
        "00c6ecb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059d8b8",
      "DATA",
      [
        "storage",
        "00c725d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059b680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b67c.md#insn-0059b680) · [`0059b684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b67c.md#insn-0059b684) · [`0059b6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b67c.md#insn-0059b6a4)
- 新版 [`0059d8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8ac.md#insn-0059d8b0) · [`0059d8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8ac.md#insn-0059d8b4) · [`0059d8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8ac.md#insn-0059d8d4)

~~~diff
- 0059b680 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059d8b0 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059b680 bytes 893600f0
+ 0059d8b0 bytes a93600b0
- 0059b684 ["COPY", "tmp:0:8", ["const:cb0:8"]]
- 0059b684 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059b684 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059b684 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059d8b4 ["COPY", "tmp:0:8", ["const:5d0:8"]]
+ 0059d8b4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d8b4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059d8b4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059b684 bytes 29c13291
+ 0059d8b4 bytes 29411791
- 0059b6a4 ["INT_ADD", "register:40f0:8", ["const:59b6a4:8", "const:4:8"]]
- 0059b6a4 ["CALL", null, ["callee:00c58920:8"]]
+ 0059d8d4 ["INT_ADD", "register:40f0:8", ["const:59d8d4:8", "const:4:8"]]
+ 0059d8d4 ["CALL", null, ["callee:00c58920:8"]]
- 0059b6a4 bytes 53e61a94
+ 0059d8d4 bytes 13ec1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2a755022e11874354fcbee3582558f3"></a>

### [`0059b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b750.md) → [`0059d980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d980.md) FUN_0059d980

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0059bcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bcfc.md) [`007692d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00769/007692d0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0059df2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059df2c.md) [`0076b37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076b/0076b37c.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.08% / 新版 98.08%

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
      "site": "0059d9bc",
      "value": [
        "leaf",
        "ram:76b37c:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0059b78c",
      "value": [
        "leaf",
        "ram:7692d0:8"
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
      "0059d9bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "007692d0"
      ]
    ]
  ],
  "added": [
    [
      "0059d9bc",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "0076b37c"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059b78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b750.md#insn-0059b78c) · [`0059b784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b750.md#insn-0059b784) · [`0059b798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b750.md#insn-0059b798)
- 新版 [`0059d9bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d980.md#insn-0059d9bc) · [`0059d9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d980.md#insn-0059d9b4) · [`0059d9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d980.md#insn-0059d9c8)

~~~diff
- 0059b78c ["INT_ADD", "register:40f0:8", ["const:59b78c:8", "const:4:8"]]
- 0059b78c ["CALL", null, ["ram:7692d0:8"]]
+ 0059d9bc ["INT_ADD", "register:40f0:8", ["const:59d9bc:8", "const:4:8"]]
+ 0059d9bc ["CALL", null, ["ram:76b37c:8"]]
- 0059b78c bytes d1360794
+ 0059d9bc bytes 70360794
- 0059b784 ["INT_ADD", "register:40f0:8", ["const:59b784:8", "const:4:8"]]
- 0059b784 ["CALL", null, ["callee:00854db4:8"]]
+ 0059d9b4 ["INT_ADD", "register:40f0:8", ["const:59d9b4:8", "const:4:8"]]
+ 0059d9b4 ["CALL", null, ["callee:00854db4:8"]]
- 0059b784 bytes b4db0a94
+ 0059d9b4 bytes 00dd0a94
- 0059b798 ["INT_ADD", "register:40f0:8", ["const:59b798:8", "const:4:8"]]
- 0059b798 ["CALL", null, ["callee:0059df2c:8"]]
+ 0059d9c8 ["INT_ADD", "register:40f0:8", ["const:59d9c8:8", "const:4:8"]]
+ 0059d9c8 ["CALL", null, ["callee:0059df2c:8"]]
- 0059b798 bytes 59010094
+ 0059d9c8 bytes 59010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27157dea27c24e915d822a7b6f134561"></a>

### [`0059b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b848.md) → [`0059da78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059da78.md) _INIT_36

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 77.18% / 新版 77.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 7件, `store_value` 6件, `unresolved_call_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059dab4",
      "incomplete_value": true,
      "site": "0059dad0",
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
      "definition_site": "0059b884",
      "incomplete_value": true,
      "site": "0059b8a0",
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
      "definition_site": "0059dad8",
      "incomplete_value": true,
      "site": "0059daf4",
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
      "definition_site": "0059b8a8",
      "incomplete_value": true,
      "site": "0059b8c4",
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
      "definition_site": "0059daf8",
      "incomplete_value": true,
      "site": "0059db14",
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
      "definition_site": "0059b8c8",
      "incomplete_value": true,
      "site": "0059b8e4",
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
      "0059dab4",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0059dad8",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0059daf8",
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
      "0059dab4",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0059dad8",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0059daf8",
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

- 旧版 [`0059ba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b848.md#insn-0059ba80) · [`0059bac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b848.md#insn-0059bac0) · [`0059baf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b848.md#insn-0059baf0)
- 新版 [`0059dd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059da78.md#insn-0059dd20)

~~~diff
- 0059ba80 ["INT_ADD", "register:40f0:8", ["const:59ba80:8", "const:4:8"]]
- 0059ba80 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059ba80 bytes b8f51a94
- 0059bac0 ["INT_ADD", "register:40f0:8", ["const:59bac0:8", "const:4:8"]]
- 0059bac0 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059bac0 bytes a8f51a94
- 0059baf0 ["INT_ADD", "register:40f0:8", ["const:59baf0:8", "const:4:8"]]
- 0059baf0 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0059dd20 ["INT_ADD", "register:40f0:8", ["const:59dd20:8", "const:4:8"]]
+ 0059dd20 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059baf0 bytes 9cf51a94
+ 0059dd20 bytes 58fb1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b878d940caddcedaa062d101c8c1cacd"></a>

### [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) → [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) FUN_0059de7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 18件 [`0059c8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c8b8.md) [`0059d4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d4d4.md) [`0059e4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e4c0.md) [`0059ea8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ea8c.md) [`0059f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f680.md) · 呼出先 0件 
- 新版 呼出元 18件 [`0059eae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eae8.md) [`0059f704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f704.md) [`005a06f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a06f0.md) [`005a0cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0cbc.md) [`005a18b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a18b0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 81.82% / 新版 81.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059de80",
      "incomplete_value": false,
      "site": "0059de88",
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
      "definition_site": "0059bc50",
      "incomplete_value": false,
      "site": "0059bc58",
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
      "0059de88",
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
      "0059de88",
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

- 旧版 [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md#insn-0059bc4c) · [`0059bc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md#insn-0059bc50)
- 新版 [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md#insn-0059de7c) · [`0059de80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md#insn-0059de80)

~~~diff
- 0059bc4c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059de7c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059bc4c bytes 883600f0
+ 0059de7c bytes a83600b0
- 0059bc50 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059bc50 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059bc50 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059bc50 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059de80 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059de80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059de80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059de80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059bc50 bytes 08c13491
+ 0059de80 bytes 08411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73e4561c9a6baaa3332336a216476967"></a>

### [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) → [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md) FUN_0059dea8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 18件 [`0059cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cc0c.md) [`0059d6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d6c4.md) [`0059eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059eed0.md) [`0059f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f870.md) [`005a09d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a09d8.md) · 呼出先 1件 [`0059bcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bcfc.md)
- 新版 呼出元 18件 [`0059ee3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059ee3c.md) [`0059f8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f8f4.md) [`005a1100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1100.md) [`005a1aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1aa0.md) [`005a2c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2c08.md) · 呼出先 1件 [`0059df2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059df2c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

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
      "definition_site": "0059dec4",
      "incomplete_value": false,
      "site": "0059decc",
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
            "const:670:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059bc94",
      "incomplete_value": false,
      "site": "0059bc9c",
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
            "const:d50:8"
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
      "0059decc",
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
      "0059decc",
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

- 旧版 [`0059bc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md#insn-0059bc90) · [`0059bc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md#insn-0059bc94) · [`0059bc98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md#insn-0059bc98)
- 新版 [`0059dec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md#insn-0059dec0) · [`0059dec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md#insn-0059dec4)

~~~diff
- 0059bc90 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059dec0 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059bc90 bytes 883600f0
+ 0059dec0 bytes a83600b0
- 0059bc94 ["COPY", "tmp:0:8", ["const:d50:8"]]
- 0059bc94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059bc94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059bc94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059dec4 ["COPY", "tmp:0:8", ["const:670:8"]]
+ 0059dec4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059dec4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059dec4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059bc94 bytes 08413591
+ 0059dec4 bytes 08c11991
- 0059bc98 ["COPY", "register:40a8:8", ["register:4000:8"]]
- 0059bc98 bytes f50300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49b7ee2c342054ea6741a6a9f3d2cfb8"></a>

### [`0059bcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bcfc.md) → [`0059df2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059df2c.md) FUN_0059df2c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0059b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b750.md) [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md) · 呼出先 8件 [`005607c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c4.md) [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) [`00765320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00765/00765320.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 2件 [`0059d980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d980.md) [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md) · 呼出先 8件 [`005629f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005629f4.md) [`005629f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005629f8.md) [`007673cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00767/007673cc.md) [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.31% / 新版 98.31%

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
      "site": "0059df58",
      "value": [
        "leaf",
        "ram:7673cc:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "0059bd28",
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
      "0059df58",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00765320"
      ]
    ]
  ],
  "added": [
    [
      "0059df58",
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

- 旧版 [`0059bd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bcfc.md#insn-0059bd28) · [`0059bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bcfc.md#insn-0059bd20) · [`0059bd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bcfc.md#insn-0059bd3c)
- 新版 [`0059df58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059df2c.md#insn-0059df58) · [`0059df50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059df2c.md#insn-0059df50) · [`0059df6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059df2c.md#insn-0059df6c)

~~~diff
- 0059bd28 ["INT_ADD", "register:40f0:8", ["const:59bd28:8", "const:4:8"]]
- 0059bd28 ["CALL", null, ["ram:765320:8"]]
+ 0059df58 ["INT_ADD", "register:40f0:8", ["const:59df58:8", "const:4:8"]]
+ 0059df58 ["CALL", null, ["ram:7673cc:8"]]
- 0059bd28 bytes 7e250794
+ 0059df58 bytes 1d250794
- 0059bd20 ["INT_ADD", "register:40f0:8", ["const:59bd20:8", "const:4:8"]]
- 0059bd20 ["CALL", null, ["callee:00854db4:8"]]
+ 0059df50 ["INT_ADD", "register:40f0:8", ["const:59df50:8", "const:4:8"]]
+ 0059df50 ["CALL", null, ["callee:00854db4:8"]]
- 0059bd20 bytes 4dda0a94
+ 0059df50 bytes 99db0a94
- 0059bd3c ["INT_ADD", "register:40f0:8", ["const:59bd3c:8", "const:4:8"]]
- 0059bd3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059df6c ["INT_ADD", "register:40f0:8", ["const:59df6c:8", "const:4:8"]]
+ 0059df6c ["CALL", null, ["callee:00c5cb00:8"]]
- 0059bd3c bytes 29f51a94
+ 0059df6c bytes e5fa1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fffe247ab3985417d214f5066f92deb"></a>

### [`0059be54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059be54.md) → [`0059e084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e084.md) FUN_0059e084

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459760.md) [`00459e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459e40.md) [`0059c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c110.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045b990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045b990.md) [`0045c070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c070.md) [`0059e340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e340.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.37% / 新版 88.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059e0bc",
      "incomplete_value": false,
      "site": "0059e0c4",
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
      "definition_site": "0059be8c",
      "incomplete_value": false,
      "site": "0059be94",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059e0dc",
      "incomplete_value": false,
      "site": "0059e0dc",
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
      "definition_site": "0059beac",
      "incomplete_value": false,
      "site": "0059beac",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059e1ac",
      "incomplete_value": true,
      "site": "0059e1ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c12:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059bf7c",
      "incomplete_value": true,
      "site": "0059bf7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f47:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0059e0c4",
      "DATA",
      [
        "storage",
        "00c64dc0",
        null,
        "pointer"
      ]
    ],
    [
      "0059e0dc",
      "DATA",
      [
        "storage",
        "00c64e10",
        null,
        "pointer"
      ]
    ],
    [
      "0059e108",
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
      "0059e0c4",
      "DATA",
      [
        "storage",
        "00c686e0",
        null,
        "pointer"
      ]
    ],
    [
      "0059e0dc",
      "DATA",
      [
        "storage",
        "00c68730",
        null,
        "pointer"
      ]
    ],
    [
      "0059e108",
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

- 旧版 [`0059bf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059be54.md#insn-0059bf94) · [`0059be84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059be54.md#insn-0059be84) · [`0059be88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059be54.md#insn-0059be88)
- 新版 [`0059e1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e084.md#insn-0059e1c4) · [`0059e0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e084.md#insn-0059e0b4) · [`0059e0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e084.md#insn-0059e0b8)

~~~diff
- 0059bf94 ["INT_ADD", "register:40f0:8", ["const:59bf94:8", "const:4:8"]]
- 0059bf94 ["CALL", null, ["callee:00c5cd00:8"]]
+ 0059e1c4 ["INT_ADD", "register:40f0:8", ["const:59e1c4:8", "const:4:8"]]
+ 0059e1c4 ["CALL", null, ["callee:00c5cd00:8"]]
- 0059bf94 bytes 13f51a94
+ 0059e1c4 bytes cffa1a94
- 0059be84 ["INT_ADD", "register:40f0:8", ["const:59be84:8", "const:4:8"]]
- 0059be84 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059e0b4 ["INT_ADD", "register:40f0:8", ["const:59e0b4:8", "const:4:8"]]
+ 0059e0b4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059be84 bytes cff41a94
+ 0059e0b4 bytes 8bfa1a94
- 0059be88 ["COPY", "register:4040:8", ["const:c64000:8"]]
+ 0059e0b8 ["COPY", "register:4040:8", ["const:c68000:8"]]
- 0059be88 bytes 483600b0
+ 0059e0b8 bytes 483600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe7a47ec74f424fc1c04e1503d45e36b"></a>

### [`0059c110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c110.md) → [`0059e340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e340.md) FUN_0059e340

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0059be54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059be54.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0059e084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e084.md) · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.83% / 新版 97.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059e404",
      "incomplete_value": false,
      "site": "0059e408",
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
            "const:3b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059c1d4",
      "incomplete_value": false,
      "site": "0059c1d8",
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
            "const:a90:8"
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
      "0059e408",
      "DATA",
      [
        "storage",
        "00c64a90",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0059e408",
      "DATA",
      [
        "storage",
        "00c683b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059c144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c110.md#insn-0059c144) · [`0059c150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c110.md#insn-0059c150) · [`0059c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c110.md#insn-0059c19c)
- 新版 [`0059e374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e340.md#insn-0059e374) · [`0059e380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e340.md#insn-0059e380) · [`0059e3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e340.md#insn-0059e3cc)

~~~diff
- 0059c144 ["INT_ADD", "register:40f0:8", ["const:59c144:8", "const:4:8"]]
- 0059c144 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059e374 ["INT_ADD", "register:40f0:8", ["const:59e374:8", "const:4:8"]]
+ 0059e374 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059c144 bytes 1ff41a94
+ 0059e374 bytes dbf91a94
- 0059c150 ["INT_ADD", "register:40f0:8", ["const:59c150:8", "const:4:8"]]
- 0059c150 ["CALL", null, ["callee:00c5cc30:8"]]
+ 0059e380 ["INT_ADD", "register:40f0:8", ["const:59e380:8", "const:4:8"]]
+ 0059e380 ["CALL", null, ["callee:00c5cc30:8"]]
- 0059c150 bytes 70f41a94
+ 0059e380 bytes 2cfa1a94
- 0059c19c ["INT_ADD", "register:40f0:8", ["const:59c19c:8", "const:4:8"]]
- 0059c19c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059e3cc ["INT_ADD", "register:40f0:8", ["const:59e3cc:8", "const:4:8"]]
+ 0059e3cc ["CALL", null, ["callee:00c5cae0:8"]]
- 0059c19c bytes 09f41a94
+ 0059e3cc bytes c5f91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a285c2f6df2ab538580cdeab4eb5c6f7"></a>

### [`0059c3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c3b4.md) → [`0059e5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e5e4.md) FUN_0059e5e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0059e5fc",
      "incomplete_value": false,
      "site": "0059e600",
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
            "const:670:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059c3cc",
      "incomplete_value": false,
      "site": "0059c3d0",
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
            "const:d50:8"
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
      "0059e600",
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
      "0059e600",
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

- 旧版 [`0059c3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c3b4.md#insn-0059c3c8) · [`0059c3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c3b4.md#insn-0059c3cc) · [`0059c3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c3b4.md#insn-0059c3dc)
- 新版 [`0059e5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e5e4.md#insn-0059e5f8) · [`0059e5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e5e4.md#insn-0059e5fc) · [`0059e60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e5e4.md#insn-0059e60c)

~~~diff
- 0059c3c8 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059e5f8 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059c3c8 bytes 893600d0
+ 0059e5f8 bytes a9360090
- 0059c3cc ["COPY", "tmp:0:8", ["const:d50:8"]]
- 0059c3cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059c3cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059c3cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059e5fc ["COPY", "tmp:0:8", ["const:670:8"]]
+ 0059e5fc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059e5fc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059e5fc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059c3cc bytes 29413591
+ 0059e5fc bytes 29c11991
- 0059c3dc ["INT_ADD", "register:40f0:8", ["const:59c3dc:8", "const:4:8"]]
- 0059c3dc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059e60c ["INT_ADD", "register:40f0:8", ["const:59e60c:8", "const:4:8"]]
+ 0059e60c ["CALL", null, ["callee:00c5cb00:8"]]
- 0059c3dc bytes 81f31a94
+ 0059e60c bytes 3df91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-905cb4e363ecc183ef6449aea9dd0d86"></a>

### [`0059c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c408.md) → [`0059e638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e638.md) FUN_0059e638

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0059e640",
      "incomplete_value": false,
      "site": "0059e644",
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
      "definition_site": "0059c410",
      "incomplete_value": false,
      "site": "0059c414",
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
      "0059e644",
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
      "0059e644",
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

- 旧版 [`0059c40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c408.md#insn-0059c40c) · [`0059c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c408.md#insn-0059c410)
- 新版 [`0059e63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e638.md#insn-0059e63c) · [`0059e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e638.md#insn-0059e640)

~~~diff
- 0059c40c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059e63c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059c40c bytes 893600d0
+ 0059e63c bytes a9360090
- 0059c410 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059c410 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059c410 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059c410 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059e640 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059e640 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059e640 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059e640 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059c410 bytes 29c13491
+ 0059e640 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf62fb2b313f45e5631b78ce71ada487"></a>

### [`0059c428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c428.md) → [`0059e658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e658.md) FUN_0059e658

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
      "definition_site": "0059e660",
      "incomplete_value": false,
      "site": "0059e664",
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
      "definition_site": "0059c430",
      "incomplete_value": false,
      "site": "0059c434",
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
      "0059e664",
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
      "0059e664",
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

- 旧版 [`0059c42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c428.md#insn-0059c42c) · [`0059c430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c428.md#insn-0059c430) · [`0059c454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c428.md#insn-0059c454)
- 新版 [`0059e65c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e658.md#insn-0059e65c) · [`0059e660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e658.md#insn-0059e660) · [`0059e684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e658.md#insn-0059e684)

~~~diff
- 0059c42c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059e65c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059c42c bytes 893600d0
+ 0059e65c bytes a9360090
- 0059c430 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059c430 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059c430 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059c430 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059e660 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059e660 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059e660 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059e660 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059c430 bytes 29c13491
+ 0059e660 bytes 29411991
- 0059c454 ["INT_ADD", "register:40f0:8", ["const:59c454:8", "const:4:8"]]
- 0059c454 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059e684 ["INT_ADD", "register:40f0:8", ["const:59e684:8", "const:4:8"]]
+ 0059e684 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059c454 bytes 63f31a94
+ 0059e684 bytes 1ff91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7cde0f2f3ce801668445b9131160f0e"></a>

### [`0059c468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c468.md) → [`0059e698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e698.md) _INIT_37

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00bc5b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b04.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00bc9440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9440.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 80.44% / 新版 80.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 9件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059e6d8",
      "incomplete_value": true,
      "site": "0059e6f4",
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
      "definition_site": "0059c4a8",
      "incomplete_value": true,
      "site": "0059c4c4",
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059e6fc",
      "incomplete_value": true,
      "site": "0059e718",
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
      "definition_site": "0059c4cc",
      "incomplete_value": true,
      "site": "0059c4e8",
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
    "ordinal": 13,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059e71c",
      "incomplete_value": true,
      "site": "0059e738",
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
      "definition_site": "0059c4ec",
      "incomplete_value": true,
      "site": "0059c508",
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
      "0059e6d8",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0059e6fc",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0059e71c",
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
      "0059e6d8",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0059e6fc",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0059e71c",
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

- 旧版 [`0059c5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c468.md#insn-0059c5cc) · [`0059c6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c468.md#insn-0059c6d8) · [`0059c734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c468.md#insn-0059c734)
- 新版 [`0059e7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e698.md#insn-0059e7fc) · [`0059e908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e698.md#insn-0059e908) · [`0059e964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e698.md#insn-0059e964)

~~~diff
- 0059c5cc ["INT_ADD", "register:40f0:8", ["const:59c5cc:8", "const:4:8"]]
- 0059c5cc ["CALL", null, ["callee:0043dd98:8"]]
+ 0059e7fc ["INT_ADD", "register:40f0:8", ["const:59e7fc:8", "const:4:8"]]
+ 0059e7fc ["CALL", null, ["callee:0043dd98:8"]]
- 0059c5cc bytes 677dfa97
+ 0059e7fc bytes 677dfa97
- 0059c6d8 ["INT_ADD", "register:40f0:8", ["const:59c6d8:8", "const:4:8"]]
- 0059c6d8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0059e908 ["INT_ADD", "register:40f0:8", ["const:59e908:8", "const:4:8"]]
+ 0059e908 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059c6d8 bytes a2f21a94
+ 0059e908 bytes 5ef81a94
- 0059c734 ["INT_ADD", "register:40f0:8", ["const:59c734:8", "const:4:8"]]
- 0059c734 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0059e964 ["INT_ADD", "register:40f0:8", ["const:59e964:8", "const:4:8"]]
+ 0059e964 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059c734 bytes 8bf21a94
+ 0059e964 bytes 47f81a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ade4aaa085abacf9249258fef21953f0"></a>

### [`0059c8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c8b8.md) → [`0059eae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eae8.md) FUN_0059eae8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.98% / 新版 95.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059ed18",
      "incomplete_value": false,
      "site": "0059ed24",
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
            "const:7d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059cae8",
      "incomplete_value": false,
      "site": "0059caf4",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "ordinal": 34,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059ed3c",
      "incomplete_value": false,
      "site": "0059ed44",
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
            "const:6e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059cb0c",
      "incomplete_value": false,
      "site": "0059cb14",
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
            "const:dc8:8"
          ]
        ]
      ]
    },
    "ordinal": 35,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0059eb1c",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "0059ec48",
      "READ",
      [
        "storage",
        "002a56e6",
        null,
        "string"
      ]
    ],
    [
      "0059ed24",
      "DATA",
      [
        "storage",
        "00c6eeb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059eb1c",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "0059ec48",
      "READ",
      [
        "storage",
        "002a6390",
        null,
        "string"
      ]
    ],
    [
      "0059ed24",
      "DATA",
      [
        "storage",
        "00c727d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c8b8.md#insn-0059c8e0) · [`0059c918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c8b8.md#insn-0059c918) · [`0059c934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c8b8.md#insn-0059c934)
- 新版 [`0059eb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eae8.md#insn-0059eb10) · [`0059eb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eae8.md#insn-0059eb48) · [`0059eb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eae8.md#insn-0059eb64)

~~~diff
- 0059c8e0 ["COPY", "tmp:0:8", ["const:195:8"]]
- 0059c8e0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0059c8e0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0059c8e0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0059eb10 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 0059eb10 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0059eb10 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0059eb10 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0059c8e0 bytes 4a550691
+ 0059eb10 bytes 4ad53d91
- 0059c918 ["INT_ADD", "register:40f0:8", ["const:59c918:8", "const:4:8"]]
- 0059c918 ["CALL", null, ["callee:0044362c:8"]]
+ 0059eb48 ["INT_ADD", "register:40f0:8", ["const:59eb48:8", "const:4:8"]]
+ 0059eb48 ["CALL", null, ["callee:0044362c:8"]]
- 0059c918 bytes b992fa97
+ 0059eb48 bytes b992fa97
- 0059c934 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059c934 ["INT_ADD", "register:40f0:8", ["const:59c934:8", "const:4:8"]]
- 0059c934 ["CALLIND", null, ["register:0:8"]]
+ 0059eb64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059eb64 ["INT_ADD", "register:40f0:8", ["const:59eb64:8", "const:4:8"]]
+ 0059eb64 ["CALLIND", null, ["register:0:8"]]
- 0059c934 bytes 00013fd6
+ 0059eb64 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56c48eb61640fc845c9945b025727c45"></a>

### [`0059cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cc0c.md) → [`0059ee3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059ee3c.md) FUN_0059ee3c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b5254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5254.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`005b7480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7480.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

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
      "definition_site": "0059ee64",
      "incomplete_value": false,
      "site": "0059ee68",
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
            "const:708:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059cc34",
      "incomplete_value": false,
      "site": "0059cc38",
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
            "const:de8:8"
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
      "0059ee68",
      "DATA",
      [
        "storage",
        "00c6ede8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059ee68",
      "DATA",
      [
        "storage",
        "00c72708",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059cc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cc0c.md#insn-0059cc2c) · [`0059cc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cc0c.md#insn-0059cc30) · [`0059cc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cc0c.md#insn-0059cc34)
- 新版 [`0059ee5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059ee3c.md#insn-0059ee5c) · [`0059ee60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059ee3c.md#insn-0059ee60) · [`0059ee64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059ee3c.md#insn-0059ee64)

~~~diff
- 0059cc2c ["INT_ADD", "register:40f0:8", ["const:59cc2c:8", "const:4:8"]]
- 0059cc2c ["CALL", null, ["callee:0059dea8:8"]]
+ 0059ee5c ["INT_ADD", "register:40f0:8", ["const:59ee5c:8", "const:4:8"]]
+ 0059ee5c ["CALL", null, ["callee:0059dea8:8"]]
- 0059cc2c bytes 13fcff97
+ 0059ee5c bytes 13fcff97
- 0059cc30 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059ee60 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059cc30 bytes 883600d0
+ 0059ee60 bytes a8360090
- 0059cc34 ["COPY", "tmp:0:8", ["const:de8:8"]]
- 0059cc34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059cc34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059cc34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059ee64 ["COPY", "tmp:0:8", ["const:708:8"]]
+ 0059ee64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059ee64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059ee64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059cc34 bytes 08a13791
+ 0059ee64 bytes 08211c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6323ce3fe3166ea61c959530aadc6e1c"></a>

### [`0059cca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cca8.md) → [`0059eed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eed8.md) FUN_0059eed8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`00459b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459b9c.md) [`00597480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597480.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0045bdcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bdcc.md) [`005996b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005996b0.md) [`0059e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e4e4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059ef94",
      "incomplete_value": true,
      "site": "0059ef9c",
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
      "definition_site": "0059cd64",
      "incomplete_value": true,
      "site": "0059cd6c",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0059ef88",
      "READ",
      [
        "storage",
        "00c9bf50",
        null,
        "pointer"
      ]
    ],
    [
      "0059ef9c",
      "DATA",
      [
        "storage",
        "00c6e938",
        null,
        "pointer"
      ]
    ],
    [
      "0059efc4",
      "READ",
      [
        "storage",
        "00c6e940",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059ef88",
      "READ",
      [
        "storage",
        "00c9fc70",
        null,
        "pointer"
      ]
    ],
    [
      "0059ef9c",
      "DATA",
      [
        "storage",
        "00c72258",
        null,
        "pointer"
      ]
    ],
    [
      "0059efc4",
      "READ",
      [
        "storage",
        "00c72260",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059ccd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cca8.md#insn-0059ccd8) · [`0059cd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cca8.md#insn-0059cd0c) · [`0059cd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cca8.md#insn-0059cd1c)
- 新版 [`0059ef08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eed8.md#insn-0059ef08) · [`0059ef3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eed8.md#insn-0059ef3c) · [`0059ef4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059eed8.md#insn-0059ef4c)

~~~diff
- 0059ccd8 ["INT_ADD", "register:40f0:8", ["const:59ccd8:8", "const:4:8"]]
- 0059ccd8 ["CALL", null, ["callee:0059e4e4:8"]]
+ 0059ef08 ["INT_ADD", "register:40f0:8", ["const:59ef08:8", "const:4:8"]]
+ 0059ef08 ["CALL", null, ["callee:0059e4e4:8"]]
- 0059ccd8 bytes 77fdff97
+ 0059ef08 bytes 77fdff97
- 0059cd0c ["INT_ADD", "register:40f0:8", ["const:59cd0c:8", "const:4:8"]]
- 0059cd0c ["CALL", null, ["callee:00453d3c:8"]]
+ 0059ef3c ["INT_ADD", "register:40f0:8", ["const:59ef3c:8", "const:4:8"]]
+ 0059ef3c ["CALL", null, ["callee:00453d3c:8"]]
- 0059cd0c bytes 80d3fa97
+ 0059ef3c bytes 80d3fa97
- 0059cd1c ["INT_ADD", "register:40f0:8", ["const:59cd1c:8", "const:4:8"]]
- 0059cd1c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059ef4c ["INT_ADD", "register:40f0:8", ["const:59ef4c:8", "const:4:8"]]
+ 0059ef4c ["CALL", null, ["callee:00c5cb00:8"]]
- 0059cd1c bytes 31f11a94
+ 0059ef4c bytes edf61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-409c34ce518a2fb113ebbb8e8c07b22d"></a>

### [`0059cea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cea0.md) → [`0059f0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f0d0.md) FUN_0059f0d0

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
      "definition_site": "0059f0ec",
      "incomplete_value": false,
      "site": "0059f0f4",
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
            "const:820:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059cebc",
      "incomplete_value": false,
      "site": "0059cec4",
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
            "const:f00:8"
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
      "definition_site": "0059f104",
      "incomplete_value": false,
      "site": "0059f104",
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
            "const:760:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059ced4",
      "incomplete_value": false,
      "site": "0059ced4",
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
            "const:e40:8"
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
      "0059f0f4",
      "DATA",
      [
        "storage",
        "00c6ef00",
        null,
        "undefined *"
      ]
    ],
    [
      "0059f104",
      "DATA",
      [
        "storage",
        "00c6ee40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0059f0f4",
      "DATA",
      [
        "storage",
        "00c72820",
        null,
        "undefined *"
      ]
    ],
    [
      "0059f104",
      "DATA",
      [
        "storage",
        "00c72760",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059ceb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cea0.md#insn-0059ceb4) · [`0059ceb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cea0.md#insn-0059ceb8) · [`0059cebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cea0.md#insn-0059cebc)
- 新版 [`0059f0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f0d0.md#insn-0059f0e4) · [`0059f0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f0d0.md#insn-0059f0e8) · [`0059f0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f0d0.md#insn-0059f0ec)

~~~diff
- 0059ceb4 ["INT_ADD", "register:40f0:8", ["const:59ceb4:8", "const:4:8"]]
- 0059ceb4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059f0e4 ["INT_ADD", "register:40f0:8", ["const:59f0e4:8", "const:4:8"]]
+ 0059f0e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059ceb4 bytes c3f01a94
+ 0059f0e4 bytes 7ff61a94
- 0059ceb8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f0e8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059ceb8 bytes 883600d0
+ 0059f0e8 bytes 883600f0
- 0059cebc ["COPY", "tmp:0:8", ["const:f00:8"]]
- 0059cebc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059cebc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059cebc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059f0ec ["COPY", "tmp:0:8", ["const:820:8"]]
+ 0059f0ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f0ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f0ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059cebc bytes 08013c91
+ 0059f0ec bytes 08812091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76515acfd909f9e131722f5c61f8be24"></a>

### [`0059cee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cee8.md) → [`0059f118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f118.md) FUN_0059f118

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0059f154",
      "incomplete_value": false,
      "site": "0059f158",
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
      "definition_site": "0059cf24",
      "incomplete_value": false,
      "site": "0059cf28",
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
      "0059f158",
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
      "0059f158",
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

- 旧版 [`0059cf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cee8.md#insn-0059cf04) · [`0059cf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cee8.md#insn-0059cf14) · [`0059cf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cee8.md#insn-0059cf18)
- 新版 [`0059f134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f118.md#insn-0059f134) · [`0059f144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f118.md#insn-0059f144) · [`0059f148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f118.md#insn-0059f148)

~~~diff
- 0059cf04 ["INT_ADD", "register:40f0:8", ["const:59cf04:8", "const:4:8"]]
- 0059cf04 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059f134 ["INT_ADD", "register:40f0:8", ["const:59f134:8", "const:4:8"]]
+ 0059f134 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059cf04 bytes b7f01a94
+ 0059f134 bytes 73f61a94
- 0059cf14 ["INT_ADD", "register:40f0:8", ["const:59cf14:8", "const:4:8"]]
- 0059cf14 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059f144 ["INT_ADD", "register:40f0:8", ["const:59f144:8", "const:4:8"]]
+ 0059f144 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059cf14 bytes b3f01a94
+ 0059f144 bytes 6ff61a94
- 0059cf18 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f148 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059cf18 bytes 883600d0
+ 0059f148 bytes 883600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad44da260a0a4431c8d4d5eeecde5184"></a>

### [`0059cf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cf5c.md) → [`0059f18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f18c.md) FUN_0059f18c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059f1c8",
      "incomplete_value": false,
      "site": "0059f1cc",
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
      "definition_site": "0059cf98",
      "incomplete_value": false,
      "site": "0059cf9c",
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
      "0059f1cc",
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
      "0059f1cc",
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

- 旧版 [`0059cf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cf5c.md#insn-0059cf78) · [`0059cf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cf5c.md#insn-0059cf88) · [`0059cf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cf5c.md#insn-0059cf8c)
- 新版 [`0059f1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f18c.md#insn-0059f1a8) · [`0059f1b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f18c.md#insn-0059f1b8) · [`0059f1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f18c.md#insn-0059f1bc)

~~~diff
- 0059cf78 ["INT_ADD", "register:40f0:8", ["const:59cf78:8", "const:4:8"]]
- 0059cf78 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059f1a8 ["INT_ADD", "register:40f0:8", ["const:59f1a8:8", "const:4:8"]]
+ 0059f1a8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059cf78 bytes 9af01a94
+ 0059f1a8 bytes 56f61a94
- 0059cf88 ["INT_ADD", "register:40f0:8", ["const:59cf88:8", "const:4:8"]]
- 0059cf88 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059f1b8 ["INT_ADD", "register:40f0:8", ["const:59f1b8:8", "const:4:8"]]
+ 0059f1b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059cf88 bytes 96f01a94
+ 0059f1b8 bytes 52f61a94
- 0059cf8c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f1bc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059cf8c bytes 883600d0
+ 0059f1bc bytes 883600f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36f11ba7d7cdbb6cb3f398482e0a66bf"></a>

### [`0059cfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cfcc.md) → [`0059f1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f1fc.md) FUN_0059f1fc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0059f224",
      "incomplete_value": false,
      "site": "0059f228",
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
      "definition_site": "0059cff4",
      "incomplete_value": false,
      "site": "0059cff8",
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
      "0059f228",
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
      "0059f228",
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

- 旧版 [`0059cfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cfcc.md#insn-0059cfe8) · [`0059cff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cfcc.md#insn-0059cff0) · [`0059cff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059cfcc.md#insn-0059cff4)
- 新版 [`0059f218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f1fc.md#insn-0059f218) · [`0059f220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f1fc.md#insn-0059f220) · [`0059f224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f1fc.md#insn-0059f224)

~~~diff
- 0059cfe8 ["INT_ADD", "register:40f0:8", ["const:59cfe8:8", "const:4:8"]]
- 0059cfe8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059f218 ["INT_ADD", "register:40f0:8", ["const:59f218:8", "const:4:8"]]
+ 0059f218 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059cfe8 bytes 7ef01a94
+ 0059f218 bytes 3af61a94
- 0059cff0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059f220 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059cff0 bytes 893600d0
+ 0059f220 bytes 893600f0
- 0059cff4 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059cff4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059cff4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059cff4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059f224 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059f224 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059f224 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059f224 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059cff4 bytes 29c13491
+ 0059f224 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1329bde1dc75ddcd2f1df8ea4ff2ef9"></a>

### [`0059d01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d01c.md) → [`0059f24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f24c.md) FUN_0059f24c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0059f274",
      "incomplete_value": false,
      "site": "0059f278",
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
      "definition_site": "0059d044",
      "incomplete_value": false,
      "site": "0059d048",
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
      "0059f278",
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
      "0059f278",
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

- 旧版 [`0059d038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d01c.md#insn-0059d038) · [`0059d040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d01c.md#insn-0059d040) · [`0059d044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d01c.md#insn-0059d044)
- 新版 [`0059f268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f24c.md#insn-0059f268) · [`0059f270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f24c.md#insn-0059f270) · [`0059f274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f24c.md#insn-0059f274)

~~~diff
- 0059d038 ["INT_ADD", "register:40f0:8", ["const:59d038:8", "const:4:8"]]
- 0059d038 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059f268 ["INT_ADD", "register:40f0:8", ["const:59f268:8", "const:4:8"]]
+ 0059f268 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059d038 bytes 6af01a94
+ 0059f268 bytes 26f61a94
- 0059d040 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059f270 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059d040 bytes 893600b0
+ 0059f270 bytes 893600f0
- 0059d044 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059d044 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059d044 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059d044 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059f274 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059f274 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059f274 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059f274 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059d044 bytes 29c13491
+ 0059f274 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54c4e445912bda2d90d245630035f35f"></a>

### [`0059d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d068.md) → [`0059f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f298.md) FUN_0059f298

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
      "definition_site": "0059f29c",
      "incomplete_value": false,
      "site": "0059f2a0",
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
            "const:7d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d06c",
      "incomplete_value": false,
      "site": "0059d070",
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
            "const:eb0:8"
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
      "0059f2a0",
      "DATA",
      [
        "storage",
        "00c6eeb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059f2a0",
      "DATA",
      [
        "storage",
        "00c727d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d068.md#insn-0059d068) · [`0059d06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d068.md#insn-0059d06c)
- 新版 [`0059f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f298.md#insn-0059f298) · [`0059f29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f298.md#insn-0059f29c)

~~~diff
- 0059d068 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f298 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d068 bytes 883600b0
+ 0059f298 bytes 883600f0
- 0059d06c ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 0059d06c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d06c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d06c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059f29c ["COPY", "tmp:0:8", ["const:7d0:8"]]
+ 0059f29c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f29c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f29c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d06c bytes 08c13a91
+ 0059f29c bytes 08411f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0de9a095ea646ed80c370246c6118d47"></a>

### [`0059d078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d078.md) → [`0059f2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2a8.md) FUN_0059f2a8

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
      "definition_site": "0059f2b8",
      "incomplete_value": false,
      "site": "0059f2c0",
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
            "const:7d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d088",
      "incomplete_value": false,
      "site": "0059d090",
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
            "const:eb0:8"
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
      "0059f2c0",
      "DATA",
      [
        "storage",
        "00c6eeb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059f2c0",
      "DATA",
      [
        "storage",
        "00c727d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d078.md#insn-0059d084) · [`0059d088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d078.md#insn-0059d088) · [`0059d094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d078.md#insn-0059d094)
- 新版 [`0059f2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2a8.md#insn-0059f2b4) · [`0059f2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2a8.md#insn-0059f2b8) · [`0059f2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2a8.md#insn-0059f2c4)

~~~diff
- 0059d084 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f2b4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d084 bytes 883600b0
+ 0059f2b4 bytes 883600f0
- 0059d088 ["COPY", "tmp:0:8", ["const:eb0:8"]]
- 0059d088 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d088 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d088 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059f2b8 ["COPY", "tmp:0:8", ["const:7d0:8"]]
+ 0059f2b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f2b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f2b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d088 bytes 08c13a91
+ 0059f2b8 bytes 08411f91
- 0059d094 ["INT_ADD", "register:40f0:8", ["const:59d094:8", "const:4:8"]]
- 0059d094 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0059f2c4 ["INT_ADD", "register:40f0:8", ["const:59f2c4:8", "const:4:8"]]
+ 0059f2c4 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059d094 bytes 4ff01a94
+ 0059f2c4 bytes 0bf61a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e4aeb7be29fd7d7818c1d1791603d1f"></a>

### [`0059d0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d0a8.md) → [`0059f2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2d8.md) FUN_0059f2d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0059f300",
      "incomplete_value": false,
      "site": "0059f304",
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
      "definition_site": "0059d0d0",
      "incomplete_value": false,
      "site": "0059d0d4",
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
      "0059f304",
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
      "0059f304",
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

- 旧版 [`0059d0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d0a8.md#insn-0059d0c4) · [`0059d0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d0a8.md#insn-0059d0cc) · [`0059d0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d0a8.md#insn-0059d0d0)
- 新版 [`0059f2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2d8.md#insn-0059f2f4) · [`0059f2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2d8.md#insn-0059f2fc) · [`0059f300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f2d8.md#insn-0059f300)

~~~diff
- 0059d0c4 ["INT_ADD", "register:40f0:8", ["const:59d0c4:8", "const:4:8"]]
- 0059d0c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059f2f4 ["INT_ADD", "register:40f0:8", ["const:59f2f4:8", "const:4:8"]]
+ 0059f2f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059d0c4 bytes 47f01a94
+ 0059f2f4 bytes 03f61a94
- 0059d0cc ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059f2fc ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059d0cc bytes 893600b0
+ 0059f2fc bytes 893600f0
- 0059d0d0 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059d0d0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059d0d0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059d0d0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059f300 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059f300 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059f300 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059f300 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059d0d0 bytes 29c13491
+ 0059f300 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-503892906856fa5ee590da45aa8d39c8"></a>

### [`0059d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d0fc.md) → [`0059f32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f32c.md) FUN_0059f32c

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
      "definition_site": "0059f330",
      "incomplete_value": false,
      "site": "0059f334",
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
            "const:820:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d100",
      "incomplete_value": false,
      "site": "0059d104",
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
      "0059f334",
      "DATA",
      [
        "storage",
        "00c6ef00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059f334",
      "DATA",
      [
        "storage",
        "00c72820",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d0fc.md#insn-0059d0fc) · [`0059d100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d0fc.md#insn-0059d100)
- 新版 [`0059f32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f32c.md#insn-0059f32c) · [`0059f330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f32c.md#insn-0059f330)

~~~diff
- 0059d0fc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f32c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d0fc bytes 883600b0
+ 0059f32c bytes 883600f0
- 0059d100 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 0059d100 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d100 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d100 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059f330 ["COPY", "tmp:0:8", ["const:820:8"]]
+ 0059f330 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f330 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f330 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d100 bytes 08013c91
+ 0059f330 bytes 08812091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-caad793c8b61a7aa663b9eb0ede053dc"></a>

### [`0059d10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d10c.md) → [`0059f33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f33c.md) FUN_0059f33c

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
      "definition_site": "0059f34c",
      "incomplete_value": false,
      "site": "0059f354",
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
            "const:820:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d11c",
      "incomplete_value": false,
      "site": "0059d124",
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
      "0059f354",
      "DATA",
      [
        "storage",
        "00c6ef00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059f354",
      "DATA",
      [
        "storage",
        "00c72820",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d10c.md#insn-0059d118) · [`0059d11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d10c.md#insn-0059d11c) · [`0059d128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d10c.md#insn-0059d128)
- 新版 [`0059f348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f33c.md#insn-0059f348) · [`0059f34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f33c.md#insn-0059f34c) · [`0059f358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f33c.md#insn-0059f358)

~~~diff
- 0059d118 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f348 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d118 bytes 883600b0
+ 0059f348 bytes 883600f0
- 0059d11c ["COPY", "tmp:0:8", ["const:f00:8"]]
- 0059d11c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d11c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d11c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059f34c ["COPY", "tmp:0:8", ["const:820:8"]]
+ 0059f34c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f34c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f34c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d11c bytes 08013c91
+ 0059f34c bytes 08812091
- 0059d128 ["INT_ADD", "register:40f0:8", ["const:59d128:8", "const:4:8"]]
- 0059d128 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0059f358 ["INT_ADD", "register:40f0:8", ["const:59f358:8", "const:4:8"]]
+ 0059f358 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059d128 bytes 2af01a94
+ 0059f358 bytes e6f51a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60321eb11f5ae566d98d553983f92f0f"></a>

### [`0059d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d144.md) → [`0059f374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f374.md) _INIT_38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "0059f3b0",
      "incomplete_value": true,
      "site": "0059f3cc",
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
      "definition_site": "0059d180",
      "incomplete_value": true,
      "site": "0059d19c",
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
      "definition_site": "0059f3d4",
      "incomplete_value": true,
      "site": "0059f3f0",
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
      "definition_site": "0059d1a4",
      "incomplete_value": true,
      "site": "0059d1c0",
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
      "definition_site": "0059f3f4",
      "incomplete_value": true,
      "site": "0059f410",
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
      "definition_site": "0059d1c4",
      "incomplete_value": true,
      "site": "0059d1e0",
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
      "0059f3b0",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0059f3d4",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0059f3f4",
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
      "0059f3b0",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0059f3d4",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0059f3f4",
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

- 旧版 [`0059d2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d144.md#insn-0059d2a4) · [`0059d378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d144.md#insn-0059d378) · [`0059d16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d144.md#insn-0059d16c)
- 新版 [`0059f4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f374.md#insn-0059f4d4) · [`0059f5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f374.md#insn-0059f5a8) · [`0059f39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f374.md#insn-0059f39c)

~~~diff
- 0059d2a4 ["INT_ADD", "register:40f0:8", ["const:59d2a4:8", "const:4:8"]]
- 0059d2a4 ["CALL", null, ["callee:0043dd98:8"]]
+ 0059f4d4 ["INT_ADD", "register:40f0:8", ["const:59f4d4:8", "const:4:8"]]
+ 0059f4d4 ["CALL", null, ["callee:0043dd98:8"]]
- 0059d2a4 bytes 317afa97
+ 0059f4d4 bytes 317afa97
- 0059d378 ["INT_ADD", "register:40f0:8", ["const:59d378:8", "const:4:8"]]
- 0059d378 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0059f5a8 ["INT_ADD", "register:40f0:8", ["const:59f5a8:8", "const:4:8"]]
+ 0059f5a8 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059d378 bytes 7aef1a94
+ 0059f5a8 bytes 36f51a94
- 0059d16c ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 0059f39c ["COPY", "register:4098:8", ["const:cab000:8"]]
- 0059d16c bytes 533800d0
+ 0059f39c bytes 73380090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e5b6e4acf5b00e6bdea73759c0135f1"></a>

### [`0059d4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d4d4.md) → [`0059f704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f704.md) FUN_0059f704

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0059f750",
      "incomplete_value": true,
      "site": "0059f750",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0059d520",
      "incomplete_value": true,
      "site": "0059d520",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059f800",
      "incomplete_value": false,
      "site": "0059f80c",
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
            "const:948:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d5d0",
      "incomplete_value": false,
      "site": "0059d5dc",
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
            "const:28:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059f824",
      "incomplete_value": false,
      "site": "0059f82c",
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
            "const:870:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d5f4",
      "incomplete_value": false,
      "site": "0059d5fc",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0059f734",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "0059f80c",
      "DATA",
      [
        "storage",
        "00c6f028",
        null,
        "undefined *"
      ]
    ],
    [
      "0059f82c",
      "DATA",
      [
        "storage",
        "00c6ef50",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0059f734",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "0059f80c",
      "DATA",
      [
        "storage",
        "00c72948",
        null,
        "undefined *"
      ]
    ],
    [
      "0059f82c",
      "DATA",
      [
        "storage",
        "00c72870",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d4d4.md#insn-0059d4f8) · [`0059d530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d4d4.md#insn-0059d530) · [`0059d54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d4d4.md#insn-0059d54c)
- 新版 [`0059f728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f704.md#insn-0059f728) · [`0059f760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f704.md#insn-0059f760) · [`0059f77c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f704.md#insn-0059f77c)

~~~diff
- 0059d4f8 ["COPY", "tmp:0:8", ["const:195:8"]]
- 0059d4f8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0059d4f8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0059d4f8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0059f728 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 0059f728 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0059f728 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0059f728 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0059d4f8 bytes 4a550691
+ 0059f728 bytes 4ad53d91
- 0059d530 ["INT_ADD", "register:40f0:8", ["const:59d530:8", "const:4:8"]]
- 0059d530 ["CALL", null, ["callee:0044362c:8"]]
+ 0059f760 ["INT_ADD", "register:40f0:8", ["const:59f760:8", "const:4:8"]]
+ 0059f760 ["CALL", null, ["callee:0044362c:8"]]
- 0059d530 bytes b38ffa97
+ 0059f760 bytes b38ffa97
- 0059d54c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059d54c ["INT_ADD", "register:40f0:8", ["const:59d54c:8", "const:4:8"]]
- 0059d54c ["CALLIND", null, ["register:0:8"]]
+ 0059f77c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059f77c ["INT_ADD", "register:40f0:8", ["const:59f77c:8", "const:4:8"]]
+ 0059f77c ["CALLIND", null, ["register:0:8"]]
- 0059d54c bytes 00013fd6
+ 0059f77c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cff50dcaec57475a986f456370581b9b"></a>

### [`0059d6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d6c4.md) → [`0059f8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f8f4.md) FUN_0059f8f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`005b5c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5c24.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0059f910",
      "incomplete_value": false,
      "site": "0059f914",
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
            "const:890:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d6e0",
      "incomplete_value": false,
      "site": "0059d6e4",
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
            "const:f70:8"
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
      "0059f914",
      "DATA",
      [
        "storage",
        "00c6ef70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059f914",
      "DATA",
      [
        "storage",
        "00c72890",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d6c4.md#insn-0059d6d8) · [`0059d6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d6c4.md#insn-0059d6dc) · [`0059d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d6c4.md#insn-0059d6e0)
- 新版 [`0059f908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f8f4.md#insn-0059f908) · [`0059f90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f8f4.md#insn-0059f90c) · [`0059f910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f8f4.md#insn-0059f910)

~~~diff
- 0059d6d8 ["INT_ADD", "register:40f0:8", ["const:59d6d8:8", "const:4:8"]]
- 0059d6d8 ["CALL", null, ["callee:0059dea8:8"]]
+ 0059f908 ["INT_ADD", "register:40f0:8", ["const:59f908:8", "const:4:8"]]
+ 0059f908 ["CALL", null, ["callee:0059dea8:8"]]
- 0059d6d8 bytes 68f9ff97
+ 0059f908 bytes 68f9ff97
- 0059d6dc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059f90c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d6dc bytes 883600b0
+ 0059f90c bytes 883600f0
- 0059d6e0 ["COPY", "tmp:0:8", ["const:f70:8"]]
- 0059d6e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d6e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d6e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059f910 ["COPY", "tmp:0:8", ["const:890:8"]]
+ 0059f910 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f910 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059f910 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d6e0 bytes 08c13d91
+ 0059f910 bytes 08412291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3573c657ccf41095bc3e34cd3d9e17f1"></a>

### [`0059d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d830.md) → [`0059fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fa60.md) FUN_0059fa60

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
      "definition_site": "0059fa7c",
      "incomplete_value": false,
      "site": "0059fa84",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d84c",
      "incomplete_value": false,
      "site": "0059d854",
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
            "const:78:8"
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
      "definition_site": "0059fa94",
      "incomplete_value": false,
      "site": "0059fa94",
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
            "const:8e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d864",
      "incomplete_value": false,
      "site": "0059d864",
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
            "const:fc8:8"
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
      "0059fa84",
      "DATA",
      [
        "storage",
        "00c6f078",
        null,
        "undefined *"
      ]
    ],
    [
      "0059fa94",
      "DATA",
      [
        "storage",
        "00c6efc8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0059fa84",
      "DATA",
      [
        "storage",
        "00c72998",
        null,
        "undefined *"
      ]
    ],
    [
      "0059fa94",
      "DATA",
      [
        "storage",
        "00c728e8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d830.md#insn-0059d844) · [`0059d848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d830.md#insn-0059d848) · [`0059d84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d830.md#insn-0059d84c)
- 新版 [`0059fa74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fa60.md#insn-0059fa74) · [`0059fa78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fa60.md#insn-0059fa78) · [`0059fa7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fa60.md#insn-0059fa7c)

~~~diff
- 0059d844 ["INT_ADD", "register:40f0:8", ["const:59d844:8", "const:4:8"]]
- 0059d844 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0059fa74 ["INT_ADD", "register:40f0:8", ["const:59fa74:8", "const:4:8"]]
+ 0059fa74 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059d844 bytes 5fee1a94
+ 0059fa74 bytes 1bf41a94
- 0059d848 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 0059fa78 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d848 bytes 883600d0
+ 0059fa78 bytes 883600f0
- 0059d84c ["COPY", "tmp:0:8", ["const:78:8"]]
- 0059d84c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d84c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d84c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059fa7c ["COPY", "tmp:0:8", ["const:998:8"]]
+ 0059fa7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fa7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fa7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d84c bytes 08e10191
+ 0059fa7c bytes 08612691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86b87eb6a75c14ec97283429c8800a9a"></a>

### [`0059d878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d878.md) → [`0059faa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059faa8.md) FUN_0059faa8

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
      "definition_site": "0059fad4",
      "incomplete_value": false,
      "site": "0059fad8",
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
      "definition_site": "0059d8a4",
      "incomplete_value": false,
      "site": "0059d8a8",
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
      "0059fad8",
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
      "0059fad8",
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

- 旧版 [`0059d894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d878.md#insn-0059d894) · [`0059d898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d878.md#insn-0059d898) · [`0059d89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d878.md#insn-0059d89c)
- 新版 [`0059fac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059faa8.md#insn-0059fac4) · [`0059fac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059faa8.md#insn-0059fac8) · [`0059facc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059faa8.md#insn-0059facc)

~~~diff
- 0059d894 ["INT_ADD", "register:40f0:8", ["const:59d894:8", "const:4:8"]]
- 0059d894 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059fac4 ["INT_ADD", "register:40f0:8", ["const:59fac4:8", "const:4:8"]]
+ 0059fac4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059d894 bytes 53ee1a94
+ 0059fac4 bytes 0ff41a94
- 0059d898 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059fac8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d898 bytes 883600b0
+ 0059fac8 bytes 883600f0
- 0059d89c ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0059d89c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d89c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d89c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059facc ["COPY", "tmp:0:8", ["const:660:8"]]
+ 0059facc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059facc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059facc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d89c bytes 08013591
+ 0059facc bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26cf6df27bba0f498676d485e2d0b191"></a>

### [`0059d8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d8dc.md) → [`0059fb0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb0c.md) FUN_0059fb0c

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
      "definition_site": "0059fb38",
      "incomplete_value": false,
      "site": "0059fb3c",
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
      "definition_site": "0059d908",
      "incomplete_value": false,
      "site": "0059d90c",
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
      "0059fb3c",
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
      "0059fb3c",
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

- 旧版 [`0059d8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d8dc.md#insn-0059d8f8) · [`0059d8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d8dc.md#insn-0059d8fc) · [`0059d900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d8dc.md#insn-0059d900)
- 新版 [`0059fb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb0c.md#insn-0059fb28) · [`0059fb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb0c.md#insn-0059fb2c) · [`0059fb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb0c.md#insn-0059fb30)

~~~diff
- 0059d8f8 ["INT_ADD", "register:40f0:8", ["const:59d8f8:8", "const:4:8"]]
- 0059d8f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059fb28 ["INT_ADD", "register:40f0:8", ["const:59fb28:8", "const:4:8"]]
+ 0059fb28 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059d8f8 bytes 3aee1a94
+ 0059fb28 bytes f6f31a94
- 0059d8fc ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0059fb2c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d8fc bytes 883600b0
+ 0059fb2c bytes 883600f0
- 0059d900 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0059d900 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d900 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d900 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059fb30 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 0059fb30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fb30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fb30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d900 bytes 08013591
+ 0059fb30 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b2b9a4a892fa18da6a46ea42baf2808"></a>

### [`0059d93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d93c.md) → [`0059fb6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb6c.md) FUN_0059fb6c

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
      "definition_site": "0059fb74",
      "incomplete_value": false,
      "site": "0059fb78",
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
      "definition_site": "0059d944",
      "incomplete_value": false,
      "site": "0059d948",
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
      "0059fb78",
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
      "0059fb78",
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

- 旧版 [`0059d940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d93c.md#insn-0059d940) · [`0059d944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d93c.md#insn-0059d944) · [`0059d968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d93c.md#insn-0059d968)
- 新版 [`0059fb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb6c.md#insn-0059fb70) · [`0059fb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb6c.md#insn-0059fb74) · [`0059fb98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fb6c.md#insn-0059fb98)

~~~diff
- 0059d940 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059fb70 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059d940 bytes 893600b0
+ 0059fb70 bytes 893600f0
- 0059d944 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059d944 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059d944 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059d944 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059fb74 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059fb74 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059fb74 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059fb74 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059d944 bytes 29c13491
+ 0059fb74 bytes 29411991
- 0059d968 ["INT_ADD", "register:40f0:8", ["const:59d968:8", "const:4:8"]]
- 0059d968 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059fb98 ["INT_ADD", "register:40f0:8", ["const:59fb98:8", "const:4:8"]]
+ 0059fb98 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059d968 bytes 1eee1a94
+ 0059fb98 bytes daf31a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-966a0150c781fcd772acda2d7cd51c41"></a>

### [`0059d97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d97c.md) → [`0059fbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbac.md) FUN_0059fbac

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
      "definition_site": "0059fbb0",
      "incomplete_value": false,
      "site": "0059fbb4",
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
            "const:948:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d980",
      "incomplete_value": false,
      "site": "0059d984",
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
            "const:28:8"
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
      "0059fbb4",
      "DATA",
      [
        "storage",
        "00c6f028",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059fbb4",
      "DATA",
      [
        "storage",
        "00c72948",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d97c.md#insn-0059d97c) · [`0059d980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d97c.md#insn-0059d980)
- 新版 [`0059fbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbac.md#insn-0059fbac) · [`0059fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbac.md#insn-0059fbb0)

~~~diff
- 0059d97c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 0059fbac ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d97c bytes 883600d0
+ 0059fbac bytes 883600f0
- 0059d980 ["COPY", "tmp:0:8", ["const:28:8"]]
- 0059d980 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d980 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d980 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059fbb0 ["COPY", "tmp:0:8", ["const:948:8"]]
+ 0059fbb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fbb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fbb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d980 bytes 08a10091
+ 0059fbb0 bytes 08212591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-431dd25539f23f539cf50e67350ae489"></a>

### [`0059d98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d98c.md) → [`0059fbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbbc.md) FUN_0059fbbc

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
      "definition_site": "0059fbcc",
      "incomplete_value": false,
      "site": "0059fbd4",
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
            "const:948:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d99c",
      "incomplete_value": false,
      "site": "0059d9a4",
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
            "const:28:8"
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
      "0059fbd4",
      "DATA",
      [
        "storage",
        "00c6f028",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059fbd4",
      "DATA",
      [
        "storage",
        "00c72948",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d98c.md#insn-0059d998) · [`0059d99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d98c.md#insn-0059d99c) · [`0059d9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d98c.md#insn-0059d9a8)
- 新版 [`0059fbc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbbc.md#insn-0059fbc8) · [`0059fbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbbc.md#insn-0059fbcc) · [`0059fbd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbbc.md#insn-0059fbd8)

~~~diff
- 0059d998 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 0059fbc8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d998 bytes 883600d0
+ 0059fbc8 bytes 883600f0
- 0059d99c ["COPY", "tmp:0:8", ["const:28:8"]]
- 0059d99c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d99c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d99c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059fbcc ["COPY", "tmp:0:8", ["const:948:8"]]
+ 0059fbcc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fbcc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fbcc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d99c bytes 08a10091
+ 0059fbcc bytes 08212591
- 0059d9a8 ["INT_ADD", "register:40f0:8", ["const:59d9a8:8", "const:4:8"]]
- 0059d9a8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0059fbd8 ["INT_ADD", "register:40f0:8", ["const:59fbd8:8", "const:4:8"]]
+ 0059fbd8 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059d9a8 bytes 0aee1a94
+ 0059fbd8 bytes c6f31a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48bac0d59fe0218af0d310405840f5a7"></a>

### [`0059d9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9bc.md) → [`0059fbec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbec.md) FUN_0059fbec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0059fbf4",
      "incomplete_value": false,
      "site": "0059fbf8",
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
      "definition_site": "0059d9c4",
      "incomplete_value": false,
      "site": "0059d9c8",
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
      "0059fbf8",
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
      "0059fbf8",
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

- 旧版 [`0059d9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9bc.md#insn-0059d9c0) · [`0059d9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9bc.md#insn-0059d9c4)
- 新版 [`0059fbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbec.md#insn-0059fbf0) · [`0059fbf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fbec.md#insn-0059fbf4)

~~~diff
- 0059d9c0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0059fbf0 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059d9c0 bytes 893600b0
+ 0059fbf0 bytes 893600f0
- 0059d9c4 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059d9c4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059d9c4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059d9c4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0059fbf4 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 0059fbf4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0059fbf4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0059fbf4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059d9c4 bytes 29c13491
+ 0059fbf4 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90e192d82d12def936c2d094b0ab3edc"></a>

### [`0059d9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9e0.md) → [`0059fc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc10.md) FUN_0059fc10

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
      "definition_site": "0059fc14",
      "incomplete_value": false,
      "site": "0059fc18",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059d9e4",
      "incomplete_value": false,
      "site": "0059d9e8",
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
            "const:78:8"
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
      "0059fc18",
      "DATA",
      [
        "storage",
        "00c6f078",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059fc18",
      "DATA",
      [
        "storage",
        "00c72998",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9e0.md#insn-0059d9e0) · [`0059d9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9e0.md#insn-0059d9e4)
- 新版 [`0059fc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc10.md#insn-0059fc10) · [`0059fc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc10.md#insn-0059fc14)

~~~diff
- 0059d9e0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 0059fc10 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d9e0 bytes 883600d0
+ 0059fc10 bytes 883600f0
- 0059d9e4 ["COPY", "tmp:0:8", ["const:78:8"]]
- 0059d9e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059d9e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059d9e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059fc14 ["COPY", "tmp:0:8", ["const:998:8"]]
+ 0059fc14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fc14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fc14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059d9e4 bytes 08e10191
+ 0059fc14 bytes 08612691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c03a4d98867daedb6dd449a7ec7891cd"></a>

### [`0059d9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9f0.md) → [`0059fc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc20.md) FUN_0059fc20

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
      "definition_site": "0059fc30",
      "incomplete_value": false,
      "site": "0059fc38",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059da00",
      "incomplete_value": false,
      "site": "0059da08",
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
            "const:78:8"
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
      "0059fc38",
      "DATA",
      [
        "storage",
        "00c6f078",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0059fc38",
      "DATA",
      [
        "storage",
        "00c72998",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059d9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9f0.md#insn-0059d9fc) · [`0059da00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9f0.md#insn-0059da00) · [`0059da0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d9f0.md#insn-0059da0c)
- 新版 [`0059fc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc20.md#insn-0059fc2c) · [`0059fc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc20.md#insn-0059fc30) · [`0059fc3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc20.md#insn-0059fc3c)

~~~diff
- 0059d9fc ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 0059fc2c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059d9fc bytes 883600d0
+ 0059fc2c bytes 883600f0
- 0059da00 ["COPY", "tmp:0:8", ["const:78:8"]]
- 0059da00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059da00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059da00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0059fc30 ["COPY", "tmp:0:8", ["const:998:8"]]
+ 0059fc30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fc30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0059fc30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059da00 bytes 08e10191
+ 0059fc30 bytes 08612691
- 0059da0c ["INT_ADD", "register:40f0:8", ["const:59da0c:8", "const:4:8"]]
- 0059da0c ["CALL", null, ["callee:00c5caf0:8"]]
+ 0059fc3c ["INT_ADD", "register:40f0:8", ["const:59fc3c:8", "const:4:8"]]
+ 0059fc3c ["CALL", null, ["callee:00c5caf0:8"]]
- 0059da0c bytes f1ed1a94
+ 0059fc3c bytes adf31a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-803bb0eb03e1053984b6427a69ce0b85"></a>

### [`0059da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059da28.md) → [`0059fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc58.md) _INIT_39

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "0059fc94",
      "incomplete_value": true,
      "site": "0059fcb0",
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
      "definition_site": "0059da64",
      "incomplete_value": true,
      "site": "0059da80",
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
      "definition_site": "0059fcb8",
      "incomplete_value": true,
      "site": "0059fcd4",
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
      "definition_site": "0059da88",
      "incomplete_value": true,
      "site": "0059daa4",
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
      "definition_site": "0059fcd8",
      "incomplete_value": true,
      "site": "0059fcf4",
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
      "definition_site": "0059daa8",
      "incomplete_value": true,
      "site": "0059dac4",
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
      "0059fc94",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "0059fcb8",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "0059fcd8",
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
      "0059fc94",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "0059fcb8",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "0059fcd8",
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

- 旧版 [`0059db88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059da28.md#insn-0059db88) · [`0059dc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059da28.md#insn-0059dc5c) · [`0059da50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059da28.md#insn-0059da50)
- 新版 [`0059fdb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc58.md#insn-0059fdb8) · [`0059fe8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc58.md#insn-0059fe8c) · [`0059fc80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059fc58.md#insn-0059fc80)

~~~diff
- 0059db88 ["INT_ADD", "register:40f0:8", ["const:59db88:8", "const:4:8"]]
- 0059db88 ["CALL", null, ["callee:0043dd98:8"]]
+ 0059fdb8 ["INT_ADD", "register:40f0:8", ["const:59fdb8:8", "const:4:8"]]
+ 0059fdb8 ["CALL", null, ["callee:0043dd98:8"]]
- 0059db88 bytes f877fa97
+ 0059fdb8 bytes f877fa97
- 0059dc5c ["INT_ADD", "register:40f0:8", ["const:59dc5c:8", "const:4:8"]]
- 0059dc5c ["CALL", null, ["callee:00c5ca80:8"]]
+ 0059fe8c ["INT_ADD", "register:40f0:8", ["const:59fe8c:8", "const:4:8"]]
+ 0059fe8c ["CALL", null, ["callee:00c5ca80:8"]]
- 0059dc5c bytes 41ed1a94
+ 0059fe8c bytes fdf21a94
- 0059da50 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 0059fc80 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 0059da50 bytes 533800d0
+ 0059fc80 bytes 73380090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc665ecf414745717414c43c7189a6ef"></a>

### [`0059dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059dde0.md) → [`005a0010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0010.md) FUN_005a0010

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059e4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e4c0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`005a06f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a06f0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.88% / 新版 98.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0068",
      "incomplete_value": true,
      "site": "005a0068",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0059de38",
      "incomplete_value": true,
      "site": "0059de38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a004c",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a004c",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059de0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059dde0.md#insn-0059de0c) · [`0059de48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059dde0.md#insn-0059de48) · [`0059de64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059dde0.md#insn-0059de64)
- 新版 [`005a003c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0010.md#insn-005a003c) · [`005a0078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0010.md#insn-005a0078) · [`005a0094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0010.md#insn-005a0094)

~~~diff
- 0059de0c ["COPY", "tmp:0:8", ["const:195:8"]]
- 0059de0c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0059de0c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0059de0c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a003c ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a003c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a003c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a003c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0059de0c bytes 4a550691
+ 005a003c bytes 4ad53d91
- 0059de48 ["INT_ADD", "register:40f0:8", ["const:59de48:8", "const:4:8"]]
- 0059de48 ["CALL", null, ["callee:0044362c:8"]]
+ 005a0078 ["INT_ADD", "register:40f0:8", ["const:5a0078:8", "const:4:8"]]
+ 005a0078 ["CALL", null, ["callee:0044362c:8"]]
- 0059de48 bytes 6d8dfa97
+ 005a0078 bytes 6d8dfa97
- 0059de64 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059de64 ["INT_ADD", "register:40f0:8", ["const:59de64:8", "const:4:8"]]
- 0059de64 ["CALLIND", null, ["register:0:8"]]
+ 005a0094 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a0094 ["INT_ADD", "register:40f0:8", ["const:5a0094:8", "const:4:8"]]
+ 005a0094 ["CALLIND", null, ["register:0:8"]]
- 0059de64 bytes 00013fd6
+ 005a0094 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8925ebaf70779693eca04bbe411c7517"></a>

### [`0059e300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e300.md) → [`005a0530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0530.md) FUN_005a0530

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
      "definition_site": "005a054c",
      "incomplete_value": false,
      "site": "005a0554",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e31c",
      "incomplete_value": false,
      "site": "0059e324",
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
            "const:1f0:8"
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
      "definition_site": "005a0564",
      "incomplete_value": false,
      "site": "005a0564",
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
            "const:a08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e334",
      "incomplete_value": false,
      "site": "0059e334",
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
            "const:e8:8"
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
      "005a0554",
      "DATA",
      [
        "storage",
        "00c6f1f0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a0564",
      "DATA",
      [
        "storage",
        "00c6f0e8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a0554",
      "DATA",
      [
        "storage",
        "00c72b10",
        null,
        "undefined *"
      ]
    ],
    [
      "005a0564",
      "DATA",
      [
        "storage",
        "00c72a08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059e314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e300.md#insn-0059e314) · [`0059e318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e300.md#insn-0059e318) · [`0059e31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e300.md#insn-0059e31c)
- 新版 [`005a0544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0530.md#insn-005a0544) · [`005a0548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0530.md#insn-005a0548) · [`005a054c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0530.md#insn-005a054c)

~~~diff
- 0059e314 ["INT_ADD", "register:40f0:8", ["const:59e314:8", "const:4:8"]]
- 0059e314 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a0544 ["INT_ADD", "register:40f0:8", ["const:5a0544:8", "const:4:8"]]
+ 005a0544 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059e314 bytes abeb1a94
+ 005a0544 bytes 67f11a94
- 0059e318 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a0548 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059e318 bytes 883600b0
+ 005a0548 bytes 883600d0
- 0059e31c ["COPY", "tmp:0:8", ["const:1f0:8"]]
- 0059e31c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059e31c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059e31c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a054c ["COPY", "tmp:0:8", ["const:b10:8"]]
+ 005a054c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a054c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a054c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059e31c bytes 08c10791
+ 005a054c bytes 08412c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7523973c642b65c734a229e5331fb70b"></a>

### [`0059e348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e348.md) → [`005a0578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0578.md) FUN_005a0578

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0594",
      "incomplete_value": true,
      "site": "005a0598",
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
      "definition_site": "0059e364",
      "incomplete_value": true,
      "site": "0059e368",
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
      "005a058c",
      "READ",
      [
        "storage",
        "00c9c650",
        null,
        "pointer"
      ]
    ],
    [
      "005a0598",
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
      "005a058c",
      "READ",
      [
        "storage",
        "00ca0370",
        null,
        "pointer"
      ]
    ],
    [
      "005a0598",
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

- 旧版 [`0059e354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e348.md#insn-0059e354) · [`0059e35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e348.md#insn-0059e35c) · [`0059e374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e348.md#insn-0059e374)
- 新版 [`005a0584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0578.md#insn-005a0584) · [`005a058c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0578.md#insn-005a058c) · [`005a05a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0578.md#insn-005a05a4)

~~~diff
- 0059e354 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005a0584 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0059e354 bytes e83700d0
+ 005a0584 bytes 08380090
- 0059e35c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:650:8"]]
- 0059e35c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005a058c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:370:8"]]
+ 005a058c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0059e35c bytes 082943f9
+ 005a058c bytes 08b941f9
- 0059e374 ["INT_ADD", "register:40f0:8", ["const:59e374:8", "const:4:8"]]
- 0059e374 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a05a4 ["INT_ADD", "register:40f0:8", ["const:5a05a4:8", "const:4:8"]]
+ 005a05a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059e374 bytes 9beb1a94
+ 005a05a4 bytes 57f11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcada22087d2922a7df3e73f0158e738"></a>

### [`0059e398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e398.md) → [`005a05c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a05c8.md) FUN_005a05c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0630",
      "incomplete_value": false,
      "site": "005a0634",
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
      "definition_site": "0059e400",
      "incomplete_value": false,
      "site": "0059e404",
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
      "005a0634",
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
      "005a0634",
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

- 旧版 [`0059e3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e398.md#insn-0059e3e4) · [`0059e3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e398.md#insn-0059e3f4) · [`0059e3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e398.md#insn-0059e3fc)
- 新版 [`005a0614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a05c8.md#insn-005a0614) · [`005a0624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a05c8.md#insn-005a0624) · [`005a062c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a05c8.md#insn-005a062c)

~~~diff
- 0059e3e4 ["INT_ADD", "register:40f0:8", ["const:59e3e4:8", "const:4:8"]]
- 0059e3e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a0614 ["INT_ADD", "register:40f0:8", ["const:5a0614:8", "const:4:8"]]
+ 005a0614 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059e3e4 bytes 7feb1a94
+ 005a0614 bytes 3bf11a94
- 0059e3f4 ["INT_ADD", "register:40f0:8", ["const:59e3f4:8", "const:4:8"]]
- 0059e3f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a0624 ["INT_ADD", "register:40f0:8", ["const:5a0624:8", "const:4:8"]]
+ 005a0624 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059e3f4 bytes 7beb1a94
+ 005a0624 bytes 37f11a94
- 0059e3fc ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a062c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059e3fc bytes 89360090
+ 005a062c bytes 893600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04835807610f1d33f9a01ef320025904"></a>

### [`0059e430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e430.md) → [`005a0660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0660.md) FUN_005a0660

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a06c8",
      "incomplete_value": false,
      "site": "005a06cc",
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
      "definition_site": "0059e498",
      "incomplete_value": false,
      "site": "0059e49c",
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
      "005a06cc",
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
      "005a06cc",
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

- 旧版 [`0059e47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e430.md#insn-0059e47c) · [`0059e48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e430.md#insn-0059e48c) · [`0059e494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e430.md#insn-0059e494)
- 新版 [`005a06ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0660.md#insn-005a06ac) · [`005a06bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0660.md#insn-005a06bc) · [`005a06c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0660.md#insn-005a06c4)

~~~diff
- 0059e47c ["INT_ADD", "register:40f0:8", ["const:59e47c:8", "const:4:8"]]
- 0059e47c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a06ac ["INT_ADD", "register:40f0:8", ["const:5a06ac:8", "const:4:8"]]
+ 005a06ac ["CALL", null, ["callee:00c5cb00:8"]]
- 0059e47c bytes 59eb1a94
+ 005a06ac bytes 15f11a94
- 0059e48c ["INT_ADD", "register:40f0:8", ["const:59e48c:8", "const:4:8"]]
- 0059e48c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a06bc ["INT_ADD", "register:40f0:8", ["const:5a06bc:8", "const:4:8"]]
+ 005a06bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0059e48c bytes 55eb1a94
+ 005a06bc bytes 11f11a94
- 0059e494 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a06c4 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059e494 bytes 89360090
+ 005a06c4 bytes 893600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9886c1244ec5d5052a98caac3088eb7e"></a>

### [`0059e4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e4c0.md) → [`005a06f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a06f0.md) FUN_005a06f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0059dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059dde0.md) · 呼出先 4件 [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005a0010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0010.md) · 呼出先 4件 [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.73% / 新版 92.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a075c",
      "incomplete_value": false,
      "site": "005a0760",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e52c",
      "incomplete_value": false,
      "site": "0059e530",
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
            "const:1a0:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0784",
      "incomplete_value": false,
      "site": "005a078c",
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
            "const:9e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e554",
      "incomplete_value": false,
      "site": "0059e55c",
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
            "const:c8:8"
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
      "005a0760",
      "DATA",
      [
        "storage",
        "00c6f1a0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a078c",
      "DATA",
      [
        "storage",
        "00c6f0c8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a0760",
      "DATA",
      [
        "storage",
        "00c72ac0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a078c",
      "DATA",
      [
        "storage",
        "00c729e8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059e4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e4c0.md#insn-0059e4f8) · [`0059e528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e4c0.md#insn-0059e528) · [`0059e52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e4c0.md#insn-0059e52c)
- 新版 [`005a0728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a06f0.md#insn-005a0728) · [`005a0758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a06f0.md#insn-005a0758) · [`005a075c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a06f0.md#insn-005a075c)

~~~diff
- 0059e4f8 ["INT_ADD", "register:40f0:8", ["const:59e4f8:8", "const:4:8"]]
- 0059e4f8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a0728 ["INT_ADD", "register:40f0:8", ["const:5a0728:8", "const:4:8"]]
+ 005a0728 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059e4f8 bytes 32eb1a94
+ 005a0728 bytes eef01a94
- 0059e528 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a0758 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059e528 bytes 883600b0
+ 005a0758 bytes 883600d0
- 0059e52c ["COPY", "tmp:0:8", ["const:1a0:8"]]
- 0059e52c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059e52c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059e52c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a075c ["COPY", "tmp:0:8", ["const:ac0:8"]]
+ 005a075c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a075c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a075c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059e52c bytes 08810691
+ 005a075c bytes 08012b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0fc5da5cc41a007b83f0063fab17263"></a>

### [`0059e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e5d8.md) → [`005a0808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0808.md) FUN_005a0808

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
      "definition_site": "005a080c",
      "incomplete_value": false,
      "site": "005a0810",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e5dc",
      "incomplete_value": false,
      "site": "0059e5e0",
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
      "005a0810",
      "DATA",
      [
        "storage",
        "00c6f1a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a0810",
      "DATA",
      [
        "storage",
        "00c72ac0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e5d8.md#insn-0059e5d8) · [`0059e5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e5d8.md#insn-0059e5dc)
- 新版 [`005a0808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0808.md#insn-005a0808) · [`005a080c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0808.md#insn-005a080c)

~~~diff
- 0059e5d8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a0808 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059e5d8 bytes 883600b0
+ 005a0808 bytes 883600d0
- 0059e5dc ["COPY", "tmp:0:8", ["const:1a0:8"]]
- 0059e5dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059e5dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059e5dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a080c ["COPY", "tmp:0:8", ["const:ac0:8"]]
+ 005a080c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a080c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a080c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059e5dc bytes 08810691
+ 005a080c bytes 08012b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-768b65f37bdbd510b2d012f8258e2e76"></a>

### [`0059e5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e5e8.md) → [`005a0818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0818.md) FUN_005a0818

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
      "definition_site": "005a0828",
      "incomplete_value": false,
      "site": "005a0830",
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
            "const:ac0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e5f8",
      "incomplete_value": false,
      "site": "0059e600",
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
      "005a0830",
      "DATA",
      [
        "storage",
        "00c6f1a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a0830",
      "DATA",
      [
        "storage",
        "00c72ac0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059e5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e5e8.md#insn-0059e5f4) · [`0059e5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e5e8.md#insn-0059e5f8) · [`0059e604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e5e8.md#insn-0059e604)
- 新版 [`005a0824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0818.md#insn-005a0824) · [`005a0828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0818.md#insn-005a0828) · [`005a0834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0818.md#insn-005a0834)

~~~diff
- 0059e5f4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a0824 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059e5f4 bytes 883600b0
+ 005a0824 bytes 883600d0
- 0059e5f8 ["COPY", "tmp:0:8", ["const:1a0:8"]]
- 0059e5f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059e5f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059e5f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a0828 ["COPY", "tmp:0:8", ["const:ac0:8"]]
+ 005a0828 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a0828 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a0828 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059e5f8 bytes 08810691
+ 005a0828 bytes 08012b91
- 0059e604 ["INT_ADD", "register:40f0:8", ["const:59e604:8", "const:4:8"]]
- 0059e604 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a0834 ["INT_ADD", "register:40f0:8", ["const:5a0834:8", "const:4:8"]]
+ 005a0834 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059e604 bytes f3ea1a94
+ 005a0834 bytes aff01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0e40b402948e28274551dbab3042b15"></a>

### [`0059e618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e618.md) → [`005a0848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0848.md) FUN_005a0848

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a08b0",
      "incomplete_value": false,
      "site": "005a08b4",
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
      "definition_site": "0059e680",
      "incomplete_value": false,
      "site": "0059e684",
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
      "005a08b4",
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
      "005a08b4",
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

- 旧版 [`0059e664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e618.md#insn-0059e664) · [`0059e674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e618.md#insn-0059e674) · [`0059e67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e618.md#insn-0059e67c)
- 新版 [`005a0894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0848.md#insn-005a0894) · [`005a08a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0848.md#insn-005a08a4) · [`005a08ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0848.md#insn-005a08ac)

~~~diff
- 0059e664 ["INT_ADD", "register:40f0:8", ["const:59e664:8", "const:4:8"]]
- 0059e664 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a0894 ["INT_ADD", "register:40f0:8", ["const:5a0894:8", "const:4:8"]]
+ 005a0894 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059e664 bytes dfea1a94
+ 005a0894 bytes 9bf01a94
- 0059e674 ["INT_ADD", "register:40f0:8", ["const:59e674:8", "const:4:8"]]
- 0059e674 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a08a4 ["INT_ADD", "register:40f0:8", ["const:5a08a4:8", "const:4:8"]]
+ 005a08a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059e674 bytes dbea1a94
+ 005a08a4 bytes 97f01a94
- 0059e67c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a08ac ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059e67c bytes 89360090
+ 005a08ac bytes 893600d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-606ffeabf2137633c11893a687e6f5d2"></a>

### [`0059e6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6b4.md) → [`005a08e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a08e4.md) FUN_005a08e4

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
      "definition_site": "005a08e8",
      "incomplete_value": false,
      "site": "005a08ec",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e6b8",
      "incomplete_value": false,
      "site": "0059e6bc",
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
            "const:1f0:8"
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
      "005a08ec",
      "DATA",
      [
        "storage",
        "00c6f1f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a08ec",
      "DATA",
      [
        "storage",
        "00c72b10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059e6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6b4.md#insn-0059e6b4) · [`0059e6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6b4.md#insn-0059e6b8)
- 新版 [`005a08e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a08e4.md#insn-005a08e4) · [`005a08e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a08e4.md#insn-005a08e8)

~~~diff
- 0059e6b4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a08e4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059e6b4 bytes 883600b0
+ 005a08e4 bytes 883600d0
- 0059e6b8 ["COPY", "tmp:0:8", ["const:1f0:8"]]
- 0059e6b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059e6b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059e6b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a08e8 ["COPY", "tmp:0:8", ["const:b10:8"]]
+ 005a08e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a08e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a08e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059e6b8 bytes 08c10791
+ 005a08e8 bytes 08412c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0150abfc9acbc51e687ab4671818f169"></a>

### [`0059e6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6c4.md) → [`005a08f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a08f4.md) FUN_005a08f4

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
      "definition_site": "005a0904",
      "incomplete_value": false,
      "site": "005a090c",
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
            "const:b10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059e6d4",
      "incomplete_value": false,
      "site": "0059e6dc",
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
            "const:1f0:8"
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
      "005a090c",
      "DATA",
      [
        "storage",
        "00c6f1f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a090c",
      "DATA",
      [
        "storage",
        "00c72b10",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059e6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6c4.md#insn-0059e6d0) · [`0059e6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6c4.md#insn-0059e6d4) · [`0059e6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6c4.md#insn-0059e6e0)
- 新版 [`005a0900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a08f4.md#insn-005a0900) · [`005a0904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a08f4.md#insn-005a0904) · [`005a0910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a08f4.md#insn-005a0910)

~~~diff
- 0059e6d0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a0900 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059e6d0 bytes 883600b0
+ 005a0900 bytes 883600d0
- 0059e6d4 ["COPY", "tmp:0:8", ["const:1f0:8"]]
- 0059e6d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059e6d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059e6d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a0904 ["COPY", "tmp:0:8", ["const:b10:8"]]
+ 005a0904 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a0904 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a0904 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059e6d4 bytes 08c10791
+ 005a0904 bytes 08412c91
- 0059e6e0 ["INT_ADD", "register:40f0:8", ["const:59e6e0:8", "const:4:8"]]
- 0059e6e0 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a0910 ["INT_ADD", "register:40f0:8", ["const:5a0910:8", "const:4:8"]]
+ 005a0910 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059e6e0 bytes bcea1a94
+ 005a0910 bytes 78f01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f1d7492f97df2636bdcf8a85bd929b0"></a>

### [`0059e6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6fc.md) → [`005a092c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a092c.md) _INIT_40

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.31% / 新版 85.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0968",
      "incomplete_value": true,
      "site": "005a0984",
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
      "definition_site": "0059e738",
      "incomplete_value": true,
      "site": "0059e754",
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
      "definition_site": "005a098c",
      "incomplete_value": true,
      "site": "005a09a8",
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
      "definition_site": "0059e75c",
      "incomplete_value": true,
      "site": "0059e778",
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
      "definition_site": "005a09ac",
      "incomplete_value": true,
      "site": "005a09c8",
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
      "definition_site": "0059e77c",
      "incomplete_value": true,
      "site": "0059e798",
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
      "005a0968",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a098c",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a09ac",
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
      "005a0968",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a098c",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a09ac",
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

- 旧版 [`0059e930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6fc.md#insn-0059e930) · [`0059e724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6fc.md#insn-0059e724) · [`0059e728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059e6fc.md#insn-0059e728)
- 新版 [`005a0b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a092c.md#insn-005a0b60) · [`005a0954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a092c.md#insn-005a0954) · [`005a0958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a092c.md#insn-005a0958)

~~~diff
- 0059e930 ["INT_ADD", "register:40f0:8", ["const:59e930:8", "const:4:8"]]
- 0059e930 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a0b60 ["INT_ADD", "register:40f0:8", ["const:5a0b60:8", "const:4:8"]]
+ 005a0b60 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059e930 bytes 0cea1a94
+ 005a0b60 bytes c8ef1a94
- 0059e724 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a0954 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 0059e724 bytes 533800b0
+ 005a0954 bytes 533800f0
- 0059e728 ["COPY", "tmp:0:8", ["const:988:8"]]
- 0059e728 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0059e728 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0059e728 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a0958 ["COPY", "tmp:0:8", ["const:6c8:8"]]
+ 005a0958 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a0958 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a0958 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0059e728 bytes 73222691
+ 005a0958 bytes 73221b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfd5f4c0efb14280c0790ccaa98cf8d6"></a>

### [`0059ea8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ea8c.md) → [`005a0cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0cbc.md) FUN_005a0cbc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.69% / 新版 94.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0d10",
      "incomplete_value": true,
      "site": "005a0d10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0059eae0",
      "incomplete_value": true,
      "site": "0059eae0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0e44",
      "incomplete_value": true,
      "site": "005a0e44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0059ec14",
      "incomplete_value": true,
      "site": "0059ec14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a0f20",
      "incomplete_value": true,
      "site": "005a0f20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:822:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059ecf0",
      "incomplete_value": true,
      "site": "0059ecf0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b6b:8"
              ]
            ]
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
      "005a0cf4",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a0e30",
      "READ",
      [
        "storage",
        "0029ff20",
        null,
        "string"
      ]
    ],
    [
      "005a0f0c",
      "READ",
      [
        "storage",
        "002afb6b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005a0cf4",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a0e30",
      "READ",
      [
        "storage",
        "002a0ba0",
        null,
        "string"
      ]
    ],
    [
      "005a0f0c",
      "READ",
      [
        "storage",
        "002b0822",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059eab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ea8c.md#insn-0059eab8) · [`0059eaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ea8c.md#insn-0059eaf0) · [`0059eb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ea8c.md#insn-0059eb0c)
- 新版 [`005a0ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0cbc.md#insn-005a0ce8) · [`005a0d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0cbc.md#insn-005a0d20) · [`005a0d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a0/005a0cbc.md#insn-005a0d3c)

~~~diff
- 0059eab8 ["COPY", "tmp:0:8", ["const:195:8"]]
- 0059eab8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0059eab8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0059eab8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a0ce8 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a0ce8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a0ce8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a0ce8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0059eab8 bytes 4a550691
+ 005a0ce8 bytes 4ad53d91
- 0059eaf0 ["INT_ADD", "register:40f0:8", ["const:59eaf0:8", "const:4:8"]]
- 0059eaf0 ["CALL", null, ["callee:0044362c:8"]]
+ 005a0d20 ["INT_ADD", "register:40f0:8", ["const:5a0d20:8", "const:4:8"]]
+ 005a0d20 ["CALL", null, ["callee:0044362c:8"]]
- 0059eaf0 bytes 438afa97
+ 005a0d20 bytes 438afa97
- 0059eb0c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059eb0c ["INT_ADD", "register:40f0:8", ["const:59eb0c:8", "const:4:8"]]
- 0059eb0c ["CALLIND", null, ["register:0:8"]]
+ 005a0d3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a0d3c ["INT_ADD", "register:40f0:8", ["const:5a0d3c:8", "const:4:8"]]
+ 005a0d3c ["CALLIND", null, ["register:0:8"]]
- 0059eb0c bytes 00013fd6
+ 005a0d3c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cfe6b549bf1f9e412b15b8c1cc27c1c"></a>

### [`0059eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059eed0.md) → [`005a1100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1100.md) FUN_005a1100

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`005b664c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b664c.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a111c",
      "incomplete_value": false,
      "site": "005a1120",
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
            "const:b80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059eeec",
      "incomplete_value": false,
      "site": "0059eef0",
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
            "const:260:8"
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
      "005a1120",
      "DATA",
      [
        "storage",
        "00c6f260",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a1120",
      "DATA",
      [
        "storage",
        "00c72b80",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059eee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059eed0.md#insn-0059eee4) · [`0059eee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059eed0.md#insn-0059eee8) · [`0059eeec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059eed0.md#insn-0059eeec)
- 新版 [`005a1114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1100.md#insn-005a1114) · [`005a1118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1100.md#insn-005a1118) · [`005a111c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1100.md#insn-005a111c)

~~~diff
- 0059eee4 ["INT_ADD", "register:40f0:8", ["const:59eee4:8", "const:4:8"]]
- 0059eee4 ["CALL", null, ["callee:0059dea8:8"]]
+ 005a1114 ["INT_ADD", "register:40f0:8", ["const:5a1114:8", "const:4:8"]]
+ 005a1114 ["CALL", null, ["callee:0059dea8:8"]]
- 0059eee4 bytes 65f3ff97
+ 005a1114 bytes 65f3ff97
- 0059eee8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1118 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059eee8 bytes 883600b0
+ 005a1118 bytes 883600b0
- 0059eeec ["COPY", "tmp:0:8", ["const:260:8"]]
- 0059eeec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059eeec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059eeec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a111c ["COPY", "tmp:0:8", ["const:b80:8"]]
+ 005a111c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a111c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a111c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059eeec bytes 08810991
+ 005a111c bytes 08012e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f280d5406f01d7a62704baf5927c6f5d"></a>

### [`0059f03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f03c.md) → [`005a126c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a126c.md) FUN_005a126c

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
      "definition_site": "005a1288",
      "incomplete_value": false,
      "site": "005a1290",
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
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f058",
      "incomplete_value": false,
      "site": "0059f060",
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
            "const:368:8"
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
      "definition_site": "005a12a0",
      "incomplete_value": false,
      "site": "005a12a0",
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
            "const:bd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f070",
      "incomplete_value": false,
      "site": "0059f070",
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
            "const:2b8:8"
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
      "005a1290",
      "DATA",
      [
        "storage",
        "00c6f368",
        null,
        "undefined *"
      ]
    ],
    [
      "005a12a0",
      "DATA",
      [
        "storage",
        "00c6f2b8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a1290",
      "DATA",
      [
        "storage",
        "00c72c88",
        null,
        "undefined *"
      ]
    ],
    [
      "005a12a0",
      "DATA",
      [
        "storage",
        "00c72bd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f03c.md#insn-0059f050) · [`0059f054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f03c.md#insn-0059f054) · [`0059f058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f03c.md#insn-0059f058)
- 新版 [`005a1280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a126c.md#insn-005a1280) · [`005a1284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a126c.md#insn-005a1284) · [`005a1288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a126c.md#insn-005a1288)

~~~diff
- 0059f050 ["INT_ADD", "register:40f0:8", ["const:59f050:8", "const:4:8"]]
- 0059f050 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a1280 ["INT_ADD", "register:40f0:8", ["const:5a1280:8", "const:4:8"]]
+ 005a1280 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059f050 bytes 5ce81a94
+ 005a1280 bytes 18ee1a94
- 0059f054 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1284 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f054 bytes 88360090
+ 005a1284 bytes 883600b0
- 0059f058 ["COPY", "tmp:0:8", ["const:368:8"]]
- 0059f058 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f058 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f058 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1288 ["COPY", "tmp:0:8", ["const:c88:8"]]
+ 005a1288 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1288 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1288 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f058 bytes 08a10d91
+ 005a1288 bytes 08213291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8094931d9ac0a4f4c603fc4cec81138"></a>

### [`0059f084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f084.md) → [`005a12b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a12b4.md) FUN_005a12b4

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
      "definition_site": "005a12e0",
      "incomplete_value": false,
      "site": "005a12e4",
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
      "definition_site": "0059f0b0",
      "incomplete_value": false,
      "site": "0059f0b4",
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
      "005a12e4",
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
      "005a12e4",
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

- 旧版 [`0059f0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f084.md#insn-0059f0a0) · [`0059f0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f084.md#insn-0059f0a4) · [`0059f0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f084.md#insn-0059f0a8)
- 新版 [`005a12d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a12b4.md#insn-005a12d0) · [`005a12d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a12b4.md#insn-005a12d4) · [`005a12d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a12b4.md#insn-005a12d8)

~~~diff
- 0059f0a0 ["INT_ADD", "register:40f0:8", ["const:59f0a0:8", "const:4:8"]]
- 0059f0a0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a12d0 ["INT_ADD", "register:40f0:8", ["const:5a12d0:8", "const:4:8"]]
+ 005a12d0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059f0a0 bytes 50e81a94
+ 005a12d0 bytes 0cee1a94
- 0059f0a4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a12d4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f0a4 bytes 683600f0
+ 005a12d4 bytes 883600b0
- 0059f0a8 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0059f0a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f0a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f0a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a12d8 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a12d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a12d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a12d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f0a8 bytes 08013591
+ 005a12d8 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c4bd40a92d3d48732638cb543df84ff"></a>

### [`0059f0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f0e8.md) → [`005a1318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1318.md) FUN_005a1318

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
      "definition_site": "005a1344",
      "incomplete_value": false,
      "site": "005a1348",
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
      "definition_site": "0059f114",
      "incomplete_value": false,
      "site": "0059f118",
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
      "005a1348",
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
      "005a1348",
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

- 旧版 [`0059f104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f0e8.md#insn-0059f104) · [`0059f108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f0e8.md#insn-0059f108) · [`0059f10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f0e8.md#insn-0059f10c)
- 新版 [`005a1334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1318.md#insn-005a1334) · [`005a1338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1318.md#insn-005a1338) · [`005a133c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1318.md#insn-005a133c)

~~~diff
- 0059f104 ["INT_ADD", "register:40f0:8", ["const:59f104:8", "const:4:8"]]
- 0059f104 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a1334 ["INT_ADD", "register:40f0:8", ["const:5a1334:8", "const:4:8"]]
+ 005a1334 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059f104 bytes 37e81a94
+ 005a1334 bytes f3ed1a94
- 0059f108 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a1338 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f108 bytes 683600f0
+ 005a1338 bytes 883600b0
- 0059f10c ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0059f10c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f10c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f10c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a133c ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a133c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a133c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a133c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f10c bytes 08013591
+ 005a133c bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3490aa45a3bcdf9f3e638b1fca011db9"></a>

### [`0059f148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f148.md) → [`005a1378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1378.md) FUN_005a1378

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a13b0",
      "incomplete_value": false,
      "site": "005a13b4",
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
      "definition_site": "0059f180",
      "incomplete_value": false,
      "site": "0059f184",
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
      "005a13b4",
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
      "005a13b4",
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

- 旧版 [`0059f164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f148.md#insn-0059f164) · [`0059f174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f148.md#insn-0059f174) · [`0059f17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f148.md#insn-0059f17c)
- 新版 [`005a1394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1378.md#insn-005a1394) · [`005a13a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1378.md#insn-005a13a4) · [`005a13ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1378.md#insn-005a13ac)

~~~diff
- 0059f164 ["INT_ADD", "register:40f0:8", ["const:59f164:8", "const:4:8"]]
- 0059f164 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a1394 ["INT_ADD", "register:40f0:8", ["const:5a1394:8", "const:4:8"]]
+ 005a1394 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059f164 bytes 1fe81a94
+ 005a1394 bytes dbed1a94
- 0059f174 ["INT_ADD", "register:40f0:8", ["const:59f174:8", "const:4:8"]]
- 0059f174 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a13a4 ["INT_ADD", "register:40f0:8", ["const:5a13a4:8", "const:4:8"]]
+ 005a13a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059f174 bytes 1be81a94
+ 005a13a4 bytes d7ed1a94
- 0059f17c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a13ac ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059f17c bytes 693600f0
+ 005a13ac bytes 893600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-333bb56d4d346443deec8c7df84a70c7"></a>

### [`0059f204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f204.md) → [`005a1434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1434.md) FUN_005a1434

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
      "definition_site": "005a1438",
      "incomplete_value": false,
      "site": "005a143c",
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
            "const:c38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f208",
      "incomplete_value": false,
      "site": "0059f20c",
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
            "const:318:8"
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
      "005a143c",
      "DATA",
      [
        "storage",
        "00c6f318",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a143c",
      "DATA",
      [
        "storage",
        "00c72c38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f204.md#insn-0059f204) · [`0059f208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f204.md#insn-0059f208)
- 新版 [`005a1434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1434.md#insn-005a1434) · [`005a1438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1434.md#insn-005a1438)

~~~diff
- 0059f204 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1434 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f204 bytes 88360090
+ 005a1434 bytes 883600b0
- 0059f208 ["COPY", "tmp:0:8", ["const:318:8"]]
- 0059f208 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f208 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f208 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1438 ["COPY", "tmp:0:8", ["const:c38:8"]]
+ 005a1438 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1438 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1438 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f208 bytes 08610c91
+ 005a1438 bytes 08e13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ee6945dae6172281955825fb9d33503"></a>

### [`0059f214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f214.md) → [`005a1444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1444.md) FUN_005a1444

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
      "definition_site": "005a1454",
      "incomplete_value": false,
      "site": "005a145c",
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
            "const:c38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f224",
      "incomplete_value": false,
      "site": "0059f22c",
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
      "005a145c",
      "DATA",
      [
        "storage",
        "00c6f318",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a145c",
      "DATA",
      [
        "storage",
        "00c72c38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f214.md#insn-0059f220) · [`0059f224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f214.md#insn-0059f224) · [`0059f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f214.md#insn-0059f230)
- 新版 [`005a1450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1444.md#insn-005a1450) · [`005a1454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1444.md#insn-005a1454) · [`005a1460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1444.md#insn-005a1460)

~~~diff
- 0059f220 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1450 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f220 bytes 88360090
+ 005a1450 bytes 883600b0
- 0059f224 ["COPY", "tmp:0:8", ["const:318:8"]]
- 0059f224 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f224 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f224 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1454 ["COPY", "tmp:0:8", ["const:c38:8"]]
+ 005a1454 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1454 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1454 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f224 bytes 08610c91
+ 005a1454 bytes 08e13091
- 0059f230 ["INT_ADD", "register:40f0:8", ["const:59f230:8", "const:4:8"]]
- 0059f230 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a1460 ["INT_ADD", "register:40f0:8", ["const:5a1460:8", "const:4:8"]]
+ 005a1460 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059f230 bytes e8e71a94
+ 005a1460 bytes a4ed1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-794e225c5e4c74d518783913b456f78d"></a>

### [`0059f244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f244.md) → [`005a1474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1474.md) FUN_005a1474

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005a14ac",
      "incomplete_value": false,
      "site": "005a14b0",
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
      "definition_site": "0059f27c",
      "incomplete_value": false,
      "site": "0059f280",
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
      "005a14b0",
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
      "005a14b0",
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

- 旧版 [`0059f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f244.md#insn-0059f260) · [`0059f270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f244.md#insn-0059f270) · [`0059f278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f244.md#insn-0059f278)
- 新版 [`005a1490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1474.md#insn-005a1490) · [`005a14a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1474.md#insn-005a14a0) · [`005a14a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1474.md#insn-005a14a8)

~~~diff
- 0059f260 ["INT_ADD", "register:40f0:8", ["const:59f260:8", "const:4:8"]]
- 0059f260 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a1490 ["INT_ADD", "register:40f0:8", ["const:5a1490:8", "const:4:8"]]
+ 005a1490 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059f260 bytes e0e71a94
+ 005a1490 bytes 9ced1a94
- 0059f270 ["INT_ADD", "register:40f0:8", ["const:59f270:8", "const:4:8"]]
- 0059f270 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a14a0 ["INT_ADD", "register:40f0:8", ["const:5a14a0:8", "const:4:8"]]
+ 005a14a0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059f270 bytes dce71a94
+ 005a14a0 bytes 98ed1a94
- 0059f278 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a14a8 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059f278 bytes 693600f0
+ 005a14a8 bytes 893600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9642e0176da3d9fb38dd96a39205889"></a>

### [`0059f2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2a8.md) → [`005a14d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a14d8.md) FUN_005a14d8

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
      "definition_site": "005a14dc",
      "incomplete_value": false,
      "site": "005a14e0",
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
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f2ac",
      "incomplete_value": false,
      "site": "0059f2b0",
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
            "const:368:8"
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
      "005a14e0",
      "DATA",
      [
        "storage",
        "00c6f368",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a14e0",
      "DATA",
      [
        "storage",
        "00c72c88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2a8.md#insn-0059f2a8) · [`0059f2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2a8.md#insn-0059f2ac)
- 新版 [`005a14d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a14d8.md#insn-005a14d8) · [`005a14dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a14d8.md#insn-005a14dc)

~~~diff
- 0059f2a8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a14d8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f2a8 bytes 88360090
+ 005a14d8 bytes 883600b0
- 0059f2ac ["COPY", "tmp:0:8", ["const:368:8"]]
- 0059f2ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f2ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f2ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a14dc ["COPY", "tmp:0:8", ["const:c88:8"]]
+ 005a14dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a14dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a14dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f2ac bytes 08a10d91
+ 005a14dc bytes 08213291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7a972732dfd0ab02e0da5af10563fda"></a>

### [`0059f2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2b8.md) → [`005a14e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a14e8.md) FUN_005a14e8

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
      "definition_site": "005a14f8",
      "incomplete_value": false,
      "site": "005a1500",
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
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f2c8",
      "incomplete_value": false,
      "site": "0059f2d0",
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
            "const:368:8"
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
      "005a1500",
      "DATA",
      [
        "storage",
        "00c6f368",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a1500",
      "DATA",
      [
        "storage",
        "00c72c88",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2b8.md#insn-0059f2c4) · [`0059f2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2b8.md#insn-0059f2c8) · [`0059f2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2b8.md#insn-0059f2d4)
- 新版 [`005a14f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a14e8.md#insn-005a14f4) · [`005a14f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a14e8.md#insn-005a14f8) · [`005a1504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a14e8.md#insn-005a1504)

~~~diff
- 0059f2c4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a14f4 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f2c4 bytes 88360090
+ 005a14f4 bytes 883600b0
- 0059f2c8 ["COPY", "tmp:0:8", ["const:368:8"]]
- 0059f2c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f2c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f2c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a14f8 ["COPY", "tmp:0:8", ["const:c88:8"]]
+ 005a14f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a14f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a14f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f2c8 bytes 08a10d91
+ 005a14f8 bytes 08213291
- 0059f2d4 ["INT_ADD", "register:40f0:8", ["const:59f2d4:8", "const:4:8"]]
- 0059f2d4 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a1504 ["INT_ADD", "register:40f0:8", ["const:5a1504:8", "const:4:8"]]
+ 005a1504 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059f2d4 bytes bfe71a94
+ 005a1504 bytes 7bed1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a35745d8ef0e40a23138c1385fd306cf"></a>

### [`0059f2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2f0.md) → [`005a1520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1520.md) _INIT_41

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e0.md) [`0043bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bb68.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d410.md) [`0043dd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd98.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.31% / 新版 85.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a155c",
      "incomplete_value": true,
      "site": "005a1578",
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
      "definition_site": "0059f32c",
      "incomplete_value": true,
      "site": "0059f348",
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
      "definition_site": "005a1580",
      "incomplete_value": true,
      "site": "005a159c",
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
      "definition_site": "0059f350",
      "incomplete_value": true,
      "site": "0059f36c",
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
      "definition_site": "005a15c0",
      "incomplete_value": true,
      "site": "005a15d8",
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
                "const:bb4:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f390",
      "incomplete_value": true,
      "site": "0059f3a8",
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
                "const:f55:8"
              ]
            ]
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
      "005a155c",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a1580",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a15a0",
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
      "005a155c",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a1580",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a15a0",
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

- 旧版 [`0059f524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2f0.md#insn-0059f524) · [`0059f318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2f0.md#insn-0059f318) · [`0059f31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f2f0.md#insn-0059f31c)
- 新版 [`005a1754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1520.md#insn-005a1754) · [`005a1548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1520.md#insn-005a1548) · [`005a154c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1520.md#insn-005a154c)

~~~diff
- 0059f524 ["INT_ADD", "register:40f0:8", ["const:59f524:8", "const:4:8"]]
- 0059f524 ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a1754 ["INT_ADD", "register:40f0:8", ["const:5a1754:8", "const:4:8"]]
+ 005a1754 ["CALL", null, ["callee:00c5ca80:8"]]
- 0059f524 bytes 0fe71a94
+ 005a1754 bytes cbec1a94
- 0059f318 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a1548 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 0059f318 bytes 53380090
+ 005a1548 bytes 533800d0
- 0059f31c ["COPY", "tmp:0:8", ["const:9a0:8"]]
- 0059f31c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0059f31c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0059f31c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 005a154c ["COPY", "tmp:0:8", ["const:6e0:8"]]
+ 005a154c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 005a154c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 005a154c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0059f31c bytes 73822691
+ 005a154c bytes 73821b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b20a2c3b0975102124c8c5bc48f70e1f"></a>

### [`0059f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f680.md) → [`005a18b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a18b0.md) FUN_005a18b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a18fc",
      "incomplete_value": true,
      "site": "005a18fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0059f6cc",
      "incomplete_value": true,
      "site": "0059f6cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a19ac",
      "incomplete_value": false,
      "site": "005a19b8",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f77c",
      "incomplete_value": false,
      "site": "0059f788",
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
            "const:490:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a19d0",
      "incomplete_value": false,
      "site": "005a19d8",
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
            "const:cd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f7a0",
      "incomplete_value": false,
      "site": "0059f7a8",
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
            "const:3b8:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a18e0",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a19b8",
      "DATA",
      [
        "storage",
        "00c6f490",
        null,
        "undefined *"
      ]
    ],
    [
      "005a19d8",
      "DATA",
      [
        "storage",
        "00c6f3b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005a18e0",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a19b8",
      "DATA",
      [
        "storage",
        "00c72db0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a19d8",
      "DATA",
      [
        "storage",
        "00c72cd8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f680.md#insn-0059f6a4) · [`0059f6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f680.md#insn-0059f6dc) · [`0059f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f680.md#insn-0059f6f8)
- 新版 [`005a18d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a18b0.md#insn-005a18d4) · [`005a190c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a18b0.md#insn-005a190c) · [`005a1928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a18b0.md#insn-005a1928)

~~~diff
- 0059f6a4 ["COPY", "tmp:0:8", ["const:195:8"]]
- 0059f6a4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0059f6a4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0059f6a4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a18d4 ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a18d4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a18d4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a18d4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0059f6a4 bytes 4a550691
+ 005a18d4 bytes 4ad53d91
- 0059f6dc ["INT_ADD", "register:40f0:8", ["const:59f6dc:8", "const:4:8"]]
- 0059f6dc ["CALL", null, ["callee:0044362c:8"]]
+ 005a190c ["INT_ADD", "register:40f0:8", ["const:5a190c:8", "const:4:8"]]
+ 005a190c ["CALL", null, ["callee:0044362c:8"]]
- 0059f6dc bytes 4887fa97
+ 005a190c bytes 4887fa97
- 0059f6f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059f6f8 ["INT_ADD", "register:40f0:8", ["const:59f6f8:8", "const:4:8"]]
- 0059f6f8 ["CALLIND", null, ["register:0:8"]]
+ 005a1928 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a1928 ["INT_ADD", "register:40f0:8", ["const:5a1928:8", "const:4:8"]]
+ 005a1928 ["CALLIND", null, ["register:0:8"]]
- 0059f6f8 bytes 00013fd6
+ 005a1928 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14c3987a47e93b5a292c9cae7c1ec7f3"></a>

### [`0059f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f870.md) → [`005a1aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1aa0.md) FUN_005a1aa0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) · 呼出先 1件 [`0059bc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc78.md)
- 新版 呼出元 1件 [`005b4d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4d88.md) · 呼出先 1件 [`0059dea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059dea8.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a1abc",
      "incomplete_value": false,
      "site": "005a1ac0",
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
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f88c",
      "incomplete_value": false,
      "site": "0059f890",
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
            "const:3d8:8"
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
      "005a1ac0",
      "DATA",
      [
        "storage",
        "00c6f3d8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a1ac0",
      "DATA",
      [
        "storage",
        "00c72cf8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f870.md#insn-0059f884) · [`0059f888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f870.md#insn-0059f888) · [`0059f88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f870.md#insn-0059f88c)
- 新版 [`005a1ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1aa0.md#insn-005a1ab4) · [`005a1ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1aa0.md#insn-005a1ab8) · [`005a1abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1aa0.md#insn-005a1abc)

~~~diff
- 0059f884 ["INT_ADD", "register:40f0:8", ["const:59f884:8", "const:4:8"]]
- 0059f884 ["CALL", null, ["callee:0059dea8:8"]]
+ 005a1ab4 ["INT_ADD", "register:40f0:8", ["const:5a1ab4:8", "const:4:8"]]
+ 005a1ab4 ["CALL", null, ["callee:0059dea8:8"]]
- 0059f884 bytes fdf0ff97
+ 005a1ab4 bytes fdf0ff97
- 0059f888 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1ab8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f888 bytes 88360090
+ 005a1ab8 bytes 883600b0
- 0059f88c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 0059f88c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f88c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f88c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1abc ["COPY", "tmp:0:8", ["const:cf8:8"]]
+ 005a1abc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1abc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1abc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f88c bytes 08610f91
+ 005a1abc bytes 08e13391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-893da80475a863209b477f7a094ed18f"></a>

### [`0059f9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f9e0.md) → [`005a1c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c10.md) FUN_005a1c10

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
      "definition_site": "005a1c2c",
      "incomplete_value": false,
      "site": "005a1c34",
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
            "const:e00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059f9fc",
      "incomplete_value": false,
      "site": "0059fa04",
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
            "const:4e0:8"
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
      "definition_site": "005a1c44",
      "incomplete_value": false,
      "site": "005a1c44",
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
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059fa14",
      "incomplete_value": false,
      "site": "0059fa14",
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
            "const:430:8"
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
      "005a1c34",
      "DATA",
      [
        "storage",
        "00c6f4e0",
        null,
        "undefined *"
      ]
    ],
    [
      "005a1c44",
      "DATA",
      [
        "storage",
        "00c6f430",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a1c34",
      "DATA",
      [
        "storage",
        "00c72e00",
        null,
        "undefined *"
      ]
    ],
    [
      "005a1c44",
      "DATA",
      [
        "storage",
        "00c72d50",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059f9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f9e0.md#insn-0059f9f4) · [`0059f9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f9e0.md#insn-0059f9f8) · [`0059f9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f9e0.md#insn-0059f9fc)
- 新版 [`005a1c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c10.md#insn-005a1c24) · [`005a1c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c10.md#insn-005a1c28) · [`005a1c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c10.md#insn-005a1c2c)

~~~diff
- 0059f9f4 ["INT_ADD", "register:40f0:8", ["const:59f9f4:8", "const:4:8"]]
- 0059f9f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a1c24 ["INT_ADD", "register:40f0:8", ["const:5a1c24:8", "const:4:8"]]
+ 005a1c24 ["CALL", null, ["callee:00c5cae0:8"]]
- 0059f9f4 bytes f3e51a94
+ 005a1c24 bytes afeb1a94
- 0059f9f8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1c28 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059f9f8 bytes 88360090
+ 005a1c28 bytes 883600b0
- 0059f9fc ["COPY", "tmp:0:8", ["const:4e0:8"]]
- 0059f9fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059f9fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059f9fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1c2c ["COPY", "tmp:0:8", ["const:e00:8"]]
+ 005a1c2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1c2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1c2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059f9fc bytes 08811391
+ 005a1c2c bytes 08013891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6909451684c4061e223e9c0db1fc0e6b"></a>

### [`0059fa28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa28.md) → [`005a1c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c58.md) FUN_005a1c58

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
      "definition_site": "005a1c84",
      "incomplete_value": false,
      "site": "005a1c88",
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
      "definition_site": "0059fa54",
      "incomplete_value": false,
      "site": "0059fa58",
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
      "005a1c88",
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
      "005a1c88",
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

- 旧版 [`0059fa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa28.md#insn-0059fa44) · [`0059fa48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa28.md#insn-0059fa48) · [`0059fa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa28.md#insn-0059fa4c)
- 新版 [`005a1c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c58.md#insn-005a1c74) · [`005a1c78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c58.md#insn-005a1c78) · [`005a1c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1c58.md#insn-005a1c7c)

~~~diff
- 0059fa44 ["INT_ADD", "register:40f0:8", ["const:59fa44:8", "const:4:8"]]
- 0059fa44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a1c74 ["INT_ADD", "register:40f0:8", ["const:5a1c74:8", "const:4:8"]]
+ 005a1c74 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059fa44 bytes e7e51a94
+ 005a1c74 bytes a3eb1a94
- 0059fa48 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a1c78 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059fa48 bytes 683600f0
+ 005a1c78 bytes 883600b0
- 0059fa4c ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0059fa4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059fa4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059fa4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1c7c ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a1c7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1c7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1c7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059fa4c bytes 08013591
+ 005a1c7c bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f653f05834bbe6fb63682fba106aefb2"></a>

### [`0059fa8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa8c.md) → [`005a1cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1cbc.md) FUN_005a1cbc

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
      "definition_site": "005a1ce8",
      "incomplete_value": false,
      "site": "005a1cec",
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
      "definition_site": "0059fab8",
      "incomplete_value": false,
      "site": "0059fabc",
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
      "005a1cec",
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
      "005a1cec",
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

- 旧版 [`0059faa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa8c.md#insn-0059faa8) · [`0059faac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa8c.md#insn-0059faac) · [`0059fab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fa8c.md#insn-0059fab0)
- 新版 [`005a1cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1cbc.md#insn-005a1cd8) · [`005a1cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1cbc.md#insn-005a1cdc) · [`005a1ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1cbc.md#insn-005a1ce0)

~~~diff
- 0059faa8 ["INT_ADD", "register:40f0:8", ["const:59faa8:8", "const:4:8"]]
- 0059faa8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a1cd8 ["INT_ADD", "register:40f0:8", ["const:5a1cd8:8", "const:4:8"]]
+ 005a1cd8 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059faa8 bytes cee51a94
+ 005a1cd8 bytes 8aeb1a94
- 0059faac ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 005a1cdc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059faac bytes 683600f0
+ 005a1cdc bytes 883600b0
- 0059fab0 ["COPY", "tmp:0:8", ["const:d40:8"]]
- 0059fab0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059fab0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059fab0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1ce0 ["COPY", "tmp:0:8", ["const:660:8"]]
+ 005a1ce0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1ce0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1ce0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059fab0 bytes 08013591
+ 005a1ce0 bytes 08811991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbceeef5cb7dc6f031087fd024e4aee9"></a>

### [`0059faec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059faec.md) → [`005a1d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d1c.md) FUN_005a1d1c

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
      "definition_site": "005a1d24",
      "incomplete_value": false,
      "site": "005a1d28",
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
      "definition_site": "0059faf4",
      "incomplete_value": false,
      "site": "0059faf8",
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
      "005a1d28",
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
      "005a1d28",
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

- 旧版 [`0059faf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059faec.md#insn-0059faf0) · [`0059faf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059faec.md#insn-0059faf4) · [`0059fb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059faec.md#insn-0059fb18)
- 新版 [`005a1d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d1c.md#insn-005a1d20) · [`005a1d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d1c.md#insn-005a1d24) · [`005a1d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d1c.md#insn-005a1d48)

~~~diff
- 0059faf0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a1d20 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059faf0 bytes 693600f0
+ 005a1d20 bytes 893600b0
- 0059faf4 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059faf4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059faf4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059faf4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a1d24 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a1d24 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a1d24 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a1d24 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059faf4 bytes 29c13491
+ 005a1d24 bytes 29411991
- 0059fb18 ["INT_ADD", "register:40f0:8", ["const:59fb18:8", "const:4:8"]]
- 0059fb18 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a1d48 ["INT_ADD", "register:40f0:8", ["const:5a1d48:8", "const:4:8"]]
+ 005a1d48 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059fb18 bytes b2e51a94
+ 005a1d48 bytes 6eeb1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d9193840f75f2ae203cb0637c112319"></a>

### [`0059fb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb2c.md) → [`005a1d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d5c.md) FUN_005a1d5c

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
      "definition_site": "005a1d60",
      "incomplete_value": false,
      "site": "005a1d64",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059fb30",
      "incomplete_value": false,
      "site": "0059fb34",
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
            "const:490:8"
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
      "005a1d64",
      "DATA",
      [
        "storage",
        "00c6f490",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a1d64",
      "DATA",
      [
        "storage",
        "00c72db0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059fb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb2c.md#insn-0059fb2c) · [`0059fb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb2c.md#insn-0059fb30)
- 新版 [`005a1d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d5c.md#insn-005a1d5c) · [`005a1d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d5c.md#insn-005a1d60)

~~~diff
- 0059fb2c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1d5c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059fb2c bytes 88360090
+ 005a1d5c bytes 883600b0
- 0059fb30 ["COPY", "tmp:0:8", ["const:490:8"]]
- 0059fb30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059fb30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059fb30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1d60 ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 005a1d60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1d60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1d60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059fb30 bytes 08411291
+ 005a1d60 bytes 08c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-914690ef2f129f267801603cf075877d"></a>

### [`0059fb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb3c.md) → [`005a1d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d6c.md) FUN_005a1d6c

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
      "definition_site": "005a1d7c",
      "incomplete_value": false,
      "site": "005a1d84",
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
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059fb4c",
      "incomplete_value": false,
      "site": "0059fb54",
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
            "const:490:8"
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
      "005a1d84",
      "DATA",
      [
        "storage",
        "00c6f490",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a1d84",
      "DATA",
      [
        "storage",
        "00c72db0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059fb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb3c.md#insn-0059fb48) · [`0059fb4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb3c.md#insn-0059fb4c) · [`0059fb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb3c.md#insn-0059fb58)
- 新版 [`005a1d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d6c.md#insn-005a1d78) · [`005a1d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d6c.md#insn-005a1d7c) · [`005a1d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d6c.md#insn-005a1d88)

~~~diff
- 0059fb48 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1d78 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059fb48 bytes 88360090
+ 005a1d78 bytes 883600b0
- 0059fb4c ["COPY", "tmp:0:8", ["const:490:8"]]
- 0059fb4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059fb4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059fb4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1d7c ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 005a1d7c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1d7c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1d7c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059fb4c bytes 08411291
+ 005a1d7c bytes 08c13691
- 0059fb58 ["INT_ADD", "register:40f0:8", ["const:59fb58:8", "const:4:8"]]
- 0059fb58 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a1d88 ["INT_ADD", "register:40f0:8", ["const:5a1d88:8", "const:4:8"]]
+ 005a1d88 ["CALL", null, ["callee:00c5caf0:8"]]
- 0059fb58 bytes 9ee51a94
+ 005a1d88 bytes 5aeb1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6848bfdcfd1d916f83f7059bc4efe01"></a>

### [`0059fb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb6c.md) → [`005a1d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d9c.md) FUN_005a1d9c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005a1da4",
      "incomplete_value": false,
      "site": "005a1da8",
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
      "definition_site": "0059fb74",
      "incomplete_value": false,
      "site": "0059fb78",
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
      "005a1da8",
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
      "005a1da8",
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

- 旧版 [`0059fb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb6c.md#insn-0059fb70) · [`0059fb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb6c.md#insn-0059fb74)
- 新版 [`005a1da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d9c.md#insn-005a1da0) · [`005a1da4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1d9c.md#insn-005a1da4)

~~~diff
- 0059fb70 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a1da0 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059fb70 bytes 693600f0
+ 005a1da0 bytes 893600b0
- 0059fb74 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059fb74 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059fb74 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059fb74 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a1da4 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a1da4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a1da4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a1da4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059fb74 bytes 29c13491
+ 005a1da4 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed4ace70393e209ebcb1df43abc47742"></a>

### [`0059fb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb90.md) → [`005a1dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1dc0.md) FUN_005a1dc0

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
      "definition_site": "005a1dc4",
      "incomplete_value": false,
      "site": "005a1dc8",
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
            "const:e00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059fb94",
      "incomplete_value": false,
      "site": "0059fb98",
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
            "const:4e0:8"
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
      "005a1dc8",
      "DATA",
      [
        "storage",
        "00c6f4e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a1dc8",
      "DATA",
      [
        "storage",
        "00c72e00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059fb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb90.md#insn-0059fb90) · [`0059fb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fb90.md#insn-0059fb94)
- 新版 [`005a1dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1dc0.md#insn-005a1dc0) · [`005a1dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1dc0.md#insn-005a1dc4)

~~~diff
- 0059fb90 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1dc0 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059fb90 bytes 88360090
+ 005a1dc0 bytes 883600b0
- 0059fb94 ["COPY", "tmp:0:8", ["const:4e0:8"]]
- 0059fb94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059fb94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059fb94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1dc4 ["COPY", "tmp:0:8", ["const:e00:8"]]
+ 005a1dc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1dc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1dc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059fb94 bytes 08811391
+ 005a1dc4 bytes 08013891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5eb74a71bfbbbe39f31b645478ede0d4"></a>

### [`0059fba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fba0.md) → [`005a1dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1dd0.md) FUN_005a1dd0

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
      "definition_site": "005a1de0",
      "incomplete_value": false,
      "site": "005a1de8",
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
            "const:e00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0059fbb0",
      "incomplete_value": false,
      "site": "0059fbb8",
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
            "const:4e0:8"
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
      "005a1de8",
      "DATA",
      [
        "storage",
        "00c6f4e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a1de8",
      "DATA",
      [
        "storage",
        "00c72e00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059fbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fba0.md#insn-0059fbac) · [`0059fbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fba0.md#insn-0059fbb0) · [`0059fbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fba0.md#insn-0059fbbc)
- 新版 [`005a1ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1dd0.md#insn-005a1ddc) · [`005a1de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1dd0.md#insn-005a1de0) · [`005a1dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1dd0.md#insn-005a1dec)

~~~diff
- 0059fbac ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a1ddc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 0059fbac bytes 88360090
+ 005a1ddc bytes 883600b0
- 0059fbb0 ["COPY", "tmp:0:8", ["const:4e0:8"]]
- 0059fbb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0059fbb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0059fbb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a1de0 ["COPY", "tmp:0:8", ["const:e00:8"]]
+ 005a1de0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1de0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a1de0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0059fbb0 bytes 08811391
+ 005a1de0 bytes 08013891
- 0059fbbc ["INT_ADD", "register:40f0:8", ["const:59fbbc:8", "const:4:8"]]
- 0059fbbc ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a1dec ["INT_ADD", "register:40f0:8", ["const:5a1dec:8", "const:4:8"]]
+ 005a1dec ["CALL", null, ["callee:00c5caf0:8"]]
- 0059fbbc bytes 85e51a94
+ 005a1dec bytes 41eb1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-584fdf3db3d709dca7451e2fe3c89f4f"></a>

### [`0059fbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fbd8.md) → [`005a1e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1e08.md) _INIT_42

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "005a1e44",
      "incomplete_value": true,
      "site": "005a1e60",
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
      "definition_site": "0059fc14",
      "incomplete_value": true,
      "site": "0059fc30",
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
      "definition_site": "005a1e68",
      "incomplete_value": true,
      "site": "005a1e84",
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
      "definition_site": "0059fc38",
      "incomplete_value": true,
      "site": "0059fc54",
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
      "definition_site": "005a1e88",
      "incomplete_value": true,
      "site": "005a1ea4",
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
      "definition_site": "0059fc58",
      "incomplete_value": true,
      "site": "0059fc74",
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
      "005a1e44",
      "READ",
      [
        "storage",
        "002b7fa1",
        null,
        "string"
      ]
    ],
    [
      "005a1e68",
      "READ",
      [
        "storage",
        "002b7fb4",
        null,
        "string"
      ]
    ],
    [
      "005a1e88",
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
      "005a1e44",
      "READ",
      [
        "storage",
        "002b8cf6",
        null,
        "string"
      ]
    ],
    [
      "005a1e68",
      "READ",
      [
        "storage",
        "002b8d09",
        null,
        "string"
      ]
    ],
    [
      "005a1e88",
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

- 旧版 [`0059fd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fbd8.md#insn-0059fd38) · [`0059fe0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fbd8.md#insn-0059fe0c) · [`0059fc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059fbd8.md#insn-0059fc00)
- 新版 [`005a1f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1e08.md#insn-005a1f68) · [`005a203c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1e08.md#insn-005a203c) · [`005a1e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1e08.md#insn-005a1e30)

~~~diff
- 0059fd38 ["INT_ADD", "register:40f0:8", ["const:59fd38:8", "const:4:8"]]
- 0059fd38 ["CALL", null, ["callee:0043dd98:8"]]
+ 005a1f68 ["INT_ADD", "register:40f0:8", ["const:5a1f68:8", "const:4:8"]]
+ 005a1f68 ["CALL", null, ["callee:0043dd98:8"]]
- 0059fd38 bytes 8c6ffa97
+ 005a1f68 bytes 8c6ffa97
- 0059fe0c ["INT_ADD", "register:40f0:8", ["const:59fe0c:8", "const:4:8"]]
- 0059fe0c ["CALL", null, ["callee:00c5ca80:8"]]
+ 005a203c ["INT_ADD", "register:40f0:8", ["const:5a203c:8", "const:4:8"]]
+ 005a203c ["CALL", null, ["callee:00c5ca80:8"]]
- 0059fe0c bytes d5e41a94
+ 005a203c bytes 91ea1a94
- 0059fc00 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 005a1e30 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 0059fc00 bytes 53380090
+ 005a1e30 bytes 533800d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00dff31655757f78ce6c0a0275a9eaa5"></a>

### [`0059ff68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ff68.md) → [`005a2198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2198.md) FUN_005a2198

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005a21a0",
      "incomplete_value": false,
      "site": "005a21a4",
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
      "definition_site": "0059ff70",
      "incomplete_value": false,
      "site": "0059ff74",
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
      "005a21a4",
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
      "005a21a4",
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

- 旧版 [`0059ff6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ff68.md#insn-0059ff6c) · [`0059ff70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ff68.md#insn-0059ff70)
- 新版 [`005a219c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2198.md#insn-005a219c) · [`005a21a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2198.md#insn-005a21a0)

~~~diff
- 0059ff6c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a219c ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059ff6c bytes 693600f0
+ 005a219c bytes 89360090
- 0059ff70 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059ff70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059ff70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059ff70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a21a0 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a21a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a21a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a21a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059ff70 bytes 29c13491
+ 005a21a0 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6697fd1d75df7140471072dce334614"></a>

### [`0059ff88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ff88.md) → [`005a21b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21b8.md) FUN_005a21b8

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
      "definition_site": "005a21c0",
      "incomplete_value": false,
      "site": "005a21c4",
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
      "definition_site": "0059ff90",
      "incomplete_value": false,
      "site": "0059ff94",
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
      "005a21c4",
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
      "005a21c4",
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

- 旧版 [`0059ff8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ff88.md#insn-0059ff8c) · [`0059ff90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ff88.md#insn-0059ff90) · [`0059ffb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ff88.md#insn-0059ffb4)
- 新版 [`005a21bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21b8.md#insn-005a21bc) · [`005a21c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21b8.md#insn-005a21c0) · [`005a21e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21b8.md#insn-005a21e4)

~~~diff
- 0059ff8c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a21bc ["COPY", "register:4048:8", ["const:c72000:8"]]
- 0059ff8c bytes 693600f0
+ 005a21bc bytes 89360090
- 0059ff90 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 0059ff90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0059ff90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0059ff90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a21c0 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a21c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a21c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a21c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0059ff90 bytes 29c13491
+ 005a21c0 bytes 29411991
- 0059ffb4 ["INT_ADD", "register:40f0:8", ["const:59ffb4:8", "const:4:8"]]
- 0059ffb4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a21e4 ["INT_ADD", "register:40f0:8", ["const:5a21e4:8", "const:4:8"]]
+ 005a21e4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059ffb4 bytes 8be41a94
+ 005a21e4 bytes 47ea1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3118ed1bd738d7ab42d16513225f77a4"></a>

### [`0059ffc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ffc8.md) → [`005a21f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21f8.md) FUN_005a21f8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0059bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059bc4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md) [`0059de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059de7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2244",
      "incomplete_value": true,
      "site": "005a2244",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005a0014",
      "incomplete_value": true,
      "site": "005a0014",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a22f4",
      "incomplete_value": false,
      "site": "005a2300",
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
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a00c4",
      "incomplete_value": false,
      "site": "005a00d0",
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
            "const:608:8"
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005a2318",
      "incomplete_value": false,
      "site": "005a2320",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a00e8",
      "incomplete_value": false,
      "site": "005a00f0",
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
            "const:530:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005a2228",
      "READ",
      [
        "storage",
        "002b7195",
        null,
        "string"
      ]
    ],
    [
      "005a2300",
      "DATA",
      [
        "storage",
        "00c6f608",
        null,
        "undefined *"
      ]
    ],
    [
      "005a2320",
      "DATA",
      [
        "storage",
        "00c6f530",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2228",
      "READ",
      [
        "storage",
        "002b7f75",
        null,
        "string"
      ]
    ],
    [
      "005a2300",
      "DATA",
      [
        "storage",
        "00c72f28",
        null,
        "undefined *"
      ]
    ],
    [
      "005a2320",
      "DATA",
      [
        "storage",
        "00c72e50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0059ffec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ffc8.md#insn-0059ffec) · [`005a0024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ffc8.md#insn-005a0024) · [`005a0040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059ffc8.md#insn-005a0040)
- 新版 [`005a221c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21f8.md#insn-005a221c) · [`005a2254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21f8.md#insn-005a2254) · [`005a2270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a21f8.md#insn-005a2270)

~~~diff
- 0059ffec ["COPY", "tmp:0:8", ["const:195:8"]]
- 0059ffec ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0059ffec ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0059ffec ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005a221c ["COPY", "tmp:0:8", ["const:f75:8"]]
+ 005a221c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005a221c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005a221c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0059ffec bytes 4a550691
+ 005a221c bytes 4ad53d91
- 005a0024 ["INT_ADD", "register:40f0:8", ["const:5a0024:8", "const:4:8"]]
- 005a0024 ["CALL", null, ["callee:0044362c:8"]]
+ 005a2254 ["INT_ADD", "register:40f0:8", ["const:5a2254:8", "const:4:8"]]
+ 005a2254 ["CALL", null, ["callee:0044362c:8"]]
- 005a0024 bytes f684fa97
+ 005a2254 bytes f684fa97
- 005a0040 ["COPY", "register:0:8", ["register:4040:8"]]
- 005a0040 ["INT_ADD", "register:40f0:8", ["const:5a0040:8", "const:4:8"]]
- 005a0040 ["CALLIND", null, ["register:0:8"]]
+ 005a2270 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005a2270 ["INT_ADD", "register:40f0:8", ["const:5a2270:8", "const:4:8"]]
+ 005a2270 ["CALLIND", null, ["register:0:8"]]
- 005a0040 bytes 00013fd6
+ 005a2270 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c12829bafab718dfb26423d4520b7631"></a>

### [`005a0214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0214.md) → [`005a2444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2444.md) FUN_005a2444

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
      "definition_site": "005a2460",
      "incomplete_value": false,
      "site": "005a2468",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0230",
      "incomplete_value": false,
      "site": "005a0238",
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
            "const:658:8"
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
      "definition_site": "005a2478",
      "incomplete_value": false,
      "site": "005a2478",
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
            "const:e88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0248",
      "incomplete_value": false,
      "site": "005a0248",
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
            "const:568:8"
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
      "005a2468",
      "DATA",
      [
        "storage",
        "00c6f658",
        null,
        "undefined *"
      ]
    ],
    [
      "005a2478",
      "DATA",
      [
        "storage",
        "00c6f568",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005a2468",
      "DATA",
      [
        "storage",
        "00c72f78",
        null,
        "undefined *"
      ]
    ],
    [
      "005a2478",
      "DATA",
      [
        "storage",
        "00c72e88",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0214.md#insn-005a0228) · [`005a022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0214.md#insn-005a022c) · [`005a0230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0214.md#insn-005a0230)
- 新版 [`005a2458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2444.md#insn-005a2458) · [`005a245c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2444.md#insn-005a245c) · [`005a2460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2444.md#insn-005a2460)

~~~diff
- 005a0228 ["INT_ADD", "register:40f0:8", ["const:5a0228:8", "const:4:8"]]
- 005a0228 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a2458 ["INT_ADD", "register:40f0:8", ["const:5a2458:8", "const:4:8"]]
+ 005a2458 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a0228 bytes e6e31a94
+ 005a2458 bytes a2e91a94
- 005a022c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a245c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a022c bytes 683600f0
+ 005a245c bytes 88360090
- 005a0230 ["COPY", "tmp:0:8", ["const:658:8"]]
- 005a0230 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0230 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0230 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2460 ["COPY", "tmp:0:8", ["const:f78:8"]]
+ 005a2460 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2460 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2460 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0230 bytes 08611991
+ 005a2460 bytes 08e13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a05831ad2a9e8cdfcca913eec5303786"></a>

### [`005a02ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02ac.md) → [`005a24dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a24dc.md) FUN_005a24dc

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
      "definition_site": "005a24e0",
      "incomplete_value": false,
      "site": "005a24e4",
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
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a02b0",
      "incomplete_value": false,
      "site": "005a02b4",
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
            "const:608:8"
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
      "005a24e4",
      "DATA",
      [
        "storage",
        "00c6f608",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a24e4",
      "DATA",
      [
        "storage",
        "00c72f28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a02ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02ac.md#insn-005a02ac) · [`005a02b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02ac.md#insn-005a02b0)
- 新版 [`005a24dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a24dc.md#insn-005a24dc) · [`005a24e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a24dc.md#insn-005a24e0)

~~~diff
- 005a02ac ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a24dc ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a02ac bytes 683600f0
+ 005a24dc bytes 88360090
- 005a02b0 ["COPY", "tmp:0:8", ["const:608:8"]]
- 005a02b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a02b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a02b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a24e0 ["COPY", "tmp:0:8", ["const:f28:8"]]
+ 005a24e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a24e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a24e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a02b0 bytes 08211891
+ 005a24e0 bytes 08a13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-711bf57496969e5cd0463b65067a5679"></a>

### [`005a02bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02bc.md) → [`005a24ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a24ec.md) FUN_005a24ec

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
      "definition_site": "005a24fc",
      "incomplete_value": false,
      "site": "005a2504",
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
            "const:f28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a02cc",
      "incomplete_value": false,
      "site": "005a02d4",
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
            "const:608:8"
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
      "005a2504",
      "DATA",
      [
        "storage",
        "00c6f608",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2504",
      "DATA",
      [
        "storage",
        "00c72f28",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a02c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02bc.md#insn-005a02c8) · [`005a02cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02bc.md#insn-005a02cc) · [`005a02d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02bc.md#insn-005a02d8)
- 新版 [`005a24f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a24ec.md#insn-005a24f8) · [`005a24fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a24ec.md#insn-005a24fc) · [`005a2508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a24ec.md#insn-005a2508)

~~~diff
- 005a02c8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a24f8 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a02c8 bytes 683600f0
+ 005a24f8 bytes 88360090
- 005a02cc ["COPY", "tmp:0:8", ["const:608:8"]]
- 005a02cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a02cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a02cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a24fc ["COPY", "tmp:0:8", ["const:f28:8"]]
+ 005a24fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a24fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a24fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a02cc bytes 08211891
+ 005a24fc bytes 08a13c91
- 005a02d8 ["INT_ADD", "register:40f0:8", ["const:5a02d8:8", "const:4:8"]]
- 005a02d8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a2508 ["INT_ADD", "register:40f0:8", ["const:5a2508:8", "const:4:8"]]
+ 005a2508 ["CALL", null, ["callee:00c5caf0:8"]]
- 005a02d8 bytes bee31a94
+ 005a2508 bytes 7ae91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37a108ba51c9c83c7e7707cb146f98e5"></a>

### [`005a02ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02ec.md) → [`005a251c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a251c.md) FUN_005a251c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "005a2524",
      "incomplete_value": false,
      "site": "005a2528",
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
      "definition_site": "005a02f4",
      "incomplete_value": false,
      "site": "005a02f8",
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
      "005a2528",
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
      "005a2528",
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

- 旧版 [`005a02f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02ec.md#insn-005a02f0) · [`005a02f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a02ec.md#insn-005a02f4)
- 新版 [`005a2520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a251c.md#insn-005a2520) · [`005a2524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a251c.md#insn-005a2524)

~~~diff
- 005a02f0 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 005a2520 ["COPY", "register:4048:8", ["const:c72000:8"]]
- 005a02f0 bytes 693600d0
+ 005a2520 bytes 89360090
- 005a02f4 ["COPY", "tmp:0:8", ["const:d30:8"]]
- 005a02f4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005a02f4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005a02f4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005a2524 ["COPY", "tmp:0:8", ["const:650:8"]]
+ 005a2524 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005a2524 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005a2524 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005a02f4 bytes 29c13491
+ 005a2524 bytes 29411991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-281bcef5aedd4db4ef4f76773e7913cb"></a>

### [`005a0310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0310.md) → [`005a2540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2540.md) FUN_005a2540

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
      "definition_site": "005a2544",
      "incomplete_value": false,
      "site": "005a2548",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0314",
      "incomplete_value": false,
      "site": "005a0318",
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
            "const:658:8"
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
      "005a2548",
      "DATA",
      [
        "storage",
        "00c6f658",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2548",
      "DATA",
      [
        "storage",
        "00c72f78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a0310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0310.md#insn-005a0310) · [`005a0314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0310.md#insn-005a0314)
- 新版 [`005a2540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2540.md#insn-005a2540) · [`005a2544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2540.md#insn-005a2544)

~~~diff
- 005a0310 ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a2540 ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a0310 bytes 683600f0
+ 005a2540 bytes 88360090
- 005a0314 ["COPY", "tmp:0:8", ["const:658:8"]]
- 005a0314 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0314 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0314 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2544 ["COPY", "tmp:0:8", ["const:f78:8"]]
+ 005a2544 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2544 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2544 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0314 bytes 08611991
+ 005a2544 bytes 08e13d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef988f9b30c6ee404a266357ca661ee6"></a>

### [`005a0320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0320.md) → [`005a2550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2550.md) FUN_005a2550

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
      "definition_site": "005a2560",
      "incomplete_value": false,
      "site": "005a2568",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005a0330",
      "incomplete_value": false,
      "site": "005a0338",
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
            "const:658:8"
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
      "005a2568",
      "DATA",
      [
        "storage",
        "00c6f658",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005a2568",
      "DATA",
      [
        "storage",
        "00c72f78",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005a032c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0320.md#insn-005a032c) · [`005a0330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0320.md#insn-005a0330) · [`005a033c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a0/005a0320.md#insn-005a033c)
- 新版 [`005a255c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2550.md#insn-005a255c) · [`005a2560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2550.md#insn-005a2560) · [`005a256c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a2/005a2550.md#insn-005a256c)

~~~diff
- 005a032c ["COPY", "register:4040:8", ["const:c6f000:8"]]
+ 005a255c ["COPY", "register:4040:8", ["const:c72000:8"]]
- 005a032c bytes 683600f0
+ 005a255c bytes 88360090
- 005a0330 ["COPY", "tmp:0:8", ["const:658:8"]]
- 005a0330 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005a0330 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005a0330 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005a2560 ["COPY", "tmp:0:8", ["const:f78:8"]]
+ 005a2560 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2560 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005a2560 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005a0330 bytes 08611991
+ 005a2560 bytes 08e13d91
- 005a033c ["INT_ADD", "register:40f0:8", ["const:5a033c:8", "const:4:8"]]
- 005a033c ["CALL", null, ["callee:00c5caf0:8"]]
+ 005a256c ["INT_ADD", "register:40f0:8", ["const:5a256c:8", "const:4:8"]]
+ 005a256c ["CALL", null, ["callee:00c5caf0:8"]]
- 005a033c bytes a5e31a94
+ 005a256c bytes 61e91a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

