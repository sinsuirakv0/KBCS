# v16.0.4 → v16.1.0 · 最優先の変更候補 (18)

[一覧の目次](README.md)

<a id="compare-66958a90ad4a13bdae39ec35217a2066"></a>

### [`00582864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md) → [`00584a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584a94.md) FUN_00584a94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`00589bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc8.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`0058a0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a0e0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058bdf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf8.md) [`0058c188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c188.md) [`0058c310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c310.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.47% / 新版 97.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00584b64",
      "incomplete_value": false,
      "site": "00584b70",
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
            "const:160:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582934",
      "incomplete_value": false,
      "site": "00582940",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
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
      "00584b70",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00584b70",
      "DATA",
      [
        "storage",
        "00c71160",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md#insn-00582898) · [`005828b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md#insn-005828b0) · [`005828b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md#insn-005828b8)
- 新版 [`00584ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584a94.md#insn-00584ac8) · [`00584ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584a94.md#insn-00584ae0) · [`00584ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584a94.md#insn-00584ae8)

~~~diff
- 00582898 ["INT_ADD", "register:40f0:8", ["const:582898:8", "const:4:8"]]
- 00582898 ["CALL", null, ["callee:0058b40c:8"]]
+ 00584ac8 ["INT_ADD", "register:40f0:8", ["const:584ac8:8", "const:4:8"]]
+ 00584ac8 ["CALL", null, ["callee:0058b40c:8"]]
- 00582898 bytes 511a0094
+ 00584ac8 bytes 511a0094
- 005828b0 ["INT_ADD", "register:40f0:8", ["const:5828b0:8", "const:4:8"]]
- 005828b0 ["CALL", null, ["callee:0058c310:8"]]
+ 00584ae0 ["INT_ADD", "register:40f0:8", ["const:584ae0:8", "const:4:8"]]
+ 00584ae0 ["CALL", null, ["callee:0058c310:8"]]
- 005828b0 bytes 0c1e0094
+ 00584ae0 bytes 0c1e0094
- 005828b8 ["INT_ADD", "register:40f0:8", ["const:5828b8:8", "const:4:8"]]
- 005828b8 ["CALL", null, ["callee:0058bdf8:8"]]
+ 00584ae8 ["INT_ADD", "register:40f0:8", ["const:584ae8:8", "const:4:8"]]
+ 00584ae8 ["CALL", null, ["callee:0058bdf8:8"]]
- 005828b8 bytes c41c0094
+ 00584ae8 bytes c41c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11d9923c43f9b2e15d508e46ec955105"></a>

### [`005829e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md) → [`00584c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584c10.md) FUN_00584c10

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`00589bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc8.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058bdf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bdf8.md) [`0058c188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c188.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.36% / 新版 96.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00584ca0",
      "incomplete_value": false,
      "site": "00584cac",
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
            "const:160:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582a70",
      "incomplete_value": false,
      "site": "00582a7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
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
      "00584cac",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00584cac",
      "DATA",
      [
        "storage",
        "00c71160",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005829fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md#insn-005829fc) · [`00582a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md#insn-00582a08) · [`00582a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md#insn-00582a1c)
- 新版 [`00584c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584c10.md#insn-00584c2c) · [`00584c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584c10.md#insn-00584c38) · [`00584c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584c10.md#insn-00584c4c)

~~~diff
- 005829fc ["INT_ADD", "register:40f0:8", ["const:5829fc:8", "const:4:8"]]
- 005829fc ["CALL", null, ["callee:0058b40c:8"]]
+ 00584c2c ["INT_ADD", "register:40f0:8", ["const:584c2c:8", "const:4:8"]]
+ 00584c2c ["CALL", null, ["callee:0058b40c:8"]]
- 005829fc bytes f8190094
+ 00584c2c bytes f8190094
- 00582a08 ["INT_ADD", "register:40f0:8", ["const:582a08:8", "const:4:8"]]
- 00582a08 ["CALL", null, ["callee:0058bdf8:8"]]
+ 00584c38 ["INT_ADD", "register:40f0:8", ["const:584c38:8", "const:4:8"]]
+ 00584c38 ["CALL", null, ["callee:0058bdf8:8"]]
- 00582a08 bytes 701c0094
+ 00584c38 bytes 701c0094
- 00582a1c ["INT_ADD", "register:40f0:8", ["const:582a1c:8", "const:4:8"]]
- 00582a1c ["CALL", null, ["callee:00499dd4:8"]]
+ 00584c4c ["INT_ADD", "register:40f0:8", ["const:584c4c:8", "const:4:8"]]
+ 00584c4c ["CALL", null, ["callee:00499dd4:8"]]
- 00582a1c bytes 6254fc97
+ 00584c4c bytes 6254fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53d27fc113f8eb90a635078c9519c622"></a>

### [`00582ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ae8.md) → [`00584d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d18.md) FUN_00584d18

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
      "definition_site": "00584d28",
      "incomplete_value": false,
      "site": "00584d30",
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
            "const:398:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582af8",
      "incomplete_value": false,
      "site": "00582b00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:a78:8"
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
      "00584d30",
      "DATA",
      [
        "storage",
        "00c6da78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00584d30",
      "DATA",
      [
        "storage",
        "00c71398",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ae8.md#insn-00582af4) · [`00582af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ae8.md#insn-00582af8) · [`00582b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ae8.md#insn-00582b04)
- 新版 [`00584d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d18.md#insn-00584d24) · [`00584d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d18.md#insn-00584d28) · [`00584d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d18.md#insn-00584d34)

~~~diff
- 00582af4 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00584d24 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00582af4 bytes 483700f0
+ 00584d24 bytes 683700b0
- 00582af8 ["COPY", "tmp:0:8", ["const:a78:8"]]
- 00582af8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00582af8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00582af8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00584d28 ["COPY", "tmp:0:8", ["const:398:8"]]
+ 00584d28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00584d28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00584d28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00582af8 bytes 08e12991
+ 00584d28 bytes 08610e91
- 00582b04 ["INT_ADD", "register:40f0:8", ["const:582b04:8", "const:4:8"]]
- 00582b04 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00584d34 ["INT_ADD", "register:40f0:8", ["const:584d34:8", "const:4:8"]]
+ 00584d34 ["CALL", null, ["callee:00c5caf0:8"]]
- 00582b04 bytes b3591b94
+ 00584d34 bytes 6f5f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78e16c185d6ac37bcd4f89aff57f681b"></a>

### [`00582b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md) → [`00584d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d58.md) FUN_00584d58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00581da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581da4.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)
- 新版 呼出元 1件 [`00583fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583fd4.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da40.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.70% / 新版 97.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00584d88",
      "incomplete_value": false,
      "site": "00584d88",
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
            "const:3e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582b58",
      "incomplete_value": false,
      "site": "00582b58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "00584d88",
      "DATA",
      [
        "storage",
        "00c6dac8",
        null,
        "undefined *"
      ]
    ],
    [
      "00584db0",
      "DATA",
      [
        "storage",
        "0035444d",
        null,
        "dword"
      ]
    ]
  ],
  "added": [
    [
      "00584d88",
      "DATA",
      [
        "storage",
        "00c713e8",
        null,
        "undefined *"
      ]
    ],
    [
      "00584db0",
      "DATA",
      [
        "storage",
        "0035444d",
        null,
        "byte[43]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md#insn-00582b44) · [`00582b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md#insn-00582b48) · [`00582b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582b28.md#insn-00582b90)
- 新版 [`00584d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d58.md#insn-00584d74) · [`00584d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d58.md#insn-00584d78) · [`00584dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584d58.md#insn-00584dc0)

~~~diff
- 00582b44 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00584d74 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00582b44 bytes 493700f0
+ 00584d74 bytes 693700b0
- 00582b48 ["COPY", "tmp:0:8", ["const:ac8:8"]]
- 00582b48 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00582b48 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00582b48 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00584d78 ["COPY", "tmp:0:8", ["const:3e8:8"]]
+ 00584d78 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00584d78 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00584d78 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00582b48 bytes 29212b91
+ 00584d78 bytes 29a10f91
- 00582b90 ["INT_ADD", "register:40f0:8", ["const:582b90:8", "const:4:8"]]
- 00582b90 ["CALL", null, ["callee:00c5da40:8"]]
+ 00584dc0 ["INT_ADD", "register:40f0:8", ["const:584dc0:8", "const:4:8"]]
+ 00584dc0 ["CALL", null, ["callee:00c5da40:8"]]
- 00582b90 bytes 645d1b94
+ 00584dc0 bytes 20631b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2336fed472cf3f5302d0d5274d548a7e"></a>

### [`00582ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ce0.md) → [`00584f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584f10.md) FUN_00584f10

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00584f20",
      "incomplete_value": false,
      "site": "00584f20",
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
            "const:3e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582cf0",
      "incomplete_value": false,
      "site": "00582cf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "00584f20",
      "DATA",
      [
        "storage",
        "00c6dac8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00584f20",
      "DATA",
      [
        "storage",
        "00c713e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ce0.md#insn-00582ce8) · [`00582cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ce0.md#insn-00582cec)
- 新版 [`00584f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584f10.md#insn-00584f18) · [`00584f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584f10.md#insn-00584f1c)

~~~diff
- 00582ce8 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00584f18 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00582ce8 bytes 493700f0
+ 00584f18 bytes 693700b0
- 00582cec ["COPY", "tmp:0:8", ["const:ac8:8"]]
- 00582cec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00582cec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00582cec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00584f1c ["COPY", "tmp:0:8", ["const:3e8:8"]]
+ 00584f1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00584f1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00584f1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00582cec bytes 29212b91
+ 00584f1c bytes 29a10f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1a11d7ab8e7d2d580b011412d8df624"></a>

### [`00582d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582d08.md) → [`00584f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584f38.md) FUN_00584f38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00584f44",
      "incomplete_value": false,
      "site": "00584f44",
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
            "const:3e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00582d14",
      "incomplete_value": false,
      "site": "00582d14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ac8:8"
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
      "00584f44",
      "DATA",
      [
        "storage",
        "00c6dac8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00584f44",
      "DATA",
      [
        "storage",
        "00c713e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00582d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582d08.md#insn-00582d0c) · [`00582d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582d08.md#insn-00582d10) · [`00582d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582d08.md#insn-00582d38)
- 新版 [`00584f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584f38.md#insn-00584f3c) · [`00584f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584f38.md#insn-00584f40) · [`00584f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584f38.md#insn-00584f68)

~~~diff
- 00582d0c ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00584f3c ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00582d0c bytes 493700f0
+ 00584f3c bytes 693700b0
- 00582d10 ["COPY", "tmp:0:8", ["const:ac8:8"]]
- 00582d10 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00582d10 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00582d10 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00584f40 ["COPY", "tmp:0:8", ["const:3e8:8"]]
+ 00584f40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00584f40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00584f40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00582d10 bytes 29212b91
+ 00584f40 bytes 29a10f91
- 00582d38 ["COPY", "register:0:8", ["register:4048:8"]]
- 00582d38 ["INT_ADD", "register:40f0:8", ["const:582d38:8", "const:4:8"]]
- 00582d38 ["CALLIND", null, ["register:0:8"]]
+ 00584f68 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00584f68 ["INT_ADD", "register:40f0:8", ["const:584f68:8", "const:4:8"]]
+ 00584f68 ["CALLIND", null, ["register:0:8"]]
- 00582d38 bytes 20013fd6
+ 00584f68 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bde50d95379280b38f5e1929f459baea"></a>

### [`00583000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583000.md) → [`00585230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585230.md) FUN_00585230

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
      "definition_site": "00585234",
      "incomplete_value": false,
      "site": "00585238",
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
            "const:440:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583004",
      "incomplete_value": false,
      "site": "00583008",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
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
      "00585238",
      "DATA",
      [
        "storage",
        "00c6db20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00585238",
      "DATA",
      [
        "storage",
        "00c71440",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583000.md#insn-00583000) · [`00583004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583000.md#insn-00583004)
- 新版 [`00585230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585230.md#insn-00585230) · [`00585234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585230.md#insn-00585234)

~~~diff
- 00583000 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00585230 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00583000 bytes 483700d0
+ 00585230 bytes 68370090
- 00583004 ["COPY", "tmp:0:8", ["const:b20:8"]]
- 00583004 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00583004 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00583004 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00585234 ["COPY", "tmp:0:8", ["const:440:8"]]
+ 00585234 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00585234 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00585234 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00583004 bytes 08812c91
+ 00585234 bytes 08011191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ed6b5fc7fc9cc6cf250daea20e92c3a"></a>

### [`00583010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583010.md) → [`00585240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585240.md) FUN_00585240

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
      "definition_site": "00585250",
      "incomplete_value": false,
      "site": "00585258",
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
            "const:440:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583020",
      "incomplete_value": false,
      "site": "00583028",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b20:8"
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
      "00585258",
      "DATA",
      [
        "storage",
        "00c6db20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00585258",
      "DATA",
      [
        "storage",
        "00c71440",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058301c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583010.md#insn-0058301c) · [`00583020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583010.md#insn-00583020) · [`0058302c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583010.md#insn-0058302c)
- 新版 [`0058524c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585240.md#insn-0058524c) · [`00585250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585240.md#insn-00585250) · [`0058525c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585240.md#insn-0058525c)

~~~diff
- 0058301c ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058524c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058301c bytes 483700d0
+ 0058524c bytes 68370090
- 00583020 ["COPY", "tmp:0:8", ["const:b20:8"]]
- 00583020 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00583020 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00583020 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00585250 ["COPY", "tmp:0:8", ["const:440:8"]]
+ 00585250 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00585250 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00585250 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00583020 bytes 08812c91
+ 00585250 bytes 08011191
- 0058302c ["INT_ADD", "register:40f0:8", ["const:58302c:8", "const:4:8"]]
- 0058302c ["CALL", null, ["callee:00c5caf0:8"]]
+ 0058525c ["INT_ADD", "register:40f0:8", ["const:58525c:8", "const:4:8"]]
+ 0058525c ["CALL", null, ["callee:00c5caf0:8"]]
- 0058302c bytes 69581b94
+ 0058525c bytes 255e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80cfa2d0185ef84aaa8a847bea1cadeb"></a>

### [`00583050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md) → [`00585280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585280.md) FUN_00585280

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00581e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581e18.md) · 呼出先 4件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1c0.md)
- 新版 呼出元 1件 [`00584048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584048.md) · 呼出先 4件 [`004befa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.53% / 新版 92.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005852b8",
      "incomplete_value": false,
      "site": "005852b8",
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
            "const:490:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583088",
      "incomplete_value": false,
      "site": "00583088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b70:8"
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
      "definition_site": "005852e8",
      "incomplete_value": true,
      "site": "005852e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:662:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005830b8",
      "incomplete_value": true,
      "site": "005830b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a24:8"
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
      "definition_site": "005853a4",
      "incomplete_value": true,
      "site": "005853a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dac:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583174",
      "incomplete_value": true,
      "site": "00583174",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:12c:8"
              ]
            ]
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
      "005852b8",
      "DATA",
      [
        "storage",
        "00c6db70",
        null,
        "undefined *"
      ]
    ],
    [
      "005852d8",
      "READ",
      [
        "storage",
        "002a7a24",
        null,
        "string"
      ]
    ],
    [
      "00585390",
      "READ",
      [
        "storage",
        "002a212c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005852b8",
      "DATA",
      [
        "storage",
        "00c71490",
        null,
        "undefined *"
      ]
    ],
    [
      "005852d8",
      "READ",
      [
        "storage",
        "002a8662",
        null,
        "string"
      ]
    ],
    [
      "00585390",
      "READ",
      [
        "storage",
        "002a2dac",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md#insn-00583078) · [`0058307c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md#insn-0058307c) · [`0058309c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583050.md#insn-0058309c)
- 新版 [`005852a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585280.md#insn-005852a8) · [`005852ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585280.md#insn-005852ac) · [`005852cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585280.md#insn-005852cc)

~~~diff
- 00583078 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 005852a8 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00583078 bytes 493700d0
+ 005852a8 bytes 69370090
- 0058307c ["COPY", "tmp:0:8", ["const:b70:8"]]
- 0058307c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058307c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058307c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005852ac ["COPY", "tmp:0:8", ["const:490:8"]]
+ 005852ac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005852ac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005852ac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058307c bytes 29c12d91
+ 005852ac bytes 29411291
- 0058309c ["COPY", "register:4048:8", ["const:2a7000:8"]]
+ 005852cc ["COPY", "register:4048:8", ["const:2a8000:8"]]
- 0058309c bytes 29e9ff90
+ 005852cc bytes 09e9fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a83c948eae0a8ec93d2e9b3d6cfef0c7"></a>

### [`0058336c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058336c.md) → [`0058559c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058559c.md) FUN_0058559c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005855ac",
      "incomplete_value": false,
      "site": "005855ac",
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
            "const:490:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058337c",
      "incomplete_value": false,
      "site": "0058337c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b70:8"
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
      "005855ac",
      "DATA",
      [
        "storage",
        "00c6db70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005855ac",
      "DATA",
      [
        "storage",
        "00c71490",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058336c.md#insn-00583374) · [`00583378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058336c.md#insn-00583378)
- 新版 [`005855a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058559c.md#insn-005855a4) · [`005855a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058559c.md#insn-005855a8)

~~~diff
- 00583374 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 005855a4 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00583374 bytes 493700d0
+ 005855a4 bytes 69370090
- 00583378 ["COPY", "tmp:0:8", ["const:b70:8"]]
- 00583378 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00583378 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00583378 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005855a8 ["COPY", "tmp:0:8", ["const:490:8"]]
+ 005855a8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005855a8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005855a8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00583378 bytes 29c12d91
+ 005855a8 bytes 29411291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5bc1ac74f0cfa1379065efc40d01233"></a>

### [`00583394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583394.md) → [`005855c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005855c4.md) FUN_005855c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "005855d0",
      "incomplete_value": false,
      "site": "005855d0",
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
            "const:490:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005833a0",
      "incomplete_value": false,
      "site": "005833a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:b70:8"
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
      "005855d0",
      "DATA",
      [
        "storage",
        "00c6db70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005855d0",
      "DATA",
      [
        "storage",
        "00c71490",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583394.md#insn-00583398) · [`0058339c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583394.md#insn-0058339c) · [`005833c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583394.md#insn-005833c4)
- 新版 [`005855c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005855c4.md#insn-005855c8) · [`005855cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005855c4.md#insn-005855cc) · [`005855f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005855c4.md#insn-005855f4)

~~~diff
- 00583398 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 005855c8 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00583398 bytes 493700d0
+ 005855c8 bytes 69370090
- 0058339c ["COPY", "tmp:0:8", ["const:b70:8"]]
- 0058339c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058339c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058339c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005855cc ["COPY", "tmp:0:8", ["const:490:8"]]
+ 005855cc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005855cc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005855cc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058339c bytes 29c12d91
+ 005855cc bytes 29411291
- 005833c4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005833c4 ["INT_ADD", "register:40f0:8", ["const:5833c4:8", "const:4:8"]]
- 005833c4 ["CALLIND", null, ["register:0:8"]]
+ 005855f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005855f4 ["INT_ADD", "register:40f0:8", ["const:5855f4:8", "const:4:8"]]
+ 005855f4 ["CALLIND", null, ["register:0:8"]]
- 005833c4 bytes 20013fd6
+ 005855f4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5dd539a85d20e98c60c541decaca326"></a>

### [`00583828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md) → [`00585a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585a58.md) FUN_00585a58

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00583990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`00585bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585bc0.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00585a78",
      "incomplete_value": false,
      "site": "00585a78",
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
            "const:518:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583848",
      "incomplete_value": false,
      "site": "00583848",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bf8:8"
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
      "00585a78",
      "DATA",
      [
        "storage",
        "00c6dbf8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00585a78",
      "DATA",
      [
        "storage",
        "00c71518",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058383c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md#insn-0058383c) · [`00583840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md#insn-00583840) · [`00583884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md#insn-00583884)
- 新版 [`00585a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585a58.md#insn-00585a6c) · [`00585a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585a58.md#insn-00585a70) · [`00585ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585a58.md#insn-00585ab4)

~~~diff
- 0058383c ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00585a6c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058383c bytes 483700d0
+ 00585a6c bytes 68370090
- 00583840 ["COPY", "tmp:0:8", ["const:bf8:8"]]
- 00583840 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00583840 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00583840 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00585a70 ["COPY", "tmp:0:8", ["const:518:8"]]
+ 00585a70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00585a70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00585a70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00583840 bytes 08e12f91
+ 00585a70 bytes 08611491
- 00583884 ["INT_ADD", "register:40f0:8", ["const:583884:8", "const:4:8"]]
- 00583884 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00585ab4 ["INT_ADD", "register:40f0:8", ["const:585ab4:8", "const:4:8"]]
+ 00585ab4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00583884 bytes 83e1fa97
+ 00585ab4 bytes 83e1fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1874bdc5e13cd5a33a476501c2a1bdee"></a>

### [`00583990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md) → [`00585bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585bc0.md) FUN_00585bc0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`005620a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a0.md) · 呼出先 2件 [`00583828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583828.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005642d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00564/005642d0.md) · 呼出先 2件 [`00585a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585a58.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00585bfc",
      "incomplete_value": false,
      "site": "00585c08",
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
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005839cc",
      "incomplete_value": false,
      "site": "005839d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d38:8"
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
      "00585c08",
      "DATA",
      [
        "storage",
        "00c6dd38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00585c08",
      "DATA",
      [
        "storage",
        "00c71658",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005839c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md#insn-005839c0) · [`005839c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md#insn-005839c8) · [`005839cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583990.md#insn-005839cc)
- 新版 [`00585bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585bc0.md#insn-00585bf0) · [`00585bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585bc0.md#insn-00585bf8) · [`00585bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585bc0.md#insn-00585bfc)

~~~diff
- 005839c0 ["INT_ADD", "register:40f0:8", ["const:5839c0:8", "const:4:8"]]
- 005839c0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00585bf0 ["INT_ADD", "register:40f0:8", ["const:585bf0:8", "const:4:8"]]
+ 00585bf0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005839c0 bytes 00561b94
+ 00585bf0 bytes bc5b1b94
- 005839c8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00585bf8 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005839c8 bytes 483700d0
+ 00585bf8 bytes 68370090
- 005839cc ["COPY", "tmp:0:8", ["const:d38:8"]]
- 005839cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005839cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005839cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00585bfc ["COPY", "tmp:0:8", ["const:658:8"]]
+ 00585bfc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00585bfc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00585bfc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005839cc bytes 08e13491
+ 00585bfc bytes 08611991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-983bd125cb3a01dcffdb4aea6ac278d5"></a>

### [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) → [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) FUN_00585e4c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00583c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c14.md) [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 25件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00584148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md) [`00587498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 2件 [`00585e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e44.md) [`00586ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md) · 呼出先 25件 [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00586378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586378.md) [`005896c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005896c8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.01% / 新版 94.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00585ed4",
      "incomplete_value": true,
      "site": "00585ee8",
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
                "const:3e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583ca4",
      "incomplete_value": true,
      "site": "00583cb8",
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
                "const:730:8"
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
      "definition_site": "00585ee0",
      "incomplete_value": true,
      "site": "00585ef0",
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00583cb0",
      "incomplete_value": true,
      "site": "00583cc0",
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
                "const:40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 23,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00585ee0",
      "incomplete_value": true,
      "site": "00585ef0",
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
      "definition_site": "00583cb0",
      "incomplete_value": true,
      "site": "00583cc0",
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
      "00585ea4",
      "READ",
      [
        "storage",
        "002ad8f5",
        null,
        "string"
      ]
    ],
    [
      "00585eac",
      "READ",
      [
        "storage",
        "002ad8fb",
        null,
        "string"
      ]
    ],
    [
      "00585ed4",
      "READ",
      [
        "storage",
        "002c2730",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00585ea4",
      "READ",
      [
        "storage",
        "002ae596",
        null,
        "string"
      ]
    ],
    [
      "00585eac",
      "READ",
      [
        "storage",
        "002ae59c",
        null,
        "string"
      ]
    ],
    [
      "00585ed4",
      "READ",
      [
        "storage",
        "002c33e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00583fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md#insn-00583fb0) · [`00583c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md#insn-00583c5c) · [`00583c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md#insn-00583c64)
- 新版 [`005861e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md#insn-005861e0) · [`00585e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md#insn-00585e8c) · [`00585e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md#insn-00585e94)

~~~diff
- 00583fb0 ["INT_ADD", "register:40f0:8", ["const:583fb0:8", "const:4:8"]]
- 00583fb0 ["CALL", null, ["callee:005896c8:8"]]
+ 005861e0 ["INT_ADD", "register:40f0:8", ["const:5861e0:8", "const:4:8"]]
+ 005861e0 ["CALL", null, ["callee:005896c8:8"]]
- 00583fb0 bytes 3a0d0094
+ 005861e0 bytes 3a0d0094
- 00583c5c ["INT_ADD", "register:40f0:8", ["const:583c5c:8", "const:4:8"]]
- 00583c5c ["CALL", null, ["callee:0058b40c:8"]]
+ 00585e8c ["INT_ADD", "register:40f0:8", ["const:585e8c:8", "const:4:8"]]
+ 00585e8c ["CALL", null, ["callee:0058b40c:8"]]
- 00583c5c bytes 60150094
+ 00585e8c bytes 60150094
- 00583c64 ["INT_ADD", "register:40f0:8", ["const:583c64:8", "const:4:8"]]
- 00583c64 ["CALL", null, ["callee:0058b6fc:8"]]
+ 00585e94 ["INT_ADD", "register:40f0:8", ["const:585e94:8", "const:4:8"]]
+ 00585e94 ["CALL", null, ["callee:0058b6fc:8"]]
- 00583c64 bytes 1a160094
+ 00585e94 bytes 1a160094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e25a8e266386147ceaf487a87155637b"></a>

### [`00584148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md) → [`00586378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586378.md) FUN_00586378

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 2件 [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.34% / 新版 98.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00586488",
      "incomplete_value": false,
      "site": "00586490",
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
            "const:e5e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584258",
      "incomplete_value": false,
      "site": "00584260",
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
            "const:1de:8"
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
      "definition_site": "005864ec",
      "incomplete_value": false,
      "site": "005864f4",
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
            "const:a15:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005842bc",
      "incomplete_value": false,
      "site": "005842c4",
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
            "const:d5e:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00586550",
      "incomplete_value": false,
      "site": "00586558",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ad000:8"
          ],
          [
            "leaf",
            "const:582:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584320",
      "incomplete_value": false,
      "site": "00584328",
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
            "const:902:8"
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
      "00586488",
      "PARAM",
      [
        "storage",
        "002a01de",
        null,
        "string"
      ]
    ],
    [
      "005864ec",
      "PARAM",
      [
        "storage",
        "002b0d5e",
        null,
        "string"
      ]
    ],
    [
      "00586550",
      "PARAM",
      [
        "storage",
        "002ac902",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00586488",
      "PARAM",
      [
        "storage",
        "002a0e5e",
        null,
        "string"
      ]
    ],
    [
      "005864ec",
      "PARAM",
      [
        "storage",
        "002b1a15",
        null,
        "string"
      ]
    ],
    [
      "00586550",
      "PARAM",
      [
        "storage",
        "002ad582",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00584260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md#insn-00584260) · [`005842c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md#insn-005842c4) · [`00584328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md#insn-00584328)
- 新版 [`00586490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586378.md#insn-00586490) · [`005864f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586378.md#insn-005864f4) · [`00586558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586378.md#insn-00586558)

~~~diff
- 00584260 ["INT_ADD", "register:40f0:8", ["const:584260:8", "const:4:8"]]
- 00584260 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00586490 ["INT_ADD", "register:40f0:8", ["const:586490:8", "const:4:8"]]
+ 00586490 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00584260 bytes 10541b94
+ 00586490 bytes cc591b94
- 005842c4 ["INT_ADD", "register:40f0:8", ["const:5842c4:8", "const:4:8"]]
- 005842c4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 005864f4 ["INT_ADD", "register:40f0:8", ["const:5864f4:8", "const:4:8"]]
+ 005864f4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 005842c4 bytes f7531b94
+ 005864f4 bytes b3591b94
- 00584328 ["INT_ADD", "register:40f0:8", ["const:584328:8", "const:4:8"]]
- 00584328 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00586558 ["INT_ADD", "register:40f0:8", ["const:586558:8", "const:4:8"]]
+ 00586558 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00584328 bytes de531b94
+ 00586558 bytes 9a591b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f39c8356d8d310a2497c0e34d591c62"></a>

### [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) → [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) FUN_0058674c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00584514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584514.md) · 呼出先 27件 [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) [`00584148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584148.md) [`00586b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md) [`00586ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md) [`005875bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md)
- 新版 呼出元 1件 [`00586744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586744.md) · 呼出先 27件 [`00578858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/00578858.md) [`00586378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586378.md) [`00588db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588db0.md) [`00588f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588f14.md) [`005897ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005897ec.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 97.01% / 新版 97.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005867e4",
      "incomplete_value": true,
      "site": "005867f0",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:3e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005845b4",
      "incomplete_value": true,
      "site": "005845c0",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:730:8"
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
      "definition_site": "00586ac0",
      "incomplete_value": false,
      "site": "00586ad0",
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
            "const:3b8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584890",
      "incomplete_value": false,
      "site": "005848a0",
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
            "const:678:8"
          ]
        ]
      ]
    },
    "ordinal": 33,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005867b0",
      "READ",
      [
        "storage",
        "002ad8f5",
        null,
        "string"
      ]
    ],
    [
      "005867b8",
      "READ",
      [
        "storage",
        "002ad8fb",
        null,
        "string"
      ]
    ],
    [
      "005867e0",
      "READ",
      [
        "storage",
        "002a43cf",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005867b0",
      "READ",
      [
        "storage",
        "002ae596",
        null,
        "string"
      ]
    ],
    [
      "005867b8",
      "READ",
      [
        "storage",
        "002ae59c",
        null,
        "string"
      ]
    ],
    [
      "005867e0",
      "READ",
      [
        "storage",
        "002a509a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005848a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md#insn-005848a0) · [`00584568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md#insn-00584568) · [`00584570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md#insn-00584570)
- 新版 [`00586ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md#insn-00586ad0) · [`00586798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md#insn-00586798) · [`005867a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md#insn-005867a0)

~~~diff
- 005848a0 ["INT_ADD", "register:40f0:8", ["const:5848a0:8", "const:4:8"]]
- 005848a0 ["CALL", null, ["callee:005897ec:8"]]
+ 00586ad0 ["INT_ADD", "register:40f0:8", ["const:586ad0:8", "const:4:8"]]
+ 00586ad0 ["CALL", null, ["callee:005897ec:8"]]
- 005848a0 bytes 470b0094
+ 00586ad0 bytes 470b0094
- 00584568 ["INT_ADD", "register:40f0:8", ["const:584568:8", "const:4:8"]]
- 00584568 ["CALL", null, ["callee:0058b40c:8"]]
+ 00586798 ["INT_ADD", "register:40f0:8", ["const:586798:8", "const:4:8"]]
+ 00586798 ["CALL", null, ["callee:0058b40c:8"]]
- 00584568 bytes 1d130094
+ 00586798 bytes 1d130094
- 00584570 ["INT_ADD", "register:40f0:8", ["const:584570:8", "const:4:8"]]
- 00584570 ["CALL", null, ["callee:0058b6fc:8"]]
+ 005867a0 ["INT_ADD", "register:40f0:8", ["const:5867a0:8", "const:4:8"]]
+ 005867a0 ["CALL", null, ["callee:0058b6fc:8"]]
- 00584570 bytes d7130094
+ 005867a0 bytes d7130094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3b3d4f110ffb40e8246cb2c8ba53b03"></a>

### [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) → [`00586ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md) FUN_00586ed8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`005877d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877d8.md) [`00587838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md) [`00587bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0045cc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc74.md) [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) [`00589a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a08.md) [`00589a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a68.md) [`00589dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589dec.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00586f1c",
      "incomplete_value": false,
      "site": "00586f24",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584cec",
      "incomplete_value": false,
      "site": "00584cf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "definition_site": "00586f48",
      "incomplete_value": false,
      "site": "00586f50",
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
            "const:6f8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584d18",
      "incomplete_value": false,
      "site": "00584d20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00586fb8",
      "incomplete_value": false,
      "site": "00586fb8",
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
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00584d88",
      "incomplete_value": false,
      "site": "00584d88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "00586f24",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ],
    [
      "00586f50",
      "DATA",
      [
        "storage",
        "00c6ddd8",
        null,
        "pointer"
      ]
    ],
    [
      "00586fb8",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00586f24",
      "DATA",
      [
        "storage",
        "00c716a8",
        null,
        "pointer"
      ]
    ],
    [
      "00586f50",
      "DATA",
      [
        "storage",
        "00c716f8",
        null,
        "pointer"
      ]
    ],
    [
      "00586fb8",
      "DATA",
      [
        "storage",
        "00c71740",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00584ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md#insn-00584ce0) · [`00584ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md#insn-00584ce8) · [`00584cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md#insn-00584cec)
- 新版 [`00586f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md#insn-00586f10) · [`00586f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md#insn-00586f18) · [`00586f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/00586ed8.md#insn-00586f1c)

~~~diff
- 00584ce0 ["INT_ADD", "register:40f0:8", ["const:584ce0:8", "const:4:8"]]
- 00584ce0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00586f10 ["INT_ADD", "register:40f0:8", ["const:586f10:8", "const:4:8"]]
+ 00586f10 ["CALL", null, ["callee:00c5cae0:8"]]
- 00584ce0 bytes 38511b94
+ 00586f10 bytes f4561b94
- 00584ce8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00586f18 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00584ce8 bytes 483700b0
+ 00586f18 bytes 483700f0
- 00584cec ["COPY", "tmp:0:8", ["const:d88:8"]]
- 00584cec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00584cec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00584cec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00586f1c ["COPY", "tmp:0:8", ["const:6a8:8"]]
+ 00586f1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00586f1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00586f1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00584cec bytes 08213691
+ 00586f1c bytes 08a11a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfb895181b5ea16c0f778a99975c4d42"></a>

### [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) → [`0058796c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058796c.md) FUN_0058796c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) [`0058693c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058693c.md) · 呼出先 10件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00588284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md) [`005882d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md) [`00588464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md)
- 新版 呼出元 2件 [`00587c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md) [`00588b6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588b6c.md) · 呼出先 10件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`0058a4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a4b4.md) [`0058a504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a504.md) [`0058a694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a694.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 92.00% / 新版 92.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `call_argument_candidate` 2件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00587b98",
      "incomplete_value": true,
      "site": "00587b98",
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
            "const:3a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00585968",
      "incomplete_value": true,
      "site": "00585968",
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
            "const:660:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0058799c",
      "incomplete_value": true,
      "site": "0058799c",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058576c",
      "incomplete_value": true,
      "site": "0058576c",
      "value": [
        "INT_EQUAL",
        "1",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00587a2c",
      "incomplete_value": true,
      "site": "00587a2c",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005857fc",
      "incomplete_value": true,
      "site": "005857fc",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 8,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00587998",
      "READ",
      [
        "storage",
        "00ca7680",
        null,
        "undefined8"
      ]
    ],
    [
      "005879e0",
      "READ",
      [
        "storage",
        "00ca7730",
        null,
        "undefined8"
      ]
    ],
    [
      "00587a04",
      "PARAM",
      [
        "storage",
        "00ca7678",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00587998",
      "READ",
      [
        "storage",
        "00cab3c0",
        null,
        "undefined8"
      ]
    ],
    [
      "005879e0",
      "READ",
      [
        "storage",
        "00cab470",
        null,
        "undefined8"
      ]
    ],
    [
      "00587a04",
      "PARAM",
      [
        "storage",
        "00cab3b8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005857dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md#insn-005857dc) · [`00585894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md#insn-00585894) · [`00585968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md#insn-00585968)
- 新版 [`00587a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058796c.md#insn-00587a0c) · [`00587ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058796c.md#insn-00587ac4) · [`00587b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058796c.md#insn-00587b98)

~~~diff
- 005857dc ["INT_ADD", "register:40f0:8", ["const:5857dc:8", "const:4:8"]]
- 005857dc ["CALL", null, ["callee:0058a694:8"]]
+ 00587a0c ["INT_ADD", "register:40f0:8", ["const:587a0c:8", "const:4:8"]]
+ 00587a0c ["CALL", null, ["callee:0058a694:8"]]
- 005857dc bytes 220b0094
+ 00587a0c bytes 220b0094
- 00585894 ["INT_ADD", "register:40f0:8", ["const:585894:8", "const:4:8"]]
- 00585894 ["CALL", null, ["callee:0058a504:8"]]
+ 00587ac4 ["INT_ADD", "register:40f0:8", ["const:587ac4:8", "const:4:8"]]
+ 00587ac4 ["CALL", null, ["callee:0058a504:8"]]
- 00585894 bytes 900a0094
+ 00587ac4 bytes 900a0094
- 00585968 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:660:8"]]
- 00585968 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00587b98 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:3a0:8"]]
+ 00587b98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00585968 bytes 283103f9
+ 00587b98 bytes 28d101f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6a52089979c0167f6a003d0aee6159d"></a>

### [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) → [`00587c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md) Java_jp_co_ponos_battlecats_MyActivity_newResponse

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 17件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0057e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md) [`00582180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582180.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00580630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580630.md) [`005843b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/005843b0.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 97.75% / 新版 97.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_destination` 1件, `store_value` 1件

アドレスに依存する影響 `branch_value` 3件, `store_condition` 7件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00587dc8",
      "incomplete_value": false,
      "site": "00587dd4",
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
            "const:160:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00585b98",
      "incomplete_value": false,
      "site": "00585ba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:840:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00588168",
      "incomplete_value": true,
      "site": "00588168",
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
            "const:3a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00585f38",
      "incomplete_value": true,
      "site": "00585f38",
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
            "const:660:8"
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00587cb4",
      "incomplete_value": true,
      "site": "00587cb4",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00585a84",
      "incomplete_value": true,
      "site": "00585a84",
      "value": [
        "INT_EQUAL",
        "1",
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


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00587cac",
      "READ",
      [
        "storage",
        "00ca7668",
        null,
        "undefined8"
      ]
    ],
    [
      "00587cf8",
      "READ",
      [
        "storage",
        "00ca76b8",
        null,
        "undefined8"
      ]
    ],
    [
      "00587dd4",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00587cac",
      "READ",
      [
        "storage",
        "00cab3a8",
        null,
        "undefined8"
      ]
    ],
    [
      "00587cf8",
      "READ",
      [
        "storage",
        "00cab3f8",
        null,
        "undefined8"
      ]
    ],
    [
      "00587dd4",
      "DATA",
      [
        "storage",
        "00c71160",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00585f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md#insn-00585f38) · [`00585a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md#insn-00585a5c) · [`00585a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md#insn-00585a60)
- 新版 [`00588168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md#insn-00588168) · [`00587c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md#insn-00587c8c) · [`00587c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md#insn-00587c90)

~~~diff
- 00585f38 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:660:8"]]
- 00585f38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 00588168 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:3a0:8"]]
+ 00588168 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00585f38 bytes 283103f9
+ 00588168 bytes 28d101f9
- 00585a5c ["COPY", "register:40d0:8", ["const:ca7000:8"]]
+ 00587c8c ["COPY", "register:40d0:8", ["const:cab000:8"]]
- 00585a5c bytes 1a3900d0
+ 00587c8c bytes 3a390090
- 00585a60 ["COPY", "tmp:0:8", ["const:668:8"]]
- 00585a60 ["INT_CARRY", "register:105:1", ["register:40d0:8", "tmp:0:8"]]
- 00585a60 ["INT_SCARRY", "register:106:1", ["register:40d0:8", "tmp:0:8"]]
- 00585a60 ["INT_ADD", "tmp:1:8", ["register:40d0:8", "tmp:0:8"]]
+ 00587c90 ["COPY", "tmp:0:8", ["const:3a8:8"]]
+ 00587c90 ["INT_CARRY", "register:105:1", ["register:40d0:8", "tmp:0:8"]]
+ 00587c90 ["INT_SCARRY", "register:106:1", ["register:40d0:8", "tmp:0:8"]]
+ 00587c90 ["INT_ADD", "tmp:1:8", ["register:40d0:8", "tmp:0:8"]]
- 00585a60 bytes 5aa31991
+ 00587c90 bytes 5aa30e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e77ca1444337707be13e658437366b48"></a>

### [`00586280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md) → [`005884b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005884b0.md) Java_jp_co_ponos_battlecats_MyActivity_onResponseCodeHeaders

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`005860c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md) [`005886c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md) [`00589cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589cc4.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`005882f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005882f0.md) [`0058a8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a8f4.md) [`0058bef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bef4.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.50% / 新版 96.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005884e4",
      "incomplete_value": true,
      "site": "005884e4",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005862b4",
      "incomplete_value": true,
      "site": "005862b4",
      "value": [
        "INT_EQUAL",
        "1",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "005885fc",
      "incomplete_value": true,
      "site": "005885fc",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005863cc",
      "incomplete_value": true,
      "site": "005863cc",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 12,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "005863cc"
      ],
      [
        "FALL_THROUGH",
        "005885fc"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "005885fc",
      "incomplete_value": true,
      "site": "0058861c",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005863cc",
      "incomplete_value": true,
      "site": "005863ec",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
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
      "005884dc",
      "READ",
      [
        "storage",
        "00ca7680",
        null,
        "undefined8"
      ]
    ],
    [
      "00588538",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ],
    [
      "005885f4",
      "READ",
      [
        "storage",
        "00ca7620",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "005884dc",
      "READ",
      [
        "storage",
        "00cab3c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00588538",
      "READ",
      [
        "storage",
        "00cab410",
        null,
        "undefined4"
      ]
    ],
    [
      "005885f4",
      "READ",
      [
        "storage",
        "00cab360",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005862a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md#insn-005862a4) · [`005862a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md#insn-005862a8) · [`005862b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md#insn-005862b8)
- 新版 [`005884d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005884b0.md#insn-005884d4) · [`005884d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005884b0.md#insn-005884d8) · [`005884e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005884b0.md#insn-005884e8)

~~~diff
- 005862a4 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 005884d4 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 005862a4 bytes 083900b0
+ 005884d4 bytes 083900f0
- 005862a8 ["COPY", "tmp:0:8", ["const:680:8"]]
- 005862a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005862a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005862a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005884d8 ["COPY", "tmp:0:8", ["const:3c0:8"]]
+ 005884d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005884d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005884d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005862a8 bytes 08011a91
+ 005884d8 bytes 08010f91
- 005862b8 ["COPY", "register:40b0:8", ["const:ca7000:8"]]
+ 005884e8 ["COPY", "register:40b0:8", ["const:cab000:8"]]
- 005862b8 bytes 163900b0
+ 005884e8 bytes 163900f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ad446ba878c04e1381b87e3456ffad7"></a>

### [`00586654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md) → [`00588884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588884.md) Java_jp_co_ponos_battlecats_MyActivity_onResponseData

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0057e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e400.md) [`00582180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582180.md) [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00580630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580630.md) [`005843b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/005843b0.md) [`0058c188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c188.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.23% / 新版 96.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005888b4",
      "incomplete_value": true,
      "site": "005888b4",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00586684",
      "incomplete_value": true,
      "site": "00586684",
      "value": [
        "INT_EQUAL",
        "1",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "005889f4",
      "incomplete_value": true,
      "site": "005889f4",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005867c4",
      "incomplete_value": true,
      "site": "005867c4",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 0
  },
  {
    "confidence": "limited",
    "guard": [
      [
        "FALL_THROUGH",
        "005867c4"
      ],
      [
        "FALL_THROUGH",
        "005889f4"
      ]
    ],
    "kind": "store_condition",
    "new": {
      "definition_site": "005889f4",
      "incomplete_value": true,
      "site": "00588a14",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005867c4",
      "incomplete_value": true,
      "site": "005867e4",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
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
      "005888b0",
      "READ",
      [
        "storage",
        "00ca7680",
        null,
        "undefined8"
      ]
    ],
    [
      "00588908",
      "READ",
      [
        "storage",
        "00ca7700",
        null,
        "undefined8"
      ]
    ],
    [
      "00588938",
      "DATA",
      [
        "storage",
        "00c6d840",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005888b0",
      "READ",
      [
        "storage",
        "00cab3c0",
        null,
        "undefined8"
      ]
    ],
    [
      "00588908",
      "READ",
      [
        "storage",
        "00cab440",
        null,
        "undefined8"
      ]
    ],
    [
      "00588938",
      "DATA",
      [
        "storage",
        "00c71160",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00586678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md#insn-00586678) · [`0058667c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md#insn-0058667c) · [`00586688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586654.md#insn-00586688)
- 新版 [`005888a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588884.md#insn-005888a8) · [`005888ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588884.md#insn-005888ac) · [`005888b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588884.md#insn-005888b8)

~~~diff
- 00586678 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 005888a8 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 00586678 bytes 083900b0
+ 005888a8 bytes 083900f0
- 0058667c ["COPY", "tmp:0:8", ["const:680:8"]]
- 0058667c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058667c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058667c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005888ac ["COPY", "tmp:0:8", ["const:3c0:8"]]
+ 005888ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005888ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005888ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058667c bytes 08011a91
+ 005888ac bytes 08010f91
- 00586688 ["COPY", "register:40c0:8", ["const:ca7000:8"]]
+ 005888b8 ["COPY", "register:40c0:8", ["const:cab000:8"]]
- 00586688 bytes 183900b0
+ 005888b8 bytes 183900f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a16f1a7869a36baa5b924241c2ecc4ae"></a>

### [`0058694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md) → [`00588b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588b7c.md) FUN_00588b7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00586a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a4c.md) · 呼出先 4件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00588c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588c7c.md) · 呼出先 4件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588b98",
      "incomplete_value": false,
      "site": "00588b9c",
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
            "const:538:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00586968",
      "incomplete_value": false,
      "site": "0058696c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c18:8"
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
      "00588b9c",
      "DATA",
      [
        "storage",
        "00c6dc18",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00588b9c",
      "DATA",
      [
        "storage",
        "00c71538",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00586964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md#insn-00586964) · [`00586968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md#insn-00586968) · [`005869a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md#insn-005869a4)
- 新版 [`00588b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588b7c.md#insn-00588b94) · [`00588b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588b7c.md#insn-00588b98) · [`00588bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588b7c.md#insn-00588bd4)

~~~diff
- 00586964 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00588b94 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00586964 bytes 283700f0
+ 00588b94 bytes 483700b0
- 00586968 ["COPY", "tmp:0:8", ["const:c18:8"]]
- 00586968 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00586968 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00586968 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00588b98 ["COPY", "tmp:0:8", ["const:538:8"]]
+ 00588b98 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00588b98 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00588b98 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00586968 bytes 08613091
+ 00588b98 bytes 08e11491
- 005869a4 ["INT_ADD", "register:40f0:8", ["const:5869a4:8", "const:4:8"]]
- 005869a4 ["CALL", null, ["callee:00c58950:8"]]
+ 00588bd4 ["INT_ADD", "register:40f0:8", ["const:588bd4:8", "const:4:8"]]
+ 00588bd4 ["CALL", null, ["callee:00c58950:8"]]
- 005869a4 bytes 9f391b94
+ 00588bd4 bytes 5f3f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96d5c3f424b1a6dfdd078d1a0088e4b1"></a>

### [`00586a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md) → [`00588ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588ca0.md) FUN_00588ca0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588cb8",
      "incomplete_value": false,
      "site": "00588cbc",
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
            "const:518:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00586a88",
      "incomplete_value": false,
      "site": "00586a8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bf8:8"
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
      "00588cbc",
      "DATA",
      [
        "storage",
        "00c6dbf8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00588cbc",
      "DATA",
      [
        "storage",
        "00c71518",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00586a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md#insn-00586a84) · [`00586a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md#insn-00586a88) · [`00586abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a70.md#insn-00586abc)
- 新版 [`00588cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588ca0.md#insn-00588cb4) · [`00588cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588ca0.md#insn-00588cb8) · [`00588cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588ca0.md#insn-00588cec)

~~~diff
- 00586a84 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00588cb4 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00586a84 bytes 293700f0
+ 00588cb4 bytes 493700b0
- 00586a88 ["COPY", "tmp:0:8", ["const:bf8:8"]]
- 00586a88 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00586a88 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00586a88 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00588cb8 ["COPY", "tmp:0:8", ["const:518:8"]]
+ 00588cb8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00588cb8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00588cb8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00586a88 bytes 29e12f91
+ 00588cb8 bytes 29611491
- 00586abc ["INT_ADD", "register:40f0:8", ["const:586abc:8", "const:4:8"]]
- 00586abc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00588cec ["INT_ADD", "register:40f0:8", ["const:588cec:8", "const:4:8"]]
+ 00588cec ["CALL", null, ["callee:00c5cb00:8"]]
- 00586abc bytes c9491b94
+ 00588cec bytes 854f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f1a5a01499c358a364a22090a3e6b55"></a>

### [`00586af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md) → [`00588d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588d28.md) FUN_00588d28

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00588d40",
      "incomplete_value": false,
      "site": "00588d44",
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
            "const:518:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00586b10",
      "incomplete_value": false,
      "site": "00586b14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bf8:8"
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
      "00588d44",
      "DATA",
      [
        "storage",
        "00c6dbf8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00588d44",
      "DATA",
      [
        "storage",
        "00c71518",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00586b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md#insn-00586b0c) · [`00586b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md#insn-00586b10) · [`00586b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586af8.md#insn-00586b38)
- 新版 [`00588d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588d28.md#insn-00588d3c) · [`00588d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588d28.md#insn-00588d40) · [`00588d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/00588d28.md#insn-00588d68)

~~~diff
- 00586b0c ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00588d3c ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00586b0c bytes 293700f0
+ 00588d3c bytes 493700b0
- 00586b10 ["COPY", "tmp:0:8", ["const:bf8:8"]]
- 00586b10 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00586b10 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00586b10 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00588d40 ["COPY", "tmp:0:8", ["const:518:8"]]
+ 00588d40 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00588d40 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00588d40 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00586b10 bytes 29e12f91
+ 00588d40 bytes 29611491
- 00586b38 ["INT_ADD", "register:40f0:8", ["const:586b38:8", "const:4:8"]]
- 00586b38 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00588d68 ["INT_ADD", "register:40f0:8", ["const:588d68:8", "const:4:8"]]
+ 00588d68 ["CALL", null, ["callee:00c5cb00:8"]]
- 00586b38 bytes aa491b94
+ 00588d68 bytes 664f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3882833334ca96e02b065813f4bc6473"></a>

### [`00587448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587448.md) → [`00589678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589678.md) FUN_00589678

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
      "definition_site": "0058967c",
      "incomplete_value": false,
      "site": "00589680",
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
            "const:658:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058744c",
      "incomplete_value": false,
      "site": "00587450",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d38:8"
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
      "00589680",
      "DATA",
      [
        "storage",
        "00c6dd38",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00589680",
      "DATA",
      [
        "storage",
        "00c71658",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587448.md#insn-00587448) · [`0058744c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587448.md#insn-0058744c)
- 新版 [`00589678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589678.md#insn-00589678) · [`0058967c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589678.md#insn-0058967c)

~~~diff
- 00587448 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00589678 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00587448 bytes 283700d0
+ 00589678 bytes 48370090
- 0058744c ["COPY", "tmp:0:8", ["const:d38:8"]]
- 0058744c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058744c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058744c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058967c ["COPY", "tmp:0:8", ["const:658:8"]]
+ 0058967c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058967c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058967c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058744c bytes 08e13491
+ 0058967c bytes 08611991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-280facea70d2a9730cd18d2e6abd9099"></a>

### [`00587798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587798.md) → [`005899c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005899c8.md) FUN_005899c8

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
      "definition_site": "005899cc",
      "incomplete_value": false,
      "site": "005899d0",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058779c",
      "incomplete_value": false,
      "site": "005877a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "005899d0",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005899d0",
      "DATA",
      [
        "storage",
        "00c716a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587798.md#insn-00587798) · [`0058779c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587798.md#insn-0058779c)
- 新版 [`005899c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005899c8.md#insn-005899c8) · [`005899cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005899c8.md#insn-005899cc)

~~~diff
- 00587798 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 005899c8 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00587798 bytes 283700d0
+ 005899c8 bytes 48370090
- 0058779c ["COPY", "tmp:0:8", ["const:d88:8"]]
- 0058779c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058779c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058779c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005899cc ["COPY", "tmp:0:8", ["const:6a8:8"]]
+ 005899cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005899cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005899cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058779c bytes 08213691
+ 005899cc bytes 08a11a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c7e56f2176eb1a0318567a7a3ecd811b"></a>

### [`005877a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877a8.md) → [`005899d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005899d8.md) FUN_005899d8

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
      "definition_site": "005899e8",
      "incomplete_value": false,
      "site": "005899f0",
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
            "const:6a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005877b8",
      "incomplete_value": false,
      "site": "005877c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:d88:8"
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
      "005899f0",
      "DATA",
      [
        "storage",
        "00c6dd88",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005899f0",
      "DATA",
      [
        "storage",
        "00c716a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005877b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877a8.md#insn-005877b4) · [`005877b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877a8.md#insn-005877b8) · [`005877c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877a8.md#insn-005877c4)
- 新版 [`005899e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005899d8.md#insn-005899e4) · [`005899e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005899d8.md#insn-005899e8) · [`005899f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005899d8.md#insn-005899f4)

~~~diff
- 005877b4 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 005899e4 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005877b4 bytes 283700d0
+ 005899e4 bytes 48370090
- 005877b8 ["COPY", "tmp:0:8", ["const:d88:8"]]
- 005877b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005877b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005877b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005899e8 ["COPY", "tmp:0:8", ["const:6a8:8"]]
+ 005899e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005899e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005899e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005877b8 bytes 08213691
+ 005899e8 bytes 08a11a91
- 005877c4 ["INT_ADD", "register:40f0:8", ["const:5877c4:8", "const:4:8"]]
- 005877c4 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005899f4 ["INT_ADD", "register:40f0:8", ["const:5899f4:8", "const:4:8"]]
+ 005899f4 ["CALL", null, ["callee:00c5caf0:8"]]
- 005877c4 bytes 83461b94
+ 005899f4 bytes 3f4c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c4ff1062c7894da1da1f065bb2d65d4"></a>

### [`005877e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md) → [`00589a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a14.md) FUN_00589a14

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
      "definition_site": "00589a38",
      "incomplete_value": true,
      "site": "00589a38",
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
      "definition_site": "00587808",
      "incomplete_value": true,
      "site": "00587808",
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
      "00589a2c",
      "READ",
      [
        "storage",
        "00c9bf80",
        null,
        "pointer"
      ]
    ],
    [
      "00589a38",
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
      "00589a2c",
      "READ",
      [
        "storage",
        "00c9fca0",
        null,
        "pointer"
      ]
    ],
    [
      "00589a38",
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

- 旧版 [`005877f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md#insn-005877f0) · [`005877fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md#insn-005877fc) · [`0058780c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877e4.md#insn-0058780c)
- 新版 [`00589a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a14.md#insn-00589a20) · [`00589a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a14.md#insn-00589a2c) · [`00589a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a14.md#insn-00589a3c)

~~~diff
- 005877f0 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00589a20 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005877f0 bytes a8380090
+ 00589a20 bytes a83800d0
- 005877fc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f80:8"]]
- 005877fc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00589a2c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ca0:8"]]
+ 00589a2c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005877fc bytes 08c147f9
+ 00589a2c bytes 085146f9
- 0058780c ["INT_ADD", "register:40f0:8", ["const:58780c:8", "const:4:8"]]
- 0058780c ["CALL", null, ["callee:00c5cd20:8"]]
+ 00589a3c ["INT_ADD", "register:40f0:8", ["const:589a3c:8", "const:4:8"]]
+ 00589a3c ["CALL", null, ["callee:00c5cd20:8"]]
- 0058780c bytes fd461b94
+ 00589a3c bytes b94c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6604d2ac5505848d028005f3a0b716c9"></a>

### [`00587958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md) → [`00589b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589b88.md) FUN_00589b88

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005877d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005877d8.md) · 呼出先 12件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`00589a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589a08.md) · 呼出先 12件 [`0045cc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc68.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.15% / 新版 93.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00589c2c",
      "incomplete_value": true,
      "site": "00589c30",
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
      "definition_site": "005879fc",
      "incomplete_value": true,
      "site": "00587a00",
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
      "definition_site": "00589c08",
      "incomplete_value": true,
      "site": "00589c10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005879d8",
      "incomplete_value": true,
      "site": "005879e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00589c04",
      "incomplete_value": false,
      "site": "00589c10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:45c000:8"
          ],
          [
            "leaf",
            "const:c68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005879d4",
      "incomplete_value": false,
      "site": "005879e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:45a000:8"
          ],
          [
            "leaf",
            "const:a38:8"
          ]
        ]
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
      "00589c04",
      "PARAM",
      [
        "storage",
        "0045aa38",
        null,
        null
      ]
    ],
    [
      "00589c08",
      "READ",
      [
        "storage",
        "00c9bf88",
        null,
        "pointer"
      ]
    ],
    [
      "00589c08",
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
      "00589c04",
      "PARAM",
      [
        "storage",
        "0045cc68",
        null,
        null
      ]
    ],
    [
      "00589c08",
      "READ",
      [
        "storage",
        "00c9fca8",
        null,
        "pointer"
      ]
    ],
    [
      "00589c08",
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

- 旧版 [`005879e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md#insn-005879e0) · [`00587998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md#insn-00587998) · [`005879b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587958.md#insn-005879b0)
- 新版 [`00589c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589b88.md#insn-00589c10) · [`00589bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589b88.md#insn-00589bc8) · [`00589be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589b88.md#insn-00589be0)

~~~diff
- 005879e0 ["INT_ADD", "register:40f0:8", ["const:5879e0:8", "const:4:8"]]
- 005879e0 ["CALL", null, ["callee:00c5cf80:8"]]
+ 00589c10 ["INT_ADD", "register:40f0:8", ["const:589c10:8", "const:4:8"]]
+ 00589c10 ["CALL", null, ["callee:00c5cf80:8"]]
- 005879e0 bytes 20471b94
+ 00589c10 bytes dc4c1b94
- 00587998 ["INT_ADD", "register:40f0:8", ["const:587998:8", "const:4:8"]]
- 00587998 ["CALL", null, ["callee:00c5cf40:8"]]
+ 00589bc8 ["INT_ADD", "register:40f0:8", ["const:589bc8:8", "const:4:8"]]
+ 00589bc8 ["CALL", null, ["callee:00c5cf40:8"]]
- 00587998 bytes 22471b94
+ 00589bc8 bytes de4c1b94
- 005879b0 ["INT_ADD", "register:40f0:8", ["const:5879b0:8", "const:4:8"]]
- 005879b0 ["CALL", null, ["callee:00c5cf60:8"]]
+ 00589be0 ["INT_ADD", "register:40f0:8", ["const:589be0:8", "const:4:8"]]
+ 00589be0 ["CALL", null, ["callee:00c5cf60:8"]]
- 005879b0 bytes 24471b94
+ 00589be0 bytes e04c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55d0d86e8ddce38326b384e46f09e64e"></a>

### [`00587a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md) → [`00589cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589cb0.md) FUN_00589cb0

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
      "definition_site": "00589cc4",
      "incomplete_value": false,
      "site": "00589cc8",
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
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587a94",
      "incomplete_value": false,
      "site": "00587a98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "00589cc8",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00589cc8",
      "DATA",
      [
        "storage",
        "00c71740",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md#insn-00587a90) · [`00587a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md#insn-00587a94) · [`00587aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587a80.md#insn-00587aa8)
- 新版 [`00589cc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589cb0.md#insn-00589cc0) · [`00589cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589cb0.md#insn-00589cc4) · [`00589cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589cb0.md#insn-00589cd8)

~~~diff
- 00587a90 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00589cc0 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00587a90 bytes 283700d0
+ 00589cc0 bytes 48370090
- 00587a94 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 00587a94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00587a94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00587a94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00589cc4 ["COPY", "tmp:0:8", ["const:740:8"]]
+ 00589cc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00589cc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00589cc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00587a94 bytes 08813891
+ 00589cc4 bytes 08011d91
- 00587aa8 ["INT_ADD", "register:40f0:8", ["const:587aa8:8", "const:4:8"]]
- 00587aa8 ["CALL", null, ["callee:00c58950:8"]]
+ 00589cd8 ["INT_ADD", "register:40f0:8", ["const:589cd8:8", "const:4:8"]]
+ 00589cd8 ["CALL", null, ["callee:00c58950:8"]]
- 00587aa8 bytes 5e351b94
+ 00589cd8 bytes 1e3b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-357cc02f66e33e3619c0dd37157d4ee2"></a>

### [`00587adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md) → [`00589d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d0c.md) FUN_00589d0c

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
      "definition_site": "00589d24",
      "incomplete_value": false,
      "site": "00589d28",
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
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587af4",
      "incomplete_value": false,
      "site": "00587af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "00589d28",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00589d28",
      "DATA",
      [
        "storage",
        "00c71740",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md#insn-00587af0) · [`00587af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md#insn-00587af4) · [`00587b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587adc.md#insn-00587b08)
- 新版 [`00589d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d0c.md#insn-00589d20) · [`00589d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d0c.md#insn-00589d24) · [`00589d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d0c.md#insn-00589d38)

~~~diff
- 00587af0 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 00589d20 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00587af0 bytes 283700d0
+ 00589d20 bytes 48370090
- 00587af4 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 00587af4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00587af4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00587af4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00589d24 ["COPY", "tmp:0:8", ["const:740:8"]]
+ 00589d24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00589d24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00589d24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00587af4 bytes 08813891
+ 00589d24 bytes 08011d91
- 00587b08 ["INT_ADD", "register:40f0:8", ["const:587b08:8", "const:4:8"]]
- 00587b08 ["CALL", null, ["callee:00c58950:8"]]
+ 00589d38 ["INT_ADD", "register:40f0:8", ["const:589d38:8", "const:4:8"]]
+ 00589d38 ["CALL", null, ["callee:00c58950:8"]]
- 00587b08 bytes 46351b94
+ 00589d38 bytes 063b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcb914616322b9561b97604545f104c6"></a>

### [`00587b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md) → [`00589d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d68.md) FUN_00589d68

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
      "definition_site": "00589d8c",
      "incomplete_value": false,
      "site": "00589d8c",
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
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587b5c",
      "incomplete_value": false,
      "site": "00587b5c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "00589d8c",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00589d8c",
      "DATA",
      [
        "storage",
        "00c71740",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md#insn-00587b4c) · [`00587b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md#insn-00587b54) · [`00587b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b38.md#insn-00587b58)
- 新版 [`00589d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d68.md#insn-00589d7c) · [`00589d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d68.md#insn-00589d84) · [`00589d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589d68.md#insn-00589d88)

~~~diff
- 00587b4c ["INT_ADD", "register:40f0:8", ["const:587b4c:8", "const:4:8"]]
- 00587b4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00589d7c ["INT_ADD", "register:40f0:8", ["const:589d7c:8", "const:4:8"]]
+ 00589d7c ["CALL", null, ["callee:00c5cae0:8"]]
- 00587b4c bytes 9d451b94
+ 00589d7c bytes 594b1b94
- 00587b54 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00589d84 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00587b54 bytes 293700d0
+ 00589d84 bytes 49370090
- 00587b58 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 00587b58 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00587b58 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00587b58 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00589d88 ["COPY", "tmp:0:8", ["const:740:8"]]
+ 00589d88 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00589d88 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00589d88 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00587b58 bytes 29813891
+ 00589d88 bytes 29011d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-784bf68a6d309c6bd14be37205e1656b"></a>

### [`00587b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b88.md) → [`00589db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589db8.md) FUN_00589db8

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
      "definition_site": "00589dc4",
      "incomplete_value": false,
      "site": "00589dc4",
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
            "const:740:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00587b94",
      "incomplete_value": false,
      "site": "00587b94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "00589dc4",
      "DATA",
      [
        "storage",
        "00c6de20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00589dc4",
      "DATA",
      [
        "storage",
        "00c71740",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00587b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b88.md#insn-00587b8c) · [`00587b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b88.md#insn-00587b90) · [`00587bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587b88.md#insn-00587bb0)
- 新版 [`00589dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589db8.md#insn-00589dbc) · [`00589dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589db8.md#insn-00589dc0) · [`00589de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589db8.md#insn-00589de0)

~~~diff
- 00587b8c ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 00589dbc ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00587b8c bytes 293700d0
+ 00589dbc bytes 49370090
- 00587b90 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 00587b90 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00587b90 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00587b90 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00589dc0 ["COPY", "tmp:0:8", ["const:740:8"]]
+ 00589dc0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00589dc0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00589dc0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00587b90 bytes 29813891
+ 00589dc0 bytes 29011d91
- 00587bb0 ["INT_ADD", "register:40f0:8", ["const:587bb0:8", "const:4:8"]]
- 00587bb0 ["CALL", null, ["callee:00c58920:8"]]
+ 00589de0 ["INT_ADD", "register:40f0:8", ["const:589de0:8", "const:4:8"]]
+ 00589de0 ["CALL", null, ["callee:00c58920:8"]]
- 00587bb0 bytes 10351b94
+ 00589de0 bytes d03a1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba46ee3ba48466e37886114b0a61528c"></a>

### [`00588104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md) → [`0058a334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a334.md) FUN_0058a334

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00587fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0058a1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a1f4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0058a340",
      "incomplete_value": false,
      "site": "0058a344",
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
      "definition_site": "00588110",
      "incomplete_value": false,
      "site": "00588114",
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
      "0058a340",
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
      "0058a340",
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

- 旧版 [`00588114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md#insn-00588114) · [`0058810c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md#insn-0058810c) · [`00588110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md#insn-00588110)
- 新版 [`0058a344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a334.md#insn-0058a344) · [`0058a33c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a334.md#insn-0058a33c) · [`0058a340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a334.md#insn-0058a340)

~~~diff
- 00588114 ["INT_ADD", "register:40f0:8", ["const:588114:8", "const:4:8"]]
- 00588114 ["CALL", null, ["callee:0043dd18:8"]]
+ 0058a344 ["INT_ADD", "register:40f0:8", ["const:58a344:8", "const:4:8"]]
+ 0058a344 ["CALL", null, ["callee:0043dd18:8"]]
- 00588114 bytes 75cefa97
+ 0058a344 bytes 75cefa97
- 0058810c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0058a33c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0058810c bytes 60e9fff0
+ 0058a33c bytes 60e9ffd0
- 00588110 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00588110 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00588110 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00588110 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0058a340 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0058a340 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0058a340 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0058a340 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00588110 bytes 001c3f91
+ 0058a340 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a821e1eee47bc13b3a9a0ed49eabe0b"></a>

### [`00588118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md) → [`0058a348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a348.md) FUN_0058a348

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00585694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`005878c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/005878c4.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.64% / 新版 88.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a364",
      "incomplete_value": false,
      "site": "0058a364",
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
            "const:7c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588134",
      "incomplete_value": false,
      "site": "00588134",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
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
      "definition_site": "0058a370",
      "incomplete_value": false,
      "site": "0058a370",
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
            "const:538:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588140",
      "incomplete_value": false,
      "site": "00588140",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:c18:8"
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
      "0058a364",
      "DATA",
      [
        "storage",
        "00c6dea0",
        null,
        "undefined *"
      ]
    ],
    [
      "0058a370",
      "DATA",
      [
        "storage",
        "00c6dc18",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a364",
      "DATA",
      [
        "storage",
        "00c717c0",
        null,
        "undefined *"
      ]
    ],
    [
      "0058a370",
      "DATA",
      [
        "storage",
        "00c71538",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md#insn-00588128) · [`0058812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md#insn-0058812c) · [`00588138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md#insn-00588138)
- 新版 [`0058a358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a348.md#insn-0058a358) · [`0058a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a348.md#insn-0058a35c)

~~~diff
- 00588128 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058a358 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588128 bytes 283700b0
+ 0058a358 bytes 283700f0
- 0058812c ["COPY", "tmp:0:8", ["const:ea0:8"]]
- 0058812c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058812c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058812c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058a35c ["COPY", "tmp:0:8", ["const:7c0:8"]]
+ 0058a35c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a35c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a35c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058812c bytes 08813a91
+ 0058a35c bytes 08011f91
- 00588138 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 00588138 bytes 283700b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b34dedb2a61c7eadcc7607741ce45120"></a>

### [`005881f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005881f4.md) → [`0058a424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a424.md) FUN_0058a424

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
      "definition_site": "0058a428",
      "incomplete_value": false,
      "site": "0058a42c",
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
            "const:7c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005881f8",
      "incomplete_value": false,
      "site": "005881fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ea0:8"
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
      "0058a42c",
      "DATA",
      [
        "storage",
        "00c6dea0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a42c",
      "DATA",
      [
        "storage",
        "00c717c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005881f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005881f4.md#insn-005881f4) · [`005881f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005881f4.md#insn-005881f8)
- 新版 [`0058a424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a424.md#insn-0058a424) · [`0058a428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a424.md#insn-0058a428)

~~~diff
- 005881f4 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058a424 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005881f4 bytes 283700b0
+ 0058a424 bytes 283700f0
- 005881f8 ["COPY", "tmp:0:8", ["const:ea0:8"]]
- 005881f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005881f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005881f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058a428 ["COPY", "tmp:0:8", ["const:7c0:8"]]
+ 0058a428 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a428 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a428 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005881f8 bytes 08813a91
+ 0058a428 bytes 08011f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3cc87b9c85ac5d7853c37ad7d970a67c"></a>

### [`00588204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588204.md) → [`0058a434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a434.md) FUN_0058a434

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
      "definition_site": "0058a444",
      "incomplete_value": true,
      "site": "0058a44c",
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
            "const:7c0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588214",
      "incomplete_value": true,
      "site": "0058821c",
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
            "const:ea0:8"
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
      "0058a44c",
      "DATA",
      [
        "storage",
        "00c6dea0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a44c",
      "DATA",
      [
        "storage",
        "00c717c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588204.md#insn-00588210) · [`00588214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588204.md#insn-00588214) · [`00588220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588204.md#insn-00588220)
- 新版 [`0058a440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a434.md#insn-0058a440) · [`0058a444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a434.md#insn-0058a444) · [`0058a450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a434.md#insn-0058a450)

~~~diff
- 00588210 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058a440 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588210 bytes 283700b0
+ 0058a440 bytes 283700f0
- 00588214 ["COPY", "tmp:0:8", ["const:ea0:8"]]
- 00588214 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588214 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588214 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058a444 ["COPY", "tmp:0:8", ["const:7c0:8"]]
+ 0058a444 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a444 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a444 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588214 bytes 08813a91
+ 0058a444 bytes 08011f91
- 00588220 ["INT_ADD", "register:40f0:8", ["const:588220:8", "const:4:8"]]
- 00588220 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0058a450 ["INT_ADD", "register:40f0:8", ["const:58a450:8", "const:4:8"]]
+ 0058a450 ["CALL", null, ["callee:00c5caf0:8"]]
- 00588220 bytes ec431b94
+ 0058a450 bytes a8491b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45619f87084e6e299f64f020e4fa0d28"></a>

### [`00588244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588244.md) → [`0058a474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a474.md) FUN_0058a474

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
      "definition_site": "0058a478",
      "incomplete_value": false,
      "site": "0058a47c",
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
            "const:810:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588248",
      "incomplete_value": false,
      "site": "0058824c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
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
      "0058a47c",
      "DATA",
      [
        "storage",
        "00c6def0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058a47c",
      "DATA",
      [
        "storage",
        "00c71810",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588244.md#insn-00588244) · [`00588248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588244.md#insn-00588248)
- 新版 [`0058a474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a474.md#insn-0058a474) · [`0058a478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a474.md#insn-0058a478)

~~~diff
- 00588244 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058a474 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588244 bytes 283700b0
+ 0058a474 bytes 283700f0
- 00588248 ["COPY", "tmp:0:8", ["const:ef0:8"]]
- 00588248 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588248 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588248 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058a478 ["COPY", "tmp:0:8", ["const:810:8"]]
+ 0058a478 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a478 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a478 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588248 bytes 08c13b91
+ 0058a478 bytes 08412091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6f96ee2050056d2820cd3717c9bfe12"></a>

### [`00588254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588254.md) → [`0058a484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a484.md) FUN_0058a484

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
      "definition_site": "0058a494",
      "incomplete_value": false,
      "site": "0058a49c",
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
            "const:810:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588264",
      "incomplete_value": false,
      "site": "0058826c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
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
      "0058a49c",
      "DATA",
      [
        "storage",
        "00c6def0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058a49c",
      "DATA",
      [
        "storage",
        "00c71810",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588254.md#insn-00588260) · [`00588264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588254.md#insn-00588264) · [`00588270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588254.md#insn-00588270)
- 新版 [`0058a490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a484.md#insn-0058a490) · [`0058a494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a484.md#insn-0058a494) · [`0058a4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a484.md#insn-0058a4a0)

~~~diff
- 00588260 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058a490 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588260 bytes 283700b0
+ 0058a490 bytes 283700f0
- 00588264 ["COPY", "tmp:0:8", ["const:ef0:8"]]
- 00588264 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588264 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588264 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058a494 ["COPY", "tmp:0:8", ["const:810:8"]]
+ 0058a494 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a494 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a494 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588264 bytes 08c13b91
+ 0058a494 bytes 08412091
- 00588270 ["INT_ADD", "register:40f0:8", ["const:588270:8", "const:4:8"]]
- 00588270 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0058a4a0 ["INT_ADD", "register:40f0:8", ["const:58a4a0:8", "const:4:8"]]
+ 0058a4a0 ["CALL", null, ["callee:00c5caf0:8"]]
- 00588270 bytes d8431b94
+ 0058a4a0 bytes 94491b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-51606e8c2abdec3c49aed990e411ddb0"></a>

### [`00588284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md) → [`0058a4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a4b4.md) FUN_0058a4b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) · 呼出先 2件 [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0058796c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058796c.md) · 呼出先 2件 [`00589618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/00589618.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0058a4c8",
      "incomplete_value": false,
      "site": "0058a4d0",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588298",
      "incomplete_value": false,
      "site": "005882a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bc8:8"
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
      "0058a4d0",
      "DATA",
      [
        "storage",
        "00c6dbc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a4d0",
      "DATA",
      [
        "storage",
        "00c714e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md#insn-00588294) · [`00588298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md#insn-00588298) · [`005882a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md#insn-005882a8)
- 新版 [`0058a4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a4b4.md#insn-0058a4c4) · [`0058a4c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a4b4.md#insn-0058a4c8) · [`0058a4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a4b4.md#insn-0058a4d8)

~~~diff
- 00588294 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058a4c4 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588294 bytes 283700b0
+ 0058a4c4 bytes 283700f0
- 00588298 ["COPY", "tmp:0:8", ["const:bc8:8"]]
- 00588298 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588298 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588298 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058a4c8 ["COPY", "tmp:0:8", ["const:4e8:8"]]
+ 0058a4c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a4c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058a4c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588298 bytes 08212f91
+ 0058a4c8 bytes 08a11391
- 005882a8 ["INT_ADD", "register:40f0:8", ["const:5882a8:8", "const:4:8"]]
- 005882a8 ["CALL", null, ["callee:00589618:8"]]
+ 0058a4d8 ["INT_ADD", "register:40f0:8", ["const:58a4d8:8", "const:4:8"]]
+ 0058a4d8 ["CALL", null, ["callee:00589618:8"]]
- 005882a8 bytes 50fcff97
+ 0058a4d8 bytes 50fcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e02a60b7b5d660bb7bae7bf5a5368412"></a>

### [`005882d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md) → [`0058a504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a504.md) FUN_0058a504

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0058796c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/0058796c.md) · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.80% / 新版 97.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a5b4",
      "incomplete_value": false,
      "site": "0058a5bc",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588384",
      "incomplete_value": false,
      "site": "0058838c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bc8:8"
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
      "0058a5bc",
      "DATA",
      [
        "storage",
        "00c6dbc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a5bc",
      "DATA",
      [
        "storage",
        "00c714e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058830c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md#insn-0058830c) · [`00588358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md#insn-00588358) · [`00588378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005882d4.md#insn-00588378)
- 新版 [`0058a53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a504.md#insn-0058a53c) · [`0058a588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a504.md#insn-0058a588) · [`0058a5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a504.md#insn-0058a5a8)

~~~diff
- 0058830c ["INT_ADD", "register:40f0:8", ["const:58830c:8", "const:4:8"]]
- 0058830c ["CALL", null, ["callee:00c5cc30:8"]]
+ 0058a53c ["INT_ADD", "register:40f0:8", ["const:58a53c:8", "const:4:8"]]
+ 0058a53c ["CALL", null, ["callee:00c5cc30:8"]]
- 0058830c bytes 01441b94
+ 0058a53c bytes bd491b94
- 00588358 ["INT_ADD", "register:40f0:8", ["const:588358:8", "const:4:8"]]
- 00588358 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058a588 ["INT_ADD", "register:40f0:8", ["const:58a588:8", "const:4:8"]]
+ 0058a588 ["CALL", null, ["callee:00c5cae0:8"]]
- 00588358 bytes 9a431b94
+ 0058a588 bytes 56491b94
- 00588378 ["INT_ADD", "register:40f0:8", ["const:588378:8", "const:4:8"]]
- 00588378 ["CALL", null, ["callee:00c5cc50:8"]]
+ 0058a5a8 ["INT_ADD", "register:40f0:8", ["const:58a5a8:8", "const:4:8"]]
+ 0058a5a8 ["CALL", null, ["callee:00c5cc50:8"]]
- 00588378 bytes ee431b94
+ 0058a5a8 bytes aa491b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa378715fc12d5a5547cf70fdb461b6f"></a>

### [`005886c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md) → [`0058a8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a8f4.md) FUN_0058a8f4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) [`00586280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md)
- 新版 呼出元 2件 [`00587c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00587/00587c6c.md) [`005884b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00588/005884b0.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005891bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00589/005891bc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.84% / 新版 86.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058a90c",
      "incomplete_value": false,
      "site": "0058a910",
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
            "const:810:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005886dc",
      "incomplete_value": false,
      "site": "005886e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:ef0:8"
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
      "definition_site": "0058a91c",
      "incomplete_value": false,
      "site": "0058a928",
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
            "const:4e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005886ec",
      "incomplete_value": false,
      "site": "005886f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:bc8:8"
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
      "0058a910",
      "DATA",
      [
        "storage",
        "00c6def0",
        null,
        "pointer"
      ]
    ],
    [
      "0058a928",
      "DATA",
      [
        "storage",
        "00c6dbc8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058a910",
      "DATA",
      [
        "storage",
        "00c71810",
        null,
        "pointer"
      ]
    ],
    [
      "0058a928",
      "DATA",
      [
        "storage",
        "00c714e8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005886d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md#insn-005886d8) · [`005886dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md#insn-005886dc) · [`005886e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md#insn-005886e8)
- 新版 [`0058a908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a8f4.md#insn-0058a908) · [`0058a90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a8f4.md#insn-0058a90c)

~~~diff
- 005886d8 ["COPY", "register:4048:8", ["const:c6d000:8"]]
+ 0058a908 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 005886d8 bytes 293700b0
+ 0058a908 bytes 293700f0
- 005886dc ["COPY", "tmp:0:8", ["const:ef0:8"]]
- 005886dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005886dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005886dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058a90c ["COPY", "tmp:0:8", ["const:810:8"]]
+ 0058a90c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058a90c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058a90c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005886dc bytes 29c13b91
+ 0058a90c bytes 29412091
- 005886e8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
- 005886e8 bytes 283700b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-936004390220460802808811ce361b12"></a>

### [`00588794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588794.md) → [`0058a9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058a9c4.md) _INIT_32

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0058368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058368c.md) [`005836bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836bc.md) [`005836ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836ec.md) [`005836f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836f4.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 5件 [`005858bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005858bc.md) [`005858ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/005858ec.md) [`0058591c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/0058591c.md) [`00585924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585924.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 29.27% / 新版 29.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 8件, `store_value` 2件, `unresolved_call_alignment` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058a9ec",
      "incomplete_value": false,
      "site": "0058a9ec",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:340:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005887bc",
      "incomplete_value": false,
      "site": "005887bc",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:600:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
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
      "definition_site": "0058aa08",
      "incomplete_value": false,
      "site": "0058aa08",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:370:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005887d8",
      "incomplete_value": false,
      "site": "005887d8",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:630:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058aa28",
      "incomplete_value": false,
      "site": "0058aa28",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:3a0:8"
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
      "definition_site": "005887f8",
      "incomplete_value": false,
      "site": "005887f8",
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
                "const:ca7000:8"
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
    "ordinal": 5,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058a9dc",
      "PARAM",
      [
        "storage",
        "00ca7600",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:005887b4",
      "PARAM",
      [
        "storage",
        "0058368c",
        null,
        null
      ]
    ],
    [
      "0058a9e8",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058a9dc",
      "PARAM",
      [
        "storage",
        "00cab340",
        null,
        "undefined8"
      ]
    ],
    [
      "0058a9e4",
      "PARAM",
      [
        "storage",
        "005858bc",
        null,
        null
      ]
    ],
    [
      "0058a9e8",
      "PARAM",
      [
        "storage",
        "00c67be0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005887c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588794.md#insn-005887c0) · [`005887dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588794.md#insn-005887dc) · [`00588804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588794.md#insn-00588804)

~~~diff
- 005887c0 ["INT_ADD", "register:40f0:8", ["const:5887c0:8", "const:4:8"]]
- 005887c0 ["CALL", null, ["callee:00c5ca80:8"]]
- 005887c0 bytes 68421b94
- 005887dc ["INT_ADD", "register:40f0:8", ["const:5887dc:8", "const:4:8"]]
- 005887dc ["CALL", null, ["callee:00c5ca80:8"]]
- 005887dc bytes 61421b94
- 00588804 ["INT_ADD", "register:40f0:8", ["const:588804:8", "const:4:8"]]
- 00588804 ["CALL", null, ["callee:00c5ca80:8"]]
- 00588804 bytes 57421b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcdacbc7b24e0a972ae85e777ca790b7"></a>

### [`00588838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md) → [`0058aa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aa68.md) FUN_0058aa68

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0059796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059796c.md) · 呼出先 2件 [`00594ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00594/00594ca8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00599b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599b9c.md) · 呼出先 2件 [`00596ed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00596/00596ed8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "0058aaa0",
      "incomplete_value": false,
      "site": "0058aaac",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588870",
      "incomplete_value": false,
      "site": "0058887c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f40:8"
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
      "0058aaac",
      "DATA",
      [
        "storage",
        "00c6df40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058aaac",
      "DATA",
      [
        "storage",
        "00c71860",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md#insn-00588864) · [`0058886c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md#insn-0058886c) · [`00588870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588838.md#insn-00588870)
- 新版 [`0058aa94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aa68.md#insn-0058aa94) · [`0058aa9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aa68.md#insn-0058aa9c) · [`0058aaa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aa68.md#insn-0058aaa0)

~~~diff
- 00588864 ["INT_ADD", "register:40f0:8", ["const:588864:8", "const:4:8"]]
- 00588864 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058aa94 ["INT_ADD", "register:40f0:8", ["const:58aa94:8", "const:4:8"]]
+ 0058aa94 ["CALL", null, ["callee:00c5cae0:8"]]
- 00588864 bytes 57421b94
+ 0058aa94 bytes 13481b94
- 0058886c ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058aa9c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058886c bytes 283700b0
+ 0058aa9c bytes 283700f0
- 00588870 ["COPY", "tmp:0:8", ["const:f40:8"]]
- 00588870 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588870 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588870 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058aaa0 ["COPY", "tmp:0:8", ["const:860:8"]]
+ 0058aaa0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058aaa0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058aaa0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588870 bytes 08013d91
+ 0058aaa0 bytes 08812191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7686cbcda544921b34e91d43b9fca56"></a>

### [`005888cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888cc.md) → [`0058aafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aafc.md) FUN_0058aafc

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
      "definition_site": "0058ab00",
      "incomplete_value": false,
      "site": "0058ab04",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005888d0",
      "incomplete_value": false,
      "site": "005888d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f40:8"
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
      "0058ab04",
      "DATA",
      [
        "storage",
        "00c6df40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058ab04",
      "DATA",
      [
        "storage",
        "00c71860",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005888cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888cc.md#insn-005888cc) · [`005888d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888cc.md#insn-005888d0)
- 新版 [`0058aafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aafc.md#insn-0058aafc) · [`0058ab00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058aafc.md#insn-0058ab00)

~~~diff
- 005888cc ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058aafc ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005888cc bytes 283700b0
+ 0058aafc bytes 283700f0
- 005888d0 ["COPY", "tmp:0:8", ["const:f40:8"]]
- 005888d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005888d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005888d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ab00 ["COPY", "tmp:0:8", ["const:860:8"]]
+ 0058ab00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ab00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ab00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005888d0 bytes 08013d91
+ 0058ab00 bytes 08812191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a35b2e0061181351580cb58f58353aff"></a>

### [`005888dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888dc.md) → [`0058ab0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab0c.md) FUN_0058ab0c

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
      "definition_site": "0058ab1c",
      "incomplete_value": false,
      "site": "0058ab24",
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
            "const:860:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005888ec",
      "incomplete_value": false,
      "site": "005888f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f40:8"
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
      "0058ab24",
      "DATA",
      [
        "storage",
        "00c6df40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058ab24",
      "DATA",
      [
        "storage",
        "00c71860",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005888e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888dc.md#insn-005888e8) · [`005888ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888dc.md#insn-005888ec) · [`005888f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005888dc.md#insn-005888f8)
- 新版 [`0058ab18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab0c.md#insn-0058ab18) · [`0058ab1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab0c.md#insn-0058ab1c) · [`0058ab28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab0c.md#insn-0058ab28)

~~~diff
- 005888e8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058ab18 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005888e8 bytes 283700b0
+ 0058ab18 bytes 283700f0
- 005888ec ["COPY", "tmp:0:8", ["const:f40:8"]]
- 005888ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005888ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005888ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ab1c ["COPY", "tmp:0:8", ["const:860:8"]]
+ 0058ab1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ab1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ab1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005888ec bytes 08013d91
+ 0058ab1c bytes 08812191
- 005888f8 ["INT_ADD", "register:40f0:8", ["const:5888f8:8", "const:4:8"]]
- 005888f8 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0058ab28 ["INT_ADD", "register:40f0:8", ["const:58ab28:8", "const:4:8"]]
+ 0058ab28 ["CALL", null, ["callee:00c5caf0:8"]]
- 005888f8 bytes 36421b94
+ 0058ab28 bytes f2471b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e176577a31657d4e4825a4c7eee8613"></a>

### [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) → [`0058ab98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab98.md) FUN_0058ab98

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00588f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md) · 呼出先 7件 [`0058905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058905c.md) [`0058af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0058b160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b160.md) · 呼出先 7件 [`0058b28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b28c.md) [`0058d1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d1c4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.03% / 新版 97.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058abc8",
      "incomplete_value": false,
      "site": "0058abdc",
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
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588998",
      "incomplete_value": false,
      "site": "005889ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:f90:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058abdc",
      "DATA",
      [
        "storage",
        "00c6df90",
        null,
        "undefined *"
      ]
    ],
    [
      "0058acac",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058abdc",
      "DATA",
      [
        "storage",
        "00c718b0",
        null,
        "undefined *"
      ]
    ],
    [
      "0058acac",
      "DATA",
      [
        "storage",
        "00c70eb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md#insn-00588994) · [`00588998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md#insn-00588998) · [`005889c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md#insn-005889c8)
- 新版 [`0058abc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab98.md#insn-0058abc4) · [`0058abc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab98.md#insn-0058abc8) · [`0058abf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab98.md#insn-0058abf8)

~~~diff
- 00588994 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058abc4 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588994 bytes 283700b0
+ 0058abc4 bytes 283700f0
- 00588998 ["COPY", "tmp:0:8", ["const:f90:8"]]
- 00588998 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588998 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588998 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058abc8 ["COPY", "tmp:0:8", ["const:8b0:8"]]
+ 0058abc8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058abc8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058abc8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588998 bytes 08413e91
+ 0058abc8 bytes 08c12291
- 005889c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005889c8 ["INT_ADD", "register:40f0:8", ["const:5889c8:8", "const:4:8"]]
- 005889c8 ["CALLIND", null, ["register:0:8"]]
+ 0058abf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058abf8 ["INT_ADD", "register:40f0:8", ["const:58abf8:8", "const:4:8"]]
+ 0058abf8 ["CALLIND", null, ["register:0:8"]]
- 005889c8 bytes 00013fd6
+ 0058abf8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e698ea077a70ffa83a18536df7021b8"></a>

### [`00588b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md) → [`0058ad80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ad80.md) FUN_0058ad80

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
      "definition_site": "0058ad94",
      "incomplete_value": false,
      "site": "0058ad98",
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
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588b64",
      "incomplete_value": false,
      "site": "00588b68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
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
      "0058ad98",
      "DATA",
      [
        "storage",
        "00c6df90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058ad98",
      "DATA",
      [
        "storage",
        "00c718b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md#insn-00588b60) · [`00588b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md#insn-00588b64) · [`00588b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588b50.md#insn-00588b78)
- 新版 [`0058ad90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ad80.md#insn-0058ad90) · [`0058ad94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ad80.md#insn-0058ad94) · [`0058ada8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ad80.md#insn-0058ada8)

~~~diff
- 00588b60 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058ad90 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588b60 bytes 283700b0
+ 0058ad90 bytes 283700f0
- 00588b64 ["COPY", "tmp:0:8", ["const:f90:8"]]
- 00588b64 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588b64 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588b64 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ad94 ["COPY", "tmp:0:8", ["const:8b0:8"]]
+ 0058ad94 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ad94 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ad94 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588b64 bytes 08413e91
+ 0058ad94 bytes 08c12291
- 00588b78 ["INT_ADD", "register:40f0:8", ["const:588b78:8", "const:4:8"]]
- 00588b78 ["CALL", null, ["callee:00c58950:8"]]
+ 0058ada8 ["INT_ADD", "register:40f0:8", ["const:58ada8:8", "const:4:8"]]
+ 0058ada8 ["CALL", null, ["callee:00c58950:8"]]
- 00588b78 bytes 2a311b94
+ 0058ada8 bytes ea361b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f5742c2aa17bce83814afa9a62a068e"></a>

### [`00588bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md) → [`0058addc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058addc.md) FUN_0058addc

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
      "definition_site": "0058adf4",
      "incomplete_value": false,
      "site": "0058adf8",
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
            "const:8b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588bc4",
      "incomplete_value": false,
      "site": "00588bc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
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
      "0058adf8",
      "DATA",
      [
        "storage",
        "00c6df90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058adf8",
      "DATA",
      [
        "storage",
        "00c718b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md#insn-00588bc0) · [`00588bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md#insn-00588bc4) · [`00588bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588bac.md#insn-00588bd8)
- 新版 [`0058adf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058addc.md#insn-0058adf0) · [`0058adf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058addc.md#insn-0058adf4) · [`0058ae08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058addc.md#insn-0058ae08)

~~~diff
- 00588bc0 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058adf0 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00588bc0 bytes 283700b0
+ 0058adf0 bytes 283700f0
- 00588bc4 ["COPY", "tmp:0:8", ["const:f90:8"]]
- 00588bc4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00588bc4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00588bc4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058adf4 ["COPY", "tmp:0:8", ["const:8b0:8"]]
+ 0058adf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058adf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058adf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00588bc4 bytes 08413e91
+ 0058adf4 bytes 08c12291
- 00588bd8 ["INT_ADD", "register:40f0:8", ["const:588bd8:8", "const:4:8"]]
- 00588bd8 ["CALL", null, ["callee:00c58950:8"]]
+ 0058ae08 ["INT_ADD", "register:40f0:8", ["const:58ae08:8", "const:4:8"]]
+ 0058ae08 ["CALL", null, ["callee:00c58950:8"]]
- 00588bd8 bytes 12311b94
+ 0058ae08 bytes d2361b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6371842ff8aa6c7c5125f45408e9c327"></a>

### [`00588f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md) → [`0058b160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b160.md) FUN_0058b160

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00588e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588e68.md) [`00597974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597974.md) · 呼出先 6件 [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) [`0059796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059796c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`0058b098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b098.md) [`00599ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599ba4.md) · 呼出先 6件 [`0058ab98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab98.md) [`00599b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599b9c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058b1b0",
      "incomplete_value": false,
      "site": "0058b1bc",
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
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00588f80",
      "incomplete_value": false,
      "site": "00588f8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6c000:8"
          ],
          [
            "leaf",
            "const:c70:8"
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
      "0058b1bc",
      "DATA",
      [
        "storage",
        "00c6cc70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058b1bc",
      "DATA",
      [
        "storage",
        "00c70590",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00588f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md#insn-00588f64) · [`00588f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md#insn-00588f74) · [`00588f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588f30.md#insn-00588f7c)
- 新版 [`0058b194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b160.md#insn-0058b194) · [`0058b1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b160.md#insn-0058b1a4) · [`0058b1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b160.md#insn-0058b1ac)

~~~diff
- 00588f64 ["INT_ADD", "register:40f0:8", ["const:588f64:8", "const:4:8"]]
- 00588f64 ["CALL", null, ["callee:00599b9c:8"]]
+ 0058b194 ["INT_ADD", "register:40f0:8", ["const:58b194:8", "const:4:8"]]
+ 0058b194 ["CALL", null, ["callee:00599b9c:8"]]
- 00588f64 bytes 823a0094
+ 0058b194 bytes 823a0094
- 00588f74 ["INT_ADD", "register:40f0:8", ["const:588f74:8", "const:4:8"]]
- 00588f74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058b1a4 ["INT_ADD", "register:40f0:8", ["const:58b1a4:8", "const:4:8"]]
+ 0058b1a4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00588f74 bytes 93401b94
+ 0058b1a4 bytes 4f461b94
- 00588f7c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0058b1ac ["COPY", "register:4040:8", ["const:c70000:8"]]
- 00588f7c bytes 28370090
+ 0058b1ac bytes 283700b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-909372fac1cca598bdd968ac5de30f10"></a>

### [`00589168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md) → [`0058b398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b398.md) FUN_0058b398

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0043b294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b294.md) · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)
- 新版 呼出元 1件 [`0043d4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d4c4.md) · 呼出先 3件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5ef40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 72.41% / 新版 72.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058b3ac",
      "incomplete_value": false,
      "site": "0058b3b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca8000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058917c",
      "incomplete_value": false,
      "site": "00589180",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058b3d8",
      "incomplete_value": true,
      "site": "0058b3d8",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005891a8",
      "incomplete_value": true,
      "site": "005891a8",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058b3c8",
      "incomplete_value": true,
      "site": "0058b3d8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:3d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589198",
      "incomplete_value": true,
      "site": "005891a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:690:8"
              ]
            ]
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
      "0058b3ac",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058b3c8",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058b3e4",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058b3ac",
      "PARAM",
      [
        "storage",
        "00ca8e50",
        null,
        null
      ]
    ],
    [
      "0058b3c8",
      "READ",
      [
        "storage",
        "00cab3d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058b3e4",
      "READ",
      [
        "storage",
        "00cab410",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md#insn-00589180) · [`005891a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md#insn-005891a8) · [`005891b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md#insn-005891b8)
- 新版 [`0058b3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b398.md#insn-0058b3b0) · [`0058b3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b398.md#insn-0058b3d8) · [`0058b3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b398.md#insn-0058b3e8)

~~~diff
- 00589180 ["INT_ADD", "register:40f0:8", ["const:589180:8", "const:4:8"]]
- 00589180 ["CALL", null, ["callee:00c5ef40:8"]]
+ 0058b3b0 ["INT_ADD", "register:40f0:8", ["const:58b3b0:8", "const:4:8"]]
+ 0058b3b0 ["CALL", null, ["callee:00c5ef40:8"]]
- 00589180 bytes 28491b94
+ 0058b3b0 bytes e44e1b94
- 005891a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005891a8 ["INT_ADD", "register:40f0:8", ["const:5891a8:8", "const:4:8"]]
- 005891a8 ["CALLIND", null, ["register:0:8"]]
+ 0058b3d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058b3d8 ["INT_ADD", "register:40f0:8", ["const:58b3d8:8", "const:4:8"]]
+ 0058b3d8 ["CALLIND", null, ["register:0:8"]]
- 005891a8 bytes 00013fd6
+ 0058b3d8 bytes 00013fd6
- 005891b8 ["INT_ADD", "register:40f0:8", ["const:5891b8:8", "const:4:8"]]
- 005891b8 ["CALL", null, ["callee:00c5cd90:8"]]
+ 0058b3e8 ["INT_ADD", "register:40f0:8", ["const:58b3e8:8", "const:4:8"]]
+ 0058b3e8 ["CALL", null, ["callee:00c5cd90:8"]]
- 005891b8 bytes ae401b94
+ 0058b3e8 bytes 6a461b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1af4a7da9adf6a4ee382304812ef30b"></a>

### [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) → [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) FUN_0058b40c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 138件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) · 呼出先 2件 [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)
- 新版 呼出元 138件 [`00499c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md) [`00499e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md) [`0049d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md) [`00573da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md) [`00573f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573f0c.md) · 呼出先 2件 [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5ef40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 70.83% / 新版 70.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058b41c",
      "incomplete_value": false,
      "site": "0058b420",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca8000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005891ec",
      "incomplete_value": false,
      "site": "005891f0",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058b448",
      "incomplete_value": true,
      "site": "0058b448",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589218",
      "incomplete_value": true,
      "site": "00589218",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058b43c",
      "incomplete_value": true,
      "site": "0058b448",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:3d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058920c",
      "incomplete_value": true,
      "site": "00589218",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:690:8"
              ]
            ]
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
      "0058b41c",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058b43c",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058b454",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058b41c",
      "PARAM",
      [
        "storage",
        "00ca8e50",
        null,
        null
      ]
    ],
    [
      "0058b43c",
      "READ",
      [
        "storage",
        "00cab3d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058b454",
      "READ",
      [
        "storage",
        "00cab410",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005891f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md#insn-005891f0) · [`00589218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md#insn-00589218) · [`00589228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md#insn-00589228)
- 新版 [`0058b420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md#insn-0058b420) · [`0058b448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md#insn-0058b448) · [`0058b458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md#insn-0058b458)

~~~diff
- 005891f0 ["INT_ADD", "register:40f0:8", ["const:5891f0:8", "const:4:8"]]
- 005891f0 ["CALL", null, ["callee:00c5ef40:8"]]
+ 0058b420 ["INT_ADD", "register:40f0:8", ["const:58b420:8", "const:4:8"]]
+ 0058b420 ["CALL", null, ["callee:00c5ef40:8"]]
- 005891f0 bytes 0c491b94
+ 0058b420 bytes c84e1b94
- 00589218 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589218 ["INT_ADD", "register:40f0:8", ["const:589218:8", "const:4:8"]]
- 00589218 ["CALLIND", null, ["register:0:8"]]
+ 0058b448 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058b448 ["INT_ADD", "register:40f0:8", ["const:58b448:8", "const:4:8"]]
+ 0058b448 ["CALLIND", null, ["register:0:8"]]
- 00589218 bytes 00013fd6
+ 0058b448 bytes 00013fd6
- 00589228 ["INT_ADD", "register:40f0:8", ["const:589228:8", "const:4:8"]]
- 00589228 ["CALL", null, ["callee:00c5cd90:8"]]
+ 0058b458 ["INT_ADD", "register:40f0:8", ["const:58b458:8", "const:4:8"]]
+ 0058b458 ["CALL", null, ["callee:00c5cd90:8"]]
- 00589228 bytes 92401b94
+ 0058b458 bytes 4e461b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab76743ef6b8ae8fcacc2979760d80d9"></a>

### [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) → [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) FUN_0058b46c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 11件 [`00589168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589168.md) [`00589b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md) [`00589b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md) [`00589bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bd0.md) [`0058a624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md) · 呼出先 3件 [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)
- 新版 呼出元 11件 [`0058b398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b398.md) [`0058bd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd30.md) [`0058bd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd94.md) [`0058be00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be00.md) [`0058c854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c854.md) · 呼出先 3件 [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5ef40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058b498",
      "incomplete_value": false,
      "site": "0058b49c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca8000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589268",
      "incomplete_value": false,
      "site": "0058926c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058b4c4",
      "incomplete_value": true,
      "site": "0058b4c4",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589294",
      "incomplete_value": true,
      "site": "00589294",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058b4b4",
      "incomplete_value": true,
      "site": "0058b4c4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:3d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589284",
      "incomplete_value": true,
      "site": "00589294",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:690:8"
              ]
            ]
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
      "0058b498",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058b4b4",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058b4d0",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058b498",
      "PARAM",
      [
        "storage",
        "00ca8e50",
        null,
        null
      ]
    ],
    [
      "0058b4b4",
      "READ",
      [
        "storage",
        "00cab3d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058b4d0",
      "READ",
      [
        "storage",
        "00cab410",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058926c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md#insn-0058926c) · [`00589294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md#insn-00589294) · [`005892a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md#insn-005892a4)
- 新版 [`0058b49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md#insn-0058b49c) · [`0058b4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md#insn-0058b4c4) · [`0058b4d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md#insn-0058b4d4)

~~~diff
- 0058926c ["INT_ADD", "register:40f0:8", ["const:58926c:8", "const:4:8"]]
- 0058926c ["CALL", null, ["callee:00c5ef40:8"]]
+ 0058b49c ["INT_ADD", "register:40f0:8", ["const:58b49c:8", "const:4:8"]]
+ 0058b49c ["CALL", null, ["callee:00c5ef40:8"]]
- 0058926c bytes ed481b94
+ 0058b49c bytes a94e1b94
- 00589294 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589294 ["INT_ADD", "register:40f0:8", ["const:589294:8", "const:4:8"]]
- 00589294 ["CALLIND", null, ["register:0:8"]]
+ 0058b4c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058b4c4 ["INT_ADD", "register:40f0:8", ["const:58b4c4:8", "const:4:8"]]
+ 0058b4c4 ["CALLIND", null, ["register:0:8"]]
- 00589294 bytes 00013fd6
+ 0058b4c4 bytes 00013fd6
- 005892a4 ["INT_ADD", "register:40f0:8", ["const:5892a4:8", "const:4:8"]]
- 005892a4 ["CALL", null, ["callee:00c5cd90:8"]]
+ 0058b4d4 ["INT_ADD", "register:40f0:8", ["const:58b4d4:8", "const:4:8"]]
+ 0058b4d4 ["CALL", null, ["callee:00c5cd90:8"]]
- 005892a4 bytes 73401b94
+ 0058b4d4 bytes 2f461b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-171f4ead405660dc46cbee9ac08e4486"></a>

### [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) → [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) FUN_0058b6fc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 122件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) · 呼出先 0件 
- 新版 呼出元 122件 [`00499c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md) [`00499e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md) [`0049d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md) [`00573da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md) [`00573f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573f0c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 66.67% / 新版 66.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "0058b700",
      "incomplete_value": false,
      "site": "0058b704",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005894d0",
      "incomplete_value": false,
      "site": "005894d4",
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
            "const:698:8"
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
      "0058b700",
      "DATA",
      [
        "storage",
        "00ca7698",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058b700",
      "DATA",
      [
        "storage",
        "00cab3d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md#insn-005894cc) · [`005894d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md#insn-005894d0)
- 新版 [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md#insn-0058b6fc) · [`0058b700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md#insn-0058b700)

~~~diff
- 005894cc ["COPY", "register:4000:8", ["const:ca7000:8"]]
+ 0058b6fc ["COPY", "register:4000:8", ["const:cab000:8"]]
- 005894cc bytes e03800d0
+ 0058b6fc bytes 00390090
- 005894d0 ["COPY", "tmp:0:8", ["const:698:8"]]
- 005894d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 005894d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 005894d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0058b700 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 0058b700 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0058b700 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0058b700 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 005894d0 bytes 00601a91
+ 0058b700 bytes 00600f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e38e5a107f94572cd37d0db962bd8bae"></a>

### [`005894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md) → [`0058b708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b708.md) FUN_0058b708

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0058f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f710.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058b714",
      "incomplete_value": false,
      "site": "0058b714",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005894e4",
      "incomplete_value": false,
      "site": "005894e4",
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
            "const:18:8"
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
      "0058b714",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058b714",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md#insn-005894d8) · [`005894dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md#insn-005894dc)
- 新版 [`0058b708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b708.md#insn-0058b708) · [`0058b70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b708.md#insn-0058b70c)

~~~diff
- 005894d8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058b708 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 005894d8 bytes 283700b0
+ 0058b708 bytes 283700d0
- 005894dc ["COPY", "tmp:0:8", ["const:18:8"]]
- 005894dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005894dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005894dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058b70c ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058b70c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058b70c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058b70c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005894dc bytes 08610091
+ 0058b70c bytes 08e12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1616718875f23ac761c90690e44e2d7f"></a>

### [`00589500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md) → [`0058b730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b730.md) FUN_0058b730

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058a5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md) · 呼出先 4件 [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589a64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0058c800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c800.md) · 呼出先 4件 [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bc94.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.50% / 新版 97.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058b760",
      "incomplete_value": false,
      "site": "0058b760",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589530",
      "incomplete_value": false,
      "site": "00589530",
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
            "const:18:8"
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
      "0058b760",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ],
    [
      "0058b7d4",
      "DATA",
      [
        "storage",
        "00562928",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0058b760",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md#insn-00589528) · [`0058952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md#insn-0058952c) · [`00589554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md#insn-00589554)
- 新版 [`0058b758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b730.md#insn-0058b758) · [`0058b75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b730.md#insn-0058b75c) · [`0058b784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b730.md#insn-0058b784)

~~~diff
- 00589528 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058b758 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00589528 bytes 283700b0
+ 0058b758 bytes 283700d0
- 0058952c ["COPY", "tmp:0:8", ["const:18:8"]]
- 0058952c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058952c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058952c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058b75c ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058b75c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058b75c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058b75c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058952c bytes 08610091
+ 0058b75c bytes 08e12491
- 00589554 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589554 ["INT_ADD", "register:40f0:8", ["const:589554:8", "const:4:8"]]
- 00589554 ["CALLIND", null, ["register:0:8"]]
+ 0058b784 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058b784 ["INT_ADD", "register:40f0:8", ["const:58b784:8", "const:4:8"]]
+ 0058b784 ["CALLIND", null, ["register:0:8"]]
- 00589554 bytes 00013fd6
+ 0058b784 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01ad9983dce96ce4a49d43cbfad1ec9e"></a>

### [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) → [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) FUN_0058b8c0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 130件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0058ad1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ad1c.md) [`0058ae44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ae44.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 130件 [`00499c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md) [`00499e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md) [`0049d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md) [`00573da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md) [`00573f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573f0c.md) · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0058cf4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cf4c.md) [`0058d074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d074.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 93.58% / 新版 93.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058b9b0",
      "incomplete_value": false,
      "site": "0058b9b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca8000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589780",
      "incomplete_value": false,
      "site": "00589784",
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
            "const:130:8"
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
      "definition_site": "0058b9d4",
      "incomplete_value": false,
      "site": "0058b9d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca8000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005897a4",
      "incomplete_value": false,
      "site": "005897a8",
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
            "const:130:8"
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
      "definition_site": "0058ba00",
      "incomplete_value": true,
      "site": "0058ba00",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005897d0",
      "incomplete_value": true,
      "site": "005897d0",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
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
      "0058b9b0",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058b9d4",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058b9ec",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058b9b0",
      "PARAM",
      [
        "storage",
        "00ca8e50",
        null,
        null
      ]
    ],
    [
      "0058b9d4",
      "PARAM",
      [
        "storage",
        "00ca8e50",
        null,
        null
      ]
    ],
    [
      "0058b9ec",
      "READ",
      [
        "storage",
        "00cab3d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md#insn-00589784) · [`005897a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md#insn-005897a8) · [`005897d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md#insn-005897d0)
- 新版 [`0058b9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md#insn-0058b9b4) · [`0058b9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md#insn-0058b9d8) · [`0058ba00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md#insn-0058ba00)

~~~diff
- 00589784 ["INT_ADD", "register:40f0:8", ["const:589784:8", "const:4:8"]]
- 00589784 ["CALL", null, ["callee:00c5ef40:8"]]
+ 0058b9b4 ["INT_ADD", "register:40f0:8", ["const:58b9b4:8", "const:4:8"]]
+ 0058b9b4 ["CALL", null, ["callee:00c5ef40:8"]]
- 00589784 bytes a7471b94
+ 0058b9b4 bytes 634d1b94
- 005897a8 ["INT_ADD", "register:40f0:8", ["const:5897a8:8", "const:4:8"]]
- 005897a8 ["CALL", null, ["callee:00c5ef40:8"]]
+ 0058b9d8 ["INT_ADD", "register:40f0:8", ["const:58b9d8:8", "const:4:8"]]
+ 0058b9d8 ["CALL", null, ["callee:00c5ef40:8"]]
- 005897a8 bytes 9e471b94
+ 0058b9d8 bytes 5a4d1b94
- 005897d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005897d0 ["INT_ADD", "register:40f0:8", ["const:5897d0:8", "const:4:8"]]
- 005897d0 ["CALLIND", null, ["register:0:8"]]
+ 0058ba00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058ba00 ["INT_ADD", "register:40f0:8", ["const:58ba00:8", "const:4:8"]]
+ 0058ba00 ["CALLIND", null, ["register:0:8"]]
- 005897d0 bytes 00013fd6
+ 0058ba00 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-692c4a2c376166efb8bcf3477e944bc9"></a>

### [`00589b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md) → [`0058bd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd30.md) FUN_0058bd30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0057e84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md) [`0057eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md) [`0058232c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/0058232c.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)
- 新版 呼出元 3件 [`00580a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580a7c.md) [`00580dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580dd4.md) [`0058455c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/0058455c.md) · 呼出先 1件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.21% / 新版 84.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058bd48",
      "incomplete_value": false,
      "site": "0058bd48",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589b18",
      "incomplete_value": false,
      "site": "00589b18",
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
      "0058bd48",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058bd48",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md#insn-00589b0c) · [`00589b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md#insn-00589b10) · [`00589b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b00.md#insn-00589b14)
- 新版 [`0058bd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd30.md#insn-0058bd3c) · [`0058bd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd30.md#insn-0058bd40)

~~~diff
- 00589b0c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058bd3c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00589b0c bytes 283700b0
+ 0058bd3c bytes 283700d0
- 00589b10 ["COPY", "tmp:0:8", ["const:18:8"]]
- 00589b10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00589b10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00589b10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058bd40 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058bd40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bd40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bd40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00589b10 bytes 08610091
+ 0058bd40 bytes 08e12491
- 00589b14 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 00589b14 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf4a3b116eb07d27ab43f6a010e68734"></a>

### [`00589b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md) → [`0058bd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd94.md) FUN_0058bd94

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0058bda8",
      "incomplete_value": false,
      "site": "0058bdac",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589b78",
      "incomplete_value": false,
      "site": "00589b7c",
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
            "const:18:8"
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
      "0058bdac",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058bdac",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md#insn-00589b74) · [`00589b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md#insn-00589b78) · [`00589b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589b64.md#insn-00589b8c)
- 新版 [`0058bda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd94.md#insn-0058bda4) · [`0058bda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd94.md#insn-0058bda8) · [`0058bdbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bd94.md#insn-0058bdbc)

~~~diff
- 00589b74 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058bda4 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00589b74 bytes 283700b0
+ 0058bda4 bytes 283700d0
- 00589b78 ["COPY", "tmp:0:8", ["const:18:8"]]
- 00589b78 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00589b78 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00589b78 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058bda8 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058bda8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bda8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058bda8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00589b78 bytes 08610091
+ 0058bda8 bytes 08e12491
- 00589b8c ["INT_ADD", "register:40f0:8", ["const:589b8c:8", "const:4:8"]]
- 00589b8c ["CALL", null, ["callee:0058b46c:8"]]
+ 0058bdbc ["INT_ADD", "register:40f0:8", ["const:58bdbc:8", "const:4:8"]]
+ 0058bdbc ["CALL", null, ["callee:0058b46c:8"]]
- 00589b8c bytes acfdff97
+ 0058bdbc bytes acfdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4b0adb8f7a39c78958c96a8d71bff06"></a>

### [`00589c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md) → [`0058be70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be70.md) FUN_0058be70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 55件 [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md) [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) · 呼出先 0件 
- 新版 呼出元 55件 [`0049d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md) [`00574094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574094.md) [`005743b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/005743b8.md) [`00574698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574698.md) [`0057484c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/0057484c.md) · 呼出先 0件 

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
      "definition_site": "0058bea4",
      "incomplete_value": false,
      "site": "0058bea4",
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
            "const:958:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589c74",
      "incomplete_value": false,
      "site": "00589c74",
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
            "const:38:8"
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
      "0058bea4",
      "DATA",
      [
        "storage",
        "00c6e038",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058bea4",
      "DATA",
      [
        "storage",
        "00c71958",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md#insn-00589c6c) · [`00589c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md#insn-00589c70) · [`00589c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589c40.md#insn-00589c94)
- 新版 [`0058be9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be70.md#insn-0058be9c) · [`0058bea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be70.md#insn-0058bea0) · [`0058bec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058be70.md#insn-0058bec4)

~~~diff
- 00589c6c ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058be9c ["COPY", "register:4048:8", ["const:c71000:8"]]
- 00589c6c bytes 293700b0
+ 0058be9c bytes 293700d0
- 00589c70 ["COPY", "tmp:0:8", ["const:38:8"]]
- 00589c70 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00589c70 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00589c70 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058bea0 ["COPY", "tmp:0:8", ["const:958:8"]]
+ 0058bea0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058bea0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058bea0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00589c70 bytes 29e10091
+ 0058bea0 bytes 29612591
- 00589c94 ["COPY", "register:0:8", ["register:4048:8"]]
- 00589c94 ["INT_ADD", "register:40f0:8", ["const:589c94:8", "const:4:8"]]
- 00589c94 ["CALLIND", null, ["register:0:8"]]
+ 0058bec4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058bec4 ["INT_ADD", "register:40f0:8", ["const:58bec4:8", "const:4:8"]]
+ 0058bec4 ["CALLIND", null, ["register:0:8"]]
- 00589c94 bytes 20013fd6
+ 0058bec4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9676bc48bc039556f4dca23d27f67c10"></a>

### [`00589f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md) → [`0058c188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c188.md) FUN_0058c188

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`00580bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580bf8.md) [`00582548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md) [`005826d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005826d0.md) [`00582864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582864.md) [`005829e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005829e0.md) · 呼出先 0件 
- 新版 呼出元 7件 [`00582e28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582e28.md) [`00584778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584778.md) [`00584900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584900.md) [`00584a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584a94.md) [`00584c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584c10.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c1a8",
      "incomplete_value": false,
      "site": "0058c1a8",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00589f78",
      "incomplete_value": false,
      "site": "00589f78",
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
            "const:58:8"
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
      "0058c1a8",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058c1a8",
      "DATA",
      [
        "storage",
        "00c71978",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00589f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md#insn-00589f70) · [`00589f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md#insn-00589f74) · [`00589f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589f58.md#insn-00589f98)
- 新版 [`0058c1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c188.md#insn-0058c1a0) · [`0058c1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c188.md#insn-0058c1a4) · [`0058c1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c188.md#insn-0058c1c8)

~~~diff
- 00589f70 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058c1a0 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 00589f70 bytes 283700b0
+ 0058c1a0 bytes 283700b0
- 00589f74 ["COPY", "tmp:0:8", ["const:58:8"]]
- 00589f74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00589f74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00589f74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058c1a4 ["COPY", "tmp:0:8", ["const:978:8"]]
+ 0058c1a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c1a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c1a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00589f74 bytes 08610191
+ 0058c1a4 bytes 08e12591
- 00589f98 ["COPY", "register:0:8", ["register:4040:8"]]
- 00589f98 ["INT_ADD", "register:40f0:8", ["const:589f98:8", "const:4:8"]]
- 00589f98 ["CALLIND", null, ["register:0:8"]]
+ 0058c1c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058c1c8 ["INT_ADD", "register:40f0:8", ["const:58c1c8:8", "const:4:8"]]
+ 0058c1c8 ["CALLIND", null, ["register:0:8"]]
- 00589f98 bytes 00013fd6
+ 0058c1c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4d187fd165b403581c718bd3f4f4aa0"></a>

### [`00589ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md) → [`0058c224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c224.md) FUN_0058c224

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00580408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00582638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582638.md) · 呼出先 0件 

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
      "definition_site": "0058c238",
      "incomplete_value": false,
      "site": "0058c240",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a008",
      "incomplete_value": false,
      "site": "0058a010",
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
            "const:58:8"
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
      "0058c240",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058c240",
      "DATA",
      [
        "storage",
        "00c71978",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md#insn-0058a004) · [`0058a008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md#insn-0058a008) · [`0058a024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589ff4.md#insn-0058a024)
- 新版 [`0058c234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c224.md#insn-0058c234) · [`0058c238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c224.md#insn-0058c238) · [`0058c254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c224.md#insn-0058c254)

~~~diff
- 0058a004 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058c234 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 0058a004 bytes 29370090
+ 0058c234 bytes 293700b0
- 0058a008 ["COPY", "tmp:0:8", ["const:58:8"]]
- 0058a008 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058a008 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058a008 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058c238 ["COPY", "tmp:0:8", ["const:978:8"]]
+ 0058c238 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058c238 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058c238 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058a008 bytes 29610191
+ 0058c238 bytes 29e12591
- 0058a024 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a024 ["INT_ADD", "register:40f0:8", ["const:58a024:8", "const:4:8"]]
- 0058a024 ["CALLIND", null, ["register:0:8"]]
+ 0058c254 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058c254 ["INT_ADD", "register:40f0:8", ["const:58c254:8", "const:4:8"]]
+ 0058c254 ["CALLIND", null, ["register:0:8"]]
- 0058a024 bytes 00013fd6
+ 0058c254 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4f525ce02e420b1eb90e0cc9918f66e"></a>

### [`0058a038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md) → [`0058c268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c268.md) FUN_0058c268

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00582548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00584778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584778.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c284",
      "incomplete_value": false,
      "site": "0058c284",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a054",
      "incomplete_value": false,
      "site": "0058a054",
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
            "const:58:8"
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
      "0058c284",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058c284",
      "DATA",
      [
        "storage",
        "00c71978",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md#insn-0058a048) · [`0058a04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md#insn-0058a04c) · [`0058a084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a038.md#insn-0058a084)
- 新版 [`0058c278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c268.md#insn-0058c278) · [`0058c27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c268.md#insn-0058c27c) · [`0058c2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c268.md#insn-0058c2b4)

~~~diff
- 0058a048 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058c278 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058a048 bytes 28370090
+ 0058c278 bytes 283700b0
- 0058a04c ["COPY", "tmp:0:8", ["const:58:8"]]
- 0058a04c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058a04c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058a04c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058c27c ["COPY", "tmp:0:8", ["const:978:8"]]
+ 0058c27c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c27c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c27c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058a04c bytes 08610191
+ 0058c27c bytes 08e12591
- 0058a084 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a084 ["INT_ADD", "register:40f0:8", ["const:58a084:8", "const:4:8"]]
- 0058a084 ["CALLIND", null, ["register:0:8"]]
+ 0058c2b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058c2b4 ["INT_ADD", "register:40f0:8", ["const:58c2b4:8", "const:4:8"]]
+ 0058c2b4 ["CALLIND", null, ["register:0:8"]]
- 0058a084 bytes 00013fd6
+ 0058c2b4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27ebf9498e8c196e748bed9d8fb047d3"></a>

### [`0058a278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md) → [`0058c4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c4a8.md) FUN_0058c4a8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 10件 [`00580408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580408.md) [`00580814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md) [`00581804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md) [`00581ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581ad4.md) [`00582548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582548.md) · 呼出先 2件 [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)
- 新版 呼出元 10件 [`00582638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582638.md) [`00582a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00582/00582a44.md) [`00583a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583a34.md) [`00583d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583d04.md) [`00584778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00584/00584778.md) · 呼出先 2件 [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5ef40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.08% / 新版 86.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c4b8",
      "incomplete_value": false,
      "site": "0058c4c0",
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
            "const:978:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a288",
      "incomplete_value": false,
      "site": "0058a290",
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
            "const:58:8"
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
      "definition_site": "0058c4c8",
      "incomplete_value": false,
      "site": "0058c4cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca8000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a298",
      "incomplete_value": false,
      "site": "0058a29c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058c500",
      "incomplete_value": true,
      "site": "0058c500",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a2d0",
      "incomplete_value": true,
      "site": "0058a2d0",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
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
      "0058c4c0",
      "DATA",
      [
        "storage",
        "00c6e058",
        null,
        "undefined *"
      ]
    ],
    [
      "0058c4c8",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058c4ec",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058c4c0",
      "DATA",
      [
        "storage",
        "00c71978",
        null,
        "undefined *"
      ]
    ],
    [
      "0058c4c8",
      "PARAM",
      [
        "storage",
        "00ca8e50",
        null,
        null
      ]
    ],
    [
      "0058c4ec",
      "READ",
      [
        "storage",
        "00cab3d0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md#insn-0058a29c) · [`0058a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md#insn-0058a2d0) · [`0058a344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a278.md#insn-0058a344)
- 新版 [`0058c4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c4a8.md#insn-0058c4cc) · [`0058c500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c4a8.md#insn-0058c500) · [`0058c574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c4a8.md#insn-0058c574)

~~~diff
- 0058a29c ["INT_ADD", "register:40f0:8", ["const:58a29c:8", "const:4:8"]]
- 0058a29c ["CALL", null, ["callee:00c5ef40:8"]]
+ 0058c4cc ["INT_ADD", "register:40f0:8", ["const:58c4cc:8", "const:4:8"]]
+ 0058c4cc ["CALL", null, ["callee:00c5ef40:8"]]
- 0058a29c bytes e1441b94
+ 0058c4cc bytes 9d4a1b94
- 0058a2d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a2d0 ["INT_ADD", "register:40f0:8", ["const:58a2d0:8", "const:4:8"]]
- 0058a2d0 ["CALLIND", null, ["register:0:8"]]
+ 0058c500 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058c500 ["INT_ADD", "register:40f0:8", ["const:58c500:8", "const:4:8"]]
+ 0058c500 ["CALLIND", null, ["register:0:8"]]
- 0058a2d0 bytes 00013fd6
+ 0058c500 bytes 00013fd6
- 0058a344 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a344 ["INT_ADD", "register:40f0:8", ["const:58a344:8", "const:4:8"]]
- 0058a344 ["CALLIND", null, ["register:0:8"]]
+ 0058c574 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058c574 ["INT_ADD", "register:40f0:8", ["const:58c574:8", "const:4:8"]]
+ 0058c574 ["CALLIND", null, ["register:0:8"]]
- 0058a344 bytes 00013fd6
+ 0058c574 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22ed3819892eb23300f20c20beea0788"></a>

### [`0058a4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md) → [`0058c6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c6ec.md) FUN_0058c6ec

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5ef40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 89.55% / 新版 89.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0058c734",
      "incomplete_value": true,
      "site": "0058c734",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a504",
      "incomplete_value": true,
      "site": "0058a504",
      "value": [
        "LOAD",
        "8",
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
                "const:20:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058c724",
      "incomplete_value": true,
      "site": "0058c734",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:3d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a4f4",
      "incomplete_value": true,
      "site": "0058a504",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:690:8"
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
      "definition_site": "0058c740",
      "incomplete_value": true,
      "site": "0058c744",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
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
      "definition_site": "0058a510",
      "incomplete_value": true,
      "site": "0058a514",
      "value": [
        "INT_ZEXT",
        "8",
        [
          [
            "LOAD",
            "4",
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
      "0058c704",
      "PARAM",
      [
        "storage",
        "00ca5130",
        null,
        null
      ]
    ],
    [
      "0058c724",
      "READ",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058c740",
      "READ",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058c704",
      "PARAM",
      [
        "storage",
        "00ca8e50",
        null,
        null
      ]
    ],
    [
      "0058c724",
      "READ",
      [
        "storage",
        "00cab3d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058c740",
      "READ",
      [
        "storage",
        "00cab410",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md#insn-0058a504) · [`0058a514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md#insn-0058a514) · [`0058a4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a4bc.md#insn-0058a4d0)
- 新版 [`0058c734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c6ec.md#insn-0058c734) · [`0058c744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c6ec.md#insn-0058c744) · [`0058c700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c6ec.md#insn-0058c700)

~~~diff
- 0058a504 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a504 ["INT_ADD", "register:40f0:8", ["const:58a504:8", "const:4:8"]]
- 0058a504 ["CALLIND", null, ["register:0:8"]]
+ 0058c734 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058c734 ["INT_ADD", "register:40f0:8", ["const:58c734:8", "const:4:8"]]
+ 0058c734 ["CALLIND", null, ["register:0:8"]]
- 0058a504 bytes 00013fd6
+ 0058c734 bytes 00013fd6
- 0058a514 ["INT_ADD", "register:40f0:8", ["const:58a514:8", "const:4:8"]]
- 0058a514 ["CALL", null, ["callee:00c5cd90:8"]]
+ 0058c744 ["INT_ADD", "register:40f0:8", ["const:58c744:8", "const:4:8"]]
+ 0058c744 ["CALL", null, ["callee:00c5cd90:8"]]
- 0058a514 bytes d73b1b94
+ 0058c744 bytes 93411b94
- 0058a4d0 ["COPY", "register:4000:8", ["const:ca5000:8"]]
+ 0058c700 ["COPY", "register:4000:8", ["const:ca8000:8"]]
- 0058a4d0 bytes c03800f0
+ 0058c700 bytes e0380090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70f8d5e964c24d0755e096e0ed74384f"></a>

### [`0058a5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md) → [`0058c800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c800.md) FUN_0058c800

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 1件 [`00589500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589500.md)
- 新版 呼出元 2件 [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 1件 [`0058b730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b730.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c840",
      "incomplete_value": false,
      "site": "0058c844",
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
            "const:9b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a610",
      "incomplete_value": false,
      "site": "0058a614",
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
            "const:90:8"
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
      "definition_site": "0058c81c",
      "incomplete_value": false,
      "site": "0058c828",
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
            "const:495:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a5ec",
      "incomplete_value": false,
      "site": "0058a5f8",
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
            "const:7ca:8"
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
      "0058c81c",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "0058c844",
      "DATA",
      [
        "storage",
        "00c6e090",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058c81c",
      "PARAM",
      [
        "storage",
        "002a7495",
        null,
        "string"
      ]
    ],
    [
      "0058c844",
      "DATA",
      [
        "storage",
        "00c719b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md#insn-0058a5f8) · [`0058a5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md#insn-0058a5e8) · [`0058a5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a5d0.md#insn-0058a5ec)
- 新版 [`0058c828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c800.md#insn-0058c828) · [`0058c818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c800.md#insn-0058c818) · [`0058c81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c800.md#insn-0058c81c)

~~~diff
- 0058a5f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a5f8 ["INT_ADD", "register:40f0:8", ["const:58a5f8:8", "const:4:8"]]
- 0058a5f8 ["CALLIND", null, ["register:0:8"]]
+ 0058c828 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058c828 ["INT_ADD", "register:40f0:8", ["const:58c828:8", "const:4:8"]]
+ 0058c828 ["CALLIND", null, ["register:0:8"]]
- 0058a5f8 bytes 00013fd6
+ 0058c828 bytes 00013fd6
- 0058a5e8 ["COPY", "register:4008:8", ["const:2a6000:8"]]
+ 0058c818 ["COPY", "register:4008:8", ["const:2a7000:8"]]
- 0058a5e8 bytes e1e8ff90
+ 0058c818 bytes c1e8fff0
- 0058a5ec ["COPY", "tmp:0:8", ["const:7ca:8"]]
- 0058a5ec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058a5ec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058a5ec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058c81c ["COPY", "tmp:0:8", ["const:495:8"]]
+ 0058c81c ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058c81c ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058c81c ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058a5ec bytes 21281f91
+ 0058c81c bytes 21541291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-291e90b518296133e7699b7351a112c1"></a>

### [`0058a624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md) → [`0058c854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c854.md) FUN_0058c854

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 7件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 7件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.71% / 新版 89.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058c8bc",
      "incomplete_value": true,
      "site": "0058c8c4",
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
                "const:8e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a68c",
      "incomplete_value": true,
      "site": "0058a694",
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
                "const:c30:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "0058c8b8",
      "incomplete_value": true,
      "site": "0058c8c8",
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
                "const:878:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a688",
      "incomplete_value": true,
      "site": "0058a698",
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
                "const:b6a:8"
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
      "definition_site": "0058c8b8",
      "incomplete_value": true,
      "site": "0058c8c8",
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
      "definition_site": "0058a688",
      "incomplete_value": true,
      "site": "0058a698",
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
      "0058c8a0",
      "DATA",
      [
        "storage",
        "00747570",
        null,
        null
      ]
    ],
    [
      "0058c8b8",
      "READ",
      [
        "storage",
        "002bdb6a",
        null,
        "string"
      ]
    ],
    [
      "0058c8b8",
      "READ",
      [
        "storage",
        "002bdb7a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058c8b8",
      "READ",
      [
        "storage",
        "002be878",
        null,
        "string"
      ]
    ],
    [
      "0058c8b8",
      "READ",
      [
        "storage",
        "002be888",
        null,
        "string"
      ]
    ],
    [
      "0058c8bc",
      "READ",
      [
        "storage",
        "002c38e0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md#insn-0058a678) · [`0058a67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md#insn-0058a67c) · [`0058a680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a624.md#insn-0058a680)
- 新版 [`0058c8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c854.md#insn-0058c8a8) · [`0058c8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c854.md#insn-0058c8ac) · [`0058c8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058c854.md#insn-0058c8b0)

~~~diff
- 0058a678 ["INT_ADD", "register:40f0:8", ["const:58a678:8", "const:4:8"]]
- 0058a678 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058c8a8 ["INT_ADD", "register:40f0:8", ["const:58c8a8:8", "const:4:8"]]
+ 0058c8a8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058a678 bytes d23a1b94
+ 0058c8a8 bytes 8e401b94
- 0058a67c ["COPY", "register:4040:8", ["const:2bd000:8"]]
+ 0058c8ac ["COPY", "register:4040:8", ["const:2be000:8"]]
- 0058a67c bytes 88e9fff0
+ 0058c8ac bytes 88e9ffd0
- 0058a680 ["COPY", "tmp:0:8", ["const:b6a:8"]]
- 0058a680 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058a680 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058a680 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058c8b0 ["COPY", "tmp:0:8", ["const:878:8"]]
+ 0058c8b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c8b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058c8b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058a680 bytes 08a92d91
+ 0058c8b0 bytes 08e12191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d6eebc34e3902c263f734f8076b85b8"></a>

### [`0058a8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md) → [`0058cae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cae4.md) FUN_0058cae4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) [`0057922c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/0057922c.md) [`0057b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md) [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)
- 新版 呼出元 5件 [`00574a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574a00.md) [`0057b45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057b/0057b45c.md) [`0057d704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057d/0057d704.md) [`00585e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00585/00585e4c.md) [`0058674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00586/0058674c.md) · 呼出先 1件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058cb5c",
      "incomplete_value": false,
      "site": "0058cb5c",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a92c",
      "incomplete_value": false,
      "site": "0058a92c",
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
            "const:18:8"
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
      "definition_site": "0058cb94",
      "incomplete_value": false,
      "site": "0058cb98",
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
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a964",
      "incomplete_value": false,
      "site": "0058a968",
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
            "const:b0:8"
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
      "definition_site": "0058cb04",
      "incomplete_value": true,
      "site": "0058cb14",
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
            "const:73d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a8d4",
      "incomplete_value": true,
      "site": "0058a8e4",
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
            "const:a86:8"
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
      "0058cb04",
      "PARAM",
      [
        "storage",
        "002aea86",
        null,
        "string"
      ]
    ],
    [
      "0058cb24",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "0058cb5c",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058cb04",
      "PARAM",
      [
        "storage",
        "002af73d",
        null,
        "string"
      ]
    ],
    [
      "0058cb24",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "0058cb5c",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md#insn-0058a8e4) · [`0058a900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md#insn-0058a900) · [`0058a8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a8b4.md#insn-0058a8d0)
- 新版 [`0058cb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cae4.md#insn-0058cb14) · [`0058cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cae4.md#insn-0058cb30) · [`0058cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cae4.md#insn-0058cb00)

~~~diff
- 0058a8e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a8e4 ["INT_ADD", "register:40f0:8", ["const:58a8e4:8", "const:4:8"]]
- 0058a8e4 ["CALLIND", null, ["register:0:8"]]
+ 0058cb14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058cb14 ["INT_ADD", "register:40f0:8", ["const:58cb14:8", "const:4:8"]]
+ 0058cb14 ["CALLIND", null, ["register:0:8"]]
- 0058a8e4 bytes 00013fd6
+ 0058cb14 bytes 00013fd6
- 0058a900 ["COPY", "register:0:8", ["register:4040:8"]]
- 0058a900 ["INT_ADD", "register:40f0:8", ["const:58a900:8", "const:4:8"]]
- 0058a900 ["CALLIND", null, ["register:0:8"]]
+ 0058cb30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058cb30 ["INT_ADD", "register:40f0:8", ["const:58cb30:8", "const:4:8"]]
+ 0058cb30 ["CALLIND", null, ["register:0:8"]]
- 0058a900 bytes 00013fd6
+ 0058cb30 bytes 00013fd6
- 0058a8d0 ["COPY", "register:4008:8", ["const:2ae000:8"]]
+ 0058cb00 ["COPY", "register:4008:8", ["const:2af000:8"]]
- 0058a8d0 bytes 21e9ff90
+ 0058cb00 bytes 01e9fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fb3f7964e2d362e6cc290e7c45d97a09"></a>

### [`0058a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md) → [`0058cbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cbc4.md) FUN_0058cbc4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) [`005741f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/005741f0.md) [`00574450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574450.md) · 呼出先 1件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md)
- 新版 呼出元 3件 [`00575208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00575/00575208.md) [`00576420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576420.md) [`00576680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00576/00576680.md) · 呼出先 1件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058cbec",
      "incomplete_value": true,
      "site": "0058cbec",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a9bc",
      "incomplete_value": true,
      "site": "0058a9bc",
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
            "const:18:8"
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
      "definition_site": "0058cc14",
      "incomplete_value": false,
      "site": "0058cc18",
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
            "const:9d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058a9e4",
      "incomplete_value": false,
      "site": "0058a9e8",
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
            "const:b0:8"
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
      "0058cbec",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ],
    [
      "0058cc18",
      "DATA",
      [
        "storage",
        "00c6e0b0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058cbec",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ],
    [
      "0058cc18",
      "DATA",
      [
        "storage",
        "00c719d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058a9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md#insn-0058a9ac) · [`0058a9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md#insn-0058a9b0) · [`0058a9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058a994.md#insn-0058a9b4)
- 新版 [`0058cbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cbc4.md#insn-0058cbdc) · [`0058cbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cbc4.md#insn-0058cbe0)

~~~diff
- 0058a9ac ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058cbdc ["COPY", "register:4048:8", ["const:c71000:8"]]
- 0058a9ac bytes 29370090
+ 0058cbdc bytes 293700b0
- 0058a9b0 ["COPY", "tmp:0:8", ["const:18:8"]]
- 0058a9b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058a9b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058a9b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058cbe0 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058cbe0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058cbe0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058cbe0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058a9b0 bytes 29610091
+ 0058cbe0 bytes 29e12491
- 0058a9b4 ["COPY", "register:40a8:8", ["register:4000:8"]]
- 0058a9b4 bytes f50300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52aa62d852388646b66517231a04365c"></a>

### [`0058ab60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md) → [`0058cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cd90.md) JNI_OnLoad

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058947c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058947c.md) [`00c5b630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b630.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058b6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6ac.md) [`00c5ef50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058cda4",
      "incomplete_value": false,
      "site": "0058cda4",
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
            "const:3d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ab74",
      "incomplete_value": false,
      "site": "0058ab74",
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
            "const:690:8"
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
      "definition_site": "0058cdac",
      "incomplete_value": false,
      "site": "0058cdb0",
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
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ab7c",
      "incomplete_value": false,
      "site": "0058ab80",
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
            "const:6d0:8"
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
      "definition_site": "0058cda0",
      "incomplete_value": false,
      "site": "0058cdb0",
      "value": [
        "leaf",
        "const:58b6ac:8"
      ]
    },
    "old": {
      "definition_site": "0058ab70",
      "incomplete_value": false,
      "site": "0058ab80",
      "value": [
        "leaf",
        "const:58947c:8"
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
      "0058cda0",
      "PARAM",
      [
        "storage",
        "0058947c",
        null,
        null
      ]
    ],
    [
      "0058cda4",
      "WRITE",
      [
        "storage",
        "00ca7690",
        null,
        "undefined8"
      ]
    ],
    [
      "0058cdac",
      "PARAM",
      [
        "storage",
        "00ca76d0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058cda0",
      "PARAM",
      [
        "storage",
        "0058b6ac",
        null,
        null
      ]
    ],
    [
      "0058cda4",
      "WRITE",
      [
        "storage",
        "00cab3d0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058cdac",
      "PARAM",
      [
        "storage",
        "00cab410",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ab74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md#insn-0058ab74) · [`0058ab80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md#insn-0058ab80) · [`0058ab68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab60.md#insn-0058ab68)
- 新版 [`0058cda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cd90.md#insn-0058cda4) · [`0058cdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cd90.md#insn-0058cdb0) · [`0058cd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cd90.md#insn-0058cd98)

~~~diff
- 0058ab74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:690:8"]]
- 0058ab74 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 0058cda4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3d0:8"]]
+ 0058cda4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 0058ab74 bytes 004903f9
+ 0058cda4 bytes 00e901f9
- 0058ab80 ["INT_ADD", "register:40f0:8", ["const:58ab80:8", "const:4:8"]]
- 0058ab80 ["CALL", null, ["callee:00c5ef50:8"]]
+ 0058cdb0 ["INT_ADD", "register:40f0:8", ["const:58cdb0:8", "const:4:8"]]
+ 0058cdb0 ["CALL", null, ["callee:00c5ef50:8"]]
- 0058ab80 bytes ac421b94
+ 0058cdb0 bytes 68481b94
- 0058ab68 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 0058cd98 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 0058ab68 bytes e83800b0
+ 0058cd98 bytes e83800f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c96ffec82efa377dbe4ce83fe727023a"></a>

### [`0058ab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md) → [`0058cdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cdc4.md) FUN_0058cdc4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0058cdd8",
      "incomplete_value": false,
      "site": "0058cddc",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058aba8",
      "incomplete_value": false,
      "site": "0058abac",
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
            "const:18:8"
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
      "0058cddc",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058cddc",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md#insn-0058aba4) · [`0058aba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md#insn-0058aba8) · [`0058abbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ab94.md#insn-0058abbc)
- 新版 [`0058cdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cdc4.md#insn-0058cdd4) · [`0058cdd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cdc4.md#insn-0058cdd8) · [`0058cdec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cdc4.md#insn-0058cdec)

~~~diff
- 0058aba4 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058cdd4 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058aba4 bytes 28370090
+ 0058cdd4 bytes 283700b0
- 0058aba8 ["COPY", "tmp:0:8", ["const:18:8"]]
- 0058aba8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058aba8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058aba8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058cdd8 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058cdd8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058cdd8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058cdd8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058aba8 bytes 08610091
+ 0058cdd8 bytes 08e12491
- 0058abbc ["INT_ADD", "register:40f0:8", ["const:58abbc:8", "const:4:8"]]
- 0058abbc ["CALL", null, ["callee:0058b46c:8"]]
+ 0058cdec ["INT_ADD", "register:40f0:8", ["const:58cdec:8", "const:4:8"]]
+ 0058cdec ["CALL", null, ["callee:0058b46c:8"]]
- 0058abbc bytes a0f9ff97
+ 0058cdec bytes a0f9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08ed1a82d0d6fc27fd9986482ebc4d08"></a>

### [`0058abe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md) → [`0058ce10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce10.md) FUN_0058ce10

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0058ce24",
      "incomplete_value": false,
      "site": "0058ce28",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058abf4",
      "incomplete_value": false,
      "site": "0058abf8",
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
            "const:18:8"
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
      "0058ce28",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058ce28",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058abf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md#insn-0058abf0) · [`0058abf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md#insn-0058abf4) · [`0058ac08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058abe0.md#insn-0058ac08)
- 新版 [`0058ce20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce10.md#insn-0058ce20) · [`0058ce24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce10.md#insn-0058ce24) · [`0058ce38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce10.md#insn-0058ce38)

~~~diff
- 0058abf0 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058ce20 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058abf0 bytes 28370090
+ 0058ce20 bytes 283700b0
- 0058abf4 ["COPY", "tmp:0:8", ["const:18:8"]]
- 0058abf4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058abf4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058abf4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ce24 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058ce24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ce24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ce24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058abf4 bytes 08610091
+ 0058ce24 bytes 08e12491
- 0058ac08 ["INT_ADD", "register:40f0:8", ["const:58ac08:8", "const:4:8"]]
- 0058ac08 ["CALL", null, ["callee:0058b46c:8"]]
+ 0058ce38 ["INT_ADD", "register:40f0:8", ["const:58ce38:8", "const:4:8"]]
+ 0058ce38 ["CALL", null, ["callee:0058b46c:8"]]
- 0058ac08 bytes 8df9ff97
+ 0058ce38 bytes 8df9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-415f944d2493a8d6d2bbaaf031c088d4"></a>

### [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md) → [`0058ce5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md) FUN_0058ce5c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 65件 [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md) [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) · 呼出先 2件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md)
- 新版 呼出元 65件 [`0049d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md) [`00574094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574094.md) [`005743b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/005743b8.md) [`00574698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574698.md) [`0057484c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/0057484c.md) · 呼出先 2件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md)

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
      "definition_site": "0058ce70",
      "incomplete_value": false,
      "site": "0058ce74",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ac40",
      "incomplete_value": false,
      "site": "0058ac44",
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
            "const:18:8"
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
      "0058ce74",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058ce74",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ac3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md#insn-0058ac3c) · [`0058ac40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md#insn-0058ac40) · [`0058ac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md#insn-0058ac54)
- 新版 [`0058ce6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md#insn-0058ce6c) · [`0058ce70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md#insn-0058ce70) · [`0058ce84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md#insn-0058ce84)

~~~diff
- 0058ac3c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058ce6c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058ac3c bytes 28370090
+ 0058ce6c bytes 283700b0
- 0058ac40 ["COPY", "tmp:0:8", ["const:18:8"]]
- 0058ac40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ce70 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058ce70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ce70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ce70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058ac40 bytes 08610091
+ 0058ce70 bytes 08e12491
- 0058ac54 ["INT_ADD", "register:40f0:8", ["const:58ac54:8", "const:4:8"]]
- 0058ac54 ["CALL", null, ["callee:0058b46c:8"]]
+ 0058ce84 ["INT_ADD", "register:40f0:8", ["const:58ce84:8", "const:4:8"]]
+ 0058ce84 ["CALL", null, ["callee:0058b46c:8"]]
- 0058ac54 bytes 7af9ff97
+ 0058ce84 bytes 7af9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e577595e13145fad4771e629b1c95c42"></a>

### [`0058ac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md) → [`0058cea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cea0.md) FUN_0058cea0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0058923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/0058923c.md) [`0058acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058acbc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0058b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b46c.md) [`0058ceec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ceec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0058ceb4",
      "incomplete_value": false,
      "site": "0058ceb8",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ac84",
      "incomplete_value": false,
      "site": "0058ac88",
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
            "const:18:8"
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
      "0058ceb8",
      "DATA",
      [
        "storage",
        "00c6e018",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0058ceb8",
      "DATA",
      [
        "storage",
        "00c71938",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md#insn-0058ac80) · [`0058ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md#insn-0058ac84) · [`0058ac98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac70.md#insn-0058ac98)
- 新版 [`0058ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cea0.md#insn-0058ceb0) · [`0058ceb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cea0.md#insn-0058ceb4) · [`0058cec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058cea0.md#insn-0058cec8)

~~~diff
- 0058ac80 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058ceb0 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058ac80 bytes 28370090
+ 0058ceb0 bytes 283700b0
- 0058ac84 ["COPY", "tmp:0:8", ["const:18:8"]]
- 0058ac84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058ac84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ceb4 ["COPY", "tmp:0:8", ["const:938:8"]]
+ 0058ceb4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ceb4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ceb4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058ac84 bytes 08610091
+ 0058ceb4 bytes 08e12491
- 0058ac98 ["INT_ADD", "register:40f0:8", ["const:58ac98:8", "const:4:8"]]
- 0058ac98 ["CALL", null, ["callee:0058b46c:8"]]
+ 0058cec8 ["INT_ADD", "register:40f0:8", ["const:58cec8:8", "const:4:8"]]
+ 0058cec8 ["CALL", null, ["callee:0058b46c:8"]]
- 0058ac98 bytes 69f9ff97
+ 0058cec8 bytes 69f9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d8426e974d4a65234edd64936f39900"></a>

### [`0058af54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md) → [`0058d184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d184.md) _INIT_33

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058ac2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058ac2c.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058ce5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058c/0058ce5c.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 43.75% / 新版 43.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 7件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058d19c",
      "incomplete_value": false,
      "site": "0058d19c",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058af6c",
      "incomplete_value": false,
      "site": "0058af6c",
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
            "const:698:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058d19c",
      "incomplete_value": false,
      "site": "0058d19c",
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
            "const:938:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058af6c",
      "incomplete_value": false,
      "site": "0058af6c",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058d19c",
      "incomplete_value": false,
      "site": "0058d19c",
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
                "const:cab000:8"
              ],
              [
                "leaf",
                "const:3d8:8"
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
      "definition_site": "0058af6c",
      "incomplete_value": false,
      "site": "0058af6c",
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
                "const:ca7000:8"
              ],
              [
                "leaf",
                "const:698:8"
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
      "0058d188",
      "PARAM",
      [
        "storage",
        "00ca7698",
        null,
        "undefined8"
      ]
    ],
    [
      "0058d198",
      "PARAM",
      [
        "storage",
        "0058ac2c",
        null,
        null
      ]
    ],
    [
      "0058d19c",
      "WRITE",
      [
        "storage",
        "00ca7698",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058d188",
      "PARAM",
      [
        "storage",
        "00cab3d8",
        null,
        "undefined8"
      ]
    ],
    [
      "0058d198",
      "PARAM",
      [
        "storage",
        "0058ce5c",
        null,
        null
      ]
    ],
    [
      "0058d19c",
      "WRITE",
      [
        "storage",
        "00cab3d8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058af54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md#insn-0058af54) · [`0058af58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md#insn-0058af58) · [`0058af5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af54.md#insn-0058af5c)
- 新版 [`0058d184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d184.md#insn-0058d184) · [`0058d188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d184.md#insn-0058d188) · [`0058d18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d184.md#insn-0058d18c)

~~~diff
- 0058af54 ["COPY", "register:4008:8", ["const:ca7000:8"]]
+ 0058d184 ["COPY", "register:4008:8", ["const:cab000:8"]]
- 0058af54 bytes e13800b0
+ 0058d184 bytes e13800d0
- 0058af58 ["COPY", "tmp:0:8", ["const:698:8"]]
- 0058af58 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 0058af58 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 0058af58 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 0058d188 ["COPY", "tmp:0:8", ["const:3d8:8"]]
+ 0058d188 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 0058d188 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 0058d188 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 0058af58 bytes 21601a91
+ 0058d188 bytes 21600f91
- 0058af5c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058d18c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058af5c bytes 28370090
+ 0058d18c bytes 28370090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3fa5ead0d766120fa827b480b29f646"></a>

### [`0058af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md) → [`0058d1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d1c4.md) FUN_0058d1c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 5件 [`0057d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d228.md) [`0057d804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d804.md) [`0057e180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e180.md) [`00580ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ea0.md) [`00588968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588968.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 5件 [`0057f458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057f458.md) [`0057fa34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057f/0057fa34.md) [`005803b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/005803b0.md) [`005830d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/005830d0.md) [`0058ab98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058a/0058ab98.md) · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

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
      "definition_site": "0058d1ec",
      "incomplete_value": false,
      "site": "0058d1f0",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058afbc",
      "incomplete_value": false,
      "site": "0058afc0",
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
            "const:140:8"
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
      "0058d1f0",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058d1f0",
      "DATA",
      [
        "storage",
        "00c71a60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md#insn-0058afb8) · [`0058afbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md#insn-0058afbc) · [`0058afd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058a/0058af94.md#insn-0058afd4)
- 新版 [`0058d1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d1c4.md#insn-0058d1e8) · [`0058d1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d1c4.md#insn-0058d1ec) · [`0058d204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d1c4.md#insn-0058d204)

~~~diff
- 0058afb8 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058d1e8 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058afb8 bytes 28370090
+ 0058d1e8 bytes 28370090
- 0058afbc ["COPY", "tmp:0:8", ["const:140:8"]]
- 0058afbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058afbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058afbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058d1ec ["COPY", "tmp:0:8", ["const:a60:8"]]
+ 0058d1ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058d1ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058d1ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058afbc bytes 08010591
+ 0058d1ec bytes 08812991
- 0058afd4 ["INT_ADD", "register:40f0:8", ["const:58afd4:8", "const:4:8"]]
- 0058afd4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058d204 ["INT_ADD", "register:40f0:8", ["const:58d204:8", "const:4:8"]]
+ 0058d204 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058afd4 bytes 7b381b94
+ 0058d204 bytes 373e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-426b775e44dda78b6c55e851cd3174a6"></a>

### [`0058b8bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8bc.md) → [`0058daec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058daec.md) FUN_0058daec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0058daf8",
      "incomplete_value": false,
      "site": "0058dafc",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b8c8",
      "incomplete_value": false,
      "site": "0058b8cc",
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
            "const:140:8"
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
      "0058dafc",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058dafc",
      "DATA",
      [
        "storage",
        "00c71a60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8bc.md#insn-0058b8c4) · [`0058b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8bc.md#insn-0058b8c8)
- 新版 [`0058daf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058daec.md#insn-0058daf4) · [`0058daf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058daec.md#insn-0058daf8)

~~~diff
- 0058b8c4 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058daf4 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 0058b8c4 bytes 093700f0
+ 0058daf4 bytes 29370090
- 0058b8c8 ["COPY", "tmp:0:8", ["const:140:8"]]
- 0058b8c8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8c8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8c8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058daf8 ["COPY", "tmp:0:8", ["const:a60:8"]]
+ 0058daf8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058daf8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058daf8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b8c8 bytes 29010591
+ 0058daf8 bytes 29812991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-409f415e882374a2e9d8407917936500"></a>

### [`0058b8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md) → [`0058db10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db10.md) FUN_0058db10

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
      "definition_site": "0058db18",
      "incomplete_value": false,
      "site": "0058db1c",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b8e8",
      "incomplete_value": false,
      "site": "0058b8ec",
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
            "const:140:8"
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
      "0058db1c",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058db1c",
      "DATA",
      [
        "storage",
        "00c71a60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md#insn-0058b8e4) · [`0058b8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md#insn-0058b8e8) · [`0058b90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b8e0.md#insn-0058b90c)
- 新版 [`0058db14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db10.md#insn-0058db14) · [`0058db18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db10.md#insn-0058db18) · [`0058db3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db10.md#insn-0058db3c)

~~~diff
- 0058b8e4 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058db14 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 0058b8e4 bytes 093700f0
+ 0058db14 bytes 29370090
- 0058b8e8 ["COPY", "tmp:0:8", ["const:140:8"]]
- 0058b8e8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8e8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b8e8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058db18 ["COPY", "tmp:0:8", ["const:a60:8"]]
+ 0058db18 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058db18 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058db18 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b8e8 bytes 29010591
+ 0058db18 bytes 29812991
- 0058b90c ["INT_ADD", "register:40f0:8", ["const:58b90c:8", "const:4:8"]]
- 0058b90c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058db3c ["INT_ADD", "register:40f0:8", ["const:58db3c:8", "const:4:8"]]
+ 0058db3c ["CALL", null, ["callee:00c5cb00:8"]]
- 0058b90c bytes 35361b94
+ 0058db3c bytes f13b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ba09dd8866a49c3779fe9c4c1e9aad0"></a>

### [`0058b920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b920.md) → [`0058db50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db50.md) FUN_0058db50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0058db5c",
      "incomplete_value": false,
      "site": "0058db60",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b92c",
      "incomplete_value": false,
      "site": "0058b930",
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
            "const:178:8"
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
      "0058db60",
      "DATA",
      [
        "storage",
        "00c6e178",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058db60",
      "DATA",
      [
        "storage",
        "00c71a98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b920.md#insn-0058b928) · [`0058b92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b920.md#insn-0058b92c)
- 新版 [`0058db58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db50.md#insn-0058db58) · [`0058db5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db50.md#insn-0058db5c)

~~~diff
- 0058b928 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058db58 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 0058b928 bytes 093700f0
+ 0058db58 bytes 29370090
- 0058b92c ["COPY", "tmp:0:8", ["const:178:8"]]
- 0058b92c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b92c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b92c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058db5c ["COPY", "tmp:0:8", ["const:a98:8"]]
+ 0058db5c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058db5c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058db5c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b92c bytes 29e10591
+ 0058db5c bytes 29612a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e896f1399bb0480cca2013f20af0b9e8"></a>

### [`0058b944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md) → [`0058db74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db74.md) FUN_0058db74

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
      "definition_site": "0058db7c",
      "incomplete_value": false,
      "site": "0058db80",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b94c",
      "incomplete_value": false,
      "site": "0058b950",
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
            "const:178:8"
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
      "0058db80",
      "DATA",
      [
        "storage",
        "00c6e178",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058db80",
      "DATA",
      [
        "storage",
        "00c71a98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md#insn-0058b948) · [`0058b94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md#insn-0058b94c) · [`0058b970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b944.md#insn-0058b970)
- 新版 [`0058db78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db74.md#insn-0058db78) · [`0058db7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db74.md#insn-0058db7c) · [`0058dba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058db74.md#insn-0058dba0)

~~~diff
- 0058b948 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058db78 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 0058b948 bytes 093700f0
+ 0058db78 bytes 29370090
- 0058b94c ["COPY", "tmp:0:8", ["const:178:8"]]
- 0058b94c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058b94c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058b94c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058db7c ["COPY", "tmp:0:8", ["const:a98:8"]]
+ 0058db7c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058db7c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058db7c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058b94c bytes 29e10591
+ 0058db7c bytes 29612a91
- 0058b970 ["INT_ADD", "register:40f0:8", ["const:58b970:8", "const:4:8"]]
- 0058b970 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0058dba0 ["INT_ADD", "register:40f0:8", ["const:58dba0:8", "const:4:8"]]
+ 0058dba0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0058b970 bytes 1c361b94
+ 0058dba0 bytes d83b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5900d1c21d2166845c4cd5c2fbcecb25"></a>

### [`0058b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md) → [`0058dbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dbb4.md) FUN_0058dbb4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0058b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md) [`0058b138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b138.md) [`0058b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b2ac.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 3件 [`0058d30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d30c.md) [`0058d368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d368.md) [`0058d4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d4dc.md) · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058dbdc",
      "incomplete_value": false,
      "site": "0058dbe4",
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
            "const:eb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b9ac",
      "incomplete_value": false,
      "site": "0058b9b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6d000:8"
          ],
          [
            "leaf",
            "const:590:8"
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
      "definition_site": "0058dbf0",
      "incomplete_value": false,
      "site": "0058dbf0",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058b9c0",
      "incomplete_value": false,
      "site": "0058b9c0",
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
            "const:140:8"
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
      "0058dbe4",
      "DATA",
      [
        "storage",
        "00c6d590",
        null,
        "pointer"
      ]
    ],
    [
      "0058dbf0",
      "DATA",
      [
        "storage",
        "00c6e140",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058dbe4",
      "DATA",
      [
        "storage",
        "00c70eb0",
        null,
        "pointer"
      ]
    ],
    [
      "0058dbf0",
      "DATA",
      [
        "storage",
        "00c71a60",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058b9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md#insn-0058b9a4) · [`0058b9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md#insn-0058b9a8) · [`0058b9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b984.md#insn-0058b9ac)
- 新版 [`0058dbd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dbb4.md#insn-0058dbd4) · [`0058dbd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dbb4.md#insn-0058dbd8) · [`0058dbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dbb4.md#insn-0058dbdc)

~~~diff
- 0058b9a4 ["INT_ADD", "register:40f0:8", ["const:58b9a4:8", "const:4:8"]]
- 0058b9a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058dbd4 ["INT_ADD", "register:40f0:8", ["const:58dbd4:8", "const:4:8"]]
+ 0058dbd4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058b9a4 bytes 07361b94
+ 0058dbd4 bytes c33b1b94
- 0058b9a8 ["COPY", "register:4040:8", ["const:c6d000:8"]]
+ 0058dbd8 ["COPY", "register:4040:8", ["const:c70000:8"]]
- 0058b9a8 bytes 083700d0
+ 0058dbd8 bytes 083700f0
- 0058b9ac ["COPY", "tmp:0:8", ["const:590:8"]]
- 0058b9ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058b9ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058b9ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058dbdc ["COPY", "tmp:0:8", ["const:eb0:8"]]
+ 0058dbdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058dbdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058dbdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058b9ac bytes 08411691
+ 0058dbdc bytes 08c13a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa7e445ae712e18ea2657fc0ebacbb08"></a>

### [`0058bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md) → [`0058dd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dd94.md) FUN_0058dd94

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0058b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b540.md) [`0058b5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b5e4.md) [`0058b758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b758.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 3件 [`0058d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d770.md) [`0058d814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d814.md) [`0058d988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058d988.md) · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0058ddbc",
      "incomplete_value": false,
      "site": "0058ddc4",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bb8c",
      "incomplete_value": false,
      "site": "0058bb94",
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
            "const:218:8"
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
      "definition_site": "0058ddd0",
      "incomplete_value": false,
      "site": "0058ddd0",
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
            "const:a98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bba0",
      "incomplete_value": false,
      "site": "0058bba0",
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
            "const:178:8"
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
      "0058ddc4",
      "DATA",
      [
        "storage",
        "00c6e218",
        null,
        "undefined *"
      ]
    ],
    [
      "0058ddd0",
      "DATA",
      [
        "storage",
        "00c6e178",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058ddc4",
      "DATA",
      [
        "storage",
        "00c71b38",
        null,
        "undefined *"
      ]
    ],
    [
      "0058ddd0",
      "DATA",
      [
        "storage",
        "00c71a98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md#insn-0058bb84) · [`0058bb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md#insn-0058bb88) · [`0058bb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bb64.md#insn-0058bb8c)
- 新版 [`0058ddb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dd94.md#insn-0058ddb4) · [`0058ddb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dd94.md#insn-0058ddb8) · [`0058ddbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dd94.md#insn-0058ddbc)

~~~diff
- 0058bb84 ["INT_ADD", "register:40f0:8", ["const:58bb84:8", "const:4:8"]]
- 0058bb84 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058ddb4 ["INT_ADD", "register:40f0:8", ["const:58ddb4:8", "const:4:8"]]
+ 0058ddb4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058bb84 bytes 8f351b94
+ 0058ddb4 bytes 4b3b1b94
- 0058bb88 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058ddb8 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058bb88 bytes 083700f0
+ 0058ddb8 bytes 28370090
- 0058bb8c ["COPY", "tmp:0:8", ["const:218:8"]]
- 0058bb8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058bb8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058bb8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058ddbc ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 0058ddbc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ddbc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058ddbc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058bb8c bytes 08610891
+ 0058ddbc bytes 08e12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3238bc3b398bb0385393d0b6b76837dc"></a>

### [`0058bc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc3c.md) → [`0058de6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058de6c.md) FUN_0058de6c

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
      "definition_site": "0058de70",
      "incomplete_value": false,
      "site": "0058de74",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bc40",
      "incomplete_value": false,
      "site": "0058bc44",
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
            "const:218:8"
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
      "0058de74",
      "DATA",
      [
        "storage",
        "00c6e218",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058de74",
      "DATA",
      [
        "storage",
        "00c71b38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc3c.md#insn-0058bc3c) · [`0058bc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc3c.md#insn-0058bc40)
- 新版 [`0058de6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058de6c.md#insn-0058de6c) · [`0058de70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058de6c.md#insn-0058de70)

~~~diff
- 0058bc3c ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058de6c ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058bc3c bytes 083700f0
+ 0058de6c bytes 28370090
- 0058bc40 ["COPY", "tmp:0:8", ["const:218:8"]]
- 0058bc40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058de70 ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 0058de70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058de70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058de70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058bc40 bytes 08610891
+ 0058de70 bytes 08e12c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f199ba865b6b45c66eefc3ce48a988c0"></a>

### [`0058bc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md) → [`0058de7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058de7c.md) FUN_0058de7c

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
      "definition_site": "0058de8c",
      "incomplete_value": false,
      "site": "0058de94",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bc5c",
      "incomplete_value": false,
      "site": "0058bc64",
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
      "0058de94",
      "DATA",
      [
        "storage",
        "00c6e218",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0058de94",
      "DATA",
      [
        "storage",
        "00c71b38",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md#insn-0058bc58) · [`0058bc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md#insn-0058bc5c) · [`0058bc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bc4c.md#insn-0058bc68)
- 新版 [`0058de88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058de7c.md#insn-0058de88) · [`0058de8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058de7c.md#insn-0058de8c) · [`0058de98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058de7c.md#insn-0058de98)

~~~diff
- 0058bc58 ["COPY", "register:4040:8", ["const:c6e000:8"]]
+ 0058de88 ["COPY", "register:4040:8", ["const:c71000:8"]]
- 0058bc58 bytes 083700f0
+ 0058de88 bytes 28370090
- 0058bc5c ["COPY", "tmp:0:8", ["const:218:8"]]
- 0058bc5c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc5c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0058bc5c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0058de8c ["COPY", "tmp:0:8", ["const:b38:8"]]
+ 0058de8c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0058de8c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0058de8c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0058bc5c bytes 08610891
+ 0058de8c bytes 08e12c91
- 0058bc68 ["INT_ADD", "register:40f0:8", ["const:58bc68:8", "const:4:8"]]
- 0058bc68 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0058de98 ["INT_ADD", "register:40f0:8", ["const:58de98:8", "const:4:8"]]
+ 0058de98 ["CALL", null, ["callee:00c5caf0:8"]]
- 0058bc68 bytes 5a351b94
+ 0058de98 bytes 163b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab907e1f586e109a330a4abe4a61932a"></a>

### [`0058bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md) → [`0058dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dee4.md) FUN_0058dee4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00597990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597990.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bc0.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.66% / 新版 89.66%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058df38",
      "incomplete_value": true,
      "site": "0058df38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d9c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bd08",
      "incomplete_value": true,
      "site": "0058bd08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:89:8"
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
      "definition_site": "0058df40",
      "incomplete_value": true,
      "site": "0058df40",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058bd10",
      "incomplete_value": true,
      "site": "0058bd10",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058df3c",
      "incomplete_value": true,
      "site": "0058df54",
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
                "const:c25:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bd0c",
      "incomplete_value": true,
      "site": "0058bd24",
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
                "const:fa5:8"
              ]
            ]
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
      "0058df20",
      "READ",
      [
        "storage",
        "002b9089",
        null,
        "string"
      ]
    ],
    [
      "0058df28",
      "READ",
      [
        "storage",
        "002b908f",
        null,
        "string"
      ]
    ],
    [
      "0058df3c",
      "READ",
      [
        "storage",
        "002a0fa5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058df20",
      "READ",
      [
        "storage",
        "002b9d9c",
        null,
        "string"
      ]
    ],
    [
      "0058df28",
      "READ",
      [
        "storage",
        "002b9da2",
        null,
        "string"
      ]
    ],
    [
      "0058df3c",
      "READ",
      [
        "storage",
        "002a1c25",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058bcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md#insn-0058bcd8) · [`0058bce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md#insn-0058bce0) · [`0058bcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bcb4.md#insn-0058bcec)
- 新版 [`0058df08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dee4.md#insn-0058df08) · [`0058df10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dee4.md#insn-0058df10) · [`0058df1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058d/0058dee4.md#insn-0058df1c)

~~~diff
- 0058bcd8 ["INT_ADD", "register:40f0:8", ["const:58bcd8:8", "const:4:8"]]
- 0058bcd8 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058df08 ["INT_ADD", "register:40f0:8", ["const:58df08:8", "const:4:8"]]
+ 0058df08 ["CALL", null, ["callee:0058b40c:8"]]
- 0058bcd8 bytes 41f5ff97
+ 0058df08 bytes 41f5ff97
- 0058bce0 ["INT_ADD", "register:40f0:8", ["const:58bce0:8", "const:4:8"]]
- 0058bce0 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058df10 ["INT_ADD", "register:40f0:8", ["const:58df10:8", "const:4:8"]]
+ 0058df10 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058bce0 bytes fbf5ff97
+ 0058df10 bytes fbf5ff97
- 0058bcec ["COPY", "tmp:0:8", ["const:89:8"]]
- 0058bcec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058bcec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058bcec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058df1c ["COPY", "tmp:0:8", ["const:d9c:8"]]
+ 0058df1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058df1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058df1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058bcec bytes 29250291
+ 0058df1c bytes 29713691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29a3e3f9876d92d88fee3c62d3d88c15"></a>

### [`0058be4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md) → [`0058e07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e07c.md) FUN_0058e07c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597994.md) · 呼出先 9件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bc4.md) · 呼出先 9件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.18% / 新版 93.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e0d4",
      "incomplete_value": true,
      "site": "0058e0d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c32:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058bea4",
      "incomplete_value": true,
      "site": "0058bea4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f24:8"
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
      "definition_site": "0058e0e8",
      "incomplete_value": true,
      "site": "0058e0f8",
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
                "const:c25:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058beb8",
      "incomplete_value": true,
      "site": "0058bec8",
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
                "const:fa5:8"
              ]
            ]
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
      "0058e0c4",
      "READ",
      [
        "storage",
        "002bef24",
        null,
        "string"
      ]
    ],
    [
      "0058e0e8",
      "READ",
      [
        "storage",
        "002a0fa5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e0c4",
      "READ",
      [
        "storage",
        "002bfc32",
        null,
        "string"
      ]
    ],
    [
      "0058e0e8",
      "READ",
      [
        "storage",
        "002a1c25",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058be70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md#insn-0058be70) · [`0058be78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md#insn-0058be78) · [`0058be8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058be4c.md#insn-0058be8c)
- 新版 [`0058e0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e07c.md#insn-0058e0a0) · [`0058e0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e07c.md#insn-0058e0a8) · [`0058e0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e07c.md#insn-0058e0bc)

~~~diff
- 0058be70 ["INT_ADD", "register:40f0:8", ["const:58be70:8", "const:4:8"]]
- 0058be70 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058e0a0 ["INT_ADD", "register:40f0:8", ["const:58e0a0:8", "const:4:8"]]
+ 0058e0a0 ["CALL", null, ["callee:0058b40c:8"]]
- 0058be70 bytes dbf4ff97
+ 0058e0a0 bytes dbf4ff97
- 0058be78 ["INT_ADD", "register:40f0:8", ["const:58be78:8", "const:4:8"]]
- 0058be78 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058e0a8 ["INT_ADD", "register:40f0:8", ["const:58e0a8:8", "const:4:8"]]
+ 0058e0a8 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058be78 bytes 95f5ff97
+ 0058e0a8 bytes 95f5ff97
- 0058be8c ["COPY", "register:4040:8", ["const:2be000:8"]]
+ 0058e0bc ["COPY", "register:4040:8", ["const:2bf000:8"]]
- 0058be8c bytes 88e9fff0
+ 0058e0bc bytes 88e9ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9919a1e1368093422748afe4e2767356"></a>

### [`0058bfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md) → [`0058e218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e218.md) FUN_0058e218

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00597998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597998.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bc8.md) · 呼出先 11件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.49% / 新版 91.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e26c",
      "incomplete_value": true,
      "site": "0058e26c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c03c",
      "incomplete_value": true,
      "site": "0058c03c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3f5:8"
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
      "definition_site": "0058e280",
      "incomplete_value": true,
      "site": "0058e288",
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
                "const:a22:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c050",
      "incomplete_value": true,
      "site": "0058c058",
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
                "const:c84:8"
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
      "definition_site": "0058e28c",
      "incomplete_value": true,
      "site": "0058e28c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058c05c",
      "incomplete_value": true,
      "site": "0058c05c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058e260",
      "READ",
      [
        "storage",
        "002a43f5",
        null,
        "string"
      ]
    ],
    [
      "0058e280",
      "READ",
      [
        "storage",
        "002b3c84",
        null,
        "string"
      ]
    ],
    [
      "0058e284",
      "READ",
      [
        "storage",
        "002b3c91",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e260",
      "READ",
      [
        "storage",
        "002a50c0",
        null,
        "string"
      ]
    ],
    [
      "0058e280",
      "READ",
      [
        "storage",
        "002b4a22",
        null,
        "string"
      ]
    ],
    [
      "0058e284",
      "READ",
      [
        "storage",
        "002b4a2f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md#insn-0058c00c) · [`0058c014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md#insn-0058c014) · [`0058c028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058bfe8.md#insn-0058c028)
- 新版 [`0058e23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e218.md#insn-0058e23c) · [`0058e244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e218.md#insn-0058e244) · [`0058e258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e218.md#insn-0058e258)

~~~diff
- 0058c00c ["INT_ADD", "register:40f0:8", ["const:58c00c:8", "const:4:8"]]
- 0058c00c ["CALL", null, ["callee:0058b40c:8"]]
+ 0058e23c ["INT_ADD", "register:40f0:8", ["const:58e23c:8", "const:4:8"]]
+ 0058e23c ["CALL", null, ["callee:0058b40c:8"]]
- 0058c00c bytes 74f4ff97
+ 0058e23c bytes 74f4ff97
- 0058c014 ["INT_ADD", "register:40f0:8", ["const:58c014:8", "const:4:8"]]
- 0058c014 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058e244 ["INT_ADD", "register:40f0:8", ["const:58e244:8", "const:4:8"]]
+ 0058e244 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058c014 bytes 2ef5ff97
+ 0058e244 bytes 2ef5ff97
- 0058c028 ["COPY", "register:4040:8", ["const:2a4000:8"]]
+ 0058e258 ["COPY", "register:4040:8", ["const:2a5000:8"]]
- 0058c028 bytes c8e8ff90
+ 0058e258 bytes a8e8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48af053a0476ad3db03e0d96a70d54f0"></a>

### [`0058c1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md) → [`0058e3dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e3dc.md) FUN_0058e3dc

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005979a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979a0.md) · 呼出先 9件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bd0.md) · 呼出先 9件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.36% / 新版 90.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e424",
      "incomplete_value": true,
      "site": "0058e430",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058c1f4",
      "incomplete_value": true,
      "site": "0058c200",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e420",
      "incomplete_value": true,
      "site": "0058e438",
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
                "const:db8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c1f0",
      "incomplete_value": true,
      "site": "0058c208",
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
                "const:138:8"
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
      "definition_site": "0058e43c",
      "incomplete_value": true,
      "site": "0058e44c",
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
                "const:fe0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c20c",
      "incomplete_value": true,
      "site": "0058c21c",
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
                "const:330:8"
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
      "0058e420",
      "READ",
      [
        "storage",
        "002a2138",
        null,
        "string"
      ]
    ],
    [
      "0058e424",
      "READ",
      [
        "storage",
        "002a2148",
        null,
        "string"
      ]
    ],
    [
      "0058e43c",
      "READ",
      [
        "storage",
        "002c2330",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0058e420",
      "READ",
      [
        "storage",
        "002a2db8",
        null,
        "string"
      ]
    ],
    [
      "0058e424",
      "READ",
      [
        "storage",
        "002a2dc8",
        null,
        "string"
      ]
    ],
    [
      "0058e43c",
      "READ",
      [
        "storage",
        "002c2fe0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md#insn-0058c1cc) · [`0058c1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md#insn-0058c1d4) · [`0058c1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c1ac.md#insn-0058c1e0)
- 新版 [`0058e3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e3dc.md#insn-0058e3fc) · [`0058e404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e3dc.md#insn-0058e404) · [`0058e410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e3dc.md#insn-0058e410)

~~~diff
- 0058c1cc ["INT_ADD", "register:40f0:8", ["const:58c1cc:8", "const:4:8"]]
- 0058c1cc ["CALL", null, ["callee:0058b40c:8"]]
+ 0058e3fc ["INT_ADD", "register:40f0:8", ["const:58e3fc:8", "const:4:8"]]
+ 0058e3fc ["CALL", null, ["callee:0058b40c:8"]]
- 0058c1cc bytes 04f4ff97
+ 0058e3fc bytes 04f4ff97
- 0058c1d4 ["INT_ADD", "register:40f0:8", ["const:58c1d4:8", "const:4:8"]]
- 0058c1d4 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058e404 ["INT_ADD", "register:40f0:8", ["const:58e404:8", "const:4:8"]]
+ 0058e404 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058c1d4 bytes bef4ff97
+ 0058e404 bytes bef4ff97
- 0058c1e0 ["INT_ADD", "register:40f0:8", ["const:58c1e0:8", "const:4:8"]]
- 0058c1e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058e410 ["INT_ADD", "register:40f0:8", ["const:58e410:8", "const:4:8"]]
+ 0058e410 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058c1e0 bytes f8331b94
+ 0058e410 bytes b4391b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a315ac169619d21a937aab74b5fc3bcb"></a>

### [`0058c334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md) → [`0058e564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e564.md) FUN_0058e564

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0059799c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059799c.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bcc.md) · 呼出先 11件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.68% / 新版 94.68%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e5cc",
      "incomplete_value": true,
      "site": "0058e5d4",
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
                "const:a22:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c39c",
      "incomplete_value": true,
      "site": "0058c3a4",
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
                "const:c84:8"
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
      "definition_site": "0058e5d8",
      "incomplete_value": true,
      "site": "0058e5d8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058c3a8",
      "incomplete_value": true,
      "site": "0058c3a8",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058e5cc",
      "READ",
      [
        "storage",
        "002b3c84",
        null,
        "string"
      ]
    ],
    [
      "0058e5d0",
      "READ",
      [
        "storage",
        "002b3c91",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e5cc",
      "READ",
      [
        "storage",
        "002b4a22",
        null,
        "string"
      ]
    ],
    [
      "0058e5d0",
      "READ",
      [
        "storage",
        "002b4a2f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md#insn-0058c358) · [`0058c360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md#insn-0058c360) · [`0058c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c334.md#insn-0058c394)
- 新版 [`0058e588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e564.md#insn-0058e588) · [`0058e590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e564.md#insn-0058e590) · [`0058e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e564.md#insn-0058e5c4)

~~~diff
- 0058c358 ["INT_ADD", "register:40f0:8", ["const:58c358:8", "const:4:8"]]
- 0058c358 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058e588 ["INT_ADD", "register:40f0:8", ["const:58e588:8", "const:4:8"]]
+ 0058e588 ["CALL", null, ["callee:0058b40c:8"]]
- 0058c358 bytes a1f3ff97
+ 0058e588 bytes a1f3ff97
- 0058c360 ["INT_ADD", "register:40f0:8", ["const:58c360:8", "const:4:8"]]
- 0058c360 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058e590 ["INT_ADD", "register:40f0:8", ["const:58e590:8", "const:4:8"]]
+ 0058e590 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058c360 bytes 5bf4ff97
+ 0058e590 bytes 5bf4ff97
- 0058c394 ["COPY", "register:4040:8", ["const:2b3000:8"]]
+ 0058e5c4 ["COPY", "register:4040:8", ["const:2b4000:8"]]
- 0058c394 bytes 28e9fff0
+ 0058e5c4 bytes 28e9ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a9b310bac0867bd61f593f5fe1cc445"></a>

### [`0058c4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md) → [`0058e728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e728.md) FUN_0058e728

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005979a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979a4.md) · 呼出先 11件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bd4.md) · 呼出先 11件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.73% / 新版 88.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e764",
      "incomplete_value": true,
      "site": "0058e77c",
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
                "const:a1c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c534",
      "incomplete_value": true,
      "site": "0058c54c",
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
                "const:d65:8"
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
      "definition_site": "0058e780",
      "incomplete_value": true,
      "site": "0058e78c",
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
                "const:1db:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c550",
      "incomplete_value": true,
      "site": "0058c55c",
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
                "const:4c8:8"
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
      "definition_site": "0058e790",
      "incomplete_value": true,
      "site": "0058e790",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058c560",
      "incomplete_value": true,
      "site": "0058c560",
      "value": [
        "LOAD",
        "8",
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
      "0058e764",
      "READ",
      [
        "storage",
        "002b0d65",
        null,
        "string"
      ]
    ],
    [
      "0058e780",
      "READ",
      [
        "storage",
        "002bb4c8",
        null,
        "string"
      ]
    ],
    [
      "0058e784",
      "READ",
      [
        "storage",
        "002bb4d5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e764",
      "READ",
      [
        "storage",
        "002b1a1c",
        null,
        "string"
      ]
    ],
    [
      "0058e780",
      "READ",
      [
        "storage",
        "002bc1db",
        null,
        "string"
      ]
    ],
    [
      "0058e784",
      "READ",
      [
        "storage",
        "002bc1e8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md#insn-0058c51c) · [`0058c524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md#insn-0058c524) · [`0058c52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c4f8.md#insn-0058c52c)
- 新版 [`0058e74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e728.md#insn-0058e74c) · [`0058e754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e728.md#insn-0058e754) · [`0058e75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e728.md#insn-0058e75c)

~~~diff
- 0058c51c ["INT_ADD", "register:40f0:8", ["const:58c51c:8", "const:4:8"]]
- 0058c51c ["CALL", null, ["callee:0058b40c:8"]]
+ 0058e74c ["INT_ADD", "register:40f0:8", ["const:58e74c:8", "const:4:8"]]
+ 0058e74c ["CALL", null, ["callee:0058b40c:8"]]
- 0058c51c bytes 30f3ff97
+ 0058e74c bytes 30f3ff97
- 0058c524 ["INT_ADD", "register:40f0:8", ["const:58c524:8", "const:4:8"]]
- 0058c524 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058e754 ["INT_ADD", "register:40f0:8", ["const:58e754:8", "const:4:8"]]
+ 0058e754 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058c524 bytes eaf3ff97
+ 0058e754 bytes eaf3ff97
- 0058c52c ["COPY", "register:4048:8", ["const:2b0000:8"]]
+ 0058e75c ["COPY", "register:4048:8", ["const:2b1000:8"]]
- 0058c52c bytes 29e9ff90
+ 0058e75c bytes 09e9fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dad9f6bceb2f470bf7bcac62595030ee"></a>

### [`0058c660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md) → [`0058e890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e890.md) FUN_0058e890

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005979a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979a8.md) · 呼出先 8件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bd8.md) · 呼出先 8件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.16% / 新版 95.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058e8e0",
      "incomplete_value": true,
      "site": "0058e8e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:66c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c6b0",
      "incomplete_value": true,
      "site": "0058c6b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a2e:8"
              ]
            ]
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
      "0058e8d0",
      "READ",
      [
        "storage",
        "002a7a2e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058e8d0",
      "READ",
      [
        "storage",
        "002a866c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md#insn-0058c684) · [`0058c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md#insn-0058c68c) · [`0058c694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c660.md#insn-0058c694)
- 新版 [`0058e8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e890.md#insn-0058e8b4) · [`0058e8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e890.md#insn-0058e8bc) · [`0058e8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e890.md#insn-0058e8c4)

~~~diff
- 0058c684 ["INT_ADD", "register:40f0:8", ["const:58c684:8", "const:4:8"]]
- 0058c684 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058e8b4 ["INT_ADD", "register:40f0:8", ["const:58e8b4:8", "const:4:8"]]
+ 0058e8b4 ["CALL", null, ["callee:0058b40c:8"]]
- 0058c684 bytes d6f2ff97
+ 0058e8b4 bytes d6f2ff97
- 0058c68c ["INT_ADD", "register:40f0:8", ["const:58c68c:8", "const:4:8"]]
- 0058c68c ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058e8bc ["INT_ADD", "register:40f0:8", ["const:58e8bc:8", "const:4:8"]]
+ 0058e8bc ["CALL", null, ["callee:0058b6fc:8"]]
- 0058c68c bytes 90f3ff97
+ 0058e8bc bytes 90f3ff97
- 0058c694 ["COPY", "register:4048:8", ["const:2a7000:8"]]
+ 0058e8c4 ["COPY", "register:4048:8", ["const:2a8000:8"]]
- 0058c694 bytes c9e8fff0
+ 0058e8c4 bytes c9e8ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0d8ba00c20179c9c1029e3d3851f5d6"></a>

### [`0058c798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md) → [`0058e9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e9c8.md) FUN_0058e9c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005979b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b0.md) · 呼出先 9件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 1件 [`00599be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599be0.md) · 呼出先 9件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0057eb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057eb3c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058e9f0",
      "incomplete_value": false,
      "site": "0058e9fc",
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
            "const:418:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c7c0",
      "incomplete_value": false,
      "site": "0058c7cc",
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
            "const:6d8:8"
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
      "definition_site": "0058e9f8",
      "incomplete_value": true,
      "site": "0058e9fc",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c7c8",
      "incomplete_value": true,
      "site": "0058c7cc",
      "value": [
        "LOAD",
        "8",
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
                "const:8:8"
              ]
            ]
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
      "0058e9f0",
      "PARAM",
      [
        "storage",
        "00ca76d8",
        null,
        "undefined8"
      ]
    ],
    [
      "0058e9f8",
      "READ",
      [
        "storage",
        "00ca76e0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ea00",
      "WRITE",
      [
        "storage",
        "00ca76d8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058e9f0",
      "PARAM",
      [
        "storage",
        "00cab418",
        null,
        "undefined8"
      ]
    ],
    [
      "0058e9f8",
      "READ",
      [
        "storage",
        "00cab420",
        null,
        "undefined8"
      ]
    ],
    [
      "0058ea00",
      "WRITE",
      [
        "storage",
        "00cab418",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058c7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md#insn-0058c7cc) · [`0058c7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md#insn-0058c7b0) · [`0058c7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md#insn-0058c7b4)
- 新版 [`0058e9fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e9c8.md#insn-0058e9fc) · [`0058e9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e9c8.md#insn-0058e9e0) · [`0058e9e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058e9c8.md#insn-0058e9e4)

~~~diff
- 0058c7cc ["INT_ADD", "register:40f0:8", ["const:58c7cc:8", "const:4:8"]]
- 0058c7cc ["CALL", null, ["callee:0057eb3c:8"]]
+ 0058e9fc ["INT_ADD", "register:40f0:8", ["const:58e9fc:8", "const:4:8"]]
+ 0058e9fc ["CALL", null, ["callee:0057eb3c:8"]]
- 0058c7cc bytes 50c0ff97
+ 0058e9fc bytes 50c0ff97
- 0058c7b0 ["COPY", "register:4098:8", ["const:ca7000:8"]]
+ 0058e9e0 ["COPY", "register:4098:8", ["const:cab000:8"]]
- 0058c7b0 bytes d33800f0
+ 0058e9e0 bytes f33800b0
- 0058c7b4 ["COPY", "tmp:0:8", ["const:6d8:8"]]
- 0058c7b4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 0058c7b4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 0058c7b4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 0058e9e4 ["COPY", "tmp:0:8", ["const:418:8"]]
+ 0058e9e4 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 0058e9e4 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 0058e9e4 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 0058c7b4 bytes 73621b91
+ 0058e9e4 bytes 73621091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7cbadc3185737f55f04f35ba3ad1e9b"></a>

### [`0058c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md) → [`0058eb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058eb04.md) FUN_0058eb04

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005979b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b4.md) · 呼出先 12件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599be4.md) · 呼出先 12件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.50% / 新版 93.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058eb54",
      "incomplete_value": true,
      "site": "0058eb54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:17a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c924",
      "incomplete_value": true,
      "site": "0058c924",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:446:8"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "0058ebd0",
      "incomplete_value": true,
      "site": "0058ebd0",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058c9a0",
      "incomplete_value": true,
      "site": "0058c9a0",
      "value": [
        "INT_NOTEQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0058ec9c",
      "incomplete_value": false,
      "site": "0058eca0",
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
            "const:430:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ca6c",
      "incomplete_value": false,
      "site": "0058ca70",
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
            "const:6f0:8"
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
      "0058eb48",
      "READ",
      [
        "storage",
        "002ba446",
        null,
        "string"
      ]
    ],
    [
      "0058ebb8",
      "PARAM",
      [
        "storage",
        "00ca76f0",
        null,
        null
      ]
    ],
    [
      "0058ebc8",
      "READ",
      [
        "storage",
        "00ca76e0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058eb48",
      "READ",
      [
        "storage",
        "002bb17a",
        null,
        "string"
      ]
    ],
    [
      "0058ebb8",
      "PARAM",
      [
        "storage",
        "00cab430",
        null,
        null
      ]
    ],
    [
      "0058ebc8",
      "READ",
      [
        "storage",
        "00cab420",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058ca70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md#insn-0058ca70) · [`0058c8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md#insn-0058c8fc) · [`0058c904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c8d4.md#insn-0058c904)
- 新版 [`0058eca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058eb04.md#insn-0058eca0) · [`0058eb2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058eb04.md#insn-0058eb2c) · [`0058eb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058eb04.md#insn-0058eb34)

~~~diff
- 0058ca70 ["INT_ADD", "register:40f0:8", ["const:58ca70:8", "const:4:8"]]
- 0058ca70 ["CALL", null, ["callee:00c5cd40:8"]]
+ 0058eca0 ["INT_ADD", "register:40f0:8", ["const:58eca0:8", "const:4:8"]]
+ 0058eca0 ["CALL", null, ["callee:00c5cd40:8"]]
- 0058ca70 bytes 6c321b94
+ 0058eca0 bytes 28381b94
- 0058c8fc ["INT_ADD", "register:40f0:8", ["const:58c8fc:8", "const:4:8"]]
- 0058c8fc ["CALL", null, ["callee:0058b40c:8"]]
+ 0058eb2c ["INT_ADD", "register:40f0:8", ["const:58eb2c:8", "const:4:8"]]
+ 0058eb2c ["CALL", null, ["callee:0058b40c:8"]]
- 0058c8fc bytes 38f2ff97
+ 0058eb2c bytes 38f2ff97
- 0058c904 ["INT_ADD", "register:40f0:8", ["const:58c904:8", "const:4:8"]]
- 0058c904 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058eb34 ["INT_ADD", "register:40f0:8", ["const:58eb34:8", "const:4:8"]]
+ 0058eb34 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058c904 bytes f2f2ff97
+ 0058eb34 bytes f2f2ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76227b1072c0b813ab326e547180413a"></a>

### [`0058cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md) → [`0058ed64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058ed64.md) FUN_0058ed64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005979b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979b8.md) · 呼出先 6件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md)
- 新版 呼出元 1件 [`00599be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599be8.md) · 呼出先 6件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`0057e448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057e/0057e448.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 94.16% / 新版 94.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0058eebc",
      "incomplete_value": true,
      "site": "0058eebc",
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
            "const:418:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058cc8c",
      "incomplete_value": true,
      "site": "0058cc8c",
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
            "const:6d8:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "0058eda8",
      "incomplete_value": true,
      "site": "0058eda8",
      "value": [
        "INT_EQUAL",
        "1",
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
            "const:0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058cb78",
      "incomplete_value": true,
      "site": "0058cb78",
      "value": [
        "INT_EQUAL",
        "1",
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
    "kind": "branch_value",
    "new": {
      "definition_site": "0058eeb8",
      "incomplete_value": true,
      "site": "0058eeb8",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "INT_EQUAL",
            "1",
            [
              "INT_SUB",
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
      "definition_site": "0058cc88",
      "incomplete_value": true,
      "site": "0058cc88",
      "value": [
        "BOOL_NEGATE",
        "1",
        [
          [
            "INT_EQUAL",
            "1",
            [
              "INT_SUB",
              [
                "leaf",
                "const:0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058ed94",
      "PARAM",
      [
        "storage",
        "00ca76f0",
        null,
        null
      ]
    ],
    [
      "0058eda4",
      "READ",
      [
        "storage",
        "00ca76e0",
        null,
        "undefined8"
      ]
    ],
    [
      "0058edfc",
      "READ",
      [
        "storage",
        "00ca7730",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0058ed94",
      "PARAM",
      [
        "storage",
        "00cab430",
        null,
        null
      ]
    ],
    [
      "0058eda4",
      "READ",
      [
        "storage",
        "00cab420",
        null,
        "undefined8"
      ]
    ],
    [
      "0058edfc",
      "READ",
      [
        "storage",
        "00cab470",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058cb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md#insn-0058cb68) · [`0058cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md#insn-0058cc8c) · [`0058cce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md#insn-0058cce4)
- 新版 [`0058ed98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058ed64.md#insn-0058ed98) · [`0058eebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058ed64.md#insn-0058eebc) · [`0058ef14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058ed64.md#insn-0058ef14)

~~~diff
- 0058cb68 ["INT_ADD", "register:40f0:8", ["const:58cb68:8", "const:4:8"]]
- 0058cb68 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0058ed98 ["INT_ADD", "register:40f0:8", ["const:58ed98:8", "const:4:8"]]
+ 0058ed98 ["CALL", null, ["callee:00c5cd30:8"]]
- 0058cb68 bytes 2a321b94
+ 0058ed98 bytes e6371b94
- 0058cc8c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:6d8:8"]]
- 0058cc8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
+ 0058eebc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:418:8"]]
+ 0058eebc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 0058cc8c bytes 286d03f9
+ 0058eebc bytes 280d02f9
- 0058cce4 ["INT_ADD", "register:40f0:8", ["const:58cce4:8", "const:4:8"]]
- 0058cce4 ["CALL", null, ["callee:00c5cd40:8"]]
+ 0058ef14 ["INT_ADD", "register:40f0:8", ["const:58ef14:8", "const:4:8"]]
+ 0058ef14 ["CALL", null, ["callee:00c5cd40:8"]]
- 0058cce4 bytes cf311b94
+ 0058ef14 bytes 8b371b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d071ee66862699eaee373d0ea610cd9a"></a>

### [`0058cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md) → [`0058efec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058efec.md) FUN_0058efec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005979bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979bc.md) · 呼出先 13件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md)
- 新版 呼出元 1件 [`00599bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bec.md) · 呼出先 13件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f040",
      "incomplete_value": true,
      "site": "0058f040",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:4a7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ce10",
      "incomplete_value": true,
      "site": "0058ce10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7dc:8"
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
      "definition_site": "0058f054",
      "incomplete_value": true,
      "site": "0058f064",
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
                "const:c25:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058ce24",
      "incomplete_value": true,
      "site": "0058ce34",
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
                "const:fa5:8"
              ]
            ]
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
      "0058f034",
      "READ",
      [
        "storage",
        "002a67dc",
        null,
        "string"
      ]
    ],
    [
      "0058f054",
      "READ",
      [
        "storage",
        "002a0fa5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058f034",
      "READ",
      [
        "storage",
        "002a74a7",
        null,
        "string"
      ]
    ],
    [
      "0058f054",
      "READ",
      [
        "storage",
        "002a1c25",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058cde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md#insn-0058cde0) · [`0058cde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md#insn-0058cde8) · [`0058cdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cdbc.md#insn-0058cdfc)
- 新版 [`0058f010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058efec.md#insn-0058f010) · [`0058f018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058efec.md#insn-0058f018) · [`0058f02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058e/0058efec.md#insn-0058f02c)

~~~diff
- 0058cde0 ["INT_ADD", "register:40f0:8", ["const:58cde0:8", "const:4:8"]]
- 0058cde0 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058f010 ["INT_ADD", "register:40f0:8", ["const:58f010:8", "const:4:8"]]
+ 0058f010 ["CALL", null, ["callee:0058b40c:8"]]
- 0058cde0 bytes fff0ff97
+ 0058f010 bytes fff0ff97
- 0058cde8 ["INT_ADD", "register:40f0:8", ["const:58cde8:8", "const:4:8"]]
- 0058cde8 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058f018 ["INT_ADD", "register:40f0:8", ["const:58f018:8", "const:4:8"]]
+ 0058f018 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058cde8 bytes b9f1ff97
+ 0058f018 bytes b9f1ff97
- 0058cdfc ["COPY", "register:4040:8", ["const:2a6000:8"]]
+ 0058f02c ["COPY", "register:4040:8", ["const:2a7000:8"]]
- 0058cdfc bytes c8e8ffd0
+ 0058f02c bytes c8e8ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-746639fce3d70f5537c47d6bd3eb8829"></a>

### [`0058d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md) → [`0058f250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f250.md) FUN_0058f250

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005979c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979c4.md) · 呼出先 13件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bf4.md) · 呼出先 13件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.79% / 新版 93.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f2dc",
      "incomplete_value": true,
      "site": "0058f2e4",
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
                "const:cc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d0ac",
      "incomplete_value": true,
      "site": "0058d0b4",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f2d8",
      "incomplete_value": true,
      "site": "0058f2e8",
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
                "const:284:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d0a8",
      "incomplete_value": true,
      "site": "0058d0b8",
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
                "const:604:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f2d8",
      "incomplete_value": true,
      "site": "0058f2e8",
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
      "definition_site": "0058d0a8",
      "incomplete_value": true,
      "site": "0058d0b8",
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
      "0058f2d8",
      "READ",
      [
        "storage",
        "002ab604",
        null,
        "string"
      ]
    ],
    [
      "0058f2d8",
      "READ",
      [
        "storage",
        "002ab614",
        null,
        "string"
      ]
    ],
    [
      "0058f2dc",
      "READ",
      [
        "storage",
        "002c3010",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0058f2d8",
      "READ",
      [
        "storage",
        "002ac284",
        null,
        "string"
      ]
    ],
    [
      "0058f2d8",
      "READ",
      [
        "storage",
        "002ac294",
        null,
        "string"
      ]
    ],
    [
      "0058f2dc",
      "READ",
      [
        "storage",
        "002c3cc0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058d184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md#insn-0058d184) · [`0058d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md#insn-0058d068) · [`0058d070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d020.md#insn-0058d070)
- 新版 [`0058f3b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f250.md#insn-0058f3b4) · [`0058f298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f250.md#insn-0058f298) · [`0058f2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f250.md#insn-0058f2a0)

~~~diff
- 0058d184 ["INT_ADD", "register:40f0:8", ["const:58d184:8", "const:4:8"]]
- 0058d184 ["CALL", null, ["callee:005919d4:8"]]
+ 0058f3b4 ["INT_ADD", "register:40f0:8", ["const:58f3b4:8", "const:4:8"]]
+ 0058f3b4 ["CALL", null, ["callee:005919d4:8"]]
- 0058d184 bytes 88090094
+ 0058f3b4 bytes 88090094
- 0058d068 ["INT_ADD", "register:40f0:8", ["const:58d068:8", "const:4:8"]]
- 0058d068 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058f298 ["INT_ADD", "register:40f0:8", ["const:58f298:8", "const:4:8"]]
+ 0058f298 ["CALL", null, ["callee:0058b40c:8"]]
- 0058d068 bytes 5df0ff97
+ 0058f298 bytes 5df0ff97
- 0058d070 ["INT_ADD", "register:40f0:8", ["const:58d070:8", "const:4:8"]]
- 0058d070 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058f2a0 ["INT_ADD", "register:40f0:8", ["const:58f2a0:8", "const:4:8"]]
+ 0058f2a0 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058d070 bytes 17f1ff97
+ 0058f2a0 bytes 17f1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc12a4fde0ca86776c353145408199ed"></a>

### [`0058d2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md) → [`0058f4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f4f8.md) FUN_0058f4f8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`005979c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979c8.md) · 呼出先 12件 [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)
- 新版 呼出元 1件 [`00599bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bf8.md) · 呼出先 12件 [`0057728c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/0057728c.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f54c",
      "incomplete_value": true,
      "site": "0058f54c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f4c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d31c",
      "incomplete_value": true,
      "site": "0058d31c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2cc:8"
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
      "definition_site": "0058f558",
      "incomplete_value": true,
      "site": "0058f568",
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
                "const:1db:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d328",
      "incomplete_value": true,
      "site": "0058d338",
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
                "const:4c8:8"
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
      "definition_site": "0058f56c",
      "incomplete_value": true,
      "site": "0058f56c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0058d33c",
      "incomplete_value": true,
      "site": "0058d33c",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 13,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0058f538",
      "READ",
      [
        "storage",
        "002a12cc",
        null,
        "string"
      ]
    ],
    [
      "0058f558",
      "READ",
      [
        "storage",
        "002bb4c8",
        null,
        "string"
      ]
    ],
    [
      "0058f560",
      "READ",
      [
        "storage",
        "002bb4d5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058f538",
      "READ",
      [
        "storage",
        "002a1f4c",
        null,
        "string"
      ]
    ],
    [
      "0058f558",
      "READ",
      [
        "storage",
        "002bc1db",
        null,
        "string"
      ]
    ],
    [
      "0058f560",
      "READ",
      [
        "storage",
        "002bc1e8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058d3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md#insn-0058d3f8) · [`0058d2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md#insn-0058d2f0) · [`0058d2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d2c8.md#insn-0058d2f8)
- 新版 [`0058f628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f4f8.md#insn-0058f628) · [`0058f520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f4f8.md#insn-0058f520) · [`0058f528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f4f8.md#insn-0058f528)

~~~diff
- 0058d3f8 ["INT_ADD", "register:40f0:8", ["const:58d3f8:8", "const:4:8"]]
- 0058d3f8 ["CALL", null, ["callee:005919d4:8"]]
+ 0058f628 ["INT_ADD", "register:40f0:8", ["const:58f628:8", "const:4:8"]]
+ 0058f628 ["CALL", null, ["callee:005919d4:8"]]
- 0058d3f8 bytes eb080094
+ 0058f628 bytes eb080094
- 0058d2f0 ["INT_ADD", "register:40f0:8", ["const:58d2f0:8", "const:4:8"]]
- 0058d2f0 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058f520 ["INT_ADD", "register:40f0:8", ["const:58f520:8", "const:4:8"]]
+ 0058f520 ["CALL", null, ["callee:0058b40c:8"]]
- 0058d2f0 bytes bbefff97
+ 0058f520 bytes bbefff97
- 0058d2f8 ["INT_ADD", "register:40f0:8", ["const:58d2f8:8", "const:4:8"]]
- 0058d2f8 ["CALL", null, ["callee:0058b6fc:8"]]
+ 0058f528 ["INT_ADD", "register:40f0:8", ["const:58f528:8", "const:4:8"]]
+ 0058f528 ["CALL", null, ["callee:0058b6fc:8"]]
- 0058d2f8 bytes 75f0ff97
+ 0058f528 bytes 75f0ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5bd197c62a8ea2cf7648cd60fca5447"></a>

### [`0058d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md) → [`0058f710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f710.md) FUN_0058f710

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f030.md) · 呼出先 15件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`005894d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894d8.md)
- 新版 呼出元 1件 [`00591260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/00591260.md) · 呼出先 15件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6fc.md) [`0058b708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b708.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.97% / 新版 92.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f78c",
      "incomplete_value": true,
      "site": "0058f7a4",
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
                "const:679:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d55c",
      "incomplete_value": true,
      "site": "0058d574",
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
                "const:2a7000:8"
              ],
              [
                "leaf",
                "const:a3b:8"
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
      "definition_site": "0058f7c4",
      "incomplete_value": true,
      "site": "0058f7cc",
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
                "live",
                "register:4048:8"
              ],
              [
                "leaf",
                "const:8e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d594",
      "incomplete_value": true,
      "site": "0058d59c",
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
                "live",
                "register:4048:8"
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058f8cc",
      "incomplete_value": true,
      "site": "0058f8cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e4d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d69c",
      "incomplete_value": true,
      "site": "0058d69c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1cd:8"
              ]
            ]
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
      "0058f74c",
      "DATA",
      [
        "storage",
        "00c6e268",
        null,
        "undefined *"
      ]
    ],
    [
      "0058f78c",
      "READ",
      [
        "storage",
        "002a7a3b",
        null,
        "string"
      ]
    ],
    [
      "0058f7c0",
      "READ",
      [
        "storage",
        "002a12d6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058f74c",
      "DATA",
      [
        "storage",
        "00c71b88",
        null,
        "undefined *"
      ]
    ],
    [
      "0058f78c",
      "READ",
      [
        "storage",
        "002a8679",
        null,
        "string"
      ]
    ],
    [
      "0058f7c0",
      "READ",
      [
        "storage",
        "002a1f56",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md#insn-0058d500) · [`0058d504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md#insn-0058d504) · [`0058d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d4e0.md#insn-0058d520)
- 新版 [`0058f730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f710.md#insn-0058f730) · [`0058f734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f710.md#insn-0058f734) · [`0058f750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058f710.md#insn-0058f750)

~~~diff
- 0058d500 ["COPY", "register:4048:8", ["const:c6e000:8"]]
+ 0058f730 ["COPY", "register:4048:8", ["const:c71000:8"]]
- 0058d500 bytes 093700b0
+ 0058f730 bytes 093700d0
- 0058d504 ["COPY", "tmp:0:8", ["const:268:8"]]
- 0058d504 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0058d504 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0058d504 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0058f734 ["COPY", "tmp:0:8", ["const:b88:8"]]
+ 0058f734 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0058f734 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0058f734 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0058d504 bytes 29a10991
+ 0058f734 bytes 29212e91
- 0058d520 ["INT_ADD", "register:40f0:8", ["const:58d520:8", "const:4:8"]]
- 0058d520 ["CALL", null, ["callee:0058b708:8"]]
+ 0058f750 ["INT_ADD", "register:40f0:8", ["const:58f750:8", "const:4:8"]]
+ 0058f750 ["CALL", null, ["callee:0058b708:8"]]
- 0058d520 bytes eeefff97
+ 0058f750 bytes eeefff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ceb2a3e989de9c1d0f92a9da1b33418"></a>

### [`0058d974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md) → [`0058fba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fba4.md) FUN_0058fba4

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058fc18",
      "incomplete_value": true,
      "site": "0058fc20",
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
                "const:660:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d9e8",
      "incomplete_value": true,
      "site": "0058d9f0",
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
                "const:9b0:8"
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
      "definition_site": "0058fc14",
      "incomplete_value": true,
      "site": "0058fc24",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:cff:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058d9e4",
      "incomplete_value": true,
      "site": "0058d9f4",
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
                "const:2c0000:8"
              ],
              [
                "leaf",
                "const:12:8"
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
      "definition_site": "0058fc14",
      "incomplete_value": true,
      "site": "0058fc24",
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
      "definition_site": "0058d9e4",
      "incomplete_value": true,
      "site": "0058d9f4",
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
      "0058fc14",
      "READ",
      [
        "storage",
        "002c0012",
        null,
        "string"
      ]
    ],
    [
      "0058fc14",
      "READ",
      [
        "storage",
        "002c0022",
        null,
        "string"
      ]
    ],
    [
      "0058fc18",
      "READ",
      [
        "storage",
        "002c29b0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0058fc14",
      "READ",
      [
        "storage",
        "002c0cff",
        null,
        "string"
      ]
    ],
    [
      "0058fc14",
      "READ",
      [
        "storage",
        "002c0d0f",
        null,
        "string"
      ]
    ],
    [
      "0058fc18",
      "READ",
      [
        "storage",
        "002c3660",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058d9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md#insn-0058d9a0) · [`0058d9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md#insn-0058d9a8) · [`0058d9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058d974.md#insn-0058d9d4)
- 新版 [`0058fbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fba4.md#insn-0058fbd0) · [`0058fbd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fba4.md#insn-0058fbd8) · [`0058fc04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fba4.md#insn-0058fc04)

~~~diff
- 0058d9a0 ["INT_ADD", "register:40f0:8", ["const:58d9a0:8", "const:4:8"]]
- 0058d9a0 ["CALL", null, ["callee:0058bde0:8"]]
+ 0058fbd0 ["INT_ADD", "register:40f0:8", ["const:58fbd0:8", "const:4:8"]]
+ 0058fbd0 ["CALL", null, ["callee:0058bde0:8"]]
- 0058d9a0 bytes 84f0ff97
+ 0058fbd0 bytes 84f0ff97
- 0058d9a8 ["INT_ADD", "register:40f0:8", ["const:58d9a8:8", "const:4:8"]]
- 0058d9a8 ["CALL", null, ["callee:0058b40c:8"]]
+ 0058fbd8 ["INT_ADD", "register:40f0:8", ["const:58fbd8:8", "const:4:8"]]
+ 0058fbd8 ["CALL", null, ["callee:0058b40c:8"]]
- 0058d9a8 bytes 0deeff97
+ 0058fbd8 bytes 0deeff97
- 0058d9d4 ["INT_ADD", "register:40f0:8", ["const:58d9d4:8", "const:4:8"]]
- 0058d9d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0058fc04 ["INT_ADD", "register:40f0:8", ["const:58fc04:8", "const:4:8"]]
+ 0058fc04 ["CALL", null, ["callee:00c5cae0:8"]]
- 0058d9d4 bytes fb2d1b94
+ 0058fc04 bytes b7331b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d093f48d61d0b0e41c30e892f61419a2"></a>

### [`0058db48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md) → [`0058fd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fd78.md) FUN_0058fd78

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) [`0058b40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b40c.md) [`0058b6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b6e4.md) [`0058b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058b8c0.md) [`0058bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058b/0058bde0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0058fdd4",
      "incomplete_value": true,
      "site": "0058fdd4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5a5:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0058dba4",
      "incomplete_value": true,
      "site": "0058dba4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:904:8"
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
      "0058fdc8",
      "READ",
      [
        "storage",
        "002ad904",
        null,
        "string"
      ]
    ],
    [
      "0058fde8",
      "READ",
      [
        "storage",
        "002afb38",
        null,
        "string"
      ]
    ],
    [
      "0058fdec",
      "READ",
      [
        "storage",
        "002afb46",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0058fdc8",
      "READ",
      [
        "storage",
        "002ae5a5",
        null,
        "string"
      ]
    ],
    [
      "0058fde8",
      "READ",
      [
        "storage",
        "002b07ef",
        null,
        "string"
      ]
    ],
    [
      "0058fdec",
      "READ",
      [
        "storage",
        "002b07fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0058db74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md#insn-0058db74) · [`0058db7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md#insn-0058db7c) · [`0058db90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058d/0058db48.md#insn-0058db90)
- 新版 [`0058fda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fd78.md#insn-0058fda4) · [`0058fdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fd78.md#insn-0058fdac) · [`0058fdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0058f/0058fd78.md#insn-0058fdc0)

~~~diff
- 0058db74 ["INT_ADD", "register:40f0:8", ["const:58db74:8", "const:4:8"]]
- 0058db74 ["CALL", null, ["callee:0058bde0:8"]]
+ 0058fda4 ["INT_ADD", "register:40f0:8", ["const:58fda4:8", "const:4:8"]]
+ 0058fda4 ["CALL", null, ["callee:0058bde0:8"]]
- 0058db74 bytes 0ff0ff97
+ 0058fda4 bytes 0ff0ff97
- 0058db7c ["INT_ADD", "register:40f0:8", ["const:58db7c:8", "const:4:8"]]
- 0058db7c ["CALL", null, ["callee:0058b40c:8"]]
+ 0058fdac ["INT_ADD", "register:40f0:8", ["const:58fdac:8", "const:4:8"]]
+ 0058fdac ["CALL", null, ["callee:0058b40c:8"]]
- 0058db7c bytes 98edff97
+ 0058fdac bytes 98edff97
- 0058db90 ["COPY", "register:4040:8", ["const:2ad000:8"]]
+ 0058fdc0 ["COPY", "register:4040:8", ["const:2ae000:8"]]
- 0058db90 bytes 08e9ff90
+ 0058fdc0 bytes e8e8fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

