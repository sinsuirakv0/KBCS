# v16.0.4 → v16.1.0 · 最優先の変更候補 (15)

[一覧の目次](README.md)

<a id="compare-6c39e353b889a8295d5c178ae4389daf"></a>

### [`00545b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545b58.md) → [`00547d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547d88.md) FUN_00547d88

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "00547db4",
      "incomplete_value": false,
      "site": "00547db4",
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
            "const:170:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545b84",
      "incomplete_value": false,
      "site": "00545b84",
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
            "const:850:8"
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
      "00547db4",
      "DATA",
      [
        "storage",
        "00c6b850",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00547db4",
      "DATA",
      [
        "storage",
        "00c6f170",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545b58.md#insn-00545b6c) · [`00545b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545b58.md#insn-00545b78) · [`00545b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545b58.md#insn-00545b7c)
- 新版 [`00547d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547d88.md#insn-00547d9c) · [`00547da8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547d88.md#insn-00547da8) · [`00547dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547d88.md#insn-00547dac)

~~~diff
- 00545b6c ["INT_ADD", "register:40f0:8", ["const:545b6c:8", "const:4:8"]]
- 00545b6c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00547d9c ["INT_ADD", "register:40f0:8", ["const:547d9c:8", "const:4:8"]]
+ 00547d9c ["CALL", null, ["callee:00c5cae0:8"]]
- 00545b6c bytes 954d1c94
+ 00547d9c bytes 51531c94
- 00545b78 ["COPY", "register:4050:8", ["const:c6b000:8"]]
+ 00547da8 ["COPY", "register:4050:8", ["const:c6f000:8"]]
- 00545b78 bytes 2a3900d0
+ 00547da8 bytes 4a390090
- 00545b7c ["COPY", "tmp:0:8", ["const:850:8"]]
- 00545b7c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00545b7c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00545b7c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00547dac ["COPY", "tmp:0:8", ["const:170:8"]]
+ 00547dac ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00547dac ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00547dac ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00545b7c bytes 4a412191
+ 00547dac bytes 4ac10591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39ee09a7ebd8efab47f9878ff4d2f764"></a>

### [`00545bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545bcc.md) → [`00547dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547dfc.md) FUN_00547dfc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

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
      "definition_site": "00547e04",
      "incomplete_value": false,
      "site": "00547e04",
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
            "const:170:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545bd4",
      "incomplete_value": false,
      "site": "00545bd4",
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
            "const:850:8"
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
      "00547e04",
      "DATA",
      [
        "storage",
        "00c6b850",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00547e04",
      "DATA",
      [
        "storage",
        "00c6f170",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545bcc.md#insn-00545bcc) · [`00545bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545bcc.md#insn-00545bd0)
- 新版 [`00547dfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547dfc.md#insn-00547dfc) · [`00547e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547dfc.md#insn-00547e00)

~~~diff
- 00545bcc ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 00547dfc ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00545bcc bytes 283900d0
+ 00547dfc bytes 48390090
- 00545bd0 ["COPY", "tmp:0:8", ["const:850:8"]]
- 00545bd0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00545bd0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00545bd0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00547e00 ["COPY", "tmp:0:8", ["const:170:8"]]
+ 00547e00 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00547e00 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00547e00 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00545bd0 bytes 08412191
+ 00547e00 bytes 08c10591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66d4dddbd4c294388fcf827fd1a86437"></a>

### [`00545cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545cac.md) → [`00547edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547edc.md) FUN_00547edc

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
      "definition_site": "00547ef0",
      "incomplete_value": false,
      "site": "00547ef4",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545cc0",
      "incomplete_value": false,
      "site": "00545cc4",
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
            "const:8e0:8"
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
      "00547ef4",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00547ef4",
      "DATA",
      [
        "storage",
        "00c6f200",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545cac.md#insn-00545cb8) · [`00545cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545cac.md#insn-00545cbc) · [`00545cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545cac.md#insn-00545cc0)
- 新版 [`00547ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547edc.md#insn-00547ee8) · [`00547eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547edc.md#insn-00547eec) · [`00547ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547edc.md#insn-00547ef0)

~~~diff
- 00545cb8 ["INT_ADD", "register:40f0:8", ["const:545cb8:8", "const:4:8"]]
- 00545cb8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00547ee8 ["INT_ADD", "register:40f0:8", ["const:547ee8:8", "const:4:8"]]
+ 00547ee8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00545cb8 bytes 424d1c94
+ 00547ee8 bytes fe521c94
- 00545cbc ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 00547eec ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00545cbc bytes 283900d0
+ 00547eec bytes 48390090
- 00545cc0 ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 00545cc0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00545cc0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00545cc0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00547ef0 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 00547ef0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00547ef0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00547ef0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00545cc0 bytes 08812391
+ 00547ef0 bytes 08010891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4331f0f9f7a7c9e4b4faeb5f84cdfd4c"></a>

### [`00545cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545cd0.md) → [`00547f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f00.md) FUN_00547f00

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
      "definition_site": "00547f04",
      "incomplete_value": false,
      "site": "00547f08",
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
            "const:200:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545cd4",
      "incomplete_value": false,
      "site": "00545cd8",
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
            "const:8e0:8"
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
      "00547f08",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00547f08",
      "DATA",
      [
        "storage",
        "00c6f200",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545cd0.md#insn-00545cd0) · [`00545cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545cd0.md#insn-00545cd4)
- 新版 [`00547f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f00.md#insn-00547f00) · [`00547f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f00.md#insn-00547f04)

~~~diff
- 00545cd0 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 00547f00 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00545cd0 bytes 283900d0
+ 00547f00 bytes 48390090
- 00545cd4 ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 00545cd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00545cd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00545cd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00547f04 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 00547f04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00547f04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00547f04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00545cd4 bytes 08812391
+ 00547f04 bytes 08010891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14e8520034d7d62178e4d5d5057de7be"></a>

### [`00545ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce8.md) → [`00547f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f18.md) FUN_00547f18

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00536d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536d98.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00538fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538fc8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.48% / 新版 90.48%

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
      "definition_site": "00547f70",
      "incomplete_value": true,
      "site": "00547f78",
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
                "const:9e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545d40",
      "incomplete_value": true,
      "site": "00545d48",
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
                "const:d30:8"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00547fac",
      "incomplete_value": true,
      "site": "00547fb8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545d7c",
      "incomplete_value": true,
      "site": "00545d88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:330:8"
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
      "definition_site": "00547fa8",
      "incomplete_value": false,
      "site": "00547fb8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00545d78",
      "incomplete_value": false,
      "site": "00545d88",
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
      "00547f58",
      "READ",
      [
        "storage",
        "002bff30",
        null,
        "string"
      ]
    ],
    [
      "00547f58",
      "READ",
      [
        "storage",
        "002bff40",
        null,
        "string"
      ]
    ],
    [
      "00547f5c",
      "READ",
      [
        "storage",
        "002bff50",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00547f58",
      "READ",
      [
        "storage",
        "002c0c1d",
        null,
        "string"
      ]
    ],
    [
      "00547f58",
      "READ",
      [
        "storage",
        "002c0c2d",
        null,
        "string"
      ]
    ],
    [
      "00547f5c",
      "READ",
      [
        "storage",
        "002c0c3d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce8.md#insn-00545d88) · [`00545d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce8.md#insn-00545d0c) · [`00545d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce8.md#insn-00545d18)
- 新版 [`00547fb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f18.md#insn-00547fb8) · [`00547f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f18.md#insn-00547f3c) · [`00547f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f18.md#insn-00547f48)

~~~diff
- 00545d88 ["INT_ADD", "register:40f0:8", ["const:545d88:8", "const:4:8"]]
- 00545d88 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00547fb8 ["INT_ADD", "register:40f0:8", ["const:547fb8:8", "const:4:8"]]
+ 00547fb8 ["CALL", null, ["callee:00c5cb60:8"]]
- 00545d88 bytes 2e4d1c94
+ 00547fb8 bytes ea521c94
- 00545d0c ["INT_ADD", "register:40f0:8", ["const:545d0c:8", "const:4:8"]]
- 00545d0c ["CALL", null, ["callee:00c5cb40:8"]]
+ 00547f3c ["INT_ADD", "register:40f0:8", ["const:547f3c:8", "const:4:8"]]
+ 00547f3c ["CALL", null, ["callee:00c5cb40:8"]]
- 00545d0c bytes 454d1c94
+ 00547f3c bytes 01531c94
- 00545d18 ["INT_ADD", "register:40f0:8", ["const:545d18:8", "const:4:8"]]
- 00545d18 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00547f48 ["INT_ADD", "register:40f0:8", ["const:547f48:8", "const:4:8"]]
+ 00547f48 ["CALL", null, ["callee:00c5cae0:8"]]
- 00545d18 bytes 2a4d1c94
+ 00547f48 bytes e6521c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cee256ce344e807a2c4ae3d1e6ab6650"></a>

### [`00545e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e00.md) → [`00548030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548030.md) FUN_00548030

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
      "definition_site": "00548038",
      "incomplete_value": false,
      "site": "0054803c",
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
            "const:280:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545e08",
      "incomplete_value": false,
      "site": "00545e0c",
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
            "const:960:8"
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
      "0054803c",
      "DATA",
      [
        "storage",
        "00c6b960",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0054803c",
      "DATA",
      [
        "storage",
        "00c6f280",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e00.md#insn-00545e04) · [`00545e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e00.md#insn-00545e08)
- 新版 [`00548034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548030.md#insn-00548034) · [`00548038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548030.md#insn-00548038)

~~~diff
- 00545e04 ["COPY", "register:4048:8", ["const:c6b000:8"]]
+ 00548034 ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 00545e04 bytes 293900d0
+ 00548034 bytes 293900f0
- 00545e08 ["COPY", "tmp:0:8", ["const:960:8"]]
- 00545e08 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00545e08 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00545e08 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00548038 ["COPY", "tmp:0:8", ["const:280:8"]]
+ 00548038 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00548038 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00548038 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00545e08 bytes 29812591
+ 00548038 bytes 29010a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58c840ce76acf0b7e3723d362fded00d"></a>

### [`00545e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e20.md) → [`00548050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548050.md) FUN_00548050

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
      "definition_site": "00548058",
      "incomplete_value": false,
      "site": "0054805c",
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
            "const:280:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545e28",
      "incomplete_value": false,
      "site": "00545e2c",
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
            "const:960:8"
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
      "0054805c",
      "DATA",
      [
        "storage",
        "00c6b960",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0054805c",
      "DATA",
      [
        "storage",
        "00c6f280",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e20.md#insn-00545e24) · [`00545e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e20.md#insn-00545e28) · [`00545e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e20.md#insn-00545e4c)
- 新版 [`00548054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548050.md#insn-00548054) · [`00548058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548050.md#insn-00548058) · [`0054807c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548050.md#insn-0054807c)

~~~diff
- 00545e24 ["COPY", "register:4048:8", ["const:c6b000:8"]]
+ 00548054 ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 00545e24 bytes 293900d0
+ 00548054 bytes 293900f0
- 00545e28 ["COPY", "tmp:0:8", ["const:960:8"]]
- 00545e28 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00545e28 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00545e28 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00548058 ["COPY", "tmp:0:8", ["const:280:8"]]
+ 00548058 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00548058 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00548058 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00545e28 bytes 29812591
+ 00548058 bytes 29010a91
- 00545e4c ["INT_ADD", "register:40f0:8", ["const:545e4c:8", "const:4:8"]]
- 00545e4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0054807c ["INT_ADD", "register:40f0:8", ["const:54807c:8", "const:4:8"]]
+ 0054807c ["CALL", null, ["callee:00c5cb00:8"]]
- 00545e4c bytes e54c1c94
+ 0054807c bytes a1521c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46f2f099cdd44510443f40df7accd4d4"></a>

### [`00545e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e60.md) → [`00548090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548090.md) FUN_00548090

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`004ee8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`004f0ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ad4.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "005480bc",
      "incomplete_value": false,
      "site": "005480bc",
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
            "const:280:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545e8c",
      "incomplete_value": false,
      "site": "00545e8c",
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
            "const:960:8"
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
      "005480bc",
      "DATA",
      [
        "storage",
        "00c6b960",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005480bc",
      "DATA",
      [
        "storage",
        "00c6f280",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e60.md#insn-00545e74) · [`00545e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e60.md#insn-00545e80) · [`00545e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e60.md#insn-00545e84)
- 新版 [`005480a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548090.md#insn-005480a4) · [`005480b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548090.md#insn-005480b0) · [`005480b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548090.md#insn-005480b4)

~~~diff
- 00545e74 ["INT_ADD", "register:40f0:8", ["const:545e74:8", "const:4:8"]]
- 00545e74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005480a4 ["INT_ADD", "register:40f0:8", ["const:5480a4:8", "const:4:8"]]
+ 005480a4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00545e74 bytes d34c1c94
+ 005480a4 bytes 8f521c94
- 00545e80 ["COPY", "register:4050:8", ["const:c6b000:8"]]
+ 005480b0 ["COPY", "register:4050:8", ["const:c6f000:8"]]
- 00545e80 bytes 2a3900d0
+ 005480b0 bytes 2a3900f0
- 00545e84 ["COPY", "tmp:0:8", ["const:960:8"]]
- 00545e84 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00545e84 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00545e84 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 005480b4 ["COPY", "tmp:0:8", ["const:280:8"]]
+ 005480b4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 005480b4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 005480b4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00545e84 bytes 4a812591
+ 005480b4 bytes 4a010a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-005ace136f21e7baeab2c1ac01742f85"></a>

### [`00545ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ed4.md) → [`00548104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548104.md) FUN_00548104

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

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
      "definition_site": "0054810c",
      "incomplete_value": false,
      "site": "0054810c",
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
            "const:280:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00545edc",
      "incomplete_value": false,
      "site": "00545edc",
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
            "const:960:8"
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
      "0054810c",
      "DATA",
      [
        "storage",
        "00c6b960",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0054810c",
      "DATA",
      [
        "storage",
        "00c6f280",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00545ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ed4.md#insn-00545ed4) · [`00545ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ed4.md#insn-00545ed8)
- 新版 [`00548104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548104.md#insn-00548104) · [`00548108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548104.md#insn-00548108)

~~~diff
- 00545ed4 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 00548104 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00545ed4 bytes 283900d0
+ 00548104 bytes 283900f0
- 00545ed8 ["COPY", "tmp:0:8", ["const:960:8"]]
- 00545ed8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00545ed8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00545ed8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00548108 ["COPY", "tmp:0:8", ["const:280:8"]]
+ 00548108 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00548108 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00548108 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00545ed8 bytes 08812591
+ 00548108 bytes 08010a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6317129c31cafac1b353ae6d4c5e3f1d"></a>

### [`00547e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547e8c.md) → [`0054a0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0bc.md) FUN_0054a0bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0054a0dc",
      "incomplete_value": false,
      "site": "0054a0e0",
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
      "definition_site": "00547eac",
      "incomplete_value": false,
      "site": "00547eb0",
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
      "0054a0e0",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0054a0e0",
      "DATA",
      [
        "storage",
        "00c6f300",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00547ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547e8c.md#insn-00547ea0) · [`00547ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547e8c.md#insn-00547ea8) · [`00547eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547e8c.md#insn-00547eac)
- 新版 [`0054a0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0bc.md#insn-0054a0d0) · [`0054a0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0bc.md#insn-0054a0d8) · [`0054a0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0bc.md#insn-0054a0dc)

~~~diff
- 00547ea0 ["INT_ADD", "register:40f0:8", ["const:547ea0:8", "const:4:8"]]
- 00547ea0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054a0d0 ["INT_ADD", "register:40f0:8", ["const:54a0d0:8", "const:4:8"]]
+ 0054a0d0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00547ea0 bytes c8441c94
+ 0054a0d0 bytes 844a1c94
- 00547ea8 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 0054a0d8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00547ea8 bytes 28390090
+ 0054a0d8 bytes 283900b0
- 00547eac ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 00547eac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00547eac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00547eac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0054a0dc ["COPY", "tmp:0:8", ["const:300:8"]]
+ 0054a0dc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0054a0dc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0054a0dc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00547eac bytes 08812791
+ 0054a0dc bytes 08010c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-066e7ed591242f019e8e7656620f1de4"></a>

### [`00547ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ec4.md) → [`0054a0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0f4.md) FUN_0054a0f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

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
      "definition_site": "0054a0fc",
      "incomplete_value": false,
      "site": "0054a100",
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
      "definition_site": "00547ecc",
      "incomplete_value": false,
      "site": "00547ed0",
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
      "0054a100",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0054a100",
      "DATA",
      [
        "storage",
        "00c6f300",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00547ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ec4.md#insn-00547ec8) · [`00547ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ec4.md#insn-00547ecc)
- 新版 [`0054a0f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0f4.md#insn-0054a0f8) · [`0054a0fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0f4.md#insn-0054a0fc)

~~~diff
- 00547ec8 ["COPY", "register:4048:8", ["const:c6b000:8"]]
+ 0054a0f8 ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 00547ec8 bytes 29390090
+ 0054a0f8 bytes 293900b0
- 00547ecc ["COPY", "tmp:0:8", ["const:9e0:8"]]
- 00547ecc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00547ecc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00547ecc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0054a0fc ["COPY", "tmp:0:8", ["const:300:8"]]
+ 0054a0fc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0054a0fc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0054a0fc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00547ecc bytes 29812791
+ 0054a0fc bytes 29010c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-127da37171b82701f59f04464c3044b3"></a>

### [`00548134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548134.md) → [`0054a364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a364.md) FUN_0054a364

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0050191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.67% / 新版 96.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054a3a0",
      "incomplete_value": true,
      "site": "0054a3a0",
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
      "definition_site": "00548170",
      "incomplete_value": true,
      "site": "00548170",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0054a38c",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0054a3a0",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054a3a8",
      "READ",
      [
        "storage",
        "00c9c0e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0054a38c",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0054a3a0",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054a3a8",
      "READ",
      [
        "storage",
        "00c9fe08",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00548150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548134.md#insn-00548150) · [`00548154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548134.md#insn-00548154) · [`0054815c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548134.md#insn-0054815c)
- 新版 [`0054a380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a364.md#insn-0054a380) · [`0054a384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a364.md#insn-0054a384) · [`0054a38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a364.md#insn-0054a38c)

~~~diff
- 00548150 ["INT_ADD", "register:40f0:8", ["const:548150:8", "const:4:8"]]
- 00548150 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054a380 ["INT_ADD", "register:40f0:8", ["const:54a380:8", "const:4:8"]]
+ 0054a380 ["CALL", null, ["callee:00c5cae0:8"]]
- 00548150 bytes 1c441c94
+ 0054a380 bytes d8491c94
- 00548154 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0054a384 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00548154 bytes a93a0090
+ 0054a384 bytes a93a00b0
- 0054815c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:70:8"]]
- 0054815c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054a38c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d90:8"]]
+ 0054a38c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0054815c bytes 293940f9
+ 0054a38c bytes 29c946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccd18e7cdbf677b3a1a4f840b60faa3f"></a>

### [`0054829c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/0054829c.md) → [`0054a4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a4cc.md) FUN_0054a4cc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0050191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.78% / 新版 91.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054a508",
      "incomplete_value": true,
      "site": "0054a50c",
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
      "definition_site": "005482d8",
      "incomplete_value": true,
      "site": "005482dc",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054a560",
      "incomplete_value": true,
      "site": "0054a560",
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
      "definition_site": "00548330",
      "incomplete_value": true,
      "site": "00548330",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0054a4f8",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0054a50c",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054a550",
      "READ",
      [
        "storage",
        "00c9c0e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0054a4f8",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0054a50c",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054a550",
      "READ",
      [
        "storage",
        "00c9fe08",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005482bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/0054829c.md#insn-005482bc) · [`005482c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/0054829c.md#insn-005482c8) · [`005482f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/0054829c.md#insn-005482f0)
- 新版 [`0054a4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a4cc.md#insn-0054a4ec) · [`0054a4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a4cc.md#insn-0054a4f8) · [`0054a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a4cc.md#insn-0054a520)

~~~diff
- 005482bc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0054a4ec ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 005482bc bytes a83a0090
+ 0054a4ec bytes a83a00b0
- 005482c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:70:8"]]
- 005482c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054a4f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d90:8"]]
+ 0054a4f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005482c8 bytes 083940f9
+ 0054a4f8 bytes 08c946f9
- 005482f0 ["INT_ADD", "register:40f0:8", ["const:5482f0:8", "const:4:8"]]
- 005482f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054a520 ["INT_ADD", "register:40f0:8", ["const:54a520:8", "const:4:8"]]
+ 0054a520 ["CALL", null, ["callee:00c5cae0:8"]]
- 005482f0 bytes b4431c94
+ 0054a520 bytes 70491c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-20d9b68044ebd3d79fef49818082edc3"></a>

### [`005488f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md) → [`0054ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md) FUN_0054ab24

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 8件 [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) [`0052c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md) [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) [`00548728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 8件 [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) [`0052e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md) [`0052f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md) [`0054a958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a958.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0054ab30",
      "incomplete_value": false,
      "site": "0054ab34",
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
      "definition_site": "00548900",
      "incomplete_value": false,
      "site": "00548904",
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
      "0054ab30",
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
      "0054ab30",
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

- 旧版 [`00548904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md#insn-00548904) · [`005488fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md#insn-005488fc) · [`00548900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md#insn-00548900)
- 新版 [`0054ab34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md#insn-0054ab34) · [`0054ab2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md#insn-0054ab2c) · [`0054ab30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md#insn-0054ab30)

~~~diff
- 00548904 ["INT_ADD", "register:40f0:8", ["const:548904:8", "const:4:8"]]
- 00548904 ["CALL", null, ["callee:0043dd18:8"]]
+ 0054ab34 ["INT_ADD", "register:40f0:8", ["const:54ab34:8", "const:4:8"]]
+ 0054ab34 ["CALL", null, ["callee:0043dd18:8"]]
- 00548904 bytes 79ccfb97
+ 0054ab34 bytes 79ccfb97
- 005488fc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0054ab2c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 005488fc bytes 60ebfff0
+ 0054ab2c bytes 60ebffd0
- 00548900 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00548900 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00548900 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00548900 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0054ab30 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0054ab30 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0054ab30 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0054ab30 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00548900 bytes 001c3f91
+ 0054ab30 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-511eb299957f6909c2470e6b9b7cfc0b"></a>

### [`00548ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548ddc.md) → [`0054b00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b00c.md) FUN_0054b00c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00548a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0054ac94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ac94.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0054b018",
      "incomplete_value": false,
      "site": "0054b01c",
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
      "definition_site": "00548de8",
      "incomplete_value": false,
      "site": "00548dec",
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
      "0054b018",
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
      "0054b018",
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

- 旧版 [`00548dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548ddc.md#insn-00548dec) · [`00548de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548ddc.md#insn-00548de4) · [`00548de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548ddc.md#insn-00548de8)
- 新版 [`0054b01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b00c.md#insn-0054b01c) · [`0054b014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b00c.md#insn-0054b014) · [`0054b018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b00c.md#insn-0054b018)

~~~diff
- 00548dec ["INT_ADD", "register:40f0:8", ["const:548dec:8", "const:4:8"]]
- 00548dec ["CALL", null, ["callee:0043dd18:8"]]
+ 0054b01c ["INT_ADD", "register:40f0:8", ["const:54b01c:8", "const:4:8"]]
+ 0054b01c ["CALL", null, ["callee:0043dd18:8"]]
- 00548dec bytes 3fcbfb97
+ 0054b01c bytes 3fcbfb97
- 00548de4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0054b014 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 00548de4 bytes 60ebfff0
+ 0054b014 bytes 60ebffb0
- 00548de8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 00548de8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00548de8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00548de8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0054b018 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0054b018 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0054b018 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0054b018 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00548de8 bytes 001c3f91
+ 0054b018 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e4f77274e3700502e8af2d3c384cd6c"></a>

### [`00548e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e04.md) → [`0054b034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b034.md) FUN_0054b034

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054b04c",
      "incomplete_value": true,
      "site": "0054b050",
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
      "definition_site": "00548e1c",
      "incomplete_value": true,
      "site": "00548e20",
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
      "0054b048",
      "READ",
      [
        "storage",
        "00c9c418",
        null,
        "pointer"
      ]
    ],
    [
      "0054b050",
      "DATA",
      [
        "storage",
        "00c6bac0",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "0054b048",
      "READ",
      [
        "storage",
        "00ca0138",
        null,
        "pointer"
      ]
    ],
    [
      "0054b050",
      "DATA",
      [
        "storage",
        "00c6f3e0",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00548e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e04.md#insn-00548e10) · [`00548e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e04.md#insn-00548e18) · [`00548e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e04.md#insn-00548e24)
- 新版 [`0054b040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b034.md#insn-0054b040) · [`0054b048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b034.md#insn-0054b048) · [`0054b054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b034.md#insn-0054b054)

~~~diff
- 00548e10 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0054b040 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00548e10 bytes a83a0090
+ 0054b040 bytes a83a00b0
- 00548e18 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:418:8"]]
- 00548e18 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054b048 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:138:8"]]
+ 0054b048 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00548e18 bytes 080d42f9
+ 0054b048 bytes 089d40f9
- 00548e24 ["INT_ADD", "register:40f0:8", ["const:548e24:8", "const:4:8"]]
- 00548e24 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0054b054 ["INT_ADD", "register:40f0:8", ["const:54b054:8", "const:4:8"]]
+ 0054b054 ["CALL", null, ["callee:00c5caf0:8"]]
- 00548e24 bytes eb401c94
+ 0054b054 bytes a7461c94
~~~


<a id="compare-f6ca9e7540c2f593e6fde4d26f0d628f"></a>

### [`005490b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490b4.md) → [`0054b2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b2e4.md) FUN_0054b2e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054b2fc",
      "incomplete_value": true,
      "site": "0054b300",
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
      "definition_site": "005490cc",
      "incomplete_value": true,
      "site": "005490d0",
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
      "0054b2f8",
      "READ",
      [
        "storage",
        "00c9c430",
        null,
        "pointer"
      ]
    ],
    [
      "0054b300",
      "DATA",
      [
        "storage",
        "00c6bb10",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "0054b2f8",
      "READ",
      [
        "storage",
        "00ca0150",
        null,
        "pointer"
      ]
    ],
    [
      "0054b300",
      "DATA",
      [
        "storage",
        "00c6f430",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005490c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490b4.md#insn-005490c0) · [`005490c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490b4.md#insn-005490c8) · [`005490d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490b4.md#insn-005490d4)
- 新版 [`0054b2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b2e4.md#insn-0054b2f0) · [`0054b2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b2e4.md#insn-0054b2f8) · [`0054b304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b2e4.md#insn-0054b304)

~~~diff
- 005490c0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0054b2f0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005490c0 bytes 883a00f0
+ 0054b2f0 bytes a83a00b0
- 005490c8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:430:8"]]
- 005490c8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054b2f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:150:8"]]
+ 0054b2f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005490c8 bytes 081942f9
+ 0054b2f8 bytes 08a940f9
- 005490d4 ["INT_ADD", "register:40f0:8", ["const:5490d4:8", "const:4:8"]]
- 005490d4 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0054b304 ["INT_ADD", "register:40f0:8", ["const:54b304:8", "const:4:8"]]
+ 0054b304 ["CALL", null, ["callee:00c5caf0:8"]]
- 005490d4 bytes 3f401c94
+ 0054b304 bytes fb451c94
~~~


<a id="compare-79fbc2fe6917f55058ee938930a2b6eb"></a>

### [`00549588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549588.md) → [`0054b7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7b8.md) FUN_0054b7b8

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
      "definition_site": "0054b7cc",
      "incomplete_value": false,
      "site": "0054b7d0",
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
            "const:4d0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0054959c",
      "incomplete_value": false,
      "site": "005495a0",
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
            "const:bb0:8"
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
      "0054b7d0",
      "DATA",
      [
        "storage",
        "00c6bbb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0054b7d0",
      "DATA",
      [
        "storage",
        "00c6f4d0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00549594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549588.md#insn-00549594) · [`00549598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549588.md#insn-00549598) · [`0054959c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549588.md#insn-0054959c)
- 新版 [`0054b7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7b8.md#insn-0054b7c4) · [`0054b7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7b8.md#insn-0054b7c8) · [`0054b7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7b8.md#insn-0054b7cc)

~~~diff
- 00549594 ["INT_ADD", "register:40f0:8", ["const:549594:8", "const:4:8"]]
- 00549594 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054b7c4 ["INT_ADD", "register:40f0:8", ["const:54b7c4:8", "const:4:8"]]
+ 0054b7c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00549594 bytes 0b3f1c94
+ 0054b7c4 bytes c7441c94
- 00549598 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 0054b7c8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00549598 bytes 083900d0
+ 0054b7c8 bytes 28390090
- 0054959c ["COPY", "tmp:0:8", ["const:bb0:8"]]
- 0054959c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0054959c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0054959c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0054b7cc ["COPY", "tmp:0:8", ["const:4d0:8"]]
+ 0054b7cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0054b7cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0054b7cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0054959c bytes 08c12e91
+ 0054b7cc bytes 08411391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34e98e6e83917db7983176902208c248"></a>

### [`00549690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549690.md) → [`0054b8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8c0.md) FUN_0054b8c0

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
      "definition_site": "0054b8d4",
      "incomplete_value": false,
      "site": "0054b8d8",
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
            "const:560:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005496a4",
      "incomplete_value": false,
      "site": "005496a8",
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
            "const:c40:8"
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
      "0054b8d8",
      "DATA",
      [
        "storage",
        "00c6bc40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0054b8d8",
      "DATA",
      [
        "storage",
        "00c6f560",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0054969c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549690.md#insn-0054969c) · [`005496a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549690.md#insn-005496a0) · [`005496a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549690.md#insn-005496a4)
- 新版 [`0054b8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8c0.md#insn-0054b8cc) · [`0054b8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8c0.md#insn-0054b8d0) · [`0054b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8c0.md#insn-0054b8d4)

~~~diff
- 0054969c ["INT_ADD", "register:40f0:8", ["const:54969c:8", "const:4:8"]]
- 0054969c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054b8cc ["INT_ADD", "register:40f0:8", ["const:54b8cc:8", "const:4:8"]]
+ 0054b8cc ["CALL", null, ["callee:00c5cae0:8"]]
- 0054969c bytes c93e1c94
+ 0054b8cc bytes 85441c94
- 005496a0 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 0054b8d0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005496a0 bytes 083900d0
+ 0054b8d0 bytes 28390090
- 005496a4 ["COPY", "tmp:0:8", ["const:c40:8"]]
- 005496a4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005496a4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005496a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0054b8d4 ["COPY", "tmp:0:8", ["const:560:8"]]
+ 0054b8d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0054b8d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0054b8d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005496a4 bytes 08013191
+ 0054b8d4 bytes 08811591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-afbeffbb70016def8c806f6d9165b967"></a>

### [`005496b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005496b4.md) → [`0054b8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8e4.md) FUN_0054b8e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054b8e8",
      "incomplete_value": true,
      "site": "0054b8ec",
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
            "const:560:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005496b8",
      "incomplete_value": true,
      "site": "005496bc",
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
            "const:c40:8"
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
      "0054b8ec",
      "DATA",
      [
        "storage",
        "00c6bc40",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0054b8ec",
      "DATA",
      [
        "storage",
        "00c6f560",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005496b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005496b4.md#insn-005496b4) · [`005496b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005496b4.md#insn-005496b8)
- 新版 [`0054b8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8e4.md#insn-0054b8e4) · [`0054b8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8e4.md#insn-0054b8e8)

~~~diff
- 005496b4 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 0054b8e4 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005496b4 bytes 083900d0
+ 0054b8e4 bytes 28390090
- 005496b8 ["COPY", "tmp:0:8", ["const:c40:8"]]
- 005496b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005496b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005496b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0054b8e8 ["COPY", "tmp:0:8", ["const:560:8"]]
+ 0054b8e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0054b8e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0054b8e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005496b8 bytes 08013191
+ 0054b8e8 bytes 08811591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-903c24b3b07ad1eb5f812782828a09d4"></a>

### [`00549bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549bf8.md) → [`0054be28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054be28.md) FUN_0054be28

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0050b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b1e8.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005409ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/005409ac.md) [`00549dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549dfc.md) [`00549f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549f40.md) [`0054a12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a12c.md)
- 新版 呼出元 1件 [`0050d418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d418.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00542bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542bdc.md) [`0054c02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c02c.md) [`0054c170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c170.md) [`0054c35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c35c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054bf48",
      "incomplete_value": true,
      "site": "0054bf48",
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
      "definition_site": "00549d18",
      "incomplete_value": true,
      "site": "00549d18",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054bf44",
      "incomplete_value": true,
      "site": "0054bf5c",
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
      "definition_site": "00549d14",
      "incomplete_value": true,
      "site": "00549d2c",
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
      "0054befc",
      "READ",
      [
        "storage",
        "00c9c490",
        null,
        "pointer"
      ]
    ],
    [
      "0054bf18",
      "DATA",
      [
        "storage",
        "00c6adb0",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054bf38",
      "READ",
      [
        "storage",
        "00c9c0e0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0054befc",
      "READ",
      [
        "storage",
        "00ca01b0",
        null,
        "pointer"
      ]
    ],
    [
      "0054bf18",
      "DATA",
      [
        "storage",
        "00c6e6d0",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054bf38",
      "READ",
      [
        "storage",
        "00c9fe00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00549cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549bf8.md#insn-00549cb0) · [`00549cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549bf8.md#insn-00549cc4) · [`00549ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549bf8.md#insn-00549ccc)
- 新版 [`0054bee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054be28.md#insn-0054bee0) · [`0054bef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054be28.md#insn-0054bef4) · [`0054befc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054be28.md#insn-0054befc)

~~~diff
- 00549cb0 ["INT_ADD", "register:40f0:8", ["const:549cb0:8", "const:4:8"]]
- 00549cb0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054bee0 ["INT_ADD", "register:40f0:8", ["const:54bee0:8", "const:4:8"]]
+ 0054bee0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00549cb0 bytes 443d1c94
+ 0054bee0 bytes 00431c94
- 00549cc4 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0054bef4 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 00549cc4 bytes 893a00f0
+ 0054bef4 bytes a93a00b0
- 00549ccc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:490:8"]]
- 00549ccc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054befc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1b0:8"]]
+ 0054befc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 00549ccc bytes 294942f9
+ 0054befc bytes 29d940f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1804c2ec8f87d1a31cc8b5be7b2ebeea"></a>

### [`00549dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549dfc.md) → [`0054c02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c02c.md) FUN_0054c02c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`0050b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b1e8.md) [`00549bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549bf8.md) [`00549f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549f40.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00536a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536a24.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md)
- 新版 呼出元 3件 [`0050d418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d418.md) [`0054be28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054be28.md) [`0054c170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c170.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00538c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538c54.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 93.44% / 新版 93.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054c060",
      "incomplete_value": true,
      "site": "0054c060",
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
      "definition_site": "00549e30",
      "incomplete_value": true,
      "site": "00549e30",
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
      "0054c050",
      "READ",
      [
        "storage",
        "00c9c498",
        null,
        "pointer"
      ]
    ],
    [
      "0054c060",
      "DATA",
      [
        "storage",
        "00c68b48",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "0054c050",
      "READ",
      [
        "storage",
        "00ca01b8",
        null,
        "pointer"
      ]
    ],
    [
      "0054c060",
      "DATA",
      [
        "storage",
        "00c6c468",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00549e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549dfc.md#insn-00549e14) · [`00549e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549dfc.md#insn-00549e20) · [`00549e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549dfc.md#insn-00549e24)
- 新版 [`0054c044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c02c.md#insn-0054c044) · [`0054c050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c02c.md#insn-0054c050)

~~~diff
- 00549e14 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0054c044 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00549e14 bytes 883a00f0
+ 0054c044 bytes a83a0090
- 00549e20 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:498:8"]]
- 00549e20 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054c050 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1b8:8"]]
+ 0054c050 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00549e20 bytes 084d42f9
+ 0054c050 bytes 08dd40f9
- 00549e24 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 00549e24 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c689f349b1f7b54702ba44e35c01b868"></a>

### [`0054a12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a12c.md) → [`0054c35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c35c.md) FUN_0054c35c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00549bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549bf8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0054be28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054be28.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0054c368",
      "incomplete_value": false,
      "site": "0054c36c",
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
      "definition_site": "0054a138",
      "incomplete_value": false,
      "site": "0054a13c",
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
      "0054c368",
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
      "0054c368",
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

- 旧版 [`0054a13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a12c.md#insn-0054a13c) · [`0054a134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a12c.md#insn-0054a134) · [`0054a138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a12c.md#insn-0054a138)
- 新版 [`0054c36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c35c.md#insn-0054c36c) · [`0054c364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c35c.md#insn-0054c364) · [`0054c368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c35c.md#insn-0054c368)

~~~diff
- 0054a13c ["INT_ADD", "register:40f0:8", ["const:54a13c:8", "const:4:8"]]
- 0054a13c ["CALL", null, ["callee:0043dd18:8"]]
+ 0054c36c ["INT_ADD", "register:40f0:8", ["const:54c36c:8", "const:4:8"]]
+ 0054c36c ["CALL", null, ["callee:0043dd18:8"]]
- 0054a13c bytes 6bc6fb97
+ 0054c36c bytes 6bc6fb97
- 0054a134 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0054c364 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054a134 bytes 60ebffb0
+ 0054c364 bytes 60ebff90
- 0054a138 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054a138 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054a138 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054a138 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0054c368 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0054c368 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0054c368 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0054c368 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054a138 bytes 001c3f91
+ 0054c368 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9eae2d507f42bd1413be23e99bad1749"></a>

### [`0054b3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b3dc.md) → [`0054d60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d60c.md) FUN_0054d60c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00508e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508e7c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0050b0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b0ac.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.05% / 新版 96.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054d65c",
      "incomplete_value": true,
      "site": "0054d65c",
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
      "definition_site": "0054b42c",
      "incomplete_value": true,
      "site": "0054b42c",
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
      "0054d644",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0054d65c",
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
      "0054d644",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0054d65c",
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

- 旧版 [`0054b3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b3dc.md#insn-0054b3f8) · [`0054b408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b3dc.md#insn-0054b408) · [`0054b414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054b3dc.md#insn-0054b414)
- 新版 [`0054d628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d60c.md#insn-0054d628) · [`0054d638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d60c.md#insn-0054d638) · [`0054d644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d60c.md#insn-0054d644)

~~~diff
- 0054b3f8 ["INT_ADD", "register:40f0:8", ["const:54b3f8:8", "const:4:8"]]
- 0054b3f8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054d628 ["INT_ADD", "register:40f0:8", ["const:54d628:8", "const:4:8"]]
+ 0054d628 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054b3f8 bytes 72371c94
+ 0054d628 bytes 2e3d1c94
- 0054b408 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0054d638 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 0054b408 bytes 893a00b0
+ 0054d638 bytes 893a00d0
- 0054b414 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:70:8"]]
- 0054b414 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054d644 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:d90:8"]]
+ 0054d644 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 0054b414 bytes 293940f9
+ 0054d644 bytes 29c946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a56ad1cf7f4afbe7bf9e25ee2dc68053"></a>

### [`0054bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bb40.md) → [`0054dd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dd70.md) FUN_0054dd70

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00515824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md) · 呼出先 6件 [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0054bc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bc18.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00517a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517a54.md) · 呼出先 6件 [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`0054de48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054de48.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054ddb4",
      "incomplete_value": true,
      "site": "0054ddc0",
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
      "definition_site": "0054bb84",
      "incomplete_value": true,
      "site": "0054bb90",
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
      "0054dda4",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0054ddc0",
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
      "0054dda4",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0054ddc0",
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

- 旧版 [`0054bb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bb40.md#insn-0054bb64) · [`0054bb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bb40.md#insn-0054bb6c) · [`0054bb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bb40.md#insn-0054bb74)
- 新版 [`0054dd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dd70.md#insn-0054dd94) · [`0054dd9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dd70.md#insn-0054dd9c) · [`0054dda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dd70.md#insn-0054dda4)

~~~diff
- 0054bb64 ["INT_ADD", "register:40f0:8", ["const:54bb64:8", "const:4:8"]]
- 0054bb64 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054dd94 ["INT_ADD", "register:40f0:8", ["const:54dd94:8", "const:4:8"]]
+ 0054dd94 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054bb64 bytes 97351c94
+ 0054dd94 bytes 533b1c94
- 0054bb6c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0054dd9c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0054bb6c bytes 883a00b0
+ 0054dd9c bytes 883a00d0
- 0054bb74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:70:8"]]
- 0054bb74 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054dda4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d90:8"]]
+ 0054dda4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0054bb74 bytes 083940f9
+ 0054dda4 bytes 08c946f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71314d362a6059948919f7e321935e3e"></a>

### [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md) → [`0054dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md) FUN_0054dee4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 6件 [`00503434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md) [`0051173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md) [`005179c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md) [`0051a170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051a170.md) [`0051c3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c3d8.md) · 呼出先 9件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0053f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f374.md) [`0054befc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054befc.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 6件 [`00505664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505664.md) [`0051396c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md) [`00519bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md) [`0051c3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051c3a0.md) [`0051e608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e608.md) · 呼出先 9件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`005415a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415a4.md) [`0054e12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e12c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.95% / 新版 97.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054df9c",
      "incomplete_value": true,
      "site": "0054dfa4",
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
      "definition_site": "0054bd6c",
      "incomplete_value": true,
      "site": "0054bd74",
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
      "0054df8c",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0054dfa4",
      "DATA",
      [
        "storage",
        "00c675b8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054e000",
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
      "0054df8c",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0054dfa4",
      "DATA",
      [
        "storage",
        "00c6aed8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0054e000",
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

- 旧版 [`0054bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md#insn-0054bd40) · [`0054bd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md#insn-0054bd54) · [`0054bd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md#insn-0054bd5c)
- 新版 [`0054df70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md#insn-0054df70) · [`0054df84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md#insn-0054df84) · [`0054df8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md#insn-0054df8c)

~~~diff
- 0054bd40 ["INT_ADD", "register:40f0:8", ["const:54bd40:8", "const:4:8"]]
- 0054bd40 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054df70 ["INT_ADD", "register:40f0:8", ["const:54df70:8", "const:4:8"]]
+ 0054df70 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054bd40 bytes 20351c94
+ 0054df70 bytes dc3a1c94
- 0054bd54 ["COPY", "register:40c8:8", ["const:c9c000:8"]]
+ 0054df84 ["COPY", "register:40c8:8", ["const:c9f000:8"]]
- 0054bd54 bytes 993a00b0
+ 0054df84 bytes 993a00d0
- 0054bd5c ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:70:8"]]
- 0054bd5c ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054df8c ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:d90:8"]]
+ 0054df8c ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 0054bd5c bytes 393b40f9
+ 0054df8c bytes 39cb46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d6f66554f23f79a75bb23497f216f69"></a>

### [`0054c594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c594.md) → [`0054e7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7c4.md) FUN_0054e7c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0054c45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c45c.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0054e68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e68c.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0054e7d0",
      "incomplete_value": false,
      "site": "0054e7d4",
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
      "definition_site": "0054c5a0",
      "incomplete_value": false,
      "site": "0054c5a4",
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
      "0054e7d0",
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
      "0054e7d0",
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

- 旧版 [`0054c5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c594.md#insn-0054c5a4) · [`0054c59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c594.md#insn-0054c59c) · [`0054c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c594.md#insn-0054c5a0)
- 新版 [`0054e7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7c4.md#insn-0054e7d4) · [`0054e7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7c4.md#insn-0054e7cc) · [`0054e7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e7c4.md#insn-0054e7d0)

~~~diff
- 0054c5a4 ["INT_ADD", "register:40f0:8", ["const:54c5a4:8", "const:4:8"]]
- 0054c5a4 ["CALL", null, ["callee:0043dd18:8"]]
+ 0054e7d4 ["INT_ADD", "register:40f0:8", ["const:54e7d4:8", "const:4:8"]]
+ 0054e7d4 ["CALL", null, ["callee:0043dd18:8"]]
- 0054c5a4 bytes 51bdfb97
+ 0054e7d4 bytes 51bdfb97
- 0054c59c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0054e7cc ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054c59c bytes 40ebfff0
+ 0054e7cc bytes 40ebffd0
- 0054c5a0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054c5a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054c5a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054c5a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0054e7d0 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0054e7d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0054e7d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0054e7d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054c5a0 bytes 001c3f91
+ 0054e7d0 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37cc2261f3063db03e7b45401139670c"></a>

### [`0054caa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054caa0.md) → [`0054ecd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ecd0.md) FUN_0054ecd0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0054c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054c8d4.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0054eb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054eb04.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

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
      "definition_site": "0054ed0c",
      "incomplete_value": true,
      "site": "0054ed10",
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
      "definition_site": "0054cadc",
      "incomplete_value": true,
      "site": "0054cae0",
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
      "0054ecfc",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0054ed10",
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
      "0054ecfc",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0054ed10",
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

- 旧版 [`0054cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054caa0.md#insn-0054cac0) · [`0054cacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054caa0.md#insn-0054cacc) · [`0054caf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054caa0.md#insn-0054caf4)
- 新版 [`0054ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ecd0.md#insn-0054ecf0) · [`0054ecfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ecd0.md#insn-0054ecfc) · [`0054ed24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ecd0.md#insn-0054ed24)

~~~diff
- 0054cac0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0054ecf0 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0054cac0 bytes 883a0090
+ 0054ecf0 bytes 883a00b0
- 0054cacc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:70:8"]]
- 0054cacc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054ecfc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d90:8"]]
+ 0054ecfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0054cacc bytes 083940f9
+ 0054ecfc bytes 08c946f9
- 0054caf4 ["INT_ADD", "register:40f0:8", ["const:54caf4:8", "const:4:8"]]
- 0054caf4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054ed24 ["INT_ADD", "register:40f0:8", ["const:54ed24:8", "const:4:8"]]
+ 0054ed24 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054caf4 bytes b3311c94
+ 0054ed24 bytes 6f371c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-872c4003e590d154f01a36535d2a40b9"></a>

### [`0054cbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cbec.md) → [`0054ee1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ee1c.md) FUN_0054ee1c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0051aaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051a/0051aaec.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0053db68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053db68.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0051cd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051c/0051cd1c.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0053fd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fd98.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.75% / 新版 96.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054eef4",
      "incomplete_value": true,
      "site": "0054eef4",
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
      "definition_site": "0054ccc4",
      "incomplete_value": true,
      "site": "0054ccc4",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054eef4",
      "incomplete_value": true,
      "site": "0054eef4",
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
      "definition_site": "0054ccc4",
      "incomplete_value": true,
      "site": "0054ccc4",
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
      "0054eedc",
      "READ",
      [
        "storage",
        "00c9c480",
        null,
        "pointer"
      ]
    ],
    [
      "0054eee0",
      "READ",
      [
        "storage",
        "00c9c458",
        null,
        "pointer"
      ]
    ],
    [
      "0054eef4",
      "DATA",
      [
        "storage",
        "00c69448",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "0054eedc",
      "READ",
      [
        "storage",
        "00ca01a0",
        null,
        "pointer"
      ]
    ],
    [
      "0054eee0",
      "READ",
      [
        "storage",
        "00ca0178",
        null,
        "pointer"
      ]
    ],
    [
      "0054eef4",
      "DATA",
      [
        "storage",
        "00c6cd68",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0054cc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cbec.md#insn-0054cc90) · [`0054cca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cbec.md#insn-0054cca0) · [`0054cca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cbec.md#insn-0054cca4)
- 新版 [`0054eec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ee1c.md#insn-0054eec0) · [`0054eed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ee1c.md#insn-0054eed0) · [`0054eed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054ee1c.md#insn-0054eed4)

~~~diff
- 0054cc90 ["INT_ADD", "register:40f0:8", ["const:54cc90:8", "const:4:8"]]
- 0054cc90 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054eec0 ["INT_ADD", "register:40f0:8", ["const:54eec0:8", "const:4:8"]]
+ 0054eec0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0054cc90 bytes 4c311c94
+ 0054eec0 bytes 08371c94
- 0054cca0 ["COPY", "register:40c8:8", ["const:c9c000:8"]]
+ 0054eed0 ["COPY", "register:40c8:8", ["const:ca0000:8"]]
- 0054cca0 bytes 993a0090
+ 0054eed0 bytes 993a00d0
- 0054cca4 ["COPY", "register:40d0:8", ["const:c9c000:8"]]
+ 0054eed4 ["COPY", "register:40d0:8", ["const:ca0000:8"]]
- 0054cca4 bytes 9a3a0090
+ 0054eed4 bytes 9a3a00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1efa63849b7416f83c7352954770d12"></a>

### [`0054cf0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf0c.md) → [`0054f13c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f13c.md) FUN_0054f13c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0051b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b48c.md) [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) [`00528714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528714.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 3件 [`0051d6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d6bc.md) [`0052a3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md) [`0052a944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a944.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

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
      "definition_site": "0054f148",
      "incomplete_value": true,
      "site": "0054f14c",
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
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0054cf18",
      "incomplete_value": true,
      "site": "0054cf1c",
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
      "0054f148",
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
      "0054f148",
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

- 旧版 [`0054cf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf0c.md#insn-0054cf1c) · [`0054cf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf0c.md#insn-0054cf14) · [`0054cf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf0c.md#insn-0054cf18)
- 新版 [`0054f14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f13c.md#insn-0054f14c) · [`0054f144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f13c.md#insn-0054f144) · [`0054f148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f13c.md#insn-0054f148)

~~~diff
- 0054cf1c ["INT_ADD", "register:40f0:8", ["const:54cf1c:8", "const:4:8"]]
- 0054cf1c ["CALL", null, ["callee:00444ed0:8"]]
+ 0054f14c ["INT_ADD", "register:40f0:8", ["const:54f14c:8", "const:4:8"]]
+ 0054f14c ["CALL", null, ["callee:00444ed0:8"]]
- 0054cf1c bytes 61d7fb97
+ 0054f14c bytes 61d7fb97
- 0054cf14 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0054f144 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054cf14 bytes 40ebfff0
+ 0054f144 bytes 40ebffb0
- 0054cf18 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054cf18 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054cf18 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054cf18 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0054f148 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0054f148 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0054f148 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0054f148 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054cf18 bytes 001c3f91
+ 0054f148 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1df9b46687d35307aa71dfe587890942"></a>

### [`0054cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf90.md) → [`0054f1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f1c0.md) FUN_0054f1c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`0051be58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051be58.md) [`0051c3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051c/0051c3d8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 2件 [`0051e088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e088.md) [`0051e608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051e/0051e608.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0054f1cc",
      "incomplete_value": true,
      "site": "0054f1d0",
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
            "const:d1c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0054cf9c",
      "incomplete_value": true,
      "site": "0054cfa0",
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
      "0054f1cc",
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
      "0054f1cc",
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

- 旧版 [`0054cfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf90.md#insn-0054cfa0) · [`0054cf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf90.md#insn-0054cf98) · [`0054cf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054c/0054cf90.md#insn-0054cf9c)
- 新版 [`0054f1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f1c0.md#insn-0054f1d0) · [`0054f1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f1c0.md#insn-0054f1c8) · [`0054f1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f1c0.md#insn-0054f1cc)

~~~diff
- 0054cfa0 ["INT_ADD", "register:40f0:8", ["const:54cfa0:8", "const:4:8"]]
- 0054cfa0 ["CALL", null, ["callee:0043dd18:8"]]
+ 0054f1d0 ["INT_ADD", "register:40f0:8", ["const:54f1d0:8", "const:4:8"]]
+ 0054f1d0 ["CALL", null, ["callee:0043dd18:8"]]
- 0054cfa0 bytes d2bafb97
+ 0054f1d0 bytes d2bafb97
- 0054cf98 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0054f1c8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054cf98 bytes 40ebfff0
+ 0054f1c8 bytes 40ebffb0
- 0054cf9c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054cf9c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054cf9c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054cf9c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0054f1cc ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0054f1cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0054f1cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0054f1cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054cf9c bytes 001c3f91
+ 0054f1cc bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71856c8e62b8a6912290de51ec8dcf8a"></a>

### [`0054d4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d4ac.md) → [`0054f6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f6dc.md) FUN_0054f6dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0051e708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md) · 呼出先 9件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`0053ccb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053ccb0.md) [`00540010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540010.md)
- 新版 呼出元 1件 [`00520938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00520/00520938.md) · 呼出先 9件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0053eee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053eee0.md) [`00542240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542240.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.81% / 新版 96.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0054f788",
      "incomplete_value": true,
      "site": "0054f788",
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
      "definition_site": "0054d558",
      "incomplete_value": true,
      "site": "0054d558",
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
      "0054f774",
      "READ",
      [
        "storage",
        "00c9c518",
        null,
        "pointer"
      ]
    ],
    [
      "0054f788",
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
      "0054f774",
      "READ",
      [
        "storage",
        "00ca0238",
        null,
        "pointer"
      ]
    ],
    [
      "0054f788",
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

- 旧版 [`0054d52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d4ac.md#insn-0054d52c) · [`0054d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d4ac.md#insn-0054d53c) · [`0054d544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054d4ac.md#insn-0054d544)
- 新版 [`0054f75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f6dc.md#insn-0054f75c) · [`0054f76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f6dc.md#insn-0054f76c) · [`0054f774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054f6dc.md#insn-0054f774)

~~~diff
- 0054d52c ["INT_ADD", "register:40f0:8", ["const:54d52c:8", "const:4:8"]]
- 0054d52c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0054f75c ["INT_ADD", "register:40f0:8", ["const:54f75c:8", "const:4:8"]]
+ 0054f75c ["CALL", null, ["callee:00c5cae0:8"]]
- 0054d52c bytes 252f1c94
+ 0054f75c bytes e1341c94
- 0054d53c ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 0054f76c ["COPY", "register:4050:8", ["const:ca0000:8"]]
- 0054d53c bytes 6a3a00f0
+ 0054f76c bytes 8a3a00b0
- 0054d544 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:518:8"]]
- 0054d544 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 0054f774 ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:238:8"]]
+ 0054f774 ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 0054d544 bytes 4a8d42f9
+ 0054f774 bytes 4a1d41f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0eebe7c1a68e02894220221ddd0e841b"></a>

### [`0054dd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd88.md) → [`0054ffb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffb8.md) FUN_0054ffb8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)
- 新版 呼出元 1件 [`0052a3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md) · 呼出先 1件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md)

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
      "definition_site": "0054ffc4",
      "incomplete_value": false,
      "site": "0054ffc8",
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
      "definition_site": "0054dd94",
      "incomplete_value": false,
      "site": "0054dd98",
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
      "0054ffc4",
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
      "0054ffc4",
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

- 旧版 [`0054dd98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd88.md#insn-0054dd98) · [`0054dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd88.md#insn-0054dd90) · [`0054dd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dd88.md#insn-0054dd94)
- 新版 [`0054ffc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffb8.md#insn-0054ffc8) · [`0054ffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffb8.md#insn-0054ffc0) · [`0054ffc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054f/0054ffb8.md#insn-0054ffc4)

~~~diff
- 0054dd98 ["INT_ADD", "register:40f0:8", ["const:54dd98:8", "const:4:8"]]
- 0054dd98 ["CALL", null, ["callee:00444ed0:8"]]
+ 0054ffc8 ["INT_ADD", "register:40f0:8", ["const:54ffc8:8", "const:4:8"]]
+ 0054ffc8 ["CALL", null, ["callee:00444ed0:8"]]
- 0054dd98 bytes c2d3fb97
+ 0054ffc8 bytes c2d3fb97
- 0054dd90 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0054ffc0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054dd90 bytes 40ebffd0
+ 0054ffc0 bytes 40ebffb0
- 0054dd94 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054dd94 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054dd94 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054dd94 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0054ffc4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0054ffc4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0054ffc4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0054ffc4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054dd94 bytes 001c3f91
+ 0054ffc4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19585d4d871ce263a9a1da602fbccc91"></a>

### [`0054df04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df04.md) → [`00550134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550134.md) FUN_00550134

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0054eab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eab0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00550ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550ce0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00550140",
      "incomplete_value": false,
      "site": "00550144",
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
      "definition_site": "0054df10",
      "incomplete_value": false,
      "site": "0054df14",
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
      "00550140",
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
      "00550140",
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

- 旧版 [`0054df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df04.md#insn-0054df14) · [`0054df0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df04.md#insn-0054df0c) · [`0054df10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054df04.md#insn-0054df10)
- 新版 [`00550144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550134.md#insn-00550144) · [`0055013c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550134.md#insn-0055013c) · [`00550140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550134.md#insn-00550140)

~~~diff
- 0054df14 ["INT_ADD", "register:40f0:8", ["const:54df14:8", "const:4:8"]]
- 0054df14 ["CALL", null, ["callee:0043dd18:8"]]
+ 00550144 ["INT_ADD", "register:40f0:8", ["const:550144:8", "const:4:8"]]
+ 00550144 ["CALL", null, ["callee:0043dd18:8"]]
- 0054df14 bytes f5b6fb97
+ 00550144 bytes f5b6fb97
- 0054df0c ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0055013c ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054df0c bytes 40ebffd0
+ 0055013c bytes 40ebff90
- 0054df10 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054df10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054df10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054df10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00550140 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00550140 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00550140 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00550140 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054df10 bytes 001c3f91
+ 00550140 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-405f93e451be5be5c60fe641d11a5d2d"></a>

### [`0054e0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0c4.md) → [`005502f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005502f4.md) FUN_005502f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "00550300",
      "incomplete_value": false,
      "site": "00550304",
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
      "definition_site": "0054e0d0",
      "incomplete_value": false,
      "site": "0054e0d4",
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
      "00550300",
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
      "00550300",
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

- 旧版 [`0054e0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0c4.md#insn-0054e0d4) · [`0054e0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0c4.md#insn-0054e0cc) · [`0054e0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0c4.md#insn-0054e0d0)
- 新版 [`00550304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005502f4.md#insn-00550304) · [`005502fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005502f4.md#insn-005502fc) · [`00550300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005502f4.md#insn-00550300)

~~~diff
- 0054e0d4 ["INT_ADD", "register:40f0:8", ["const:54e0d4:8", "const:4:8"]]
- 0054e0d4 ["CALL", null, ["callee:0043dd18:8"]]
+ 00550304 ["INT_ADD", "register:40f0:8", ["const:550304:8", "const:4:8"]]
+ 00550304 ["CALL", null, ["callee:0043dd18:8"]]
- 0054e0d4 bytes 85b6fb97
+ 00550304 bytes 85b6fb97
- 0054e0cc ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005502fc ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054e0cc bytes 40ebffb0
+ 005502fc bytes 40ebff90
- 0054e0d0 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054e0d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054e0d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054e0d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00550300 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 00550300 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00550300 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00550300 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054e0d0 bytes 001c3f91
+ 00550300 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bfc8fb0c72061411042c3acbe02a5d6"></a>

### [`0054e590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e590.md) → [`005507c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507c0.md) FUN_005507c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0054e0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e0d8.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`00550308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/00550308.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005507cc",
      "incomplete_value": false,
      "site": "005507d0",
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
      "definition_site": "0054e59c",
      "incomplete_value": false,
      "site": "0054e5a0",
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
      "005507cc",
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
      "005507cc",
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

- 旧版 [`0054e5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e590.md#insn-0054e5a0) · [`0054e598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e590.md#insn-0054e598) · [`0054e59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054e590.md#insn-0054e59c)
- 新版 [`005507d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507c0.md#insn-005507d0) · [`005507c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507c0.md#insn-005507c8) · [`005507cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00550/005507c0.md#insn-005507cc)

~~~diff
- 0054e5a0 ["INT_ADD", "register:40f0:8", ["const:54e5a0:8", "const:4:8"]]
- 0054e5a0 ["CALL", null, ["callee:0043dd18:8"]]
+ 005507d0 ["INT_ADD", "register:40f0:8", ["const:5507d0:8", "const:4:8"]]
+ 005507d0 ["CALL", null, ["callee:0043dd18:8"]]
- 0054e5a0 bytes 52b5fb97
+ 005507d0 bytes 52b5fb97
- 0054e598 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005507c8 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054e598 bytes 40ebffb0
+ 005507c8 bytes 40ebff90
- 0054e59c ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054e59c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054e59c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054e59c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005507cc ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005507cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005507cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005507cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054e59c bytes 001c3f91
+ 005507cc bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40e0998590cf0778fcf74b1940b5026d"></a>

### [`0054f26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f26c.md) → [`0055149c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055149c.md) FUN_0055149c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0054f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f074.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`005512a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005512a4.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "005514a8",
      "incomplete_value": false,
      "site": "005514ac",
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
      "definition_site": "0054f278",
      "incomplete_value": false,
      "site": "0054f27c",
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
      "005514a8",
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
      "005514a8",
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

- 旧版 [`0054f27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f26c.md#insn-0054f27c) · [`0054f274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f26c.md#insn-0054f274) · [`0054f278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f26c.md#insn-0054f278)
- 新版 [`005514ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055149c.md#insn-005514ac) · [`005514a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055149c.md#insn-005514a4) · [`005514a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055149c.md#insn-005514a8)

~~~diff
- 0054f27c ["INT_ADD", "register:40f0:8", ["const:54f27c:8", "const:4:8"]]
- 0054f27c ["CALL", null, ["callee:0043dd18:8"]]
+ 005514ac ["INT_ADD", "register:40f0:8", ["const:5514ac:8", "const:4:8"]]
+ 005514ac ["CALL", null, ["callee:0043dd18:8"]]
- 0054f27c bytes 1bb2fb97
+ 005514ac bytes 1bb2fb97
- 0054f274 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 005514a4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0054f274 bytes 40ebff90
+ 005514a4 bytes 20ebfff0
- 0054f278 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0054f278 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0054f278 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0054f278 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005514a8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 005514a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005514a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005514a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0054f278 bytes 001c3f91
+ 005514a8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6855880f9e4a01459b97b45c4547febf"></a>

### [`0054f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md) → [`005519d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005519d0.md) _INIT_25

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004e7804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md) [`004e79ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e79ac.md) [`00515824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515824.md) [`00515940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515940.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004e9a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9a34.md) [`004e9bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9bdc.md) [`00517a54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517a54.md) [`00517b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517b70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.09% / 新版 99.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00551cf4",
      "incomplete_value": false,
      "site": "00551d08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0054fac4",
      "incomplete_value": false,
      "site": "0054fad8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:5a8:8"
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
      "definition_site": "00551fe4",
      "incomplete_value": false,
      "site": "00551ff8",
      "value": [
        "leaf",
        "const:4e9bdc:8"
      ]
    },
    "old": {
      "definition_site": "0054fdb4",
      "incomplete_value": false,
      "site": "0054fdc8",
      "value": [
        "leaf",
        "const:4e79ac:8"
      ]
    },
    "ordinal": 35,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00551fec",
      "incomplete_value": false,
      "site": "00551ff8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:2e8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0054fdbc",
      "incomplete_value": false,
      "site": "0054fdc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:5a8:8"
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
      "00551a5c",
      "DATA",
      [
        "storage",
        "00415344",
        null,
        "byte[39]"
      ]
    ],
    [
      "00551cd8",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "dword"
      ]
    ],
    [
      "00551cf4",
      "PARAM",
      [
        "storage",
        "00ca65a8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00551a5c",
      "DATA",
      [
        "storage",
        "00415344",
        null,
        "qword"
      ]
    ],
    [
      "00551cd8",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "byte[75]"
      ]
    ],
    [
      "00551cf4",
      "PARAM",
      [
        "storage",
        "00caa2e8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0054fad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md#insn-0054fad8) · [`0054fdc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md#insn-0054fdc8) · [`00550268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md#insn-00550268)
- 新版 [`00551d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005519d0.md#insn-00551d08) · [`00551ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005519d0.md#insn-00551ff8) · [`00552498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005519d0.md#insn-00552498)

~~~diff
- 0054fad8 ["INT_ADD", "register:40f0:8", ["const:54fad8:8", "const:4:8"]]
- 0054fad8 ["CALL", null, ["callee:004e9a34:8"]]
+ 00551d08 ["INT_ADD", "register:40f0:8", ["const:551d08:8", "const:4:8"]]
+ 00551d08 ["CALL", null, ["callee:004e9a34:8"]]
- 0054fad8 bytes 4b5ffe97
+ 00551d08 bytes 4b5ffe97
- 0054fdc8 ["INT_ADD", "register:40f0:8", ["const:54fdc8:8", "const:4:8"]]
- 0054fdc8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00551ff8 ["INT_ADD", "register:40f0:8", ["const:551ff8:8", "const:4:8"]]
+ 00551ff8 ["CALL", null, ["callee:00c5ca80:8"]]
- 0054fdc8 bytes e6241c94
+ 00551ff8 bytes a22a1c94
- 00550268 ["INT_ADD", "register:40f0:8", ["const:550268:8", "const:4:8"]]
- 00550268 ["CALL", null, ["callee:00517a54:8"]]
+ 00552498 ["INT_ADD", "register:40f0:8", ["const:552498:8", "const:4:8"]]
+ 00552498 ["CALL", null, ["callee:00517a54:8"]]
- 00550268 bytes 6f15ff97
+ 00552498 bytes 6f15ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-baf1203aa61c9f3d995ee3d4c893d893"></a>

### [`00550d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d3c.md) → [`00552f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f6c.md) FUN_00552f6c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00727574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727574.md) [`007279b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/007279b4.md) · 呼出先 1件 [`005767b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005767b0.md)
- 新版 呼出元 2件 [`007296a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/007296a0.md) [`00729ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00729/00729ae0.md) · 呼出先 1件 [`005789e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00578/005789e0.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 72.73% / 新版 72.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00552f88",
      "incomplete_value": true,
      "site": "00552f88",
      "value": [
        "BOOL_OR",
        "1",
        [
          [
            "FLOAT_NAN",
            "1",
            [
              [
                "live",
                "register:5020:8"
              ]
            ]
          ],
          [
            "FLOAT_NAN",
            "1",
            [
              "LOAD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00550d58",
      "incomplete_value": true,
      "site": "00550d58",
      "value": [
        "BOOL_OR",
        "1",
        [
          [
            "FLOAT_NAN",
            "1",
            [
              [
                "live",
                "register:5020:8"
              ]
            ]
          ],
          [
            "FLOAT_NAN",
            "1",
            [
              "LOAD"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00552f88",
      "incomplete_value": true,
      "site": "00552f8c",
      "value": [
        "FLOAT_LESS",
        "1",
        [
          [
            "live",
            "register:5020:8"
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
      "definition_site": "00550d58",
      "incomplete_value": true,
      "site": "00550d5c",
      "value": [
        "FLOAT_LESS",
        "1",
        [
          [
            "live",
            "register:5020:8"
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
      "00552f84",
      "READ",
      [
        "storage",
        "002c3d18",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00552f84",
      "READ",
      [
        "storage",
        "002c49c8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00550d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d3c.md#insn-00550d48) · [`00550d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d3c.md#insn-00550d54)
- 新版 [`00552f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f6c.md#insn-00552f78) · [`00552f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552f6c.md#insn-00552f84)

~~~diff
- 00550d48 ["COPY", "register:4040:8", ["const:2c3000:8"]]
+ 00552f78 ["COPY", "register:4040:8", ["const:2c4000:8"]]
- 00550d48 bytes 88ebfff0
+ 00552f78 bytes 88ebffd0
- 00550d54 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d18:8"]]
- 00550d54 ["LOAD", "register:5060:8", ["const:1b1:8", "tmp:0:8"]]
- 00550d54 ["COPY", "register:5068:8", ["const:0:8"]]
- 00550d54 ["COPY", "register:5070:8", ["const:0:8"]]
+ 00552f84 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:9c8:8"]]
+ 00552f84 ["LOAD", "register:5060:8", ["const:1b1:8", "tmp:0:8"]]
+ 00552f84 ["COPY", "register:5068:8", ["const:0:8"]]
+ 00552f84 ["COPY", "register:5070:8", ["const:0:8"]]
- 00550d54 bytes 038d46fd
+ 00552f84 bytes 03e544fd
~~~


<a id="compare-d4a034674b39b8a258a17ef74de07521"></a>

### [`00550d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d9c.md) → [`00552fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fcc.md) FUN_00552fcc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 76.92% / 新版 76.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00552fe4",
      "incomplete_value": true,
      "site": "00552fe8",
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
      "definition_site": "00550db4",
      "incomplete_value": true,
      "site": "00550db8",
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
      "00552fe0",
      "READ",
      [
        "storage",
        "00c9c558",
        null,
        "pointer"
      ]
    ],
    [
      "00552fe8",
      "DATA",
      [
        "storage",
        "00c6be70",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "00552fe0",
      "READ",
      [
        "storage",
        "00ca0278",
        null,
        "pointer"
      ]
    ],
    [
      "00552fe8",
      "DATA",
      [
        "storage",
        "00c6f790",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00550da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d9c.md#insn-00550da8) · [`00550db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d9c.md#insn-00550db0) · [`00550dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d9c.md#insn-00550dbc)
- 新版 [`00552fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fcc.md#insn-00552fd8) · [`00552fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fcc.md#insn-00552fe0) · [`00552fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fcc.md#insn-00552fec)

~~~diff
- 00550da8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00552fd8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00550da8 bytes 683a0090
+ 00552fd8 bytes 683a00d0
- 00550db0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:558:8"]]
- 00550db0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00552fe0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:278:8"]]
+ 00552fe0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00550db0 bytes 08ad42f9
+ 00552fe0 bytes 083d41f9
- 00550dbc ["INT_ADD", "register:40f0:8", ["const:550dbc:8", "const:4:8"]]
- 00550dbc ["CALL", null, ["callee:00c5caf0:8"]]
+ 00552fec ["INT_ADD", "register:40f0:8", ["const:552fec:8", "const:4:8"]]
+ 00552fec ["CALL", null, ["callee:00c5caf0:8"]]
- 00550dbc bytes 05211c94
+ 00552fec bytes c1261c94
~~~


<a id="compare-bb91f017bd7751431bdaa0efefc4f663"></a>

### [`00550ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550ddc.md) → [`0055300c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/0055300c.md) FUN_0055300c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550dd0.md) · 呼出先 12件 [`0045aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa38.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 1件 [`00553000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553000.md) · 呼出先 12件 [`0045cc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045cc68.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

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
      "definition_site": "005530b0",
      "incomplete_value": true,
      "site": "005530b4",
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
      "definition_site": "00550e80",
      "incomplete_value": true,
      "site": "00550e84",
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
      "definition_site": "0055308c",
      "incomplete_value": true,
      "site": "00553094",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00550e5c",
      "incomplete_value": true,
      "site": "00550e64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00553088",
      "incomplete_value": false,
      "site": "00553094",
      "value": [
        "leaf",
        "const:45cc68:8"
      ]
    },
    "old": {
      "definition_site": "00550e58",
      "incomplete_value": false,
      "site": "00550e64",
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
      "00553088",
      "PARAM",
      [
        "storage",
        "0045aa38",
        null,
        null
      ]
    ],
    [
      "0055308c",
      "READ",
      [
        "storage",
        "00c9bf88",
        null,
        "pointer"
      ]
    ],
    [
      "0055308c",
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
      "00553088",
      "PARAM",
      [
        "storage",
        "0045cc68",
        null,
        null
      ]
    ],
    [
      "0055308c",
      "READ",
      [
        "storage",
        "00c9fca8",
        null,
        "pointer"
      ]
    ],
    [
      "0055308c",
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

- 旧版 [`00550e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550ddc.md#insn-00550e64) · [`00550e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550ddc.md#insn-00550e1c) · [`00550e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550ddc.md#insn-00550e34)
- 新版 [`00553094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/0055300c.md#insn-00553094) · [`0055304c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/0055300c.md#insn-0055304c) · [`00553064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/0055300c.md#insn-00553064)

~~~diff
- 00550e64 ["INT_ADD", "register:40f0:8", ["const:550e64:8", "const:4:8"]]
- 00550e64 ["CALL", null, ["callee:00c5cf80:8"]]
+ 00553094 ["INT_ADD", "register:40f0:8", ["const:553094:8", "const:4:8"]]
+ 00553094 ["CALL", null, ["callee:00c5cf80:8"]]
- 00550e64 bytes ff211c94
+ 00553094 bytes bb271c94
- 00550e1c ["INT_ADD", "register:40f0:8", ["const:550e1c:8", "const:4:8"]]
- 00550e1c ["CALL", null, ["callee:00c5cf40:8"]]
+ 0055304c ["INT_ADD", "register:40f0:8", ["const:55304c:8", "const:4:8"]]
+ 0055304c ["CALL", null, ["callee:00c5cf40:8"]]
- 00550e1c bytes 01221c94
+ 0055304c bytes bd271c94
- 00550e34 ["INT_ADD", "register:40f0:8", ["const:550e34:8", "const:4:8"]]
- 00550e34 ["CALL", null, ["callee:00c5cf60:8"]]
+ 00553064 ["INT_ADD", "register:40f0:8", ["const:553064:8", "const:4:8"]]
+ 00553064 ["CALL", null, ["callee:00c5cf60:8"]]
- 00550e34 bytes 03221c94
+ 00553064 bytes bf271c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecfeb453f9839f08f9792752d900f61d"></a>

### [`005512a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005512a4.md) → [`005534d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005534d4.md) FUN_005534d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00555420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555420.md) · 呼出先 5件 [`0055e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e8b0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00557650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557650.md) · 呼出先 5件 [`00560ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560ae0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.91% / 新版 95.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00553518",
      "incomplete_value": false,
      "site": "0055351c",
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
            "const:830:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005512e8",
      "incomplete_value": false,
      "site": "005512ec",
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
            "const:f10:8"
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
      "0055351c",
      "DATA",
      [
        "storage",
        "00c6bf10",
        null,
        "undefined *"
      ]
    ],
    [
      "00553538",
      "DATA",
      [
        "storage",
        "00c6bf78",
        null,
        "undefined *"
      ]
    ],
    [
      "00553554",
      "READ",
      [
        "storage",
        "00c9c570",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0055351c",
      "DATA",
      [
        "storage",
        "00c6f830",
        null,
        "undefined *"
      ]
    ],
    [
      "00553538",
      "DATA",
      [
        "storage",
        "00c6f898",
        null,
        "undefined *"
      ]
    ],
    [
      "00553554",
      "READ",
      [
        "storage",
        "00ca0290",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005512dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005512a4.md#insn-005512dc) · [`005512e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005512a4.md#insn-005512e4) · [`005512e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005512a4.md#insn-005512e8)
- 新版 [`0055350c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005534d4.md#insn-0055350c) · [`00553514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005534d4.md#insn-00553514) · [`00553518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005534d4.md#insn-00553518)

~~~diff
- 005512dc ["INT_ADD", "register:40f0:8", ["const:5512dc:8", "const:4:8"]]
- 005512dc ["CALL", null, ["callee:00560ae0:8"]]
+ 0055350c ["INT_ADD", "register:40f0:8", ["const:55350c:8", "const:4:8"]]
+ 0055350c ["CALL", null, ["callee:00560ae0:8"]]
- 005512dc bytes 75350094
+ 0055350c bytes 75350094
- 005512e4 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 00553514 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005512e4 bytes c83800d0
+ 00553514 bytes e8380090
- 005512e8 ["COPY", "tmp:0:8", ["const:f10:8"]]
- 005512e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005512e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005512e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00553518 ["COPY", "tmp:0:8", ["const:830:8"]]
+ 00553518 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00553518 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00553518 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005512e8 bytes 08413c91
+ 00553518 bytes 08c12091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2a87d987db4187b631978bbcdf40a58"></a>

### [`005515e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005515e4.md) → [`00553814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553814.md) FUN_00553814

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) [`008abf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ab/008abf94.md) [`008ad064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008ad064.md) [`008da1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md) · 呼出先 6件 [`00552364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552364.md) [`0055ca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca54.md) [`0059823c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/0059823c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`0061a64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061a/0061a64c.md) [`008ae774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ae/008ae774.md) [`008af844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af844.md) [`008dc9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc9b8.md) · 呼出先 6件 [`00554594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554594.md) [`0055ec84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec84.md) [`0059a46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a46c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 87.95% / 新版 87.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0055386c",
      "incomplete_value": true,
      "site": "00553874",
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
                "const:8d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055163c",
      "incomplete_value": true,
      "site": "00551644",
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
                "const:c20:8"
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
      "definition_site": "00553868",
      "incomplete_value": true,
      "site": "00553878",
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
                "const:f4f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00551638",
      "incomplete_value": true,
      "site": "00551648",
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
                "const:263:8"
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
      "definition_site": "00553868",
      "incomplete_value": true,
      "site": "00553878",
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
      "definition_site": "00551638",
      "incomplete_value": true,
      "site": "00551648",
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
      "00553868",
      "READ",
      [
        "storage",
        "002a3263",
        null,
        "string"
      ]
    ],
    [
      "00553868",
      "READ",
      [
        "storage",
        "002a3273",
        null,
        "string"
      ]
    ],
    [
      "0055386c",
      "READ",
      [
        "storage",
        "002c2c20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00553868",
      "READ",
      [
        "storage",
        "002a3f4f",
        null,
        "string"
      ]
    ],
    [
      "00553868",
      "READ",
      [
        "storage",
        "002a3f5f",
        null,
        "string"
      ]
    ],
    [
      "0055386c",
      "READ",
      [
        "storage",
        "002c38d0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00551628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005515e4.md#insn-00551628) · [`00551630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005515e4.md#insn-00551630) · [`00551634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005515e4.md#insn-00551634)
- 新版 [`00553858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553814.md#insn-00553858) · [`00553860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553814.md#insn-00553860)

~~~diff
- 00551628 ["INT_ADD", "register:40f0:8", ["const:551628:8", "const:4:8"]]
- 00551628 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00553858 ["INT_ADD", "register:40f0:8", ["const:553858:8", "const:4:8"]]
+ 00553858 ["CALL", null, ["callee:00c5cae0:8"]]
- 00551628 bytes e61e1c94
+ 00553858 bytes a2241c94
- 00551630 ["COPY", "tmp:0:8", ["const:263:8"]]
- 00551630 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00551630 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00551630 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00553860 ["COPY", "tmp:0:8", ["const:f4f:8"]]
+ 00553860 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00553860 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00553860 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00551630 bytes 088d0991
+ 00553860 bytes 083d3d91
- 00551634 ["COPY", "register:4048:8", ["const:2c2000:8"]]
- 00551634 bytes 89ebffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f141f8eeac883b76fd7d60ddfa339622"></a>

### [`00552130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552130.md) → [`00554360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554360.md) FUN_00554360

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0055e994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e994.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00560bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560bc4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 91.53% / 新版 91.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005543b0",
      "incomplete_value": true,
      "site": "005543b0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00552180",
      "incomplete_value": true,
      "site": "00552180",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005543a0",
      "incomplete_value": true,
      "site": "005543b0",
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
      "definition_site": "00552170",
      "incomplete_value": true,
      "site": "00552180",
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
      "00554398",
      "READ",
      [
        "storage",
        "00c9c570",
        null,
        "pointer"
      ]
    ],
    [
      "005543a0",
      "READ",
      [
        "storage",
        "00ca7850",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00554398",
      "READ",
      [
        "storage",
        "00ca0290",
        null,
        "pointer"
      ]
    ],
    [
      "005543a0",
      "READ",
      [
        "storage",
        "00cab590",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00552180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552130.md#insn-00552180) · [`00552154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552130.md#insn-00552154) · [`0055215c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552130.md#insn-0055215c)
- 新版 [`005543b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554360.md#insn-005543b0) · [`00554384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554360.md#insn-00554384) · [`0055438c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554360.md#insn-0055438c)

~~~diff
- 00552180 ["COPY", "register:0:8", ["register:4048:8"]]
- 00552180 ["INT_ADD", "register:40f0:8", ["const:552180:8", "const:4:8"]]
- 00552180 ["CALLIND", null, ["register:0:8"]]
+ 005543b0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005543b0 ["INT_ADD", "register:40f0:8", ["const:5543b0:8", "const:4:8"]]
+ 005543b0 ["CALLIND", null, ["register:0:8"]]
- 00552180 bytes 20013fd6
+ 005543b0 bytes 20013fd6
- 00552154 ["INT_ADD", "register:40f0:8", ["const:552154:8", "const:4:8"]]
- 00552154 ["CALL", null, ["callee:00560bc4:8"]]
+ 00554384 ["INT_ADD", "register:40f0:8", ["const:554384:8", "const:4:8"]]
+ 00554384 ["CALL", null, ["callee:00560bc4:8"]]
- 00552154 bytes 10320094
+ 00554384 bytes 10320094
- 0055215c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0055438c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0055215c bytes 483a00d0
+ 0055438c bytes 683a0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1aa20c4022a933d8ebedfc9dec2663fa"></a>

### [`0055227c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055227c.md) → [`005544ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/005544ac.md) FUN_005544ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0055e91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00560b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005544bc",
      "incomplete_value": true,
      "site": "005544c8",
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
            "const:830:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055228c",
      "incomplete_value": true,
      "site": "00552298",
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
            "const:f10:8"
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
      "definition_site": "005544cc",
      "incomplete_value": true,
      "site": "005544d0",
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
                "const:830:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055229c",
      "incomplete_value": true,
      "site": "005522a0",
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
                "const:f10:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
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
      "005544c8",
      "DATA",
      [
        "storage",
        "00c6bf10",
        null,
        "undefined *"
      ]
    ],
    [
      "005544d0",
      "DATA",
      [
        "storage",
        "00c6bf78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005544c8",
      "DATA",
      [
        "storage",
        "00c6f830",
        null,
        "undefined *"
      ]
    ],
    [
      "005544d0",
      "DATA",
      [
        "storage",
        "00c6f898",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00552288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055227c.md#insn-00552288) · [`0055228c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055227c.md#insn-0055228c) · [`005522b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055227c.md#insn-005522b0)
- 新版 [`005544b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/005544ac.md#insn-005544b8) · [`005544bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/005544ac.md#insn-005544bc) · [`005544e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/005544ac.md#insn-005544e0)

~~~diff
- 00552288 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 005544b8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00552288 bytes c83800b0
+ 005544b8 bytes c83800f0
- 0055228c ["COPY", "tmp:0:8", ["const:f10:8"]]
- 0055228c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055228c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055228c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005544bc ["COPY", "tmp:0:8", ["const:830:8"]]
+ 005544bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005544bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005544bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055228c bytes 08413c91
+ 005544bc bytes 08c12091
- 005522b0 ["INT_ADD", "register:40f0:8", ["const:5522b0:8", "const:4:8"]]
- 005522b0 ["CALL", null, ["callee:00c58950:8"]]
+ 005544e0 ["INT_ADD", "register:40f0:8", ["const:5544e0:8", "const:4:8"]]
+ 005544e0 ["CALL", null, ["callee:00c58950:8"]]
- 005522b0 bytes 5c0b1c94
+ 005544e0 bytes 1c111c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2558c22ff54c64154d62a28b0f81a00"></a>

### [`005522ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/005522ec.md) → [`0055451c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055451c.md) FUN_0055451c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0055e91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00560b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055452c",
      "incomplete_value": false,
      "site": "00554538",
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
            "const:830:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005522fc",
      "incomplete_value": false,
      "site": "00552308",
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
            "const:f10:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055453c",
      "incomplete_value": false,
      "site": "00554540",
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
                "const:c6f000:8"
              ],
              [
                "leaf",
                "const:830:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055230c",
      "incomplete_value": false,
      "site": "00552310",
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
                "const:c6b000:8"
              ],
              [
                "leaf",
                "const:f10:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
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
      "00554538",
      "DATA",
      [
        "storage",
        "00c6bf10",
        null,
        "undefined *"
      ]
    ],
    [
      "00554540",
      "DATA",
      [
        "storage",
        "00c6bf78",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00554538",
      "DATA",
      [
        "storage",
        "00c6f830",
        null,
        "undefined *"
      ]
    ],
    [
      "00554540",
      "DATA",
      [
        "storage",
        "00c6f898",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005522f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/005522ec.md#insn-005522f8) · [`005522fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/005522ec.md#insn-005522fc) · [`00552320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/005522ec.md#insn-00552320)
- 新版 [`00554528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055451c.md#insn-00554528) · [`0055452c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055451c.md#insn-0055452c) · [`00554550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055451c.md#insn-00554550)

~~~diff
- 005522f8 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 00554528 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 005522f8 bytes c83800b0
+ 00554528 bytes c83800f0
- 005522fc ["COPY", "tmp:0:8", ["const:f10:8"]]
- 005522fc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 005522fc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 005522fc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055452c ["COPY", "tmp:0:8", ["const:830:8"]]
+ 0055452c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055452c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055452c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 005522fc bytes 08413c91
+ 0055452c bytes 08c12091
- 00552320 ["INT_ADD", "register:40f0:8", ["const:552320:8", "const:4:8"]]
- 00552320 ["CALL", null, ["callee:00c58950:8"]]
+ 00554550 ["INT_ADD", "register:40f0:8", ["const:554550:8", "const:4:8"]]
+ 00554550 ["CALL", null, ["callee:00c58950:8"]]
- 00552320 bytes 400b1c94
+ 00554550 bytes 00111c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9e01ea38fcbd46cfcbe0b873c19d1b3"></a>

### [`00552364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552364.md) → [`00554594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554594.md) FUN_00554594

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005515e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005515e4.md) [`00552364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552364.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`00553814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553814.md) [`00554594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554594.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.54% / 新版 98.54%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005546fc",
      "incomplete_value": false,
      "site": "00554704",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005524cc",
      "incomplete_value": false,
      "site": "005524d4",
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
            "const:fce:8"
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
      "definition_site": "0055485c",
      "incomplete_value": false,
      "site": "00554864",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055262c",
      "incomplete_value": false,
      "site": "00552634",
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
            "const:dd7:8"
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
      "definition_site": "00554874",
      "incomplete_value": false,
      "site": "00554880",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00552644",
      "incomplete_value": false,
      "site": "00552650",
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
            "const:f73:8"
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
      "005546fc",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "00554720",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ],
    [
      "0055485c",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005546fc",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "00554720",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ],
    [
      "0055485c",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005524d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552364.md#insn-005524d4) · [`00552634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552364.md#insn-00552634) · [`00552650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552364.md#insn-00552650)
- 新版 [`00554704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554594.md#insn-00554704) · [`00554864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554594.md#insn-00554864) · [`00554880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554594.md#insn-00554880)

~~~diff
- 005524d4 ["INT_ADD", "register:40f0:8", ["const:5524d4:8", "const:4:8"]]
- 005524d4 ["CALL", null, ["callee:00444434:8"]]
+ 00554704 ["INT_ADD", "register:40f0:8", ["const:554704:8", "const:4:8"]]
+ 00554704 ["CALL", null, ["callee:00444434:8"]]
- 005524d4 bytes 4cbffb97
+ 00554704 bytes 4cbffb97
- 00552634 ["INT_ADD", "register:40f0:8", ["const:552634:8", "const:4:8"]]
- 00552634 ["CALL", null, ["callee:00444434:8"]]
+ 00554864 ["INT_ADD", "register:40f0:8", ["const:554864:8", "const:4:8"]]
+ 00554864 ["CALL", null, ["callee:00444434:8"]]
- 00552634 bytes f4befb97
+ 00554864 bytes f4befb97
- 00552650 ["INT_ADD", "register:40f0:8", ["const:552650:8", "const:4:8"]]
- 00552650 ["CALL", null, ["callee:00444d94:8"]]
+ 00554880 ["INT_ADD", "register:40f0:8", ["const:554880:8", "const:4:8"]]
+ 00554880 ["CALL", null, ["callee:00444d94:8"]]
- 00552650 bytes 45c1fb97
+ 00554880 bytes 45c1fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-18704d8aeeb9fbc33f3ff896d3a3582b"></a>

### [`00552bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552bb0.md) → [`00554de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554de0.md) FUN_00554de0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00552364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552364.md) [`00552bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552bb0.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`00554594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554594.md) [`00554de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554de0.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.53% / 新版 98.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00554f44",
      "incomplete_value": false,
      "site": "00554f4c",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00552d14",
      "incomplete_value": false,
      "site": "00552d1c",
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
            "const:fce:8"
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
      "definition_site": "00554f68",
      "incomplete_value": false,
      "site": "00554f74",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00552d38",
      "incomplete_value": false,
      "site": "00552d44",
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
            "const:f73:8"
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
      "definition_site": "005550a4",
      "incomplete_value": false,
      "site": "005550ac",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00552e74",
      "incomplete_value": false,
      "site": "00552e7c",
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
            "const:dd7:8"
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
      "00554f44",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "00554f68",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ],
    [
      "005550a4",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00554f44",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "00554f68",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ],
    [
      "005550a4",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00552d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552bb0.md#insn-00552d1c) · [`00552d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552bb0.md#insn-00552d44) · [`00552e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552bb0.md#insn-00552e7c)
- 新版 [`00554f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554de0.md#insn-00554f4c) · [`00554f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554de0.md#insn-00554f74) · [`005550ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554de0.md#insn-005550ac)

~~~diff
- 00552d1c ["INT_ADD", "register:40f0:8", ["const:552d1c:8", "const:4:8"]]
- 00552d1c ["CALL", null, ["callee:00444434:8"]]
+ 00554f4c ["INT_ADD", "register:40f0:8", ["const:554f4c:8", "const:4:8"]]
+ 00554f4c ["CALL", null, ["callee:00444434:8"]]
- 00552d1c bytes 3abdfb97
+ 00554f4c bytes 3abdfb97
- 00552d44 ["INT_ADD", "register:40f0:8", ["const:552d44:8", "const:4:8"]]
- 00552d44 ["CALL", null, ["callee:00444d94:8"]]
+ 00554f74 ["INT_ADD", "register:40f0:8", ["const:554f74:8", "const:4:8"]]
+ 00554f74 ["CALL", null, ["callee:00444d94:8"]]
- 00552d44 bytes 88bffb97
+ 00554f74 bytes 88bffb97
- 00552e7c ["INT_ADD", "register:40f0:8", ["const:552e7c:8", "const:4:8"]]
- 00552e7c ["CALL", null, ["callee:00444434:8"]]
+ 005550ac ["INT_ADD", "register:40f0:8", ["const:5550ac:8", "const:4:8"]]
+ 005550ac ["CALL", null, ["callee:00444434:8"]]
- 00552e7c bytes e2bcfb97
+ 005550ac bytes e2bcfb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62a0b216a5bf3c7adaee1ad206b9c6db"></a>

### [`005533e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/005533e8.md) → [`00555618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555618.md) FUN_00555618

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00552bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/00552bb0.md) [`005533e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/005533e8.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`00554de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/00554de0.md) [`00555618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555618.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.52% / 新版 98.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00555778",
      "incomplete_value": false,
      "site": "00555780",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00553548",
      "incomplete_value": false,
      "site": "00553550",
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
            "const:fce:8"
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
      "definition_site": "0055579c",
      "incomplete_value": false,
      "site": "005557a8",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055356c",
      "incomplete_value": false,
      "site": "00553578",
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
            "const:f73:8"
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
      "definition_site": "005558d8",
      "incomplete_value": false,
      "site": "005558e0",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005536a8",
      "incomplete_value": false,
      "site": "005536b0",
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
            "const:dd7:8"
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
      "00555778",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "0055579c",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ],
    [
      "005558d8",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00555778",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "0055579c",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ],
    [
      "005558d8",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00553550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/005533e8.md#insn-00553550) · [`00553578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/005533e8.md#insn-00553578) · [`005536b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/005533e8.md#insn-005536b0)
- 新版 [`00555780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555618.md#insn-00555780) · [`005557a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555618.md#insn-005557a8) · [`005558e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555618.md#insn-005558e0)

~~~diff
- 00553550 ["INT_ADD", "register:40f0:8", ["const:553550:8", "const:4:8"]]
- 00553550 ["CALL", null, ["callee:00444434:8"]]
+ 00555780 ["INT_ADD", "register:40f0:8", ["const:555780:8", "const:4:8"]]
+ 00555780 ["CALL", null, ["callee:00444434:8"]]
- 00553550 bytes 2dbbfb97
+ 00555780 bytes 2dbbfb97
- 00553578 ["INT_ADD", "register:40f0:8", ["const:553578:8", "const:4:8"]]
- 00553578 ["CALL", null, ["callee:00444d94:8"]]
+ 005557a8 ["INT_ADD", "register:40f0:8", ["const:5557a8:8", "const:4:8"]]
+ 005557a8 ["CALL", null, ["callee:00444d94:8"]]
- 00553578 bytes 7bbdfb97
+ 005557a8 bytes 7bbdfb97
- 005536b0 ["INT_ADD", "register:40f0:8", ["const:5536b0:8", "const:4:8"]]
- 005536b0 ["CALL", null, ["callee:00444434:8"]]
+ 005558e0 ["INT_ADD", "register:40f0:8", ["const:5558e0:8", "const:4:8"]]
+ 005558e0 ["CALL", null, ["callee:00444434:8"]]
- 005536b0 bytes d5bafb97
+ 005558e0 bytes d5bafb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e51cfe7cb45a1819ab3e335bb8db1e3f"></a>

### [`00553c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/00553c1c.md) → [`00555e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555e4c.md) FUN_00555e4c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005533e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/005533e8.md) [`00553c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/00553c1c.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`00555618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555618.md) [`00555e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555e4c.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00555fa8",
      "incomplete_value": false,
      "site": "00555fb0",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00553d78",
      "incomplete_value": false,
      "site": "00553d80",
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
            "const:fce:8"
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
      "definition_site": "00555fcc",
      "incomplete_value": false,
      "site": "00555fd8",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00553d9c",
      "incomplete_value": false,
      "site": "00553da8",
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
            "const:f73:8"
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
      "definition_site": "00556108",
      "incomplete_value": false,
      "site": "00556110",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00553ed8",
      "incomplete_value": false,
      "site": "00553ee0",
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
            "const:dd7:8"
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
      "00555fa8",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "00555fcc",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ],
    [
      "00556108",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00555fa8",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "00555fcc",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ],
    [
      "00556108",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00553d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/00553c1c.md#insn-00553d80) · [`00553da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/00553c1c.md#insn-00553da8) · [`00553ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/00553c1c.md#insn-00553ee0)
- 新版 [`00555fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555e4c.md#insn-00555fb0) · [`00555fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555e4c.md#insn-00555fd8) · [`00556110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555e4c.md#insn-00556110)

~~~diff
- 00553d80 ["INT_ADD", "register:40f0:8", ["const:553d80:8", "const:4:8"]]
- 00553d80 ["CALL", null, ["callee:00444434:8"]]
+ 00555fb0 ["INT_ADD", "register:40f0:8", ["const:555fb0:8", "const:4:8"]]
+ 00555fb0 ["CALL", null, ["callee:00444434:8"]]
- 00553d80 bytes 21b9fb97
+ 00555fb0 bytes 21b9fb97
- 00553da8 ["INT_ADD", "register:40f0:8", ["const:553da8:8", "const:4:8"]]
- 00553da8 ["CALL", null, ["callee:00444d94:8"]]
+ 00555fd8 ["INT_ADD", "register:40f0:8", ["const:555fd8:8", "const:4:8"]]
+ 00555fd8 ["CALL", null, ["callee:00444d94:8"]]
- 00553da8 bytes 6fbbfb97
+ 00555fd8 bytes 6fbbfb97
- 00553ee0 ["INT_ADD", "register:40f0:8", ["const:553ee0:8", "const:4:8"]]
- 00553ee0 ["CALL", null, ["callee:00444434:8"]]
+ 00556110 ["INT_ADD", "register:40f0:8", ["const:556110:8", "const:4:8"]]
+ 00556110 ["CALL", null, ["callee:00444434:8"]]
- 00553ee0 bytes c9b8fb97
+ 00556110 bytes c9b8fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abf72dcf6ffaed9f180f9c123a1e5b2d"></a>

### [`0055443c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/0055443c.md) → [`0055666c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/0055666c.md) FUN_0055666c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00553c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00553/00553c1c.md) [`0055443c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/0055443c.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 2件 [`00555e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00555/00555e4c.md) [`0055666c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/0055666c.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.48% / 新版 98.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005567c0",
      "incomplete_value": false,
      "site": "005567c8",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00554590",
      "incomplete_value": false,
      "site": "00554598",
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
            "const:fce:8"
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
      "definition_site": "005567e4",
      "incomplete_value": false,
      "site": "005567f0",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005545b4",
      "incomplete_value": false,
      "site": "005545c0",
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
            "const:f73:8"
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
      "definition_site": "0055691c",
      "incomplete_value": false,
      "site": "00556924",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005546ec",
      "incomplete_value": false,
      "site": "005546f4",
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
            "const:dd7:8"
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
      "005567c0",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "005567e4",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ],
    [
      "0055691c",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005567c0",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "005567e4",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ],
    [
      "0055691c",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00554598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/0055443c.md#insn-00554598) · [`005545c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/0055443c.md#insn-005545c0) · [`005546f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/0055443c.md#insn-005546f4)
- 新版 [`005567c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/0055666c.md#insn-005567c8) · [`005567f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/0055666c.md#insn-005567f0) · [`00556924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/0055666c.md#insn-00556924)

~~~diff
- 00554598 ["INT_ADD", "register:40f0:8", ["const:554598:8", "const:4:8"]]
- 00554598 ["CALL", null, ["callee:00444434:8"]]
+ 005567c8 ["INT_ADD", "register:40f0:8", ["const:5567c8:8", "const:4:8"]]
+ 005567c8 ["CALL", null, ["callee:00444434:8"]]
- 00554598 bytes 1bb7fb97
+ 005567c8 bytes 1bb7fb97
- 005545c0 ["INT_ADD", "register:40f0:8", ["const:5545c0:8", "const:4:8"]]
- 005545c0 ["CALL", null, ["callee:00444d94:8"]]
+ 005567f0 ["INT_ADD", "register:40f0:8", ["const:5567f0:8", "const:4:8"]]
+ 005567f0 ["CALL", null, ["callee:00444d94:8"]]
- 005545c0 bytes 69b9fb97
+ 005567f0 bytes 69b9fb97
- 005546f4 ["INT_ADD", "register:40f0:8", ["const:5546f4:8", "const:4:8"]]
- 005546f4 ["CALL", null, ["callee:00444434:8"]]
+ 00556924 ["INT_ADD", "register:40f0:8", ["const:556924:8", "const:4:8"]]
+ 00556924 ["CALL", null, ["callee:00444434:8"]]
- 005546f4 bytes c4b6fb97
+ 00556924 bytes c4b6fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-879a97755a6ff34487b79649dce7cdb6"></a>

### [`00554c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/00554c38.md) → [`00556e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/00556e68.md) FUN_00556e68

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`0055443c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/0055443c.md) [`00554c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/00554c38.md) [`0085c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c58c.md) · 呼出先 22件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004412e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412e0.md) [`0044205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/0044205c.md)
- 新版 呼出元 3件 [`0055666c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/0055666c.md) [`00556e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/00556e68.md) [`0085ed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085e/0085ed28.md) · 呼出先 22件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00443510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443510.md) [`0044428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/0044428c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00556fb8",
      "incomplete_value": false,
      "site": "00556fc0",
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
            "const:d23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00554d88",
      "incomplete_value": false,
      "site": "00554d90",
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
            "const:fce:8"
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
      "definition_site": "00557114",
      "incomplete_value": false,
      "site": "0055711c",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00554ee4",
      "incomplete_value": false,
      "site": "00554eec",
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
            "const:dd7:8"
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
      "definition_site": "0055712c",
      "incomplete_value": false,
      "site": "00557138",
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
            "const:c3f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00554efc",
      "incomplete_value": false,
      "site": "00554f08",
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
            "const:f73:8"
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
      "00556fb8",
      "PARAM",
      [
        "storage",
        "002b7fce",
        null,
        null
      ]
    ],
    [
      "00556fdc",
      "PARAM",
      [
        "storage",
        "002c0f73",
        null,
        "string"
      ]
    ],
    [
      "00557114",
      "PARAM",
      [
        "storage",
        "002b5dd7",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00556fb8",
      "PARAM",
      [
        "storage",
        "002b8d23",
        null,
        null
      ]
    ],
    [
      "00556fdc",
      "PARAM",
      [
        "storage",
        "002c1c3f",
        null,
        "string"
      ]
    ],
    [
      "00557114",
      "PARAM",
      [
        "storage",
        "002b6bb7",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00554d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/00554c38.md#insn-00554d90) · [`00554eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/00554c38.md#insn-00554eec) · [`00554f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00554/00554c38.md#insn-00554f08)
- 新版 [`00556fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/00556e68.md#insn-00556fc0) · [`0055711c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/00556e68.md#insn-0055711c) · [`00557138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00556/00556e68.md#insn-00557138)

~~~diff
- 00554d90 ["INT_ADD", "register:40f0:8", ["const:554d90:8", "const:4:8"]]
- 00554d90 ["CALL", null, ["callee:00444434:8"]]
+ 00556fc0 ["INT_ADD", "register:40f0:8", ["const:556fc0:8", "const:4:8"]]
+ 00556fc0 ["CALL", null, ["callee:00444434:8"]]
- 00554d90 bytes 1db5fb97
+ 00556fc0 bytes 1db5fb97
- 00554eec ["INT_ADD", "register:40f0:8", ["const:554eec:8", "const:4:8"]]
- 00554eec ["CALL", null, ["callee:00444434:8"]]
+ 0055711c ["INT_ADD", "register:40f0:8", ["const:55711c:8", "const:4:8"]]
+ 0055711c ["CALL", null, ["callee:00444434:8"]]
- 00554eec bytes c6b4fb97
+ 0055711c bytes c6b4fb97
- 00554f08 ["INT_ADD", "register:40f0:8", ["const:554f08:8", "const:4:8"]]
- 00554f08 ["CALL", null, ["callee:00444d94:8"]]
+ 00557138 ["INT_ADD", "register:40f0:8", ["const:557138:8", "const:4:8"]]
+ 00557138 ["CALL", null, ["callee:00444d94:8"]]
- 00554f08 bytes 17b7fb97
+ 00557138 bytes 17b7fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc2fd521bcfc941becb155828d5d96b3"></a>

### [`00555420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555420.md) → [`00557650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557650.md) FUN_00557650

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`0055221c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055221c.md) · 呼出先 6件 [`005512a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005512a4.md) [`00555584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555584.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0055444c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055444c.md) · 呼出先 6件 [`005534d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/005534d4.md) [`005577b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/005577b4.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00557688",
      "incomplete_value": false,
      "site": "005576a4",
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
            "const:928:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00555458",
      "incomplete_value": false,
      "site": "00555474",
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
            "const:8:8"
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
      "005576a4",
      "DATA",
      [
        "storage",
        "00c6c008",
        null,
        "pointer"
      ]
    ],
    [
      "00557738",
      "READ",
      [
        "storage",
        "00c6c018",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005576a4",
      "DATA",
      [
        "storage",
        "00c6f928",
        null,
        "pointer"
      ]
    ],
    [
      "00557738",
      "READ",
      [
        "storage",
        "00c6f938",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00555448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555420.md#insn-00555448) · [`00555454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555420.md#insn-00555454) · [`00555458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555420.md#insn-00555458)
- 新版 [`00557678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557650.md#insn-00557678) · [`00557684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557650.md#insn-00557684) · [`00557688`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557650.md#insn-00557688)

~~~diff
- 00555448 ["INT_ADD", "register:40f0:8", ["const:555448:8", "const:4:8"]]
- 00555448 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00557678 ["INT_ADD", "register:40f0:8", ["const:557678:8", "const:4:8"]]
+ 00557678 ["CALL", null, ["callee:00c5cae0:8"]]
- 00555448 bytes 5e0f1c94
+ 00557678 bytes 1a151c94
- 00555454 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00557684 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00555454 bytes a83800f0
+ 00557684 bytes c8380090
- 00555458 ["COPY", "tmp:0:8", ["const:8:8"]]
- 00555458 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00555458 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00555458 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00557688 ["COPY", "tmp:0:8", ["const:928:8"]]
+ 00557688 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00557688 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00557688 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00555458 bytes 08210091
+ 00557688 bytes 08a12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4ed33dcefa0cbb8433e2e12700590b2"></a>

### [`00555544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555544.md) → [`00557774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557774.md) FUN_00557774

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
      "definition_site": "00557778",
      "incomplete_value": false,
      "site": "0055777c",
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
            "const:928:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00555548",
      "incomplete_value": false,
      "site": "0055554c",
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
      "0055777c",
      "DATA",
      [
        "storage",
        "00c6c008",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0055777c",
      "DATA",
      [
        "storage",
        "00c6f928",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00555544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555544.md#insn-00555544) · [`00555548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555544.md#insn-00555548)
- 新版 [`00557774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557774.md#insn-00557774) · [`00557778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557774.md#insn-00557778)

~~~diff
- 00555544 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00557774 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00555544 bytes a83800f0
+ 00557774 bytes c8380090
- 00555548 ["COPY", "tmp:0:8", ["const:8:8"]]
- 00555548 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00555548 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00555548 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00557778 ["COPY", "tmp:0:8", ["const:928:8"]]
+ 00557778 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00557778 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00557778 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00555548 bytes 08210091
+ 00557778 bytes 08a12491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bf91f03fd82b6bac720211c141c7f34"></a>

### [`00555554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555554.md) → [`00557784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557784.md) FUN_00557784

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
      "definition_site": "00557794",
      "incomplete_value": false,
      "site": "0055779c",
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
            "const:928:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00555564",
      "incomplete_value": false,
      "site": "0055556c",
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
      "0055779c",
      "DATA",
      [
        "storage",
        "00c6c008",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0055779c",
      "DATA",
      [
        "storage",
        "00c6f928",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00555560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555554.md#insn-00555560) · [`00555564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555554.md#insn-00555564) · [`00555570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555554.md#insn-00555570)
- 新版 [`00557790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557784.md#insn-00557790) · [`00557794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557784.md#insn-00557794) · [`005577a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557784.md#insn-005577a0)

~~~diff
- 00555560 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00557790 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 00555560 bytes a83800f0
+ 00557790 bytes c8380090
- 00555564 ["COPY", "tmp:0:8", ["const:8:8"]]
- 00555564 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00555564 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00555564 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00557794 ["COPY", "tmp:0:8", ["const:928:8"]]
+ 00557794 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00557794 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00557794 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00555564 bytes 08210091
+ 00557794 bytes 08a12491
- 00555570 ["INT_ADD", "register:40f0:8", ["const:555570:8", "const:4:8"]]
- 00555570 ["CALL", null, ["callee:00c5caf0:8"]]
+ 005577a0 ["INT_ADD", "register:40f0:8", ["const:5577a0:8", "const:4:8"]]
+ 005577a0 ["CALL", null, ["callee:00c5caf0:8"]]
- 00555570 bytes 180f1c94
+ 005577a0 bytes d4141c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d3da8a13cee547d6050bfe0dc1917ce"></a>

### [`005555e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555e4.md) → [`00557814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557814.md) FUN_00557814

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00591128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00591/00591128.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00593358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00593/00593358.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00557820",
      "incomplete_value": false,
      "site": "00557820",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:c88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005555f0",
      "incomplete_value": false,
      "site": "005555f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:f48:8"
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
      "00557818",
      "READ",
      [
        "storage",
        "00ca6f48",
        null,
        "undefined4"
      ]
    ],
    [
      "00557820",
      "WRITE",
      [
        "storage",
        "00ca6f48",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "00557818",
      "READ",
      [
        "storage",
        "00caac88",
        null,
        "undefined4"
      ]
    ],
    [
      "00557820",
      "WRITE",
      [
        "storage",
        "00caac88",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005555f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555e4.md#insn-005555f0) · [`005555e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555e4.md#insn-005555e4) · [`005555e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005555e4.md#insn-005555e8)
- 新版 [`00557820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557814.md#insn-00557820) · [`00557814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557814.md#insn-00557814) · [`00557818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557814.md#insn-00557818)

~~~diff
- 005555f0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f48:8"]]
- 005555f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
+ 00557820 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c88:8"]]
+ 00557820 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4048:4"]]
- 005555f0 bytes 09490fb9
+ 00557820 bytes 09890cb9
- 005555e4 ["COPY", "register:4040:8", ["const:ca6000:8"]]
+ 00557814 ["COPY", "register:4040:8", ["const:caa000:8"]]
- 005555e4 bytes 883a00b0
+ 00557814 bytes 883a00f0
- 005555e8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f48:8"]]
- 005555e8 ["LOAD", "tmp:1:4", ["const:1b1:8", "tmp:0:8"]]
- 005555e8 ["INT_ZEXT", "register:4048:8", ["tmp:1:4"]]
+ 00557818 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c88:8"]]
+ 00557818 ["LOAD", "tmp:1:4", ["const:1b1:8", "tmp:0:8"]]
+ 00557818 ["INT_ZEXT", "register:4048:8", ["tmp:1:4"]]
- 005555e8 bytes 09494fb9
+ 00557818 bytes 09894cb9
~~~


<a id="compare-3bb2976888ef9f8e3f9ab12b587306e6"></a>

### [`005557e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md) → [`00557a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557a18.md) FUN_00557a18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00555634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555634.md) · 呼出先 13件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00468858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468858.md) [`0046c7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7bc.md) [`0055617c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md) [`0055aa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md)
- 新版 呼出元 1件 [`00557864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557864.md) · 呼出先 13件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046aa88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046aa88.md) [`0046e9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e9ec.md) [`005583ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md) [`0055cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 95.19% / 新版 95.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 6件

アドレスに依存する影響 `branch_value` 5件, `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00557ae8",
      "incomplete_value": true,
      "site": "00557ae8",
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
            "const:cd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005558b8",
      "incomplete_value": true,
      "site": "005558b8",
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
            "const:f98:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00557bbc",
      "incomplete_value": true,
      "site": "00557bbc",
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
            "const:cd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055598c",
      "incomplete_value": true,
      "site": "0055598c",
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
            "const:f98:8"
          ]
        ]
      ]
    },
    "ordinal": 47,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00557c94",
      "incomplete_value": true,
      "site": "00557c94",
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
            "const:cd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00555a64",
      "incomplete_value": true,
      "site": "00555a64",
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
            "const:f98:8"
          ]
        ]
      ]
    },
    "ordinal": 63,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00557a70",
      "READ",
      [
        "storage",
        "00ca6fa8",
        null,
        "undefined1"
      ]
    ],
    [
      "00557a78",
      "READ",
      [
        "storage",
        "00ca6f90",
        null,
        "undefined8"
      ]
    ],
    [
      "00557a7c",
      "WRITE",
      [
        "storage",
        "00ca6f98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00557a70",
      "READ",
      [
        "storage",
        "00caace8",
        null,
        "undefined1"
      ]
    ],
    [
      "00557a78",
      "READ",
      [
        "storage",
        "00caacd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00557a7c",
      "WRITE",
      [
        "storage",
        "00caacd8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005558b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md#insn-005558b8) · [`0055598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md#insn-0055598c) · [`00555a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md#insn-00555a64)
- 新版 [`00557ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557a18.md#insn-00557ae8) · [`00557bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557a18.md#insn-00557bbc) · [`00557c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557a18.md#insn-00557c94)

~~~diff
- 005558b8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f98:8"]]
- 005558b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
+ 00557ae8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cd8:8"]]
+ 00557ae8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 005558b8 bytes 3bcd07f9
+ 00557ae8 bytes 3b6d06f9
- 0055598c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f98:8"]]
- 0055598c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d0:8"]]
+ 00557bbc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cd8:8"]]
+ 00557bbc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d0:8"]]
- 0055598c bytes 3acd07f9
+ 00557bbc bytes 3a6d06f9
- 00555a64 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f98:8"]]
- 00555a64 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
+ 00557c94 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:cd8:8"]]
+ 00557c94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40e0:8"]]
- 00555a64 bytes 3ccd07f9
+ 00557c94 bytes 3c6d06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d6ab635177107c02e0adb83d6a716be"></a>

### [`0055617c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md) → [`005583ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md) FUN_005583ac

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005557e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/005557e8.md) [`00556004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md) · 呼出先 10件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046c7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7bc.md) [`00559be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559be4.md) [`0055b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5b8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`00557a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557a18.md) [`00558234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md) · 呼出先 10件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046e9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e9ec.md) [`0055be14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055be14.md) [`0055d7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7e8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.17% / 新版 99.17%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0055956c",
      "incomplete_value": true,
      "site": "00559570",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055733c",
      "incomplete_value": true,
      "site": "00557340",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1e0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 211,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005583ec",
      "READ",
      [
        "storage",
        "00c9c580",
        null,
        "pointer"
      ]
    ],
    [
      "005583f8",
      "READ",
      [
        "storage",
        "00ca7794",
        null,
        "undefined4"
      ]
    ],
    [
      "005584dc",
      "READ",
      [
        "storage",
        "00ca7790",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "005583ec",
      "READ",
      [
        "storage",
        "00ca02a0",
        null,
        "pointer"
      ]
    ],
    [
      "005583f8",
      "READ",
      [
        "storage",
        "00cab4d4",
        null,
        "undefined4"
      ]
    ],
    [
      "005584dc",
      "READ",
      [
        "storage",
        "00cab4d0",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005561b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md#insn-005561b0) · [`005561bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md#insn-005561bc) · [`005562a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md#insn-005562a4)
- 新版 [`005583e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md#insn-005583e0) · [`005583ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md#insn-005583ec) · [`005584d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md#insn-005584d4)

~~~diff
- 005561b0 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 005583e0 ["COPY", "register:4050:8", ["const:ca0000:8"]]
- 005561b0 bytes 2a3a00d0
+ 005583e0 bytes 4a3a0090
- 005561bc ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:580:8"]]
- 005561bc ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
+ 005583ec ["INT_ADD", "tmp:0:8", ["register:4050:8", "const:2a0:8"]]
+ 005583ec ["LOAD", "register:4050:8", ["const:1b1:8", "tmp:0:8"]]
- 005561bc bytes 4ac142f9
+ 005583ec bytes 4a5141f9
- 005562a4 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 005584d4 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 005562a4 bytes 883a00b0
+ 005584d4 bytes 883a00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a5f184bd0f88bcb0d2727acea948950"></a>

### [`00559cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md) → [`0055bf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055bf04.md) FUN_0055bf04

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0055a8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a8ac.md) · 呼出先 14件 [`00468858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468858.md) [`0046c7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7d0.md) [`00556004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md) [`00559f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559f80.md) [`0055a2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a2b0.md)
- 新版 呼出元 1件 [`0055cadc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cadc.md) · 呼出先 14件 [`0046aa88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046aa88.md) [`0046ea00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046ea00.md) [`00558234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md) [`0055c1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c1b0.md) [`0055c4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c4e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.58% / 新版 94.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0055c028",
      "incomplete_value": false,
      "site": "0055c02c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00559df8",
      "incomplete_value": false,
      "site": "00559dfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:f50:8"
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
      "definition_site": "0055c08c",
      "incomplete_value": false,
      "site": "0055c090",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00559e5c",
      "incomplete_value": false,
      "site": "00559e60",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:f50:8"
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
      "definition_site": "0055c0d4",
      "incomplete_value": false,
      "site": "0055c0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:ca8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00559ea4",
      "incomplete_value": false,
      "site": "00559eb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:f68:8"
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
      "0055bf3c",
      "READ",
      [
        "storage",
        "00ca6f68",
        null,
        "undefined1"
      ]
    ],
    [
      "0055bf44",
      "READ",
      [
        "storage",
        "00ca6f50",
        null,
        "undefined8"
      ]
    ],
    [
      "0055bf48",
      "WRITE",
      [
        "storage",
        "00ca6f58",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0055bf3c",
      "READ",
      [
        "storage",
        "00caaca8",
        null,
        "undefined1"
      ]
    ],
    [
      "0055bf44",
      "READ",
      [
        "storage",
        "00caac90",
        null,
        "undefined8"
      ]
    ],
    [
      "0055bf48",
      "WRITE",
      [
        "storage",
        "00caac98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00559dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md#insn-00559dfc) · [`00559e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md#insn-00559e60) · [`00559eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559cd4.md#insn-00559eb4)
- 新版 [`0055c02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055bf04.md#insn-0055c02c) · [`0055c090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055bf04.md#insn-0055c090) · [`0055c0e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055bf04.md#insn-0055c0e4)

~~~diff
- 00559dfc ["INT_ADD", "register:40f0:8", ["const:559dfc:8", "const:4:8"]]
- 00559dfc ["CALL", null, ["callee:0055c1b0:8"]]
+ 0055c02c ["INT_ADD", "register:40f0:8", ["const:55c02c:8", "const:4:8"]]
+ 0055c02c ["CALL", null, ["callee:0055c1b0:8"]]
- 00559dfc bytes 61000094
+ 0055c02c bytes 61000094
- 00559e60 ["INT_ADD", "register:40f0:8", ["const:559e60:8", "const:4:8"]]
- 00559e60 ["CALL", null, ["callee:0055c4e0:8"]]
+ 0055c090 ["INT_ADD", "register:40f0:8", ["const:55c090:8", "const:4:8"]]
+ 0055c090 ["CALL", null, ["callee:0055c4e0:8"]]
- 00559e60 bytes 14010094
+ 0055c090 bytes 14010094
- 00559eb4 ["INT_ADD", "register:40f0:8", ["const:559eb4:8", "const:4:8"]]
- 00559eb4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 0055c0e4 ["INT_ADD", "register:40f0:8", ["const:55c0e4:8", "const:4:8"]]
+ 0055c0e4 ["CALL", null, ["callee:00c5caa0:8"]]
- 00559eb4 bytes b3fc1b94
+ 0055c0e4 bytes 6f021c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d950910df52cba793511cf2af1f5e6d"></a>

### [`0055a7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a7a8.md) → [`0055c9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c9d8.md) FUN_0055c9d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0046836c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046836c.md) · 呼出先 8件 [`00468858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468858.md) [`00556004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md) [`00559f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559f80.md) [`0055a2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a2b0.md) [`00590318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00590/00590318.md)
- 新版 呼出元 1件 [`0046a59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a59c.md) · 呼出先 8件 [`0046aa88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046aa88.md) [`00558234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md) [`0055c1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c1b0.md) [`0055c4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c4e0.md) [`00592548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00592/00592548.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0055ca78",
      "incomplete_value": false,
      "site": "0055ca84",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055a848",
      "incomplete_value": false,
      "site": "0055a854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:f88:8"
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
      "definition_site": "0055caa0",
      "incomplete_value": false,
      "site": "0055cab8",
      "value": [
        "leaf",
        "const:46aa88:8"
      ]
    },
    "old": {
      "definition_site": "0055a870",
      "incomplete_value": false,
      "site": "0055a888",
      "value": [
        "leaf",
        "const:468858:8"
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0055caa8",
      "incomplete_value": false,
      "site": "0055cab8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c67000:8"
          ],
          [
            "leaf",
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055a878",
      "incomplete_value": false,
      "site": "0055a888",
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
            "const:2c0:8"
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
      "0055c9f0",
      "READ",
      [
        "storage",
        "00ca6f88",
        null,
        "undefined1"
      ]
    ],
    [
      "0055ca00",
      "READ",
      [
        "storage",
        "00ca6f70",
        null,
        "undefined8"
      ]
    ],
    [
      "0055ca10",
      "PARAM",
      [
        "storage",
        "00ca6f70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "0055c9f0",
      "READ",
      [
        "storage",
        "00caacc8",
        null,
        "undefined1"
      ]
    ],
    [
      "0055ca00",
      "READ",
      [
        "storage",
        "00caacb0",
        null,
        "undefined8"
      ]
    ],
    [
      "0055ca10",
      "PARAM",
      [
        "storage",
        "00caacb0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055a854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a7a8.md#insn-0055a854) · [`0055a888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a7a8.md#insn-0055a888) · [`0055a894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a7a8.md#insn-0055a894)
- 新版 [`0055ca84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c9d8.md#insn-0055ca84) · [`0055cab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c9d8.md#insn-0055cab8) · [`0055cac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c9d8.md#insn-0055cac4)

~~~diff
- 0055a854 ["INT_ADD", "register:40f0:8", ["const:55a854:8", "const:4:8"]]
- 0055a854 ["CALL", null, ["callee:00c5caa0:8"]]
+ 0055ca84 ["INT_ADD", "register:40f0:8", ["const:55ca84:8", "const:4:8"]]
+ 0055ca84 ["CALL", null, ["callee:00c5caa0:8"]]
- 0055a854 bytes 4bfa1b94
+ 0055ca84 bytes 07001c94
- 0055a888 ["INT_ADD", "register:40f0:8", ["const:55a888:8", "const:4:8"]]
- 0055a888 ["CALL", null, ["callee:00c5ca80:8"]]
+ 0055cab8 ["INT_ADD", "register:40f0:8", ["const:55cab8:8", "const:4:8"]]
+ 0055cab8 ["CALL", null, ["callee:00c5ca80:8"]]
- 0055a888 bytes 36fa1b94
+ 0055cab8 bytes f2ff1b94
- 0055a894 ["INT_ADD", "register:40f0:8", ["const:55a894:8", "const:4:8"]]
- 0055a894 ["CALL", null, ["callee:00c5cac0:8"]]
+ 0055cac4 ["INT_ADD", "register:40f0:8", ["const:55cac4:8", "const:4:8"]]
+ 0055cac4 ["CALL", null, ["callee:00c5cac0:8"]]
- 0055a894 bytes 43fa1b94
+ 0055cac4 bytes ffff1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-889bacc8a7c7ce0ad524eda1dfd80fdf"></a>

### [`0055a918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a918.md) → [`0055cb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb48.md) FUN_0055cb48

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`00469078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469078.md) [`00469190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469190.md) [`0046ad6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046ad6c.md) [`0046aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046aeb8.md) · 呼出先 0件 
- 新版 呼出元 4件 [`0046b2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b2a8.md) [`0046b3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b3c0.md) [`0046cf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046cf9c.md) [`0046d0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046d/0046d0e8.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "0055cb50",
      "incomplete_value": true,
      "site": "0055cb54",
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
      "definition_site": "0055a920",
      "incomplete_value": true,
      "site": "0055a924",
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
      "0055cb50",
      "READ",
      [
        "storage",
        "00ca7750",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0055cb50",
      "READ",
      [
        "storage",
        "00cab490",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055a918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a918.md#insn-0055a918) · [`0055a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a918.md#insn-0055a91c)
- 新版 [`0055cb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb48.md#insn-0055cb48) · [`0055cb4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb48.md#insn-0055cb4c)

~~~diff
- 0055a918 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 0055cb48 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 0055a918 bytes 683a00b0
+ 0055cb48 bytes 683a00f0
- 0055a91c ["COPY", "tmp:0:8", ["const:750:8"]]
- 0055a91c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055a91c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055a91c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055cb4c ["COPY", "tmp:0:8", ["const:490:8"]]
+ 0055cb4c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055cb4c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055cb4c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055a91c bytes 08411d91
+ 0055cb4c bytes 08411291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6af364ab558c863b67631721a0be75d"></a>

### [`0055a96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a96c.md) → [`0055cb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb9c.md) FUN_0055cb9c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`0046812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046812c.md) [`00469078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469078.md) [`00469190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469190.md) [`0046ad6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046ad6c.md) [`0046aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046aeb8.md) · 呼出先 0件 
- 新版 呼出元 5件 [`0046a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a35c.md) [`0046b2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b2a8.md) [`0046b3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046b/0046b3c0.md) [`0046cf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046cf9c.md) [`0046d0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046d/0046d0e8.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 70.00% / 新版 70.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0055cbbc",
      "incomplete_value": true,
      "site": "0055cbbc",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:2b8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055a98c",
      "incomplete_value": true,
      "site": "0055a98c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:598:8"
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
      "0055cba8",
      "READ",
      [
        "storage",
        "00c9c570",
        null,
        "pointer"
      ]
    ],
    [
      "0055cbac",
      "READ",
      [
        "storage",
        "00ca7850",
        null,
        "undefined8"
      ]
    ],
    [
      "0055cbb4",
      "READ",
      [
        "storage",
        "00c9c598",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0055cba8",
      "READ",
      [
        "storage",
        "00ca0290",
        null,
        "pointer"
      ]
    ],
    [
      "0055cbac",
      "READ",
      [
        "storage",
        "00cab590",
        null,
        "undefined8"
      ]
    ],
    [
      "0055cbb4",
      "READ",
      [
        "storage",
        "00ca02b8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055a96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a96c.md#insn-0055a96c) · [`0055a974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a96c.md#insn-0055a974) · [`0055a978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a96c.md#insn-0055a978)
- 新版 [`0055cb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb9c.md#insn-0055cb9c) · [`0055cba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb9c.md#insn-0055cba4) · [`0055cba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cb9c.md#insn-0055cba8)

~~~diff
- 0055a96c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0055cb9c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0055a96c bytes 083a00d0
+ 0055cb9c bytes 283a0090
- 0055a974 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0055cba4 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 0055a974 bytes 093a00d0
+ 0055cba4 bytes 293a0090
- 0055a978 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:570:8"]]
- 0055a978 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0055cba8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:290:8"]]
+ 0055cba8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0055a978 bytes 08b942f9
+ 0055cba8 bytes 084941f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73c030d64679d6a06245632323bba0ae"></a>

### [`0055a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a994.md) → [`0055cbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cbc4.md) FUN_0055cbc4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00467cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467cdc.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`0046828c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046828c.md) · 呼出先 0件 
- 新版 呼出元 3件 [`00469f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469f0c.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a4bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a4bc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0055cbd4",
      "incomplete_value": true,
      "site": "0055cbd4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2c0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055a9a4",
      "incomplete_value": true,
      "site": "0055a9a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5a0:8"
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
    "kind": "store_destination",
    "new": {
      "definition_site": "0055cbd4",
      "incomplete_value": true,
      "site": "0055cbd4",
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
            "const:4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055a9a4",
      "incomplete_value": true,
      "site": "0055a9a4",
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
            "const:4:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "0055cbe4",
      "incomplete_value": true,
      "site": "0055cbe4",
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
            "const:8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055a9b4",
      "incomplete_value": true,
      "site": "0055a9b4",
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
            "const:8:8"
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
      "0055cbd0",
      "READ",
      [
        "storage",
        "00c9c5a0",
        null,
        "pointer"
      ]
    ],
    [
      "0055cbd4",
      "WRITE",
      [
        "storage",
        "00ca5150",
        null,
        "undefined4"
      ]
    ],
    [
      "0055cbd4",
      "WRITE",
      [
        "storage",
        "00ca5154",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0055cbd0",
      "READ",
      [
        "storage",
        "00ca02c0",
        null,
        "pointer"
      ]
    ],
    [
      "0055cbd4",
      "WRITE",
      [
        "storage",
        "00ca8e70",
        null,
        "undefined4"
      ]
    ],
    [
      "0055cbd4",
      "WRITE",
      [
        "storage",
        "00ca8e74",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055a994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a994.md#insn-0055a994) · [`0055a99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a994.md#insn-0055a99c) · [`0055a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a994.md#insn-0055a9a0)
- 新版 [`0055cbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cbc4.md#insn-0055cbc4) · [`0055cbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cbc4.md#insn-0055cbcc) · [`0055cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cbc4.md#insn-0055cbd0)

~~~diff
- 0055a994 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0055cbc4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0055a994 bytes 083a00d0
+ 0055cbc4 bytes 283a0090
- 0055a99c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0055cbcc ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 0055a99c bytes 093a00d0
+ 0055cbcc bytes 293a0090
- 0055a9a0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5a0:8"]]
- 0055a9a0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0055cbd0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2c0:8"]]
+ 0055cbd0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0055a9a0 bytes 08d142f9
+ 0055cbd0 bytes 086141f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b877e95059576f75a2ec3512f048dbad"></a>

### [`0055aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa24.md) → [`0055cc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc54.md) FUN_0055cc54

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) [`008abf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ab/008abf94.md) [`008ad064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008ad064.md) [`008da1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md) [`00b2e15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e15c.md) · 呼出先 0件 
- 新版 呼出元 5件 [`0061a64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061a/0061a64c.md) [`008ae774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ae/008ae774.md) [`008af844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af844.md) [`008dc9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc9b8.md) [`00b31a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31a98.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "0055cc5c",
      "incomplete_value": true,
      "site": "0055cc60",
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
      "definition_site": "0055aa2c",
      "incomplete_value": true,
      "site": "0055aa30",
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
      "0055cc5c",
      "READ",
      [
        "storage",
        "00ca77a0",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0055cc5c",
      "READ",
      [
        "storage",
        "00cab4e0",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055aa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa24.md#insn-0055aa24) · [`0055aa28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa24.md#insn-0055aa28)
- 新版 [`0055cc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc54.md#insn-0055cc54) · [`0055cc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc54.md#insn-0055cc58)

~~~diff
- 0055aa24 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 0055cc54 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 0055aa24 bytes 683a00b0
+ 0055cc54 bytes 683a00f0
- 0055aa28 ["COPY", "tmp:0:8", ["const:7a0:8"]]
- 0055aa28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055aa28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055aa28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055cc58 ["COPY", "tmp:0:8", ["const:4e0:8"]]
+ 0055cc58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055cc58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055cc58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055aa28 bytes 08811e91
+ 0055cc58 bytes 08811391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e35a23920176e0a5184f402bbda7345a"></a>

### [`0055aa34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa34.md) → [`0055cc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc64.md) FUN_0055cc64

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) [`008abf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ab/008abf94.md) [`008ad064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ad/008ad064.md) [`008da1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008da/008da1d4.md) [`00b2e15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e15c.md) · 呼出先 0件 
- 新版 呼出元 5件 [`0061a64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061a/0061a64c.md) [`008ae774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008ae/008ae774.md) [`008af844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af844.md) [`008dc9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008dc/008dc9b8.md) [`00b31a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31a98.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 50.00% / 新版 50.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "0055cc6c",
      "incomplete_value": true,
      "site": "0055cc70",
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
      "definition_site": "0055aa3c",
      "incomplete_value": true,
      "site": "0055aa40",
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
      "0055cc6c",
      "READ",
      [
        "storage",
        "00ca779c",
        null,
        "undefined4"
      ]
    ]
  ],
  "added": [
    [
      "0055cc6c",
      "READ",
      [
        "storage",
        "00cab4dc",
        null,
        "undefined4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055aa34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa34.md#insn-0055aa34) · [`0055aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa34.md#insn-0055aa38)
- 新版 [`0055cc64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc64.md#insn-0055cc64) · [`0055cc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc64.md#insn-0055cc68)

~~~diff
- 0055aa34 ["COPY", "register:4040:8", ["const:ca7000:8"]]
+ 0055cc64 ["COPY", "register:4040:8", ["const:cab000:8"]]
- 0055aa34 bytes 683a00b0
+ 0055cc64 bytes 683a00f0
- 0055aa38 ["COPY", "tmp:0:8", ["const:79c:8"]]
- 0055aa38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055aa38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055aa38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055cc68 ["COPY", "tmp:0:8", ["const:4dc:8"]]
+ 0055cc68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055cc68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055cc68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055aa38 bytes 08711e91
+ 0055cc68 bytes 08711391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cafcf8674a3f586d91e42bd15c64a6c"></a>

### [`0055b4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4a8.md) → [`0055d6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6d8.md) FUN_0055d6d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0055aa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0055cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0055d6e4",
      "incomplete_value": false,
      "site": "0055d6e8",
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
      "definition_site": "0055b4b4",
      "incomplete_value": false,
      "site": "0055b4b8",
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
      "0055d6e4",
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
      "0055d6e4",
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

- 旧版 [`0055b4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4a8.md#insn-0055b4b8) · [`0055b4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4a8.md#insn-0055b4b0) · [`0055b4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4a8.md#insn-0055b4b4)
- 新版 [`0055d6e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6d8.md#insn-0055d6e8) · [`0055d6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6d8.md#insn-0055d6e0) · [`0055d6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6d8.md#insn-0055d6e4)

~~~diff
- 0055b4b8 ["INT_ADD", "register:40f0:8", ["const:55b4b8:8", "const:4:8"]]
- 0055b4b8 ["CALL", null, ["callee:0043dd18:8"]]
+ 0055d6e8 ["INT_ADD", "register:40f0:8", ["const:55d6e8:8", "const:4:8"]]
+ 0055d6e8 ["CALL", null, ["callee:0043dd18:8"]]
- 0055b4b8 bytes 8c81fb97
+ 0055d6e8 bytes 8c81fb97
- 0055b4b0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0055d6e0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0055b4b0 bytes e0eaff90
+ 0055d6e0 bytes c0eafff0
- 0055b4b4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0055b4b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0055b4b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0055b4b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0055d6e4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0055d6e4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0055d6e4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0055d6e4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0055b4b4 bytes 001c3f91
+ 0055d6e4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a726aabd21611f7fc2035af6ac9da83a"></a>

### [`0055b4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4bc.md) → [`0055d6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6ec.md) FUN_0055d6ec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0055aa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055aa64.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 1件 [`0055cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055cc94.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0055d6f8",
      "incomplete_value": false,
      "site": "0055d6fc",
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
      "definition_site": "0055b4c8",
      "incomplete_value": false,
      "site": "0055b4cc",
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
      "0055d6f8",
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
      "0055d6f8",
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

- 旧版 [`0055b4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4bc.md#insn-0055b4cc) · [`0055b4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4bc.md#insn-0055b4c4) · [`0055b4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b4bc.md#insn-0055b4c8)
- 新版 [`0055d6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6ec.md#insn-0055d6fc) · [`0055d6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6ec.md#insn-0055d6f4) · [`0055d6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d6ec.md#insn-0055d6f8)

~~~diff
- 0055b4cc ["INT_ADD", "register:40f0:8", ["const:55b4cc:8", "const:4:8"]]
- 0055b4cc ["CALL", null, ["callee:0043dd18:8"]]
+ 0055d6fc ["INT_ADD", "register:40f0:8", ["const:55d6fc:8", "const:4:8"]]
+ 0055d6fc ["CALL", null, ["callee:0043dd18:8"]]
- 0055b4cc bytes 8781fb97
+ 0055d6fc bytes 8781fb97
- 0055b4c4 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0055d6f4 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0055b4c4 bytes e0eaff90
+ 0055d6f4 bytes c0eafff0
- 0055b4c8 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0055b4c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0055b4c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0055b4c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0055d6f8 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0055d6f8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0055d6f8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0055d6f8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0055b4c8 bytes 001c3f91
+ 0055d6f8 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df167c6495c87046d226ad06e3fe11fe"></a>

### [`0055b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5b8.md) → [`0055d7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7e8.md) FUN_0055d7e8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00555634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555634.md) [`00556004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/00556004.md) [`0055617c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00556/0055617c.md) [`00559be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00559/00559be4.md) [`0055a2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055a/0055a2b0.md) · 呼出先 1件 [`0043bae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bae8.md)
- 新版 呼出元 5件 [`00557864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00557/00557864.md) [`00558234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/00558234.md) [`005583ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00558/005583ac.md) [`0055be14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055b/0055be14.md) [`0055c4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055c/0055c4e0.md) · 呼出先 1件 [`0043dd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd18.md)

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
      "definition_site": "0055d7f4",
      "incomplete_value": false,
      "site": "0055d7f8",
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
      "definition_site": "0055b5c4",
      "incomplete_value": false,
      "site": "0055b5c8",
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
      "0055d7f4",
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
      "0055d7f4",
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

- 旧版 [`0055b5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5b8.md#insn-0055b5c8) · [`0055b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5b8.md#insn-0055b5c0) · [`0055b5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5b8.md#insn-0055b5c4)
- 新版 [`0055d7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7e8.md#insn-0055d7f8) · [`0055d7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7e8.md#insn-0055d7f0) · [`0055d7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7e8.md#insn-0055d7f4)

~~~diff
- 0055b5c8 ["INT_ADD", "register:40f0:8", ["const:55b5c8:8", "const:4:8"]]
- 0055b5c8 ["CALL", null, ["callee:0043dd18:8"]]
+ 0055d7f8 ["INT_ADD", "register:40f0:8", ["const:55d7f8:8", "const:4:8"]]
+ 0055d7f8 ["CALL", null, ["callee:0043dd18:8"]]
- 0055b5c8 bytes 4881fb97
+ 0055d7f8 bytes 4881fb97
- 0055b5c0 ["COPY", "register:4000:8", ["const:2b7000:8"]]
+ 0055d7f0 ["COPY", "register:4000:8", ["const:2b8000:8"]]
- 0055b5c0 bytes e0eaff90
+ 0055d7f0 bytes c0eafff0
- 0055b5c4 ["COPY", "tmp:0:8", ["const:fc7:8"]]
- 0055b5c4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 0055b5c4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 0055b5c4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 0055d7f4 ["COPY", "tmp:0:8", ["const:d1c:8"]]
+ 0055d7f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 0055d7f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 0055d7f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 0055b5c4 bytes 001c3f91
+ 0055d7f4 bytes 00703491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d08dedd2ba865c9d5ec67d0a5449881b"></a>

### [`0055b5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5cc.md) → [`0055d7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7fc.md) FUN_0055d7fc

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055c6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c6d0.md) · 呼出先 5件 [`0055b6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b6f0.md) [`0055ca44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca44.md) [`0055ca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca4c.md) [`0055e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e8b0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 1件 [`0055e900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e900.md) · 呼出先 5件 [`0055d920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d920.md) [`0055ec74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec74.md) [`0055ec7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec7c.md) [`00560ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560ae0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.81% / 新版 82.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 6件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055d81c",
      "incomplete_value": false,
      "site": "0055d81c",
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
            "const:a88:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055b5ec",
      "incomplete_value": false,
      "site": "0055b5ec",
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
            "const:168:8"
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
      "definition_site": "0055d838",
      "incomplete_value": false,
      "site": "0055d838",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055b608",
      "incomplete_value": false,
      "site": "0055b608",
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
            "const:78:8"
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
      "definition_site": "0055d838",
      "incomplete_value": false,
      "site": "0055d838",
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
                "const:c6f000:8"
              ],
              [
                "leaf",
                "const:998:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055b608",
      "incomplete_value": false,
      "site": "0055b608",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:78:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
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
      "0055d81c",
      "DATA",
      [
        "storage",
        "00c6c168",
        null,
        "undefined *"
      ]
    ],
    [
      "0055d838",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined *"
      ]
    ],
    [
      "0055d838",
      "DATA",
      [
        "storage",
        "00c6c0e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055d81c",
      "DATA",
      [
        "storage",
        "00c6fa88",
        null,
        "undefined *"
      ]
    ],
    [
      "0055d838",
      "DATA",
      [
        "storage",
        "00c6f998",
        null,
        "undefined *"
      ]
    ],
    [
      "0055d838",
      "DATA",
      [
        "storage",
        "00c6fa00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055b5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5cc.md#insn-0055b5dc) · [`0055b5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5cc.md#insn-0055b5e0) · [`0055b5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5cc.md#insn-0055b5f0)
- 新版 [`0055d80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7fc.md#insn-0055d80c) · [`0055d810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7fc.md#insn-0055d810) · [`0055d820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7fc.md#insn-0055d820)

~~~diff
- 0055b5dc ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055d80c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055b5dc bytes 883800b0
+ 0055d80c bytes 883800d0
- 0055b5e0 ["COPY", "tmp:0:8", ["const:168:8"]]
- 0055b5e0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055b5e0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055b5e0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055d810 ["COPY", "tmp:0:8", ["const:a88:8"]]
+ 0055d810 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055d810 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055d810 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055b5e0 bytes 08a10591
+ 0055d810 bytes 08212a91
- 0055b5f0 ["INT_ADD", "register:40f0:8", ["const:55b5f0:8", "const:4:8"]]
- 0055b5f0 ["CALL", null, ["callee:00560ae0:8"]]
+ 0055d820 ["INT_ADD", "register:40f0:8", ["const:55d820:8", "const:4:8"]]
+ 0055d820 ["CALL", null, ["callee:00560ae0:8"]]
- 0055b5f0 bytes b00c0094
+ 0055d820 bytes b00c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ef211986fdd2b08c1e20992f74aef70"></a>

### [`0055c6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c6d0.md) → [`0055e900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e900.md) FUN_0055e900

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md) [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 2件 [`0055b5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b5cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`0048ba48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md) [`00a9dad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9dad8.md) · 呼出先 2件 [`0055d7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055d7fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "0055e930",
      "incomplete_value": false,
      "site": "0055e93c",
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
            "const:ab0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c700",
      "incomplete_value": false,
      "site": "0055c70c",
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
            "const:190:8"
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
      "0055e93c",
      "DATA",
      [
        "storage",
        "00c6c190",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055e93c",
      "DATA",
      [
        "storage",
        "00c6fab0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055c6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c6d0.md#insn-0055c6f4) · [`0055c6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c6d0.md#insn-0055c6fc) · [`0055c700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c6d0.md#insn-0055c700)
- 新版 [`0055e924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e900.md#insn-0055e924) · [`0055e92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e900.md#insn-0055e92c) · [`0055e930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e900.md#insn-0055e930)

~~~diff
- 0055c6f4 ["INT_ADD", "register:40f0:8", ["const:55c6f4:8", "const:4:8"]]
- 0055c6f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055e924 ["INT_ADD", "register:40f0:8", ["const:55e924:8", "const:4:8"]]
+ 0055e924 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055c6f4 bytes b3f21b94
+ 0055e924 bytes 6ff81b94
- 0055c6fc ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055e92c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055c6fc bytes 88380090
+ 0055e92c bytes 883800b0
- 0055c700 ["COPY", "tmp:0:8", ["const:190:8"]]
- 0055c700 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055c700 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055c700 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055e930 ["COPY", "tmp:0:8", ["const:ab0:8"]]
+ 0055e930 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055e930 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055e930 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055c700 bytes 08410691
+ 0055e930 bytes 08c12a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6e43d337530e2b7f13e8833e2dc57a3"></a>

### [`0055c754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c754.md) → [`0055e984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e984.md) FUN_0055e984

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`0055e91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00560b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055e998",
      "incomplete_value": false,
      "site": "0055e9a4",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c768",
      "incomplete_value": false,
      "site": "0055c774",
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
      "definition_site": "0055e9b0",
      "incomplete_value": false,
      "site": "0055e9b0",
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
                "const:c6f000:8"
              ],
              [
                "leaf",
                "const:998:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c780",
      "incomplete_value": false,
      "site": "0055c780",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:78:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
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
      "0055e9a4",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined *"
      ]
    ],
    [
      "0055e9b0",
      "DATA",
      [
        "storage",
        "00c6c0e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055e9a4",
      "DATA",
      [
        "storage",
        "00c6f998",
        null,
        "undefined *"
      ]
    ],
    [
      "0055e9b0",
      "DATA",
      [
        "storage",
        "00c6fa00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055c764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c754.md#insn-0055c764) · [`0055c768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c754.md#insn-0055c768) · [`0055c770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c754.md#insn-0055c770)
- 新版 [`0055e994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e984.md#insn-0055e994) · [`0055e998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e984.md#insn-0055e998)

~~~diff
- 0055c764 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055e994 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055c764 bytes 88380090
+ 0055e994 bytes 883800b0
- 0055c768 ["COPY", "tmp:0:8", ["const:78:8"]]
- 0055c768 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055c768 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055c768 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055e998 ["COPY", "tmp:0:8", ["const:998:8"]]
+ 0055e998 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055e998 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055e998 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055c768 bytes 08e10191
+ 0055e998 bytes 08612691
- 0055c770 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 0055c770 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80f072593477ae7afc3d50e1540bd92e"></a>

### [`0055c7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c7f4.md) → [`0055ea24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ea24.md) FUN_0055ea24

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`0055e91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00560b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0055ea38",
      "incomplete_value": false,
      "site": "0055ea44",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c808",
      "incomplete_value": false,
      "site": "0055c814",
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
      "definition_site": "0055ea50",
      "incomplete_value": false,
      "site": "0055ea50",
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
                "const:c6f000:8"
              ],
              [
                "leaf",
                "const:998:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c820",
      "incomplete_value": false,
      "site": "0055c820",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:78:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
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
      "0055ea44",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined *"
      ]
    ],
    [
      "0055ea50",
      "DATA",
      [
        "storage",
        "00c6c0e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055ea44",
      "DATA",
      [
        "storage",
        "00c6f998",
        null,
        "undefined *"
      ]
    ],
    [
      "0055ea50",
      "DATA",
      [
        "storage",
        "00c6fa00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055c804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c7f4.md#insn-0055c804) · [`0055c808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c7f4.md#insn-0055c808) · [`0055c810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c7f4.md#insn-0055c810)
- 新版 [`0055ea34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ea24.md#insn-0055ea34) · [`0055ea38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ea24.md#insn-0055ea38)

~~~diff
- 0055c804 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055ea34 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055c804 bytes 88380090
+ 0055ea34 bytes 883800b0
- 0055c808 ["COPY", "tmp:0:8", ["const:78:8"]]
- 0055c808 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055c808 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055c808 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055ea38 ["COPY", "tmp:0:8", ["const:998:8"]]
+ 0055ea38 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ea38 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ea38 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055c808 bytes 08e10191
+ 0055ea38 bytes 08612691
- 0055c810 ["COPY", "register:4098:8", ["register:4000:8"]]
- 0055c810 bytes f30300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ab13365ef253221587ecaa9951674e9"></a>

### [`0055c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c89c.md) → [`0055eacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055eacc.md) FUN_0055eacc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0055e91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00560b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.67% / 新版 91.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055eaec",
      "incomplete_value": false,
      "site": "0055eaec",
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
            "const:998:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c8bc",
      "incomplete_value": false,
      "site": "0055c8bc",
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
            "const:78:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055eaec",
      "incomplete_value": false,
      "site": "0055eaec",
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
                "const:c6f000:8"
              ],
              [
                "leaf",
                "const:998:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c8bc",
      "incomplete_value": false,
      "site": "0055c8bc",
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
                "const:c6c000:8"
              ],
              [
                "leaf",
                "const:78:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:68:8"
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
      "0055eaec",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined *"
      ]
    ],
    [
      "0055eaec",
      "DATA",
      [
        "storage",
        "00c6c0e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055eaec",
      "DATA",
      [
        "storage",
        "00c6f998",
        null,
        "undefined *"
      ]
    ],
    [
      "0055eaec",
      "DATA",
      [
        "storage",
        "00c6fa00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055c8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c89c.md#insn-0055c8a8) · [`0055c8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c89c.md#insn-0055c8ac) · [`0055c8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c89c.md#insn-0055c8cc)
- 新版 [`0055ead8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055eacc.md#insn-0055ead8) · [`0055eadc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055eacc.md#insn-0055eadc) · [`0055eafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055eacc.md#insn-0055eafc)

~~~diff
- 0055c8a8 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055ead8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055c8a8 bytes 88380090
+ 0055ead8 bytes 883800b0
- 0055c8ac ["COPY", "tmp:0:8", ["const:78:8"]]
- 0055c8ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055c8ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055c8ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055eadc ["COPY", "tmp:0:8", ["const:998:8"]]
+ 0055eadc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055eadc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055eadc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055c8ac bytes 08e10191
+ 0055eadc bytes 08612691
- 0055c8cc ["INT_ADD", "register:40f0:8", ["const:55c8cc:8", "const:4:8"]]
- 0055c8cc ["CALL", null, ["callee:00c58950:8"]]
+ 0055eafc ["INT_ADD", "register:40f0:8", ["const:55eafc:8", "const:4:8"]]
+ 0055eafc ["CALL", null, ["callee:00c58950:8"]]
- 0055c8cc bytes d5e11b94
+ 0055eafc bytes 95e71b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf5a7c3b56f355c1c5d3d5cc52598b1d"></a>

### [`0055c9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c9d4.md) → [`0055ec04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec04.md) FUN_0055ec04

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
      "definition_site": "0055ec08",
      "incomplete_value": false,
      "site": "0055ec0c",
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
            "const:ab0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055c9d8",
      "incomplete_value": false,
      "site": "0055c9dc",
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
            "const:190:8"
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
      "0055ec0c",
      "DATA",
      [
        "storage",
        "00c6c190",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055ec0c",
      "DATA",
      [
        "storage",
        "00c6fab0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055c9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c9d4.md#insn-0055c9d4) · [`0055c9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c9d4.md#insn-0055c9d8)
- 新版 [`0055ec04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec04.md#insn-0055ec04) · [`0055ec08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec04.md#insn-0055ec08)

~~~diff
- 0055c9d4 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055ec04 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055c9d4 bytes 88380090
+ 0055ec04 bytes 883800b0
- 0055c9d8 ["COPY", "tmp:0:8", ["const:190:8"]]
- 0055c9d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055c9d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055c9d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055ec08 ["COPY", "tmp:0:8", ["const:ab0:8"]]
+ 0055ec08 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ec08 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ec08 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055c9d8 bytes 08410691
+ 0055ec08 bytes 08c12a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2c5cb4813e70eed7e1d07ce7a8b22fb"></a>

### [`0055ca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca54.md) → [`0055ec84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec84.md) FUN_0055ec84

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`005515e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005515e4.md) [`0055b828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055b/0055b828.md) [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 2件 [`0055cbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbf8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`00553814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00553/00553814.md) [`0055da58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055d/0055da58.md) [`00a9dad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9dad8.md) · 呼出先 2件 [`0055ee28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ee28.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055ecb0",
      "incomplete_value": false,
      "site": "0055ecb8",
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
            "const:b50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055ca80",
      "incomplete_value": false,
      "site": "0055ca88",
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
            "const:230:8"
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
      "definition_site": "0055ecc4",
      "incomplete_value": false,
      "site": "0055ecc4",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055ca94",
      "incomplete_value": false,
      "site": "0055ca94",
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
            "const:1e0:8"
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
      "0055ecb8",
      "DATA",
      [
        "storage",
        "00c6c230",
        null,
        "undefined *"
      ]
    ],
    [
      "0055ecc4",
      "DATA",
      [
        "storage",
        "00c6c1e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055ecb8",
      "DATA",
      [
        "storage",
        "00c6fb50",
        null,
        "undefined *"
      ]
    ],
    [
      "0055ecc4",
      "DATA",
      [
        "storage",
        "00c6fb00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055ca78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca54.md#insn-0055ca78) · [`0055ca7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca54.md#insn-0055ca7c) · [`0055ca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ca54.md#insn-0055ca80)
- 新版 [`0055eca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec84.md#insn-0055eca8) · [`0055ecac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec84.md#insn-0055ecac) · [`0055ecb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ec84.md#insn-0055ecb0)

~~~diff
- 0055ca78 ["INT_ADD", "register:40f0:8", ["const:55ca78:8", "const:4:8"]]
- 0055ca78 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055eca8 ["INT_ADD", "register:40f0:8", ["const:55eca8:8", "const:4:8"]]
+ 0055eca8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055ca78 bytes d2f11b94
+ 0055eca8 bytes 8ef71b94
- 0055ca7c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055ecac ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055ca7c bytes 88380090
+ 0055ecac bytes 883800b0
- 0055ca80 ["COPY", "tmp:0:8", ["const:230:8"]]
- 0055ca80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055ca80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055ca80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055ecb0 ["COPY", "tmp:0:8", ["const:b50:8"]]
+ 0055ecb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ecb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ecb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055ca80 bytes 08c10891
+ 0055ecb0 bytes 08412d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a315578a4ee218dbd738941f8f79fd77"></a>

### [`0055cb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb94.md) → [`0055edc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055edc4.md) FUN_0055edc4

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
      "definition_site": "0055edd0",
      "incomplete_value": false,
      "site": "0055edd4",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055cba0",
      "incomplete_value": false,
      "site": "0055cba4",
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
            "const:1e0:8"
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
      "0055edd4",
      "DATA",
      [
        "storage",
        "00c6c1e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055edd4",
      "DATA",
      [
        "storage",
        "00c6fb00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055cb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb94.md#insn-0055cb9c) · [`0055cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb94.md#insn-0055cba0)
- 新版 [`0055edcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055edc4.md#insn-0055edcc) · [`0055edd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055edc4.md#insn-0055edd0)

~~~diff
- 0055cb9c ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 0055edcc ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 0055cb9c bytes 89380090
+ 0055edcc bytes 893800b0
- 0055cba0 ["COPY", "tmp:0:8", ["const:1e0:8"]]
- 0055cba0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0055cba0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0055cba0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0055edd0 ["COPY", "tmp:0:8", ["const:b00:8"]]
+ 0055edd0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0055edd0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0055edd0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0055cba0 bytes 29810791
+ 0055edd0 bytes 29012c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74b71580542d3a85371112b505fe20eb"></a>

### [`0055cbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbb8.md) → [`0055ede8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ede8.md) FUN_0055ede8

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
      "definition_site": "0055edf0",
      "incomplete_value": false,
      "site": "0055edf4",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055cbc0",
      "incomplete_value": false,
      "site": "0055cbc4",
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
            "const:1e0:8"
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
      "0055edf4",
      "DATA",
      [
        "storage",
        "00c6c1e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055edf4",
      "DATA",
      [
        "storage",
        "00c6fb00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055cbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbb8.md#insn-0055cbbc) · [`0055cbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbb8.md#insn-0055cbc0) · [`0055cbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbb8.md#insn-0055cbe4)
- 新版 [`0055edec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ede8.md#insn-0055edec) · [`0055edf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ede8.md#insn-0055edf0) · [`0055ee14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ede8.md#insn-0055ee14)

~~~diff
- 0055cbbc ["COPY", "register:4048:8", ["const:c6c000:8"]]
+ 0055edec ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 0055cbbc bytes 89380090
+ 0055edec bytes 893800b0
- 0055cbc0 ["COPY", "tmp:0:8", ["const:1e0:8"]]
- 0055cbc0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0055cbc0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0055cbc0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0055edf0 ["COPY", "tmp:0:8", ["const:b00:8"]]
+ 0055edf0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0055edf0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0055edf0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0055cbc0 bytes 29810791
+ 0055edf0 bytes 29012c91
- 0055cbe4 ["INT_ADD", "register:40f0:8", ["const:55cbe4:8", "const:4:8"]]
- 0055cbe4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0055ee14 ["INT_ADD", "register:40f0:8", ["const:55ee14:8", "const:4:8"]]
+ 0055ee14 ["CALL", null, ["callee:00c5cb00:8"]]
- 0055cbe4 bytes 7ff11b94
+ 0055ee14 bytes 3bf71b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4d679d83beaf0dea5e81905aa68a5ca"></a>

### [`0055cd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd24.md) → [`0055ef54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ef54.md) FUN_0055ef54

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
      "definition_site": "0055ef58",
      "incomplete_value": false,
      "site": "0055ef5c",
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
            "const:b50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055cd28",
      "incomplete_value": false,
      "site": "0055cd2c",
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
            "const:230:8"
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
      "0055ef5c",
      "DATA",
      [
        "storage",
        "00c6c230",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055ef5c",
      "DATA",
      [
        "storage",
        "00c6fb50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055cd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd24.md#insn-0055cd24) · [`0055cd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd24.md#insn-0055cd28)
- 新版 [`0055ef54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ef54.md#insn-0055ef54) · [`0055ef58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ef54.md#insn-0055ef58)

~~~diff
- 0055cd24 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055ef54 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055cd24 bytes 88380090
+ 0055ef54 bytes 883800b0
- 0055cd28 ["COPY", "tmp:0:8", ["const:230:8"]]
- 0055cd28 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055cd28 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055cd28 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055ef58 ["COPY", "tmp:0:8", ["const:b50:8"]]
+ 0055ef58 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ef58 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ef58 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055cd28 bytes 08c10891
+ 0055ef58 bytes 08412d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b72a7db2870fa4d8f3f2283b0eea1ee"></a>

### [`0055cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd34.md) → [`0055ef64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ef64.md) FUN_0055ef64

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
      "definition_site": "0055ef74",
      "incomplete_value": false,
      "site": "0055ef7c",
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
            "const:b50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055cd44",
      "incomplete_value": false,
      "site": "0055cd4c",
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
            "const:230:8"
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
      "0055ef7c",
      "DATA",
      [
        "storage",
        "00c6c230",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055ef7c",
      "DATA",
      [
        "storage",
        "00c6fb50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd34.md#insn-0055cd40) · [`0055cd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd34.md#insn-0055cd44) · [`0055cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd34.md#insn-0055cd50)
- 新版 [`0055ef70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ef64.md#insn-0055ef70) · [`0055ef74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ef64.md#insn-0055ef74) · [`0055ef80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ef64.md#insn-0055ef80)

~~~diff
- 0055cd40 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055ef70 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055cd40 bytes 88380090
+ 0055ef70 bytes 883800b0
- 0055cd44 ["COPY", "tmp:0:8", ["const:230:8"]]
- 0055cd44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055cd44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055cd44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055ef74 ["COPY", "tmp:0:8", ["const:b50:8"]]
+ 0055ef74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ef74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055ef74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055cd44 bytes 08c10891
+ 0055ef74 bytes 08412d91
- 0055cd50 ["INT_ADD", "register:40f0:8", ["const:55cd50:8", "const:4:8"]]
- 0055cd50 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0055ef80 ["INT_ADD", "register:40f0:8", ["const:55ef80:8", "const:4:8"]]
+ 0055ef80 ["CALL", null, ["callee:00c5caf0:8"]]
- 0055cd50 bytes 20f11b94
+ 0055ef80 bytes dcf61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cede68778fb1a7ee91683240d77bb1d2"></a>

### [`0055cd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd74.md) → [`0055efa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055efa4.md) FUN_0055efa4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cb34.md) · 呼出先 3件 [`0055cbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cbf8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0055ed64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ed64.md) · 呼出先 3件 [`0055ee28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ee28.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 86.05% / 新版 86.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055efd4",
      "incomplete_value": false,
      "site": "0055efe0",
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
            "const:b50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055cda4",
      "incomplete_value": false,
      "site": "0055cdb0",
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
            "const:230:8"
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
      "definition_site": "0055eff4",
      "incomplete_value": false,
      "site": "0055eff4",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055cdc4",
      "incomplete_value": false,
      "site": "0055cdc4",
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
            "const:1e0:8"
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
      "0055efe0",
      "DATA",
      [
        "storage",
        "00c6c230",
        null,
        "undefined *"
      ]
    ],
    [
      "0055eff4",
      "DATA",
      [
        "storage",
        "00c6c1e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055efe0",
      "DATA",
      [
        "storage",
        "00c6fb50",
        null,
        "undefined *"
      ]
    ],
    [
      "0055eff4",
      "DATA",
      [
        "storage",
        "00c6fb00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055cd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd74.md#insn-0055cd9c) · [`0055cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd74.md#insn-0055cda0) · [`0055cda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055cd74.md#insn-0055cda4)
- 新版 [`0055efcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055efa4.md#insn-0055efcc) · [`0055efd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055efa4.md#insn-0055efd0) · [`0055efd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055efa4.md#insn-0055efd4)

~~~diff
- 0055cd9c ["INT_ADD", "register:40f0:8", ["const:55cd9c:8", "const:4:8"]]
- 0055cd9c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055efcc ["INT_ADD", "register:40f0:8", ["const:55efcc:8", "const:4:8"]]
+ 0055efcc ["CALL", null, ["callee:00c5cae0:8"]]
- 0055cd9c bytes 09f11b94
+ 0055efcc bytes c5f61b94
- 0055cda0 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055efd0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055cda0 bytes 88380090
+ 0055efd0 bytes 883800b0
- 0055cda4 ["COPY", "tmp:0:8", ["const:230:8"]]
- 0055cda4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055cda4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055cda4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055efd4 ["COPY", "tmp:0:8", ["const:b50:8"]]
+ 0055efd4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055efd4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055efd4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055cda4 bytes 08c10891
+ 0055efd4 bytes 08412d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a607c97007d443d0559adb41dd18068"></a>

### [`0055ce50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ce50.md) → [`0055f080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f080.md) FUN_0055f080

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0055d760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d760.md) · 呼出先 11件 [`0046c7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c7bc.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0055d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d838.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`0055f990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f990.md) · 呼出先 11件 [`0046e9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046e/0046e9ec.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`0055fa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa68.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 96.50% / 新版 96.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0055f0b0",
      "incomplete_value": false,
      "site": "0055f0bc",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055ce80",
      "incomplete_value": false,
      "site": "0055ce8c",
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
            "const:280:8"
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
      "definition_site": "0055f104",
      "incomplete_value": false,
      "site": "0055f110",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055ced4",
      "incomplete_value": false,
      "site": "0055cee0",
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
            "const:2c0:8"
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
      "0055f0bc",
      "DATA",
      [
        "storage",
        "00c6c280",
        null,
        "undefined *"
      ]
    ],
    [
      "0055f110",
      "DATA",
      [
        "storage",
        "00c6c2c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055f0bc",
      "DATA",
      [
        "storage",
        "00c6fba0",
        null,
        "undefined *"
      ]
    ],
    [
      "0055f110",
      "DATA",
      [
        "storage",
        "00c6fbe0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055ce7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ce50.md#insn-0055ce7c) · [`0055ce80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ce50.md#insn-0055ce80) · [`0055ce84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ce50.md#insn-0055ce84)
- 新版 [`0055f0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f080.md#insn-0055f0ac) · [`0055f0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f080.md#insn-0055f0b0)

~~~diff
- 0055ce7c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055f0ac ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055ce7c bytes 88380090
+ 0055f0ac bytes 88380090
- 0055ce80 ["COPY", "tmp:0:8", ["const:280:8"]]
- 0055ce80 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055ce80 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055ce80 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055f0b0 ["COPY", "tmp:0:8", ["const:ba0:8"]]
+ 0055f0b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055f0b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055f0b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055ce80 bytes 08010a91
+ 0055f0b0 bytes 08812e91
- 0055ce84 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 0055ce84 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd9a294083cb831f074405649f278516"></a>

### [`0055d760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d760.md) → [`0055f990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f990.md) FUN_0055f990

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00467f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467f60.md) · 呼出先 2件 [`0055ce50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ce50.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0046a190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a190.md) · 呼出先 2件 [`0055f080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f080.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "0055f9c4",
      "incomplete_value": false,
      "site": "0055f9d0",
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
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055d794",
      "incomplete_value": false,
      "site": "0055d7a0",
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
            "const:350:8"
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
      "0055f9d0",
      "DATA",
      [
        "storage",
        "00c6c350",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055f9d0",
      "DATA",
      [
        "storage",
        "00c6fc70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055d788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d760.md#insn-0055d788) · [`0055d790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d760.md#insn-0055d790) · [`0055d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d760.md#insn-0055d794)
- 新版 [`0055f9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f990.md#insn-0055f9b8) · [`0055f9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f990.md#insn-0055f9c0) · [`0055f9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f990.md#insn-0055f9c4)

~~~diff
- 0055d788 ["INT_ADD", "register:40f0:8", ["const:55d788:8", "const:4:8"]]
- 0055d788 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0055f9b8 ["INT_ADD", "register:40f0:8", ["const:55f9b8:8", "const:4:8"]]
+ 0055f9b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0055d788 bytes 8eee1b94
+ 0055f9b8 bytes 4af41b94
- 0055d790 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055f9c0 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055d790 bytes 683800f0
+ 0055f9c0 bytes 88380090
- 0055d794 ["COPY", "tmp:0:8", ["const:350:8"]]
- 0055d794 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055d794 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055d794 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055f9c4 ["COPY", "tmp:0:8", ["const:c70:8"]]
+ 0055f9c4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055f9c4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055f9c4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055d794 bytes 08410d91
+ 0055f9c4 bytes 08c13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67e217083ebac181f0714af34a987785"></a>

### [`0055d7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d7ec.md) → [`0055fa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa1c.md) FUN_0055fa1c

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
      "definition_site": "0055fa20",
      "incomplete_value": false,
      "site": "0055fa24",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055d7f0",
      "incomplete_value": false,
      "site": "0055d7f4",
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
            "const:2c0:8"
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
      "0055fa24",
      "DATA",
      [
        "storage",
        "00c6c2c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055fa24",
      "DATA",
      [
        "storage",
        "00c6fbe0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055d7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d7ec.md#insn-0055d7ec) · [`0055d7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d7ec.md#insn-0055d7f0)
- 新版 [`0055fa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa1c.md#insn-0055fa1c) · [`0055fa20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa1c.md#insn-0055fa20)

~~~diff
- 0055d7ec ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055fa1c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055d7ec bytes 683800f0
+ 0055fa1c bytes 88380090
- 0055d7f0 ["COPY", "tmp:0:8", ["const:2c0:8"]]
- 0055d7f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055d7f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055d7f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055fa20 ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 0055fa20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055fa20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055fa20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055d7f0 bytes 08010b91
+ 0055fa20 bytes 08812f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1428d9085bfb84bb3601a12aafcba2b1"></a>

### [`0055d7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d7fc.md) → [`0055fa2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa2c.md) FUN_0055fa2c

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
      "definition_site": "0055fa3c",
      "incomplete_value": false,
      "site": "0055fa44",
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
            "const:be0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055d80c",
      "incomplete_value": false,
      "site": "0055d814",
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
            "const:2c0:8"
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
      "0055fa44",
      "DATA",
      [
        "storage",
        "00c6c2c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055fa44",
      "DATA",
      [
        "storage",
        "00c6fbe0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055d808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d7fc.md#insn-0055d808) · [`0055d80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d7fc.md#insn-0055d80c) · [`0055d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d7fc.md#insn-0055d818)
- 新版 [`0055fa38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa2c.md#insn-0055fa38) · [`0055fa3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa2c.md#insn-0055fa3c) · [`0055fa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa2c.md#insn-0055fa48)

~~~diff
- 0055d808 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055fa38 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055d808 bytes 683800f0
+ 0055fa38 bytes 88380090
- 0055d80c ["COPY", "tmp:0:8", ["const:2c0:8"]]
- 0055d80c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055d80c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055d80c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055fa3c ["COPY", "tmp:0:8", ["const:be0:8"]]
+ 0055fa3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055fa3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055fa3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055d80c bytes 08010b91
+ 0055fa3c bytes 08812f91
- 0055d818 ["INT_ADD", "register:40f0:8", ["const:55d818:8", "const:4:8"]]
- 0055d818 ["CALL", null, ["callee:00c5caf0:8"]]
+ 0055fa48 ["INT_ADD", "register:40f0:8", ["const:55fa48:8", "const:4:8"]]
+ 0055fa48 ["CALL", null, ["callee:00c5caf0:8"]]
- 0055d818 bytes 6eee1b94
+ 0055fa48 bytes 2af41b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21fa57ad8327ba00efb9a3a5736c7651"></a>

### [`0055d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d838.md) → [`0055fa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa68.md) FUN_0055fa68

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0055ce50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055ce50.md) · 呼出先 1件 [`0055e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e270.md)
- 新版 呼出元 1件 [`0055f080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055f080.md) · 呼出先 1件 [`005604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/005604a0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0055fa84",
      "incomplete_value": true,
      "site": "0055fa88",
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
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055d854",
      "incomplete_value": true,
      "site": "0055d858",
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
            "const:310:8"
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
      "0055fa88",
      "DATA",
      [
        "storage",
        "00c6c310",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "0055fa88",
      "DATA",
      [
        "storage",
        "00c6fc30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d838.md#insn-0055d850) · [`0055d854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d838.md#insn-0055d854) · [`0055d8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055d/0055d838.md#insn-0055d8a8)
- 新版 [`0055fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa68.md#insn-0055fa80) · [`0055fa84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa68.md#insn-0055fa84) · [`0055fad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055f/0055fa68.md#insn-0055fad8)

~~~diff
- 0055d850 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 0055fa80 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055d850 bytes 683800f0
+ 0055fa80 bytes 88380090
- 0055d854 ["COPY", "tmp:0:8", ["const:310:8"]]
- 0055d854 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055d854 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055d854 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0055fa84 ["COPY", "tmp:0:8", ["const:c30:8"]]
+ 0055fa84 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0055fa84 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0055fa84 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055d854 bytes 08410c91
+ 0055fa84 bytes 08c13091
- 0055d8a8 ["INT_ADD", "register:40f0:8", ["const:55d8a8:8", "const:4:8"]]
- 0055d8a8 ["CALL", null, ["callee:005604a0:8"]]
+ 0055fad8 ["INT_ADD", "register:40f0:8", ["const:55fad8:8", "const:4:8"]]
+ 0055fad8 ["CALL", null, ["callee:005604a0:8"]]
- 0055d8a8 bytes 72020094
+ 0055fad8 bytes 72020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfe8d70671fd94142b8ee3f404703e20"></a>

### [`0055e7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e7ec.md) → [`00560a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a1c.md) FUN_00560a1c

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
      "definition_site": "00560a20",
      "incomplete_value": false,
      "site": "00560a24",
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
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055e7f0",
      "incomplete_value": false,
      "site": "0055e7f4",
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
            "const:350:8"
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
      "00560a24",
      "DATA",
      [
        "storage",
        "00c6c350",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00560a24",
      "DATA",
      [
        "storage",
        "00c6fc70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055e7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e7ec.md#insn-0055e7ec) · [`0055e7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e7ec.md#insn-0055e7f0)
- 新版 [`00560a1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a1c.md#insn-00560a1c) · [`00560a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a1c.md#insn-00560a20)

~~~diff
- 0055e7ec ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00560a1c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055e7ec bytes 683800d0
+ 00560a1c bytes 683800f0
- 0055e7f0 ["COPY", "tmp:0:8", ["const:350:8"]]
- 0055e7f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055e7f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055e7f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00560a20 ["COPY", "tmp:0:8", ["const:c70:8"]]
+ 00560a20 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00560a20 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00560a20 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055e7f0 bytes 08410d91
+ 00560a20 bytes 08c13191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e6ad67617e281790fd011f04c63036b"></a>

### [`0055e7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e7fc.md) → [`00560a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a2c.md) FUN_00560a2c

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
      "definition_site": "00560a3c",
      "incomplete_value": false,
      "site": "00560a44",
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
            "const:c70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055e80c",
      "incomplete_value": false,
      "site": "0055e814",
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
            "const:350:8"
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
      "00560a44",
      "DATA",
      [
        "storage",
        "00c6c350",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00560a44",
      "DATA",
      [
        "storage",
        "00c6fc70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055e808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e7fc.md#insn-0055e808) · [`0055e80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e7fc.md#insn-0055e80c) · [`0055e818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e7fc.md#insn-0055e818)
- 新版 [`00560a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a2c.md#insn-00560a38) · [`00560a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a2c.md#insn-00560a3c) · [`00560a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a2c.md#insn-00560a48)

~~~diff
- 0055e808 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00560a38 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055e808 bytes 683800d0
+ 00560a38 bytes 683800f0
- 0055e80c ["COPY", "tmp:0:8", ["const:350:8"]]
- 0055e80c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055e80c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055e80c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00560a3c ["COPY", "tmp:0:8", ["const:c70:8"]]
+ 00560a3c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00560a3c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00560a3c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055e80c bytes 08410d91
+ 00560a3c bytes 08c13191
- 0055e818 ["INT_ADD", "register:40f0:8", ["const:55e818:8", "const:4:8"]]
- 0055e818 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00560a48 ["INT_ADD", "register:40f0:8", ["const:560a48:8", "const:4:8"]]
+ 00560a48 ["CALL", null, ["callee:00c5caf0:8"]]
- 0055e818 bytes 6eea1b94
+ 00560a48 bytes 2af01b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ffbd1903ca7a09f59a7e1424ae01522"></a>

### [`0055e82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e82c.md) → [`00560a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a5c.md) FUN_00560a5c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "00560a74",
      "incomplete_value": false,
      "site": "00560a78",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055e844",
      "incomplete_value": false,
      "site": "0055e848",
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
            "const:280:8"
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
      "00560a78",
      "DATA",
      [
        "storage",
        "00c6c280",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00560a78",
      "DATA",
      [
        "storage",
        "00c6fba0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055e840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e82c.md#insn-0055e840) · [`0055e844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e82c.md#insn-0055e844) · [`0055e858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e82c.md#insn-0055e858)
- 新版 [`00560a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a5c.md#insn-00560a70) · [`00560a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a5c.md#insn-00560a74) · [`00560a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560a5c.md#insn-00560a88)

~~~diff
- 0055e840 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00560a70 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055e840 bytes 683800d0
+ 00560a70 bytes 683800f0
- 0055e844 ["COPY", "tmp:0:8", ["const:280:8"]]
- 0055e844 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055e844 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055e844 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00560a74 ["COPY", "tmp:0:8", ["const:ba0:8"]]
+ 00560a74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00560a74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00560a74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055e844 bytes 08010a91
+ 00560a74 bytes 08812e91
- 0055e858 ["INT_ADD", "register:40f0:8", ["const:55e858:8", "const:4:8"]]
- 0055e858 ["CALL", null, ["callee:00c58950:8"]]
+ 00560a88 ["INT_ADD", "register:40f0:8", ["const:560a88:8", "const:4:8"]]
+ 00560a88 ["CALL", null, ["callee:00c58950:8"]]
- 0055e858 bytes f2d91b94
+ 00560a88 bytes b2df1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad7beb947d4468daae58f4994a8925b3"></a>

### [`0055e91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md) → [`00560b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md) FUN_00560b4c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`0055227c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/0055227c.md) [`005522ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00552/005522ec.md) [`0055c754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c754.md) [`0055c7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c7f4.md) [`0055c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055c/0055c89c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 6件 [`005544ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/005544ac.md) [`0055451c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00554/0055451c.md) [`0055e984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055e984.md) [`0055ea24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055ea24.md) [`0055eacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0055e/0055eacc.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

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
      "definition_site": "00560b60",
      "incomplete_value": false,
      "site": "00560b64",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055e930",
      "incomplete_value": false,
      "site": "0055e934",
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
            "const:3a0:8"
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
      "00560b64",
      "DATA",
      [
        "storage",
        "00c6c3a0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00560b64",
      "DATA",
      [
        "storage",
        "00c6fcc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055e92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md#insn-0055e92c) · [`0055e930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md#insn-0055e930) · [`0055e944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055e91c.md#insn-0055e944)
- 新版 [`00560b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md#insn-00560b5c) · [`00560b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md#insn-00560b60) · [`00560b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00560/00560b4c.md#insn-00560b74)

~~~diff
- 0055e92c ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00560b5c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055e92c bytes 683800d0
+ 00560b5c bytes 683800f0
- 0055e930 ["COPY", "tmp:0:8", ["const:3a0:8"]]
- 0055e930 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055e930 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055e930 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00560b60 ["COPY", "tmp:0:8", ["const:cc0:8"]]
+ 00560b60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00560b60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00560b60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055e930 bytes 08810e91
+ 00560b60 bytes 08013391
- 0055e944 ["INT_ADD", "register:40f0:8", ["const:55e944:8", "const:4:8"]]
- 0055e944 ["CALL", null, ["callee:00c58950:8"]]
+ 00560b74 ["INT_ADD", "register:40f0:8", ["const:560b74:8", "const:4:8"]]
+ 00560b74 ["CALL", null, ["callee:00c58950:8"]]
- 0055e944 bytes b7d91b94
+ 00560b74 bytes 77df1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c67eb0b0aad18fce809818961f643883"></a>

### [`0055f078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f078.md) → [`005612a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005612a8.md) FUN_005612a8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0048d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md) · 呼出先 7件 [`00581804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581804.md) [`00597988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597988.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0048f9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f9c4.md) · 呼出先 7件 [`00583a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00583/00583a34.md) [`00599bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bb8.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.00% / 新版 97.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0056149c",
      "incomplete_value": false,
      "site": "005614a4",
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
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f26c",
      "incomplete_value": false,
      "site": "0055f274",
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
            "const:478:8"
          ]
        ]
      ]
    },
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005614c8",
      "incomplete_value": false,
      "site": "005614c8",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f298",
      "incomplete_value": false,
      "site": "0055f298",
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
            "const:400:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005614e4",
      "incomplete_value": false,
      "site": "005614e4",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f2b4",
      "incomplete_value": false,
      "site": "0055f2b4",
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
            "const:400:8"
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
      "005614a4",
      "DATA",
      [
        "storage",
        "00c6c478",
        null,
        "undefined *"
      ]
    ],
    [
      "005614c8",
      "DATA",
      [
        "storage",
        "00c6c400",
        null,
        "undefined *"
      ]
    ],
    [
      "005614e4",
      "DATA",
      [
        "storage",
        "00c6c400",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005614a4",
      "DATA",
      [
        "storage",
        "00c6fd98",
        null,
        "undefined *"
      ]
    ],
    [
      "005614c8",
      "DATA",
      [
        "storage",
        "00c6fd20",
        null,
        "undefined *"
      ]
    ],
    [
      "005614e4",
      "DATA",
      [
        "storage",
        "00c6fd20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f078.md#insn-0055f0c4) · [`0055f0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f078.md#insn-0055f0dc) · [`0055f0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f078.md#insn-0055f0f8)
- 新版 [`005612f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005612a8.md#insn-005612f4) · [`0056130c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005612a8.md#insn-0056130c) · [`00561328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005612a8.md#insn-00561328)

~~~diff
- 0055f0c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0055f0c4 ["INT_ADD", "register:40f0:8", ["const:55f0c4:8", "const:4:8"]]
- 0055f0c4 ["CALLIND", null, ["register:0:8"]]
+ 005612f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005612f4 ["INT_ADD", "register:40f0:8", ["const:5612f4:8", "const:4:8"]]
+ 005612f4 ["CALLIND", null, ["register:0:8"]]
- 0055f0c4 bytes 00013fd6
+ 005612f4 bytes 00013fd6
- 0055f0dc ["INT_ADD", "register:40f0:8", ["const:55f0dc:8", "const:4:8"]]
- 0055f0dc ["CALL", null, ["callee:00583a34:8"]]
+ 0056130c ["INT_ADD", "register:40f0:8", ["const:56130c:8", "const:4:8"]]
+ 0056130c ["CALL", null, ["callee:00583a34:8"]]
- 0055f0dc bytes ca890094
+ 0056130c bytes ca890094
- 0055f0f8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0055f0f8 ["INT_ADD", "register:40f0:8", ["const:55f0f8:8", "const:4:8"]]
- 0055f0f8 ["CALLIND", null, ["register:0:8"]]
+ 00561328 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00561328 ["INT_ADD", "register:40f0:8", ["const:561328:8", "const:4:8"]]
+ 00561328 ["CALLIND", null, ["register:0:8"]]
- 0055f0f8 bytes 20013fd6
+ 00561328 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c46e82838344bf30ff34c00e622a3272"></a>

### [`0055f6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f6b8.md) → [`005618e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005618e8.md) FUN_005618e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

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
      "definition_site": "00561900",
      "incomplete_value": false,
      "site": "00561904",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f6d0",
      "incomplete_value": false,
      "site": "0055f6d4",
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
            "const:400:8"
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
      "00561904",
      "DATA",
      [
        "storage",
        "00c6c400",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00561904",
      "DATA",
      [
        "storage",
        "00c6fd20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f6b8.md#insn-0055f6cc) · [`0055f6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f6b8.md#insn-0055f6d0) · [`0055f6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f6b8.md#insn-0055f6e4)
- 新版 [`005618fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005618e8.md#insn-005618fc) · [`00561900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005618e8.md#insn-00561900) · [`00561914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/005618e8.md#insn-00561914)

~~~diff
- 0055f6cc ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 005618fc ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055f6cc bytes 683800b0
+ 005618fc bytes 683800d0
- 0055f6d0 ["COPY", "tmp:0:8", ["const:400:8"]]
- 0055f6d0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055f6d0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055f6d0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00561900 ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 00561900 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00561900 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00561900 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055f6d0 bytes 08011091
+ 00561900 bytes 08813491
- 0055f6e4 ["INT_ADD", "register:40f0:8", ["const:55f6e4:8", "const:4:8"]]
- 0055f6e4 ["CALL", null, ["callee:00c58950:8"]]
+ 00561914 ["INT_ADD", "register:40f0:8", ["const:561914:8", "const:4:8"]]
+ 00561914 ["CALL", null, ["callee:00c58950:8"]]
- 0055f6e4 bytes 4fd61b94
+ 00561914 bytes 0fdc1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-009d356f859987e19f682f9bf2d57e66"></a>

### [`0055f754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f754.md) → [`00561984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561984.md) FUN_00561984

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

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
      "definition_site": "0056199c",
      "incomplete_value": false,
      "site": "005619a0",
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
            "const:d20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f76c",
      "incomplete_value": false,
      "site": "0055f770",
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
            "const:400:8"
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
      "005619a0",
      "DATA",
      [
        "storage",
        "00c6c400",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005619a0",
      "DATA",
      [
        "storage",
        "00c6fd20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f754.md#insn-0055f768) · [`0055f76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f754.md#insn-0055f76c) · [`0055f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f754.md#insn-0055f780)
- 新版 [`00561998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561984.md#insn-00561998) · [`0056199c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561984.md#insn-0056199c) · [`005619b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561984.md#insn-005619b0)

~~~diff
- 0055f768 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00561998 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055f768 bytes 683800b0
+ 00561998 bytes 683800d0
- 0055f76c ["COPY", "tmp:0:8", ["const:400:8"]]
- 0055f76c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055f76c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055f76c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0056199c ["COPY", "tmp:0:8", ["const:d20:8"]]
+ 0056199c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0056199c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0056199c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055f76c bytes 08011091
+ 0056199c bytes 08813491
- 0055f780 ["INT_ADD", "register:40f0:8", ["const:55f780:8", "const:4:8"]]
- 0055f780 ["CALL", null, ["callee:00c58950:8"]]
+ 005619b0 ["INT_ADD", "register:40f0:8", ["const:5619b0:8", "const:4:8"]]
+ 005619b0 ["CALL", null, ["callee:00c58950:8"]]
- 0055f780 bytes 28d61b94
+ 005619b0 bytes e8db1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2464708444be2f7b254a1a02c66fd93d"></a>

### [`0055f7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f7e0.md) → [`00561a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a10.md) FUN_00561a10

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
      "definition_site": "00561a14",
      "incomplete_value": false,
      "site": "00561a18",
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
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f7e4",
      "incomplete_value": false,
      "site": "0055f7e8",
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
            "const:478:8"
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
      "00561a18",
      "DATA",
      [
        "storage",
        "00c6c478",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00561a18",
      "DATA",
      [
        "storage",
        "00c6fd98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f7e0.md#insn-0055f7e0) · [`0055f7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f7e0.md#insn-0055f7e4)
- 新版 [`00561a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a10.md#insn-00561a10) · [`00561a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a10.md#insn-00561a14)

~~~diff
- 0055f7e0 ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00561a10 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055f7e0 bytes 683800b0
+ 00561a10 bytes 683800d0
- 0055f7e4 ["COPY", "tmp:0:8", ["const:478:8"]]
- 0055f7e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055f7e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055f7e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00561a14 ["COPY", "tmp:0:8", ["const:d98:8"]]
+ 00561a14 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00561a14 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00561a14 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055f7e4 bytes 08e11191
+ 00561a14 bytes 08613691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b95036dccb552b18b647e4461198033"></a>

### [`0055f7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f7f0.md) → [`00561a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a20.md) FUN_00561a20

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
      "definition_site": "00561a30",
      "incomplete_value": false,
      "site": "00561a38",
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
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f800",
      "incomplete_value": false,
      "site": "0055f808",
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
            "const:478:8"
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
      "00561a38",
      "DATA",
      [
        "storage",
        "00c6c478",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00561a38",
      "DATA",
      [
        "storage",
        "00c6fd98",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f7f0.md#insn-0055f7fc) · [`0055f800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f7f0.md#insn-0055f800) · [`0055f80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f7f0.md#insn-0055f80c)
- 新版 [`00561a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a20.md#insn-00561a2c) · [`00561a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a20.md#insn-00561a30) · [`00561a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a20.md#insn-00561a3c)

~~~diff
- 0055f7fc ["COPY", "register:4040:8", ["const:c6c000:8"]]
+ 00561a2c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0055f7fc bytes 683800b0
+ 00561a2c bytes 683800d0
- 0055f800 ["COPY", "tmp:0:8", ["const:478:8"]]
- 0055f800 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0055f800 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0055f800 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00561a30 ["COPY", "tmp:0:8", ["const:d98:8"]]
+ 00561a30 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00561a30 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00561a30 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0055f800 bytes 08e11191
+ 00561a30 bytes 08613691
- 0055f80c ["INT_ADD", "register:40f0:8", ["const:55f80c:8", "const:4:8"]]
- 0055f80c ["CALL", null, ["callee:00c5caf0:8"]]
+ 00561a3c ["INT_ADD", "register:40f0:8", ["const:561a3c:8", "const:4:8"]]
+ 00561a3c ["CALL", null, ["callee:00c5caf0:8"]]
- 0055f80c bytes 71e61b94
+ 00561a3c bytes 2dec1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8ce7d9ae3690cbe96cd9fb24952214b"></a>

### [`0055f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md) → [`00561a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md) FUN_00561a64

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 18件 [`004806cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004806cc.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`004807f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004807f4.md) [`00480998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480998.md) [`00480a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480a2c.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 18件 [`004828fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004828fc.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) [`00482a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482a24.md) [`00482bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482bc8.md) [`00482c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482c5c.md) · 呼出先 2件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination

命令の説明率　旧版 68.18% / 新版 68.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `return_value_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00561aac",
      "incomplete_value": true,
      "site": "00561aac",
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
            "const:cf4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f87c",
      "incomplete_value": true,
      "site": "0055f87c",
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
            "const:fb4:8"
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
      "definition_site": "00561a90",
      "incomplete_value": false,
      "site": "00561a94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f860",
      "incomplete_value": false,
      "site": "0055f864",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:fb8:8"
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
      "definition_site": "00561aa8",
      "incomplete_value": false,
      "site": "00561ab0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f878",
      "incomplete_value": false,
      "site": "0055f880",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:fb8:8"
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
      "00561a74",
      "READ",
      [
        "storage",
        "00ca6fb8",
        null,
        "undefined1"
      ]
    ],
    [
      "00561a80",
      "READ",
      [
        "storage",
        "00ca6fb4",
        null,
        "undefined1"
      ]
    ],
    [
      "00561a90",
      "PARAM",
      [
        "storage",
        "00ca6fb8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00561a74",
      "READ",
      [
        "storage",
        "00caacf8",
        null,
        "undefined1"
      ]
    ],
    [
      "00561a80",
      "READ",
      [
        "storage",
        "00caacf4",
        null,
        "undefined1"
      ]
    ],
    [
      "00561a90",
      "PARAM",
      [
        "storage",
        "00caacf8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md#insn-0055f864) · [`0055f87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md#insn-0055f87c) · [`0055f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f834.md#insn-0055f880)
- 新版 [`00561a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md#insn-00561a94) · [`00561aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md#insn-00561aac) · [`00561ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561a64.md#insn-00561ab0)

~~~diff
- 0055f864 ["INT_ADD", "register:40f0:8", ["const:55f864:8", "const:4:8"]]
- 0055f864 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00561a94 ["INT_ADD", "register:40f0:8", ["const:561a94:8", "const:4:8"]]
+ 00561a94 ["CALL", null, ["callee:00c5caa0:8"]]
- 0055f864 bytes 47e61b94
+ 00561a94 bytes 03ec1b94
- 0055f87c ["COPY", "tmp:0:4", ["register:4048:4"]]
- 0055f87c ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:fb4:8"]]
- 0055f87c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00561aac ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00561aac ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:cf4:8"]]
+ 00561aac ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 0055f87c bytes 09d13e39
+ 00561aac bytes 09d13339
- 0055f880 ["INT_ADD", "register:40f0:8", ["const:55f880:8", "const:4:8"]]
- 0055f880 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00561ab0 ["INT_ADD", "register:40f0:8", ["const:561ab0:8", "const:4:8"]]
+ 00561ab0 ["CALL", null, ["callee:00c5cac0:8"]]
- 0055f880 bytes 48e61b94
+ 00561ab0 bytes 04ec1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7427f9ea1615dd7fbd4b1082ceca8bea"></a>

### [`0055f8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md) → [`00561b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b18.md) FUN_00561b18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00561424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561424.md) [`00aa0704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0704.md) · 呼出先 5件 [`00560730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560730.md) [`005607d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 2件 [`00563654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00563/00563654.md) [`00aa3a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa3a48.md) · 呼出先 5件 [`00562960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562960.md) [`00562a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562a08.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 79.41% / 新版 79.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00561b5c",
      "incomplete_value": true,
      "site": "00561b60",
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
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f92c",
      "incomplete_value": true,
      "site": "0055f930",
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
            "const:fd0:8"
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
      "definition_site": "00561b78",
      "incomplete_value": false,
      "site": "00561b8c",
      "value": [
        "leaf",
        "const:562a08:8"
      ]
    },
    "old": {
      "definition_site": "0055f948",
      "incomplete_value": false,
      "site": "0055f95c",
      "value": [
        "leaf",
        "const:5607d8:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00561b80",
      "incomplete_value": false,
      "site": "00561b8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f950",
      "incomplete_value": false,
      "site": "0055f95c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:fc0:8"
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
      "00561b30",
      "READ",
      [
        "storage",
        "00ca6fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00561b3c",
      "READ",
      [
        "storage",
        "00ca6fc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00561b5c",
      "PARAM",
      [
        "storage",
        "00ca6fd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00561b30",
      "READ",
      [
        "storage",
        "00caad10",
        null,
        "undefined1"
      ]
    ],
    [
      "00561b3c",
      "READ",
      [
        "storage",
        "00caad00",
        null,
        "undefined8"
      ]
    ],
    [
      "00561b5c",
      "PARAM",
      [
        "storage",
        "00caad10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md#insn-0055f930) · [`0055f95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md#insn-0055f95c) · [`0055f968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md#insn-0055f968)
- 新版 [`00561b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b18.md#insn-00561b60) · [`00561b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b18.md#insn-00561b8c) · [`00561b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561b18.md#insn-00561b98)

~~~diff
- 0055f930 ["INT_ADD", "register:40f0:8", ["const:55f930:8", "const:4:8"]]
- 0055f930 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00561b60 ["INT_ADD", "register:40f0:8", ["const:561b60:8", "const:4:8"]]
+ 00561b60 ["CALL", null, ["callee:00c5caa0:8"]]
- 0055f930 bytes 14e61b94
+ 00561b60 bytes d0eb1b94
- 0055f95c ["INT_ADD", "register:40f0:8", ["const:55f95c:8", "const:4:8"]]
- 0055f95c ["CALL", null, ["callee:00c5ca80:8"]]
+ 00561b8c ["INT_ADD", "register:40f0:8", ["const:561b8c:8", "const:4:8"]]
+ 00561b8c ["CALL", null, ["callee:00c5ca80:8"]]
- 0055f95c bytes 01e61b94
+ 00561b8c bytes bdeb1b94
- 0055f968 ["INT_ADD", "register:40f0:8", ["const:55f968:8", "const:4:8"]]
- 0055f968 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00561b98 ["INT_ADD", "register:40f0:8", ["const:561b98:8", "const:4:8"]]
+ 00561b98 ["CALL", null, ["callee:00c5cac0:8"]]
- 0055f968 bytes 0ee61b94
+ 00561b98 bytes caeb1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e90bee4f6b7ae389a44e9752f41f0d6d"></a>

### [`0055f988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f988.md) → [`00561bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561bb8.md) FUN_00561bb8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a77094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a77/00a77094.md) · 呼出先 5件 [`00560730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560730.md) [`005607d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00a7a3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7a/00a7a3ec.md) · 呼出先 5件 [`00562960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562960.md) [`00562a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/00562a08.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 69.44% / 新版 69.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00561c04",
      "incomplete_value": false,
      "site": "00561c08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f9d4",
      "incomplete_value": false,
      "site": "0055f9d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:fd0:8"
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
      "definition_site": "00561c20",
      "incomplete_value": false,
      "site": "00561c34",
      "value": [
        "leaf",
        "const:562a08:8"
      ]
    },
    "old": {
      "definition_site": "0055f9f0",
      "incomplete_value": false,
      "site": "0055fa04",
      "value": [
        "leaf",
        "const:5607d8:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00561c28",
      "incomplete_value": false,
      "site": "00561c34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:caa000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0055f9f8",
      "incomplete_value": false,
      "site": "0055fa04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:ca6000:8"
          ],
          [
            "leaf",
            "const:fc0:8"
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
      "00561bd0",
      "READ",
      [
        "storage",
        "00ca6fd0",
        null,
        "undefined1"
      ]
    ],
    [
      "00561be4",
      "READ",
      [
        "storage",
        "00ca6fc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00561c04",
      "PARAM",
      [
        "storage",
        "00ca6fd0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00561bd0",
      "READ",
      [
        "storage",
        "00caad10",
        null,
        "undefined1"
      ]
    ],
    [
      "00561be4",
      "READ",
      [
        "storage",
        "00caad00",
        null,
        "undefined8"
      ]
    ],
    [
      "00561c04",
      "PARAM",
      [
        "storage",
        "00caad10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055f9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f988.md#insn-0055f9d8) · [`0055fa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f988.md#insn-0055fa04) · [`0055fa10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f988.md#insn-0055fa10)
- 新版 [`00561c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561bb8.md#insn-00561c08) · [`00561c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561bb8.md#insn-00561c34) · [`00561c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561bb8.md#insn-00561c40)

~~~diff
- 0055f9d8 ["INT_ADD", "register:40f0:8", ["const:55f9d8:8", "const:4:8"]]
- 0055f9d8 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00561c08 ["INT_ADD", "register:40f0:8", ["const:561c08:8", "const:4:8"]]
+ 00561c08 ["CALL", null, ["callee:00c5caa0:8"]]
- 0055f9d8 bytes eae51b94
+ 00561c08 bytes a6eb1b94
- 0055fa04 ["INT_ADD", "register:40f0:8", ["const:55fa04:8", "const:4:8"]]
- 0055fa04 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00561c34 ["INT_ADD", "register:40f0:8", ["const:561c34:8", "const:4:8"]]
+ 00561c34 ["CALL", null, ["callee:00c5ca80:8"]]
- 0055fa04 bytes d7e51b94
+ 00561c34 bytes 93eb1b94
- 0055fa10 ["INT_ADD", "register:40f0:8", ["const:55fa10:8", "const:4:8"]]
- 0055fa10 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00561c40 ["INT_ADD", "register:40f0:8", ["const:561c40:8", "const:4:8"]]
+ 00561c40 ["CALL", null, ["callee:00c5cac0:8"]]
- 0055fa10 bytes e4e51b94
+ 00561c40 bytes a0eb1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11e523594939ebbc03b117251f68299c"></a>

### [`0055fa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fa38.md) → [`00561c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561c68.md) FUN_00561c68

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`0055fbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fbd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592e0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00561e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md) [`00c5cc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc00.md)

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
      "definition_site": "00561d10",
      "incomplete_value": true,
      "site": "00561d14",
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
      "definition_site": "0055fae0",
      "incomplete_value": true,
      "site": "0055fae4",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00561c98",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "00561ca0",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "00561cb4",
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
      "00561c98",
      "READ",
      [
        "storage",
        "00c9fcd8",
        null,
        "pointer"
      ]
    ],
    [
      "00561ca0",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ],
    [
      "00561cb4",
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

- 旧版 [`0055fa5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fa38.md#insn-0055fa5c) · [`0055fa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fa38.md#insn-0055fa60) · [`0055fa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fa38.md#insn-0055fa68)
- 新版 [`00561c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561c68.md#insn-00561c8c) · [`00561c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561c68.md#insn-00561c90) · [`00561c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561c68.md#insn-00561c98)

~~~diff
- 0055fa5c ["COPY", "register:40c8:8", ["const:c9b000:8"]]
+ 00561c8c ["COPY", "register:40c8:8", ["const:c9f000:8"]]
- 0055fa5c bytes f9390090
+ 00561c8c bytes f93900d0
- 0055fa60 ["COPY", "register:40c0:8", ["const:c9b000:8"]]
+ 00561c90 ["COPY", "register:40c0:8", ["const:c9f000:8"]]
- 0055fa60 bytes f8390090
+ 00561c90 bytes f83900d0
- 0055fa68 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:fb8:8"]]
- 0055fa68 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00561c98 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:cd8:8"]]
+ 00561c98 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 0055fa68 bytes 39df47f9
+ 00561c98 bytes 396f46f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0829bbd68d88994a334a8b29b0d3b40"></a>

### [`0055fbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fbd8.md) → [`00561e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561e08.md) FUN_00561e08

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0055fa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fa38.md) · 呼出先 6件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59530.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md)
- 新版 呼出元 1件 [`00561c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561c68.md) · 呼出先 6件 [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ce50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce50.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.28% / 新版 97.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00561e74",
      "incomplete_value": true,
      "site": "00561e78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0055fc44",
      "incomplete_value": true,
      "site": "0055fc48",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00561ed0",
      "incomplete_value": true,
      "site": "00561ed4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0055fca0",
      "incomplete_value": true,
      "site": "0055fca4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00561f20",
      "incomplete_value": true,
      "site": "00561f24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0055fcf0",
      "incomplete_value": true,
      "site": "0055fcf4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00561e74",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00561e74",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00561ed0",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00561e74",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00561e74",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00561ed0",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0055fc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fbd8.md#insn-0055fc48) · [`0055fca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fbd8.md#insn-0055fca4) · [`0055fcf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055fbd8.md#insn-0055fcf4)
- 新版 [`00561e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561e08.md#insn-00561e78) · [`00561ed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561e08.md#insn-00561ed4) · [`00561f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00561/00561e08.md#insn-00561f24)

~~~diff
- 0055fc48 ["INT_ADD", "register:40f0:8", ["const:55fc48:8", "const:4:8"]]
- 0055fc48 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00561e78 ["INT_ADD", "register:40f0:8", ["const:561e78:8", "const:4:8"]]
+ 00561e78 ["CALL", null, ["callee:00c5ced0:8"]]
- 0055fc48 bytes 5ae61b94
+ 00561e78 bytes 16ec1b94
- 0055fca4 ["INT_ADD", "register:40f0:8", ["const:55fca4:8", "const:4:8"]]
- 0055fca4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00561ed4 ["INT_ADD", "register:40f0:8", ["const:561ed4:8", "const:4:8"]]
+ 00561ed4 ["CALL", null, ["callee:00c5ced0:8"]]
- 0055fca4 bytes 43e61b94
+ 00561ed4 bytes ffeb1b94
- 0055fcf4 ["INT_ADD", "register:40f0:8", ["const:55fcf4:8", "const:4:8"]]
- 0055fcf4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00561f24 ["INT_ADD", "register:40f0:8", ["const:561f24:8", "const:4:8"]]
+ 00561f24 ["CALL", null, ["callee:00c5ced0:8"]]
- 0055fcf4 bytes 2fe61b94
+ 00561f24 bytes ebeb1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6fbe1e3ae8946a8fd829556448ca81a6"></a>

### [`005603b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005603b0.md) → [`005625e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005625e0.md) FUN_005625e0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`005602c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005602c8.md) [`00597b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597b2c.md) · 呼出先 4件 [`005485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005485c8.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c59520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59520.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)
- 新版 呼出元 2件 [`005624f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005624f8.md) [`00599d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d5c.md) · 呼出先 4件 [`0054a7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a7f8.md) [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md) [`00c5ce40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce40.md) [`00c5d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d080.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 80.70% / 新版 80.70%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00562624",
      "incomplete_value": true,
      "site": "00562624",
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
      "definition_site": "005603f4",
      "incomplete_value": true,
      "site": "005603f4",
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0056261c",
      "incomplete_value": true,
      "site": "00562628",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005603ec",
      "incomplete_value": true,
      "site": "005603f8",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00562634",
      "incomplete_value": true,
      "site": "00562634",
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
      "definition_site": "00560404",
      "incomplete_value": true,
      "site": "00560404",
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
    "ordinal": 14,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00562604",
      "READ",
      [
        "storage",
        "00c9c5c0",
        null,
        "pointer"
      ]
    ],
    [
      "00562608",
      "READ",
      [
        "storage",
        "00c9c5b8",
        null,
        "pointer"
      ]
    ],
    [
      "0056261c",
      "READ",
      [
        "storage",
        "00c945a8",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "00562604",
      "READ",
      [
        "storage",
        "00ca02e0",
        null,
        "pointer"
      ]
    ],
    [
      "00562608",
      "READ",
      [
        "storage",
        "00ca02d8",
        null,
        "pointer"
      ]
    ],
    [
      "0056261c",
      "READ",
      [
        "storage",
        "00c982c8",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005603c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005603b0.md#insn-005603c8) · [`005603cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005603b0.md#insn-005603cc) · [`005603d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005603b0.md#insn-005603d4)
- 新版 [`005625f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005625e0.md#insn-005625f8) · [`005625fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005625e0.md#insn-005625fc) · [`00562604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00562/005625e0.md#insn-00562604)

~~~diff
- 005603c8 ["COPY", "register:40c8:8", ["const:c9c000:8"]]
+ 005625f8 ["COPY", "register:40c8:8", ["const:ca0000:8"]]
- 005603c8 bytes f9390090
+ 005625f8 bytes f93900d0
- 005603cc ["COPY", "register:40c0:8", ["const:c9c000:8"]]
+ 005625fc ["COPY", "register:40c0:8", ["const:ca0000:8"]]
- 005603cc bytes f8390090
+ 005625fc bytes f83900d0
- 005603d4 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:5c0:8"]]
- 005603d4 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 00562604 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:2e0:8"]]
+ 00562604 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 005603d4 bytes 39e342f9
+ 00562604 bytes 397341f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

