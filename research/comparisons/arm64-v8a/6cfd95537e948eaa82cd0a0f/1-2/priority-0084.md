# v16.0.4 → v16.1.0 · 最優先の変更候補 (84)

[一覧の目次](README.md)

<a id="compare-1761fab02dc9a880513ea3c3a32a64f9"></a>

### [`00c433e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md) → [`00c46d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46d20.md) FUN_00c46d20

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 3件 [`00c4a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 3件 [`00c4e1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e1ac.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.49% / 新版 97.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c46f4c",
      "incomplete_value": false,
      "site": "00c46f4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43610",
      "incomplete_value": false,
      "site": "00c43610",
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
            "const:970:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c46f74",
      "incomplete_value": false,
      "site": "00c46f74",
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
            "const:bb1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43638",
      "incomplete_value": false,
      "site": "00c43638",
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
            "const:ee5:8"
          ]
        ]
      ]
    },
    "ordinal": 24,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c47024",
      "incomplete_value": false,
      "site": "00c47024",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c436e8",
      "incomplete_value": false,
      "site": "00c436e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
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
      "00c46f4c",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c46f74",
      "DATA",
      [
        "storage",
        "002c0ee5",
        null,
        null
      ]
    ],
    [
      "00c47024",
      "DATA",
      [
        "storage",
        "00c99ae0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c46f4c",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c46f74",
      "DATA",
      [
        "storage",
        "002c1bb1",
        null,
        null
      ]
    ],
    [
      "00c47024",
      "DATA",
      [
        "storage",
        "00c9d800",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c435e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md#insn-00c435e0) · [`00c43600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md#insn-00c43600) · [`00c43604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md#insn-00c43604)
- 新版 [`00c46f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46d20.md#insn-00c46f1c) · [`00c46f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46d20.md#insn-00c46f3c) · [`00c46f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46d20.md#insn-00c46f40)

~~~diff
- 00c435e0 ["INT_ADD", "register:40f0:8", ["const:c435e0:8", "const:4:8"]]
- 00c435e0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c46f1c ["INT_ADD", "register:40f0:8", ["const:c46f1c:8", "const:4:8"]]
+ 00c46f1c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c435e0 bytes 5c5f0094
+ 00c46f1c bytes 555f0094
- 00c43600 ["COPY", "register:4050:8", ["const:c98000:8"]]
+ 00c46f3c ["COPY", "register:4050:8", ["const:c9c000:8"]]
- 00c43600 bytes aa0200b0
+ 00c46f3c bytes aa0200d0
- 00c43604 ["COPY", "tmp:0:8", ["const:970:8"]]
- 00c43604 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c43604 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c43604 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c46f40 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 00c46f40 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c46f40 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c46f40 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c43604 bytes 4ac12591
+ 00c46f40 bytes 4a411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af052b5a7147964b1f2330b1d67fc3ec"></a>

### [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) → [`00c470dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c470dc.md) FUN_00c470dc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) · 呼出先 5件 [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c437a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c470dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c470dc.md) · 呼出先 5件 [`00c42c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c470dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c470dc.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.40% / 新版 97.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c471a4",
      "incomplete_value": false,
      "site": "00c471a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:950:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43868",
      "incomplete_value": false,
      "site": "00c43868",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:c30:8"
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
      "00c471a4",
      "DATA",
      [
        "storage",
        "00c99c30",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47254",
      "DATA",
      [
        "storage",
        "00c99c30",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47304",
      "DATA",
      [
        "storage",
        "00c99ca0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c471a4",
      "DATA",
      [
        "storage",
        "00c9d950",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47254",
      "DATA",
      [
        "storage",
        "00c9d950",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47304",
      "DATA",
      [
        "storage",
        "00c9d9c0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md#insn-00c43800) · [`00c43810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md#insn-00c43810) · [`00c43838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c437a0.md#insn-00c43838)
- 新版 [`00c4713c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c470dc.md#insn-00c4713c) · [`00c4714c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c470dc.md#insn-00c4714c) · [`00c47174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c470dc.md#insn-00c47174)

~~~diff
- 00c43800 ["INT_ADD", "register:40f0:8", ["const:c43800:8", "const:4:8"]]
- 00c43800 ["CALL", null, ["callee:00c42c00:8"]]
+ 00c4713c ["INT_ADD", "register:40f0:8", ["const:c4713c:8", "const:4:8"]]
+ 00c4713c ["CALL", null, ["callee:00c42c00:8"]]
- 00c43800 bytes b1eeff97
+ 00c4713c bytes b1eeff97
- 00c43810 ["INT_ADD", "register:40f0:8", ["const:c43810:8", "const:4:8"]]
- 00c43810 ["CALL", null, ["local:b0:8"]]
+ 00c4714c ["INT_ADD", "register:40f0:8", ["const:c4714c:8", "const:4:8"]]
+ 00c4714c ["CALL", null, ["local:b0:8"]]
- 00c43810 bytes e4ffff97
+ 00c4714c bytes e4ffff97
- 00c43838 ["INT_ADD", "register:40f0:8", ["const:c43838:8", "const:4:8"]]
- 00c43838 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c47174 ["INT_ADD", "register:40f0:8", ["const:c47174:8", "const:4:8"]]
+ 00c47174 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c43838 bytes c65e0094
+ 00c47174 bytes bf5e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8eb3a358f729159d10bd251d722c524d"></a>

### [`00c43a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md) → [`00c47344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47344.md) FUN_00c47344

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c473a8",
      "incomplete_value": true,
      "site": "00c473a8",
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
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43a6c",
      "incomplete_value": true,
      "site": "00c43a6c",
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
            "const:d10:8"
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
      "00c473a8",
      "DATA",
      [
        "storage",
        "00c99d10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c473a8",
      "DATA",
      [
        "storage",
        "00c9da30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md#insn-00c43a3c) · [`00c43a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md#insn-00c43a5c) · [`00c43a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43a08.md#insn-00c43a60)
- 新版 [`00c47378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47344.md#insn-00c47378) · [`00c47398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47344.md#insn-00c47398) · [`00c4739c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47344.md#insn-00c4739c)

~~~diff
- 00c43a3c ["INT_ADD", "register:40f0:8", ["const:c43a3c:8", "const:4:8"]]
- 00c43a3c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c47378 ["INT_ADD", "register:40f0:8", ["const:c47378:8", "const:4:8"]]
+ 00c47378 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c43a3c bytes 455e0094
+ 00c47378 bytes 3e5e0094
- 00c43a5c ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c47398 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c43a5c bytes a80200d0
+ 00c47398 bytes a80200d0
- 00c43a60 ["COPY", "tmp:0:8", ["const:d10:8"]]
- 00c43a60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c43a60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c43a60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4739c ["COPY", "tmp:0:8", ["const:a30:8"]]
+ 00c4739c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4739c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4739c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c43a60 bytes 08413491
+ 00c4739c bytes 08c12891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8070a5f7ff3ff4ded383f6391acfef65"></a>

### [`00c43aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md) → [`00c473e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c473e8.md) FUN_00c473e8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 4件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 4件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.78% / 新版 97.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c47504",
      "incomplete_value": false,
      "site": "00c47504",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:aa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43bc8",
      "incomplete_value": false,
      "site": "00c43bc8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:d80:8"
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
      "00c47504",
      "DATA",
      [
        "storage",
        "00c99d80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c47504",
      "DATA",
      [
        "storage",
        "00c9daa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md#insn-00c43ac8) · [`00c43ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md#insn-00c43ad8) · [`00c43b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43aac.md#insn-00c43b94)
- 新版 [`00c47404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c473e8.md#insn-00c47404) · [`00c47414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c473e8.md#insn-00c47414) · [`00c474d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c473e8.md#insn-00c474d0)

~~~diff
- 00c43ac8 ["INT_ADD", "register:40f0:8", ["const:c43ac8:8", "const:4:8"]]
- 00c43ac8 ["CALL", null, ["callee:00c3f91c:8"]]
+ 00c47404 ["INT_ADD", "register:40f0:8", ["const:c47404:8", "const:4:8"]]
+ 00c47404 ["CALL", null, ["callee:00c3f91c:8"]]
- 00c43ac8 bytes 46e1ff97
+ 00c47404 bytes 46e1ff97
- 00c43ad8 ["INT_ADD", "register:40f0:8", ["const:c43ad8:8", "const:4:8"]]
- 00c43ad8 ["CALL", null, ["callee:00c449cc:8"]]
+ 00c47414 ["INT_ADD", "register:40f0:8", ["const:c47414:8", "const:4:8"]]
+ 00c47414 ["CALL", null, ["callee:00c449cc:8"]]
- 00c43ad8 bytes 6ef5ff97
+ 00c47414 bytes 6ef5ff97
- 00c43b94 ["INT_ADD", "register:40f0:8", ["const:c43b94:8", "const:4:8"]]
- 00c43b94 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c474d0 ["INT_ADD", "register:40f0:8", ["const:c474d0:8", "const:4:8"]]
+ 00c474d0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c43b94 bytes ef5d0094
+ 00c474d0 bytes e85d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cc2332cab0bc8c2dc2cb59e5dfe76e7"></a>

### [`00c43c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md) → [`00c47550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47550.md) FUN_00c47550

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c475b8",
      "incomplete_value": false,
      "site": "00c475b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43c7c",
      "incomplete_value": false,
      "site": "00c43c7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:370:8"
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
      "definition_site": "00c475e4",
      "incomplete_value": false,
      "site": "00c475e4",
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
            "const:c5a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c43ca8",
      "incomplete_value": false,
      "site": "00c43ca8",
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
            "const:f05:8"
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
      "00c475b8",
      "DATA",
      [
        "storage",
        "00c99370",
        null,
        "undefined *"
      ]
    ],
    [
      "00c475e4",
      "DATA",
      [
        "storage",
        "002b7f05",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c475b8",
      "DATA",
      [
        "storage",
        "00c9d090",
        null,
        "undefined *"
      ]
    ],
    [
      "00c475e4",
      "DATA",
      [
        "storage",
        "002b8c5a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md#insn-00c43c4c) · [`00c43c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md#insn-00c43c6c) · [`00c43c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43c14.md#insn-00c43c70)
- 新版 [`00c47588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47550.md#insn-00c47588) · [`00c475a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47550.md#insn-00c475a8) · [`00c475ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47550.md#insn-00c475ac)

~~~diff
- 00c43c4c ["INT_ADD", "register:40f0:8", ["const:c43c4c:8", "const:4:8"]]
- 00c43c4c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c47588 ["INT_ADD", "register:40f0:8", ["const:c47588:8", "const:4:8"]]
+ 00c47588 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c43c4c bytes c15d0094
+ 00c47588 bytes ba5d0094
- 00c43c6c ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c475a8 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c43c6c bytes a80200d0
+ 00c475a8 bytes a80200d0
- 00c43c70 ["COPY", "tmp:0:8", ["const:370:8"]]
- 00c43c70 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c43c70 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c43c70 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c475ac ["COPY", "tmp:0:8", ["const:90:8"]]
+ 00c475ac ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c475ac ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c475ac ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c43c70 bytes 08c10d91
+ 00c475ac bytes 08410291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e500ff1ef9227f5fc6114809552c4a47"></a>

### [`00c43cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md) → [`00c47610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47610.md) FUN_00c47610

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 9件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 9件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.38% / 新版 98.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c47aa0",
      "incomplete_value": false,
      "site": "00c47aa0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:c60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44164",
      "incomplete_value": false,
      "site": "00c44164",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:f40:8"
          ]
        ]
      ]
    },
    "ordinal": 60,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c478fc",
      "DATA",
      [
        "storage",
        "00c99df0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47990",
      "DATA",
      [
        "storage",
        "00c99e60",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47990",
      "DATA",
      [
        "storage",
        "00c99ed0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c478fc",
      "DATA",
      [
        "storage",
        "00c9db10",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47990",
      "DATA",
      [
        "storage",
        "00c9db80",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47990",
      "DATA",
      [
        "storage",
        "00c9dbf0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c43d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md#insn-00c43d70) · [`00c43db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md#insn-00c43db8) · [`00c43de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c43cd4.md#insn-00c43de8)
- 新版 [`00c476ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47610.md#insn-00c476ac) · [`00c476f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47610.md#insn-00c476f4) · [`00c47724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47610.md#insn-00c47724)

~~~diff
- 00c43d70 ["INT_ADD", "register:40f0:8", ["const:c43d70:8", "const:4:8"]]
- 00c43d70 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c476ac ["INT_ADD", "register:40f0:8", ["const:c476ac:8", "const:4:8"]]
+ 00c476ac ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c43d70 bytes 985d0094
+ 00c476ac bytes 915d0094
- 00c43db8 ["INT_ADD", "register:40f0:8", ["const:c43db8:8", "const:4:8"]]
- 00c43db8 ["CALL", null, ["callee:00c3f91c:8"]]
+ 00c476f4 ["INT_ADD", "register:40f0:8", ["const:c476f4:8", "const:4:8"]]
+ 00c476f4 ["CALL", null, ["callee:00c3f91c:8"]]
- 00c43db8 bytes 8ae0ff97
+ 00c476f4 bytes 8ae0ff97
- 00c43de8 ["INT_ADD", "register:40f0:8", ["const:c43de8:8", "const:4:8"]]
- 00c43de8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c47724 ["INT_ADD", "register:40f0:8", ["const:c47724:8", "const:4:8"]]
+ 00c47724 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c43de8 bytes 5a5d0094
+ 00c47724 bytes 535d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-601428e4108ae4425415ed1e5a2f0eb4"></a>

### [`00c441a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md) → [`00c47ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47ae0.md) FUN_00c47ae0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 8件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 8件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.59% / 新版 98.59%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c47dc4",
      "incomplete_value": true,
      "site": "00c47dc4",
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
            "const:cd0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44488",
      "incomplete_value": true,
      "site": "00c44488",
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
            "const:fb0:8"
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
      "00c47bec",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47dc4",
      "DATA",
      [
        "storage",
        "00c99fb0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c47bec",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c47dc4",
      "DATA",
      [
        "storage",
        "00c9dcd0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c441cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md#insn-00c441cc) · [`00c441dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md#insn-00c441dc) · [`00c44270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c441a4.md#insn-00c44270)
- 新版 [`00c47b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47ae0.md#insn-00c47b08) · [`00c47b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47ae0.md#insn-00c47b18) · [`00c47bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c47/00c47ae0.md#insn-00c47bac)

~~~diff
- 00c441cc ["INT_ADD", "register:40f0:8", ["const:c441cc:8", "const:4:8"]]
- 00c441cc ["CALL", null, ["callee:00c3f91c:8"]]
+ 00c47b08 ["INT_ADD", "register:40f0:8", ["const:c47b08:8", "const:4:8"]]
+ 00c47b08 ["CALL", null, ["callee:00c3f91c:8"]]
- 00c441cc bytes 85dfff97
+ 00c47b08 bytes 85dfff97
- 00c441dc ["INT_ADD", "register:40f0:8", ["const:c441dc:8", "const:4:8"]]
- 00c441dc ["CALL", null, ["callee:00c449cc:8"]]
+ 00c47b18 ["INT_ADD", "register:40f0:8", ["const:c47b18:8", "const:4:8"]]
+ 00c47b18 ["CALL", null, ["callee:00c449cc:8"]]
- 00c441dc bytes adf3ff97
+ 00c47b18 bytes adf3ff97
- 00c44270 ["COPY", "register:40e0:8", ["const:c98000:8"]]
+ 00c47bac ["COPY", "register:40e0:8", ["const:c9c000:8"]]
- 00c44270 bytes bc020090
+ 00c47bac bytes bc0200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-415cc7b8365912b8a049a17826902462"></a>

### [`00c446ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md) → [`00c48028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48028.md) FUN_00c48028

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c4808c",
      "incomplete_value": false,
      "site": "00c4808c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44750",
      "incomplete_value": false,
      "site": "00c44750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:90:8"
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
      "00c4808c",
      "DATA",
      [
        "storage",
        "00c9a090",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4808c",
      "DATA",
      [
        "storage",
        "00c9ddb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c44720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md#insn-00c44720) · [`00c44740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md#insn-00c44740) · [`00c44744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c446ec.md#insn-00c44744)
- 新版 [`00c4805c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48028.md#insn-00c4805c) · [`00c4807c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48028.md#insn-00c4807c) · [`00c48080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48028.md#insn-00c48080)

~~~diff
- 00c44720 ["INT_ADD", "register:40f0:8", ["const:c44720:8", "const:4:8"]]
- 00c44720 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4805c ["INT_ADD", "register:40f0:8", ["const:c4805c:8", "const:4:8"]]
+ 00c4805c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c44720 bytes 0c5b0094
+ 00c4805c bytes 055b0094
- 00c44740 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c4807c ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c44740 bytes a80200d0
+ 00c4807c bytes a80200b0
- 00c44744 ["COPY", "tmp:0:8", ["const:90:8"]]
- 00c44744 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c44744 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c44744 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c48080 ["COPY", "tmp:0:8", ["const:db0:8"]]
+ 00c48080 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48080 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48080 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c44744 bytes 08410291
+ 00c48080 bytes 08c13691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-579eaaee121b5cf92e91f4484fad9f19"></a>

### [`00c44788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md) → [`00c480c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c480c4.md) FUN_00c480c4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4812c",
      "incomplete_value": false,
      "site": "00c4812c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:a30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c447f0",
      "incomplete_value": false,
      "site": "00c447f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:d10:8"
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
      "00c4812c",
      "DATA",
      [
        "storage",
        "00c99d10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4812c",
      "DATA",
      [
        "storage",
        "00c9da30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c447c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md#insn-00c447c0) · [`00c447e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md#insn-00c447e0) · [`00c447e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44788.md#insn-00c447e4)
- 新版 [`00c480fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c480c4.md#insn-00c480fc) · [`00c4811c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c480c4.md#insn-00c4811c) · [`00c48120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c480c4.md#insn-00c48120)

~~~diff
- 00c447c0 ["INT_ADD", "register:40f0:8", ["const:c447c0:8", "const:4:8"]]
- 00c447c0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c480fc ["INT_ADD", "register:40f0:8", ["const:c480fc:8", "const:4:8"]]
+ 00c480fc ["CALL", null, ["callee:00c5ec70:8"]]
- 00c447c0 bytes e45a0094
+ 00c480fc bytes dd5a0094
- 00c447e0 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4811c ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c447e0 bytes a80200b0
+ 00c4811c bytes a80200b0
- 00c447e4 ["COPY", "tmp:0:8", ["const:d10:8"]]
- 00c447e4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c447e4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c447e4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c48120 ["COPY", "tmp:0:8", ["const:a30:8"]]
+ 00c48120 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48120 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48120 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c447e4 bytes 08413491
+ 00c48120 bytes 08c12891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7494f37747419188e13f5ea46795c2b5"></a>

### [`00c448e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md) → [`00c4821c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c4821c.md) FUN_00c4821c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c48280",
      "incomplete_value": true,
      "site": "00c48280",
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
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44944",
      "incomplete_value": true,
      "site": "00c44944",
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
            "const:100:8"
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
      "00c48280",
      "DATA",
      [
        "storage",
        "00c9a100",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c48280",
      "DATA",
      [
        "storage",
        "00c9de20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c44914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md#insn-00c44914) · [`00c44934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md#insn-00c44934) · [`00c44938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c448e0.md#insn-00c44938)
- 新版 [`00c48250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c4821c.md#insn-00c48250) · [`00c48270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c4821c.md#insn-00c48270) · [`00c48274`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c4821c.md#insn-00c48274)

~~~diff
- 00c44914 ["INT_ADD", "register:40f0:8", ["const:c44914:8", "const:4:8"]]
- 00c44914 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c48250 ["INT_ADD", "register:40f0:8", ["const:c48250:8", "const:4:8"]]
+ 00c48250 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c44914 bytes 8f5a0094
+ 00c48250 bytes 885a0094
- 00c44934 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c48270 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c44934 bytes a80200d0
+ 00c48270 bytes a80200b0
- 00c44938 ["COPY", "tmp:0:8", ["const:100:8"]]
- 00c44938 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c44938 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c44938 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c48274 ["COPY", "tmp:0:8", ["const:e20:8"]]
+ 00c48274 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48274 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48274 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c44938 bytes 08010491
+ 00c48274 bytes 08813891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-785951625cf15133da755a981b3381ff"></a>

### [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) → [`00c482bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md) FUN_00c482bc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 7件 [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c3fda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fda8.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 7件 [`00c42c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md) [`00c43214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md) [`00c436e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c436e4.md) [`00c50278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md) [`00c503fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.34% / 新版 97.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c48390",
      "incomplete_value": false,
      "site": "00c48390",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44a54",
      "incomplete_value": false,
      "site": "00c44a54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:330:8"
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
      "definition_site": "00c48690",
      "incomplete_value": false,
      "site": "00c48690",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44d54",
      "incomplete_value": false,
      "site": "00c44d54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "ordinal": 54,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c48760",
      "incomplete_value": false,
      "site": "00c48760",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c44e24",
      "incomplete_value": false,
      "site": "00c44e24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:330:8"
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
      "00c48390",
      "DATA",
      [
        "storage",
        "00c9a330",
        null,
        "undefined *"
      ]
    ],
    [
      "00c484c4",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ],
    [
      "00c48508",
      "DATA",
      [
        "storage",
        "00c9a170",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c48390",
      "DATA",
      [
        "storage",
        "00c9e050",
        null,
        "undefined *"
      ]
    ],
    [
      "00c484c4",
      "DATA",
      [
        "storage",
        "00c9e590",
        null,
        "undefined *"
      ]
    ],
    [
      "00c48508",
      "DATA",
      [
        "storage",
        "00c9de90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c449f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md#insn-00c449f8) · [`00c44a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md#insn-00c44a20) · [`00c44a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md#insn-00c44a44)
- 新版 [`00c48334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md#insn-00c48334) · [`00c4835c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md#insn-00c4835c) · [`00c48380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md#insn-00c48380)

~~~diff
- 00c449f8 ["INT_ADD", "register:40f0:8", ["const:c449f8:8", "const:4:8"]]
- 00c449f8 ["CALL", null, ["callee:00c503fc:8"]]
+ 00c48334 ["INT_ADD", "register:40f0:8", ["const:c48334:8", "const:4:8"]]
+ 00c48334 ["CALL", null, ["callee:00c503fc:8"]]
- 00c449f8 bytes 32200094
+ 00c48334 bytes 32200094
- 00c44a20 ["INT_ADD", "register:40f0:8", ["const:c44a20:8", "const:4:8"]]
- 00c44a20 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4835c ["INT_ADD", "register:40f0:8", ["const:c4835c:8", "const:4:8"]]
+ 00c4835c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c44a20 bytes 4c5a0094
+ 00c4835c bytes 455a0094
- 00c44a44 ["COPY", "register:4050:8", ["const:c9a000:8"]]
+ 00c48380 ["COPY", "register:4050:8", ["const:c9e000:8"]]
- 00c44a44 bytes aa0200d0
+ 00c48380 bytes aa0200d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f094736d3fbcfb43bddf4dd56c618b22"></a>

### [`00c44ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md) → [`00c48930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48930.md) FUN_00c48930

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.08% / 新版 96.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c489a4",
      "incomplete_value": false,
      "site": "00c489a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c45068",
      "incomplete_value": false,
      "site": "00c45068",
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
            "const:ea0:8"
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
      "00c489a4",
      "DATA",
      [
        "storage",
        "00c98ea0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c489a4",
      "DATA",
      [
        "storage",
        "00c9cbc0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c45038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md#insn-00c45038) · [`00c45058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md#insn-00c45058) · [`00c4505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44ff4.md#insn-00c4505c)
- 新版 [`00c48974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48930.md#insn-00c48974) · [`00c48994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48930.md#insn-00c48994) · [`00c48998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48930.md#insn-00c48998)

~~~diff
- 00c45038 ["INT_ADD", "register:40f0:8", ["const:c45038:8", "const:4:8"]]
- 00c45038 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c48974 ["INT_ADD", "register:40f0:8", ["const:c48974:8", "const:4:8"]]
+ 00c48974 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c45038 bytes c6580094
+ 00c48974 bytes bf580094
- 00c45058 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c48994 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c45058 bytes 880200f0
+ 00c48994 bytes a8020090
- 00c4505c ["COPY", "tmp:0:8", ["const:ea0:8"]]
- 00c4505c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4505c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4505c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c48998 ["COPY", "tmp:0:8", ["const:bc0:8"]]
+ 00c48998 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48998 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48998 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4505c bytes 08813a91
+ 00c48998 bytes 08012f91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49f4eade12c9109498d1d0e6de651a16"></a>

### [`00c455d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md) → [`00c48f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48f10.md) FUN_00c48f10

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c48f80",
      "incomplete_value": false,
      "site": "00c48f80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:c30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c45644",
      "incomplete_value": false,
      "site": "00c45644",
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
            "const:f10:8"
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
      "00c48f80",
      "DATA",
      [
        "storage",
        "00c98f10",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c48f80",
      "DATA",
      [
        "storage",
        "00c9cc30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c45614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md#insn-00c45614) · [`00c45634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md#insn-00c45634) · [`00c45638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c455d4.md#insn-00c45638)
- 新版 [`00c48f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48f10.md#insn-00c48f50) · [`00c48f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48f10.md#insn-00c48f70) · [`00c48f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c48f10.md#insn-00c48f74)

~~~diff
- 00c45614 ["INT_ADD", "register:40f0:8", ["const:c45614:8", "const:4:8"]]
- 00c45614 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c48f50 ["INT_ADD", "register:40f0:8", ["const:c48f50:8", "const:4:8"]]
+ 00c48f50 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c45614 bytes 4f570094
+ 00c48f50 bytes 48570094
- 00c45634 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c48f70 ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c45634 bytes 880200f0
+ 00c48f70 bytes a8020090
- 00c45638 ["COPY", "tmp:0:8", ["const:f10:8"]]
- 00c45638 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c45638 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c45638 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c48f74 ["COPY", "tmp:0:8", ["const:c30:8"]]
+ 00c48f74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48f74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c48f74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c45638 bytes 08413c91
+ 00c48f74 bytes 08c13091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0dc23cc553cafc7d917bcd697403638"></a>

### [`00c4754c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md) → [`00c4ae88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ae88.md) FUN_00c4ae88

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 3件 [`00c3bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bea0.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 3件 [`00c3f7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f7dc.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c4af30",
      "incomplete_value": false,
      "site": "00c4af30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:100:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c475f4",
      "incomplete_value": false,
      "site": "00c475f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:3e0:8"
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
      "00c4af30",
      "DATA",
      [
        "storage",
        "00c993e0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4af30",
      "DATA",
      [
        "storage",
        "00c9d100",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md#insn-00c47574) · [`00c475bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md#insn-00c475bc) · [`00c475ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4754c.md#insn-00c475ec)
- 新版 [`00c4aeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ae88.md#insn-00c4aeb0) · [`00c4aef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ae88.md#insn-00c4aef8) · [`00c4af28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4ae88.md#insn-00c4af28)

~~~diff
- 00c47574 ["INT_ADD", "register:40f0:8", ["const:c47574:8", "const:4:8"]]
- 00c47574 ["CALL", null, ["callee:00c3f7dc:8"]]
+ 00c4aeb0 ["INT_ADD", "register:40f0:8", ["const:c4aeb0:8", "const:4:8"]]
+ 00c4aeb0 ["CALL", null, ["callee:00c3f7dc:8"]]
- 00c47574 bytes 4bd2ff97
+ 00c4aeb0 bytes 4bd2ff97
- 00c475bc ["INT_ADD", "register:40f0:8", ["const:c475bc:8", "const:4:8"]]
- 00c475bc ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4aef8 ["INT_ADD", "register:40f0:8", ["const:c4aef8:8", "const:4:8"]]
+ 00c4aef8 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c475bc bytes 654f0094
+ 00c4aef8 bytes 5e4f0094
- 00c475ec ["COPY", "register:4048:8", ["const:c99000:8"]]
+ 00c4af28 ["COPY", "register:4048:8", ["const:c9d000:8"]]
- 00c475ec bytes 890200d0
+ 00c4af28 bytes 890200f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-820ff7a9e04e61c178c92ad6acc45760"></a>

### [`00c47640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md) → [`00c4af7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4af7c.md) FUN_00c4af7c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c4afec",
      "incomplete_value": false,
      "site": "00c4aff8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:170:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c476b0",
      "incomplete_value": false,
      "site": "00c476bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:450:8"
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
      "00c4aff8",
      "DATA",
      [
        "storage",
        "00c99450",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4aff8",
      "DATA",
      [
        "storage",
        "00c9d170",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md#insn-00c47674) · [`00c476ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md#insn-00c476ac) · [`00c476b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47640.md#insn-00c476b0)
- 新版 [`00c4afb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4af7c.md#insn-00c4afb0) · [`00c4afe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4af7c.md#insn-00c4afe8) · [`00c4afec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4a/00c4af7c.md#insn-00c4afec)

~~~diff
- 00c47674 ["INT_ADD", "register:40f0:8", ["const:c47674:8", "const:4:8"]]
- 00c47674 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4afb0 ["INT_ADD", "register:40f0:8", ["const:c4afb0:8", "const:4:8"]]
+ 00c4afb0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c47674 bytes 374f0094
+ 00c4afb0 bytes 304f0094
- 00c476ac ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4afe8 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c476ac bytes 880200d0
+ 00c4afe8 bytes 880200f0
- 00c476b0 ["COPY", "tmp:0:8", ["const:450:8"]]
- 00c476b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c476b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c476b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4afec ["COPY", "tmp:0:8", ["const:170:8"]]
+ 00c4afec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4afec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4afec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c476b0 bytes 08411191
+ 00c4afec bytes 08c10591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcac2171cef0cd0244d40375842b1edc"></a>

### [`00c476e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md) → [`00c4b024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b024.md) FUN_00c4b024

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4b088",
      "incomplete_value": false,
      "site": "00c4b088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:330:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4774c",
      "incomplete_value": false,
      "site": "00c4774c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:610:8"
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
      "00c4b088",
      "DATA",
      [
        "storage",
        "00c99610",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4b088",
      "DATA",
      [
        "storage",
        "00c9d330",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4771c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md#insn-00c4771c) · [`00c4773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md#insn-00c4773c) · [`00c47740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c476e8.md#insn-00c47740)
- 新版 [`00c4b058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b024.md#insn-00c4b058) · [`00c4b078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b024.md#insn-00c4b078) · [`00c4b07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b024.md#insn-00c4b07c)

~~~diff
- 00c4771c ["INT_ADD", "register:40f0:8", ["const:c4771c:8", "const:4:8"]]
- 00c4771c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4b058 ["INT_ADD", "register:40f0:8", ["const:c4b058:8", "const:4:8"]]
+ 00c4b058 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4771c bytes 0d4f0094
+ 00c4b058 bytes 064f0094
- 00c4773c ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4b078 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c4773c bytes 880200d0
+ 00c4b078 bytes 880200d0
- 00c47740 ["COPY", "tmp:0:8", ["const:610:8"]]
- 00c47740 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c47740 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c47740 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4b07c ["COPY", "tmp:0:8", ["const:330:8"]]
+ 00c4b07c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4b07c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4b07c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c47740 bytes 08411891
+ 00c4b07c bytes 08c10c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1be9194426a91b7b4a1d0e072342eefa"></a>

### [`00c47788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md) → [`00c4b0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b0c4.md) FUN_00c4b0c4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 3件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4b130",
      "incomplete_value": false,
      "site": "00c4b130",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c477f4",
      "incomplete_value": false,
      "site": "00c477f4",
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
            "const:970:8"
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
      "00c4b130",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4b130",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c477bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md#insn-00c477bc) · [`00c477e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md#insn-00c477e4) · [`00c477e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47788.md#insn-00c477e8)
- 新版 [`00c4b0f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b0c4.md#insn-00c4b0f8) · [`00c4b120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b0c4.md#insn-00c4b120) · [`00c4b124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b0c4.md#insn-00c4b124)

~~~diff
- 00c477bc ["INT_ADD", "register:40f0:8", ["const:c477bc:8", "const:4:8"]]
- 00c477bc ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4b0f8 ["INT_ADD", "register:40f0:8", ["const:c4b0f8:8", "const:4:8"]]
+ 00c4b0f8 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c477bc bytes e54e0094
+ 00c4b0f8 bytes de4e0094
- 00c477e4 ["INT_ADD", "register:40f0:8", ["const:c477e4:8", "const:4:8"]]
- 00c477e4 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c4b120 ["INT_ADD", "register:40f0:8", ["const:c4b120:8", "const:4:8"]]
+ 00c4b120 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c477e4 bytes cb460094
+ 00c4b120 bytes c4460094
- 00c477e8 ["COPY", "register:4048:8", ["const:c98000:8"]]
+ 00c4b124 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 00c477e8 bytes 890200b0
+ 00c4b124 bytes 890200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4452b5b938801398590c62b115095614"></a>

### [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md) → [`00c4b170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b170.md) FUN_00c4b170

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 14件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md)
- 新版 呼出元 2件 [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 14件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c4c484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c484.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.20% / 新版 97.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4b290",
      "incomplete_value": false,
      "site": "00c4b290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c47954",
      "incomplete_value": false,
      "site": "00c47954",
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
            "const:970:8"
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
      "definition_site": "00c4b2b8",
      "incomplete_value": false,
      "site": "00c4b2b8",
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
            "const:a82:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4797c",
      "incomplete_value": false,
      "site": "00c4797c",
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
            "const:d6f:8"
          ]
        ]
      ]
    },
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4b444",
      "incomplete_value": false,
      "site": "00c4b444",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:3a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c47b08",
      "incomplete_value": false,
      "site": "00c47b08",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:680:8"
          ]
        ]
      ]
    },
    "ordinal": 45,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4b290",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4b2b8",
      "DATA",
      [
        "storage",
        "002b8d6f",
        null,
        "string"
      ]
    ],
    [
      "00c4b444",
      "DATA",
      [
        "storage",
        "00c99680",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4b290",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4b2b8",
      "DATA",
      [
        "storage",
        "002b9a82",
        null,
        "string"
      ]
    ],
    [
      "00c4b444",
      "DATA",
      [
        "storage",
        "00c9d3a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md#insn-00c47f48) · [`00c47f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md#insn-00c47f6c) · [`00c47924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md#insn-00c47924)
- 新版 [`00c4b884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b170.md#insn-00c4b884) · [`00c4b8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b170.md#insn-00c4b8a8) · [`00c4b260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b170.md#insn-00c4b260)

~~~diff
- 00c47f48 ["INT_ADD", "register:40f0:8", ["const:c47f48:8", "const:4:8"]]
- 00c47f48 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c4b884 ["INT_ADD", "register:40f0:8", ["const:c4b884:8", "const:4:8"]]
+ 00c4b884 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c47f48 bytes f6c4ff97
+ 00c4b884 bytes f6c4ff97
- 00c47f6c ["INT_ADD", "register:40f0:8", ["const:c47f6c:8", "const:4:8"]]
- 00c47f6c ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c4b8a8 ["INT_ADD", "register:40f0:8", ["const:c4b8a8:8", "const:4:8"]]
+ 00c4b8a8 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c47f6c bytes edc4ff97
+ 00c4b8a8 bytes edc4ff97
- 00c47924 ["INT_ADD", "register:40f0:8", ["const:c47924:8", "const:4:8"]]
- 00c47924 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4b260 ["INT_ADD", "register:40f0:8", ["const:c4b260:8", "const:4:8"]]
+ 00c4b260 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c47924 bytes 8b4e0094
+ 00c4b260 bytes 844e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f67474acbbeb255ce1f6576e2d43c7dd"></a>

### [`00c47fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md) → [`00c4b8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b8f0.md) FUN_00c4b8f0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4b954",
      "incomplete_value": false,
      "site": "00c4b954",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:720:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48018",
      "incomplete_value": false,
      "site": "00c48018",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:a00:8"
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
      "00c4b954",
      "DATA",
      [
        "storage",
        "00c99a00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4b954",
      "DATA",
      [
        "storage",
        "00c9d720",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c47fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md#insn-00c47fe8) · [`00c48008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md#insn-00c48008) · [`00c4800c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47fb4.md#insn-00c4800c)
- 新版 [`00c4b924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b8f0.md#insn-00c4b924) · [`00c4b944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b8f0.md#insn-00c4b944) · [`00c4b948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b8f0.md#insn-00c4b948)

~~~diff
- 00c47fe8 ["INT_ADD", "register:40f0:8", ["const:c47fe8:8", "const:4:8"]]
- 00c47fe8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4b924 ["INT_ADD", "register:40f0:8", ["const:c4b924:8", "const:4:8"]]
+ 00c4b924 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c47fe8 bytes da4c0094
+ 00c4b924 bytes d34c0094
- 00c48008 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4b944 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c48008 bytes 880200b0
+ 00c4b944 bytes 880200d0
- 00c4800c ["COPY", "tmp:0:8", ["const:a00:8"]]
- 00c4800c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4800c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4800c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4b948 ["COPY", "tmp:0:8", ["const:720:8"]]
+ 00c4b948 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4b948 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4b948 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4800c bytes 08012891
+ 00c4b948 bytes 08811c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-37d6ae1aa05e0c6a9b1eda9421b2bf31"></a>

### [`00c48054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md) → [`00c4b990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b990.md) FUN_00c4b990

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c463a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c463a0.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4b9f8",
      "incomplete_value": false,
      "site": "00c4b9f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:790:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c480bc",
      "incomplete_value": false,
      "site": "00c480bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:a70:8"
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
      "00c4b9f8",
      "DATA",
      [
        "storage",
        "00c99a70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4b9f8",
      "DATA",
      [
        "storage",
        "00c9d790",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4808c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md#insn-00c4808c) · [`00c480ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md#insn-00c480ac) · [`00c480b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48054.md#insn-00c480b0)
- 新版 [`00c4b9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b990.md#insn-00c4b9c8) · [`00c4b9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b990.md#insn-00c4b9e8) · [`00c4b9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b990.md#insn-00c4b9ec)

~~~diff
- 00c4808c ["INT_ADD", "register:40f0:8", ["const:c4808c:8", "const:4:8"]]
- 00c4808c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4b9c8 ["INT_ADD", "register:40f0:8", ["const:c4b9c8:8", "const:4:8"]]
+ 00c4b9c8 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4808c bytes b14c0094
+ 00c4b9c8 bytes aa4c0094
- 00c480ac ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4b9e8 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c480ac bytes 880200b0
+ 00c4b9e8 bytes 880200d0
- 00c480b0 ["COPY", "tmp:0:8", ["const:a70:8"]]
- 00c480b0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c480b0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c480b0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4b9ec ["COPY", "tmp:0:8", ["const:790:8"]]
+ 00c4b9ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4b9ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4b9ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c480b0 bytes 08c12991
+ 00c4b9ec bytes 08411e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a501dc397a73457dee4eb19c865f16d6"></a>

### [`00c484a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md) → [`00c4bde0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bde0.md) FUN_00c4bde0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c62d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.08% / 新版 99.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c4bf04",
      "incomplete_value": false,
      "site": "00c4bf1c",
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
            "const:a7a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c485c8",
      "incomplete_value": false,
      "site": "00c485e0",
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
            "const:d67:8"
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
      "00c4bf04",
      "PARAM",
      [
        "storage",
        "002b8d67",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c4bf04",
      "PARAM",
      [
        "storage",
        "002b9a7a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c485e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md#insn-00c485e0) · [`00c485c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md#insn-00c485c4) · [`00c485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c484a4.md#insn-00c485c8)
- 新版 [`00c4bf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bde0.md#insn-00c4bf1c) · [`00c4bf00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bde0.md#insn-00c4bf00) · [`00c4bf04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bde0.md#insn-00c4bf04)

~~~diff
- 00c485e0 ["INT_ADD", "register:40f0:8", ["const:c485e0:8", "const:4:8"]]
- 00c485e0 ["CALL", null, ["callee:00c62d50:8"]]
+ 00c4bf1c ["INT_ADD", "register:40f0:8", ["const:c4bf1c:8", "const:4:8"]]
+ 00c4bf1c ["CALL", null, ["callee:00c62d50:8"]]
- 00c485e0 bytes 945b0094
+ 00c4bf1c bytes 8d5b0094
- 00c485c4 ["COPY", "register:4010:8", ["const:2b8000:8"]]
+ 00c4bf00 ["COPY", "register:4010:8", ["const:2b9000:8"]]
- 00c485c4 bytes 82b3ff90
+ 00c4bf00 bytes 62b3ffd0
- 00c485c8 ["COPY", "tmp:0:8", ["const:d67:8"]]
- 00c485c8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c485c8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c485c8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c4bf04 ["COPY", "tmp:0:8", ["const:a7a:8"]]
+ 00c4bf04 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4bf04 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4bf04 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c485c8 bytes 429c3591
+ 00c4bf04 bytes 42e82991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a79c67981b389eb296ee0ac68efb97f"></a>

### [`00c48660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md) → [`00c4bf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bf9c.md) FUN_00c4bf9c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c62d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.12% / 新版 99.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c4c0d8",
      "incomplete_value": false,
      "site": "00c4c0e8",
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
            "const:183:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4879c",
      "incomplete_value": false,
      "site": "00c487ac",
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
            "const:503:8"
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
      "00c4c0d8",
      "PARAM",
      [
        "storage",
        "002ac503",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c4c0d8",
      "PARAM",
      [
        "storage",
        "002ad183",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c487ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md#insn-00c487ac) · [`00c48798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md#insn-00c48798) · [`00c4879c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48660.md#insn-00c4879c)
- 新版 [`00c4c0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bf9c.md#insn-00c4c0e8) · [`00c4c0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bf9c.md#insn-00c4c0d4) · [`00c4c0d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4bf9c.md#insn-00c4c0d8)

~~~diff
- 00c487ac ["INT_ADD", "register:40f0:8", ["const:c487ac:8", "const:4:8"]]
- 00c487ac ["CALL", null, ["callee:00c62d50:8"]]
+ 00c4c0e8 ["INT_ADD", "register:40f0:8", ["const:c4c0e8:8", "const:4:8"]]
+ 00c4c0e8 ["CALL", null, ["callee:00c62d50:8"]]
- 00c487ac bytes 215b0094
+ 00c4c0e8 bytes 1a5b0094
- 00c48798 ["COPY", "register:4010:8", ["const:2ac000:8"]]
+ 00c4c0d4 ["COPY", "register:4010:8", ["const:2ad000:8"]]
- 00c48798 bytes 22b3ff90
+ 00c4c0d4 bytes 02b3ffb0
- 00c4879c ["COPY", "tmp:0:8", ["const:503:8"]]
- 00c4879c ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c4879c ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c4879c ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c4c0d8 ["COPY", "tmp:0:8", ["const:183:8"]]
+ 00c4c0d8 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4c0d8 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4c0d8 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c4879c bytes 420c1491
+ 00c4c0d8 bytes 420c0691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cbda853b6c3d4406cbc5abd047c5fdd"></a>

### [`00c4882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md) → [`00c4c168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c168.md) FUN_00c4c168

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5f430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f430.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c62d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62d50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.22% / 新版 99.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c4c2dc",
      "incomplete_value": false,
      "site": "00c4c2f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2ba000:8"
          ],
          [
            "leaf",
            "const:b69:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c489a0",
      "incomplete_value": false,
      "site": "00c489b4",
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
            "const:e35:8"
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
      "00c4c2dc",
      "PARAM",
      [
        "storage",
        "002b9e35",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c4c2dc",
      "PARAM",
      [
        "storage",
        "002bab69",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c489b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md#insn-00c489b4) · [`00c4899c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md#insn-00c4899c) · [`00c489a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c4882c.md#insn-00c489a0)
- 新版 [`00c4c2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c168.md#insn-00c4c2f0) · [`00c4c2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c168.md#insn-00c4c2d8) · [`00c4c2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c168.md#insn-00c4c2dc)

~~~diff
- 00c489b4 ["INT_ADD", "register:40f0:8", ["const:c489b4:8", "const:4:8"]]
- 00c489b4 ["CALL", null, ["callee:00c62d50:8"]]
+ 00c4c2f0 ["INT_ADD", "register:40f0:8", ["const:c4c2f0:8", "const:4:8"]]
+ 00c4c2f0 ["CALL", null, ["callee:00c62d50:8"]]
- 00c489b4 bytes 9f5a0094
+ 00c4c2f0 bytes 985a0094
- 00c4899c ["COPY", "register:4010:8", ["const:2b9000:8"]]
+ 00c4c2d8 ["COPY", "register:4010:8", ["const:2ba000:8"]]
- 00c4899c bytes 82b3ffb0
+ 00c4c2d8 bytes 62b3ffd0
- 00c489a0 ["COPY", "tmp:0:8", ["const:e35:8"]]
- 00c489a0 ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
- 00c489a0 ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
- 00c489a0 ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
+ 00c4c2dc ["COPY", "tmp:0:8", ["const:b69:8"]]
+ 00c4c2dc ["INT_CARRY", "register:105:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4c2dc ["INT_SCARRY", "register:106:1", ["register:4010:8", "tmp:0:8"]]
+ 00c4c2dc ["INT_ADD", "tmp:1:8", ["register:4010:8", "tmp:0:8"]]
- 00c489a0 bytes 42d43891
+ 00c4c2dc bytes 42a42d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-611961cf80f74d83e964ae84a17c227e"></a>

### [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md) → [`00c4c484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c484.md) FUN_00c4c484

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c3dc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3dc54.md) [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md) [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md) · 呼出先 14件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md)
- 新版 呼出元 3件 [`00c41590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41590.md) [`00c4b170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b170.md) [`00c4c484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c484.md) · 呼出先 14件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.80% / 新版 96.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 8件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4c5a0",
      "incomplete_value": false,
      "site": "00c4c5a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48c64",
      "incomplete_value": false,
      "site": "00c48c64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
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
      "definition_site": "00c4c678",
      "incomplete_value": false,
      "site": "00c4c678",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48d3c",
      "incomplete_value": false,
      "site": "00c48d3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4c738",
      "incomplete_value": false,
      "site": "00c4c738",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:410:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c48dfc",
      "incomplete_value": false,
      "site": "00c48dfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:6f0:8"
          ]
        ]
      ]
    },
    "ordinal": 43,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4c5a0",
      "DATA",
      [
        "storage",
        "00c996f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4c678",
      "DATA",
      [
        "storage",
        "00c996f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4c738",
      "DATA",
      [
        "storage",
        "00c996f0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4c5a0",
      "DATA",
      [
        "storage",
        "00c9d410",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4c678",
      "DATA",
      [
        "storage",
        "00c9d410",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4c738",
      "DATA",
      [
        "storage",
        "00c9d410",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md#insn-00c49474) · [`00c48be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md#insn-00c48be4) · [`00c48bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md#insn-00c48bf8)
- 新版 [`00c4cdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c484.md#insn-00c4cdb0) · [`00c4c520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c484.md#insn-00c4c520) · [`00c4c534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c484.md#insn-00c4c534)

~~~diff
- 00c49474 ["INT_ADD", "register:40f0:8", ["const:c49474:8", "const:4:8"]]
- 00c49474 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c4cdb0 ["INT_ADD", "register:40f0:8", ["const:c4cdb0:8", "const:4:8"]]
+ 00c4cdb0 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c49474 bytes abbfff97
+ 00c4cdb0 bytes abbfff97
- 00c48be4 ["INT_ADD", "register:40f0:8", ["const:c48be4:8", "const:4:8"]]
- 00c48be4 ["CALL", null, ["local:b0:8"]]
+ 00c4c520 ["INT_ADD", "register:40f0:8", ["const:c4c520:8", "const:4:8"]]
+ 00c4c520 ["CALL", null, ["local:b0:8"]]
- 00c48be4 bytes d9ffff97
+ 00c4c520 bytes d9ffff97
- 00c48bf8 ["INT_ADD", "register:40f0:8", ["const:c48bf8:8", "const:4:8"]]
- 00c48bf8 ["CALL", null, ["callee:00c4d09c:8"]]
+ 00c4c534 ["INT_ADD", "register:40f0:8", ["const:c4c534:8", "const:4:8"]]
+ 00c4c534 ["CALL", null, ["callee:00c4d09c:8"]]
- 00c48bf8 bytes da020094
+ 00c4c534 bytes da020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e56f4b0a23a87e5eb52241843418536"></a>

### [`00c494b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md) → [`00c4cdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cdf0.md) FUN_00c4cdf0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c47834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47834.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c4b170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4b/00c4b170.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.43% / 新版 96.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4ce6c",
      "incomplete_value": false,
      "site": "00c4ce6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:6b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49530",
      "incomplete_value": false,
      "site": "00c49530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:990:8"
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
      "00c4ce6c",
      "DATA",
      [
        "storage",
        "00c99990",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4ce6c",
      "DATA",
      [
        "storage",
        "00c9d6b0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md#insn-00c49500) · [`00c49520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md#insn-00c49520) · [`00c49524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c494b4.md#insn-00c49524)
- 新版 [`00c4ce3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cdf0.md#insn-00c4ce3c) · [`00c4ce5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cdf0.md#insn-00c4ce5c) · [`00c4ce60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4cdf0.md#insn-00c4ce60)

~~~diff
- 00c49500 ["INT_ADD", "register:40f0:8", ["const:c49500:8", "const:4:8"]]
- 00c49500 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4ce3c ["INT_ADD", "register:40f0:8", ["const:c4ce3c:8", "const:4:8"]]
+ 00c4ce3c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c49500 bytes 94470094
+ 00c4ce3c bytes 8d470094
- 00c49520 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4ce5c ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c49520 bytes 88020090
+ 00c4ce5c bytes 880200b0
- 00c49524 ["COPY", "tmp:0:8", ["const:990:8"]]
- 00c49524 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c49524 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c49524 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4ce60 ["COPY", "tmp:0:8", ["const:6b0:8"]]
+ 00c4ce60 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4ce60 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4ce60 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c49524 bytes 08412691
+ 00c4ce60 bytes 08c11a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-573f66dc8478a50d24c5acfd78a3352d"></a>

### [`00c49594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md) → [`00c4ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4ced0.md) FUN_00c4ced0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c4cf2c",
      "incomplete_value": false,
      "site": "00c4cf44",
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
            "const:b55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c495f0",
      "incomplete_value": false,
      "site": "00c49608",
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
            "const:ed5:8"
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
      "definition_site": "00c4cf34",
      "incomplete_value": false,
      "site": "00c4cf44",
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
            "const:58a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c495f8",
      "incomplete_value": false,
      "site": "00c49608",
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
            "const:886:8"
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
      "definition_site": "00c4cf3c",
      "incomplete_value": false,
      "site": "00c4cf44",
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
      "definition_site": "00c49600",
      "incomplete_value": false,
      "site": "00c49608",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4cf2c",
      "PARAM",
      [
        "storage",
        "002a0ed5",
        null,
        "string"
      ]
    ],
    [
      "00c4cf34",
      "PARAM",
      [
        "storage",
        "002b2886",
        null,
        "string"
      ]
    ],
    [
      "00c4cf3c",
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
      "00c4cf2c",
      "PARAM",
      [
        "storage",
        "002a1b55",
        null,
        "string"
      ]
    ],
    [
      "00c4cf34",
      "PARAM",
      [
        "storage",
        "002b358a",
        null,
        "string"
      ]
    ],
    [
      "00c4cf3c",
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

- 旧版 [`00c49608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md#insn-00c49608) · [`00c495ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md#insn-00c495ec) · [`00c495f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49594.md#insn-00c495f0)
- 新版 [`00c4cf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4ced0.md#insn-00c4cf44) · [`00c4cf28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4ced0.md#insn-00c4cf28) · [`00c4cf2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4ced0.md#insn-00c4cf2c)

~~~diff
- 00c49608 ["INT_ADD", "register:40f0:8", ["const:c49608:8", "const:4:8"]]
- 00c49608 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c4cf44 ["INT_ADD", "register:40f0:8", ["const:c4cf44:8", "const:4:8"]]
+ 00c4cf44 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c49608 bytes 46bfff97
+ 00c4cf44 bytes 46bfff97
- 00c495ec ["COPY", "register:4000:8", ["const:2a0000:8"]]
+ 00c4cf28 ["COPY", "register:4000:8", ["const:2a1000:8"]]
- 00c495ec bytes a0b2fff0
+ 00c4cf28 bytes a0b2ffb0
- 00c495f0 ["COPY", "tmp:0:8", ["const:ed5:8"]]
- 00c495f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c495f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c495f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c4cf2c ["COPY", "tmp:0:8", ["const:b55:8"]]
+ 00c4cf2c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c4cf2c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c4cf2c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c495f0 bytes 00543b91
+ 00c4cf2c bytes 00542d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc30cf3dab2b6457fd02a3304612da3e"></a>

### [`00c49760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md) → [`00c4d09c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d09c.md) FUN_00c4d09c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c48b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48b48.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c4c484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4c/00c4c484.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4d100",
      "incomplete_value": false,
      "site": "00c4d100",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:640:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c497c4",
      "incomplete_value": false,
      "site": "00c497c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:920:8"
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
      "00c4d100",
      "DATA",
      [
        "storage",
        "00c99920",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4d100",
      "DATA",
      [
        "storage",
        "00c9d640",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md#insn-00c49794) · [`00c497b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md#insn-00c497b4) · [`00c497b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49760.md#insn-00c497b8)
- 新版 [`00c4d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d09c.md#insn-00c4d0d0) · [`00c4d0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d09c.md#insn-00c4d0f0) · [`00c4d0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d09c.md#insn-00c4d0f4)

~~~diff
- 00c49794 ["INT_ADD", "register:40f0:8", ["const:c49794:8", "const:4:8"]]
- 00c49794 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4d0d0 ["INT_ADD", "register:40f0:8", ["const:c4d0d0:8", "const:4:8"]]
+ 00c4d0d0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c49794 bytes ef460094
+ 00c4d0d0 bytes e8460094
- 00c497b4 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4d0f0 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c497b4 bytes 88020090
+ 00c4d0f0 bytes 88020090
- 00c497b8 ["COPY", "tmp:0:8", ["const:920:8"]]
- 00c497b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c497b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c497b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4d0f4 ["COPY", "tmp:0:8", ["const:640:8"]]
+ 00c4d0f4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4d0f4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4d0f4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c497b8 bytes 08812491
+ 00c4d0f4 bytes 08011991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4da115f4c9a0d5d9e5fc149ab2f14c14"></a>

### [`00c49a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49a34.md) → [`00c4d370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d370.md) FUN_00c4d370

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.18% / 新版 91.18%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4d3c8",
      "incomplete_value": true,
      "site": "00c4d3d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a11:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49a8c",
      "incomplete_value": true,
      "site": "00c49a98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d91:8"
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
      "00c4d3c8",
      "READ",
      [
        "storage",
        "002a1d91",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4d3c8",
      "READ",
      [
        "storage",
        "002a2a11",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49a34.md#insn-00c49a70) · [`00c49a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49a34.md#insn-00c49a80) · [`00c49a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49a34.md#insn-00c49a84)
- 新版 [`00c4d3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d370.md#insn-00c4d3ac) · [`00c4d3bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d370.md#insn-00c4d3bc) · [`00c4d3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d370.md#insn-00c4d3c0)

~~~diff
- 00c49a70 ["INT_ADD", "register:40f0:8", ["const:c49a70:8", "const:4:8"]]
- 00c49a70 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d3ac ["INT_ADD", "register:40f0:8", ["const:c4d3ac:8", "const:4:8"]]
+ 00c4d3ac ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c49a70 bytes 58460094
+ 00c4d3ac bytes 51460094
- 00c49a80 ["COPY", "register:4048:8", ["const:2a1000:8"]]
+ 00c4d3bc ["COPY", "register:4048:8", ["const:2a2000:8"]]
- 00c49a80 bytes c9b2ff90
+ 00c4d3bc bytes a9b2ffb0
- 00c49a84 ["COPY", "tmp:0:8", ["const:d91:8"]]
- 00c49a84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c49a84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c49a84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4d3c0 ["COPY", "tmp:0:8", ["const:a11:8"]]
+ 00c4d3c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4d3c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4d3c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c49a84 bytes 29453691
+ 00c4d3c0 bytes 29452891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-338cc6079a1c7b75669da513e7ee12f0"></a>

### [`00c49d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md) → [`00c4d6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d6c0.md) FUN_00c4d6c0

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4d728",
      "incomplete_value": true,
      "site": "00c4d734",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8c7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49dec",
      "incomplete_value": true,
      "site": "00c49df8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bda:8"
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
      "definition_site": "00c4d794",
      "incomplete_value": true,
      "site": "00c4d7a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5ea:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49e58",
      "incomplete_value": true,
      "site": "00c49e64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:933:8"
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
      "00c4d728",
      "READ",
      [
        "storage",
        "002bfbda",
        null,
        "string"
      ]
    ],
    [
      "00c4d794",
      "READ",
      [
        "storage",
        "002b0933",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4d728",
      "READ",
      [
        "storage",
        "002c08c7",
        null,
        "string"
      ]
    ],
    [
      "00c4d794",
      "READ",
      [
        "storage",
        "002b15ea",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md#insn-00c49dd0) · [`00c49de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md#insn-00c49de0) · [`00c49de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md#insn-00c49de4)
- 新版 [`00c4d70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d6c0.md#insn-00c4d70c) · [`00c4d71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d6c0.md#insn-00c4d71c) · [`00c4d720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d6c0.md#insn-00c4d720)

~~~diff
- 00c49dd0 ["INT_ADD", "register:40f0:8", ["const:c49dd0:8", "const:4:8"]]
- 00c49dd0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d70c ["INT_ADD", "register:40f0:8", ["const:c4d70c:8", "const:4:8"]]
+ 00c4d70c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c49dd0 bytes 80450094
+ 00c4d70c bytes 79450094
- 00c49de0 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 00c4d71c ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 00c49de0 bytes a9b3ffd0
+ 00c4d71c bytes 89b3fff0
- 00c49de4 ["COPY", "tmp:0:8", ["const:bda:8"]]
- 00c49de4 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c49de4 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c49de4 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c4d720 ["COPY", "tmp:0:8", ["const:8c7:8"]]
+ 00c4d720 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4d720 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c4d720 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c49de4 bytes 29692f91
+ 00c4d720 bytes 291d2391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22520a03ec2c153034f36e290af9165a"></a>

### [`00c49ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md) → [`00c4d7dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d7dc.md) FUN_00c4d7dc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4d87c",
      "incomplete_value": true,
      "site": "00c4d88c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c49f40",
      "incomplete_value": true,
      "site": "00c49f50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:eda:8"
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
      "00c4d87c",
      "READ",
      [
        "storage",
        "002c0eda",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4d87c",
      "READ",
      [
        "storage",
        "002c1ba6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c49ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md#insn-00c49ecc) · [`00c49ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md#insn-00c49ef0) · [`00c49f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md#insn-00c49f24)
- 新版 [`00c4d808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d7dc.md#insn-00c4d808) · [`00c4d82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d7dc.md#insn-00c4d82c) · [`00c4d860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4d/00c4d7dc.md#insn-00c4d860)

~~~diff
- 00c49ecc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49ecc ["INT_ADD", "register:40f0:8", ["const:c49ecc:8", "const:4:8"]]
- 00c49ecc ["CALLIND", null, ["register:0:8"]]
+ 00c4d808 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d808 ["INT_ADD", "register:40f0:8", ["const:c4d808:8", "const:4:8"]]
+ 00c4d808 ["CALLIND", null, ["register:0:8"]]
- 00c49ecc bytes 00013fd6
+ 00c4d808 bytes 00013fd6
- 00c49ef0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49ef0 ["INT_ADD", "register:40f0:8", ["const:c49ef0:8", "const:4:8"]]
- 00c49ef0 ["CALLIND", null, ["register:0:8"]]
+ 00c4d82c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d82c ["INT_ADD", "register:40f0:8", ["const:c4d82c:8", "const:4:8"]]
+ 00c4d82c ["CALLIND", null, ["register:0:8"]]
- 00c49ef0 bytes 00013fd6
+ 00c4d82c bytes 00013fd6
- 00c49f24 ["INT_ADD", "register:40f0:8", ["const:c49f24:8", "const:4:8"]]
- 00c49f24 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4d860 ["INT_ADD", "register:40f0:8", ["const:c4d860:8", "const:4:8"]]
+ 00c4d860 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c49f24 bytes 2b450094
+ 00c4d860 bytes 24450094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-024548b9363709495c441e057455ec0a"></a>

### [`00c4a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md) → [`00c4e1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e1ac.md) FUN_00c4e1ac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c433e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c43/00c433e4.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c46d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c46/00c46d20.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4e210",
      "incomplete_value": false,
      "site": "00c4e210",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:800:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4a8d4",
      "incomplete_value": false,
      "site": "00c4a8d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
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
      "00c4e210",
      "DATA",
      [
        "storage",
        "00c99ae0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4e210",
      "DATA",
      [
        "storage",
        "00c9d800",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4a8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md#insn-00c4a8a4) · [`00c4a8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md#insn-00c4a8c4) · [`00c4a8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a870.md#insn-00c4a8c8)
- 新版 [`00c4e1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e1ac.md#insn-00c4e1e0) · [`00c4e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e1ac.md#insn-00c4e200) · [`00c4e204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e1ac.md#insn-00c4e204)

~~~diff
- 00c4a8a4 ["INT_ADD", "register:40f0:8", ["const:c4a8a4:8", "const:4:8"]]
- 00c4a8a4 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c4e1e0 ["INT_ADD", "register:40f0:8", ["const:c4e1e0:8", "const:4:8"]]
+ 00c4e1e0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4a8a4 bytes ab420094
+ 00c4e1e0 bytes a4420094
- 00c4a8c4 ["COPY", "register:4040:8", ["const:c99000:8"]]
+ 00c4e200 ["COPY", "register:4040:8", ["const:c9d000:8"]]
- 00c4a8c4 bytes 680200f0
+ 00c4e200 bytes 680200f0
- 00c4a8c8 ["COPY", "tmp:0:8", ["const:ae0:8"]]
- 00c4a8c8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4a8c8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4a8c8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c4e204 ["COPY", "tmp:0:8", ["const:800:8"]]
+ 00c4e204 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4e204 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c4e204 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4a8c8 bytes 08812b91
+ 00c4e204 bytes 08012091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d1dec74e1bcb63015c5e30b57b49f08"></a>

### [`00c4aa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md) → [`00c4e340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e340.md) FUN_00c4e340

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c4eac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eac4.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.16% / 新版 99.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4e520",
      "incomplete_value": false,
      "site": "00c4e524",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4abe4",
      "incomplete_value": false,
      "site": "00c4abe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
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
      "definition_site": "00c4e858",
      "incomplete_value": false,
      "site": "00c4e85c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4af1c",
      "incomplete_value": false,
      "site": "00c4af20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
          ]
        ]
      ]
    },
    "ordinal": 67,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c4e524",
      "DATA",
      [
        "storage",
        "00c99bc0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4e85c",
      "DATA",
      [
        "storage",
        "00c99bc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c4e524",
      "DATA",
      [
        "storage",
        "00c9d8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c4e85c",
      "DATA",
      [
        "storage",
        "00c9d8e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4aa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md#insn-00c4aa58) · [`00c4aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md#insn-00c4aad4) · [`00c4ab04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md#insn-00c4ab04)
- 新版 [`00c4e394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e340.md#insn-00c4e394) · [`00c4e410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e340.md#insn-00c4e410) · [`00c4e440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4e340.md#insn-00c4e440)

~~~diff
- 00c4aa58 ["INT_ADD", "register:40f0:8", ["const:c4aa58:8", "const:4:8"]]
- 00c4aa58 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4e394 ["INT_ADD", "register:40f0:8", ["const:c4e394:8", "const:4:8"]]
+ 00c4e394 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4aa58 bytes 5e420094
+ 00c4e394 bytes 57420094
- 00c4aad4 ["INT_ADD", "register:40f0:8", ["const:c4aad4:8", "const:4:8"]]
- 00c4aad4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4e410 ["INT_ADD", "register:40f0:8", ["const:c4e410:8", "const:4:8"]]
+ 00c4e410 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4aad4 bytes 3f420094
+ 00c4e410 bytes 38420094
- 00c4ab04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ab04 ["INT_ADD", "register:40f0:8", ["const:c4ab04:8", "const:4:8"]]
- 00c4ab04 ["CALLIND", null, ["register:0:8"]]
+ 00c4e440 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e440 ["INT_ADD", "register:40f0:8", ["const:c4e440:8", "const:4:8"]]
+ 00c4e440 ["CALLIND", null, ["register:0:8"]]
- 00c4ab04 bytes 00013fd6
+ 00c4e440 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21387d149b655739b617a97de6aa06c5"></a>

### [`00c4bb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md) → [`00c4f468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f468.md) FUN_00c4f468

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.38% / 新版 98.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4f628",
      "incomplete_value": true,
      "site": "00c4f634",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:5a2:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4bcec",
      "incomplete_value": true,
      "site": "00c4bcf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8e0:8"
              ]
            ]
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
      "00c4f628",
      "READ",
      [
        "storage",
        "002b18e0",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4f628",
      "READ",
      [
        "storage",
        "002b25a2",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4bb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md#insn-00c4bb74) · [`00c4bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md#insn-00c4bbe0) · [`00c4bc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bb2c.md#insn-00c4bc14)
- 新版 [`00c4f4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f468.md#insn-00c4f4b0) · [`00c4f51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f468.md#insn-00c4f51c) · [`00c4f550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f468.md#insn-00c4f550)

~~~diff
- 00c4bb74 ["INT_ADD", "register:40f0:8", ["const:c4bb74:8", "const:4:8"]]
- 00c4bb74 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4f4b0 ["INT_ADD", "register:40f0:8", ["const:c4f4b0:8", "const:4:8"]]
+ 00c4f4b0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4bb74 bytes 173e0094
+ 00c4f4b0 bytes 103e0094
- 00c4bbe0 ["INT_ADD", "register:40f0:8", ["const:c4bbe0:8", "const:4:8"]]
- 00c4bbe0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4f51c ["INT_ADD", "register:40f0:8", ["const:c4f51c:8", "const:4:8"]]
+ 00c4f51c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4bbe0 bytes fc3d0094
+ 00c4f51c bytes f53d0094
- 00c4bc14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4bc14 ["INT_ADD", "register:40f0:8", ["const:c4bc14:8", "const:4:8"]]
- 00c4bc14 ["CALLIND", null, ["register:0:8"]]
+ 00c4f550 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f550 ["INT_ADD", "register:40f0:8", ["const:c4f550:8", "const:4:8"]]
+ 00c4f550 ["CALLIND", null, ["register:0:8"]]
- 00c4bc14 bytes 00013fd6
+ 00c4f550 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3aad4612617811846254c6628557442d"></a>

### [`00c4be18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md) → [`00c4f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f754.md) FUN_00c4f754

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4f7b8",
      "incomplete_value": true,
      "site": "00c4f7c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ffc:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4be7c",
      "incomplete_value": true,
      "site": "00c4be8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2e9:8"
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
      "00c4f7b8",
      "READ",
      [
        "storage",
        "002bc2e9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4f7b8",
      "READ",
      [
        "storage",
        "002bcffc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4be5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md#insn-00c4be5c) · [`00c4be74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md#insn-00c4be74) · [`00c4beac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4be18.md#insn-00c4beac)
- 新版 [`00c4f798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f754.md#insn-00c4f798) · [`00c4f7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f754.md#insn-00c4f7b0) · [`00c4f7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f754.md#insn-00c4f7e8)

~~~diff
- 00c4be5c ["INT_ADD", "register:40f0:8", ["const:c4be5c:8", "const:4:8"]]
- 00c4be5c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4f798 ["INT_ADD", "register:40f0:8", ["const:c4f798:8", "const:4:8"]]
+ 00c4f798 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4be5c bytes 5d3d0094
+ 00c4f798 bytes 563d0094
- 00c4be74 ["COPY", "tmp:0:8", ["const:2e9:8"]]
- 00c4be74 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4be74 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4be74 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c4f7b0 ["COPY", "tmp:0:8", ["const:ffc:8"]]
+ 00c4f7b0 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4f7b0 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4f7b0 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4be74 bytes 4aa50b91
+ 00c4f7b0 bytes 4af13f91
- 00c4beac ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4beac ["INT_ADD", "register:40f0:8", ["const:c4beac:8", "const:4:8"]]
- 00c4beac ["CALLIND", null, ["register:0:8"]]
+ 00c4f7e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f7e8 ["INT_ADD", "register:40f0:8", ["const:c4f7e8:8", "const:4:8"]]
+ 00c4f7e8 ["CALLIND", null, ["register:0:8"]]
- 00c4beac bytes 00013fd6
+ 00c4f7e8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-815c26751b508d867bb06e250092b99c"></a>

### [`00c4bf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md) → [`00c4f878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f878.md) FUN_00c4f878

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.77% / 新版 95.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4f8dc",
      "incomplete_value": true,
      "site": "00c4f8ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4bfa0",
      "incomplete_value": true,
      "site": "00c4bfb0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:eda:8"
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
      "00c4f8dc",
      "READ",
      [
        "storage",
        "002c0eda",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4f8dc",
      "READ",
      [
        "storage",
        "002c1ba6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md#insn-00c4bf80) · [`00c4bf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md#insn-00c4bf94) · [`00c4bf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md#insn-00c4bf98)
- 新版 [`00c4f8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f878.md#insn-00c4f8bc) · [`00c4f8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f878.md#insn-00c4f8d0) · [`00c4f8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4f878.md#insn-00c4f8d4)

~~~diff
- 00c4bf80 ["INT_ADD", "register:40f0:8", ["const:c4bf80:8", "const:4:8"]]
- 00c4bf80 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4f8bc ["INT_ADD", "register:40f0:8", ["const:c4f8bc:8", "const:4:8"]]
+ 00c4f8bc ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4bf80 bytes 143d0094
+ 00c4f8bc bytes 0d3d0094
- 00c4bf94 ["COPY", "register:4050:8", ["const:2c0000:8"]]
+ 00c4f8d0 ["COPY", "register:4050:8", ["const:2c1000:8"]]
- 00c4bf94 bytes aab3ffb0
+ 00c4f8d0 bytes 8ab3ffd0
- 00c4bf98 ["COPY", "tmp:0:8", ["const:eda:8"]]
- 00c4bf98 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4bf98 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4bf98 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c4f8d4 ["COPY", "tmp:0:8", ["const:ba6:8"]]
+ 00c4f8d4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4f8d4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c4f8d4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4bf98 bytes 4a693b91
+ 00c4f8d4 bytes 4a992e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b495269a5000f3881189e79214723001"></a>

### [`00c4c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md) → [`00c4fcf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4fcf4.md) FUN_00c4fcf4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.45% / 新版 98.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c4fe14",
      "incomplete_value": true,
      "site": "00c4fe20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c74:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c4d8",
      "incomplete_value": true,
      "site": "00c4c4e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f1f:8"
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
      "00c4fe14",
      "READ",
      [
        "storage",
        "002b7f1f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c4fe14",
      "READ",
      [
        "storage",
        "002b8c74",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4c3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md#insn-00c4c3e4) · [`00c4c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md#insn-00c4c408) · [`00c4c434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c3b8.md#insn-00c4c434)
- 新版 [`00c4fd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4fcf4.md#insn-00c4fd20) · [`00c4fd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4fcf4.md#insn-00c4fd44) · [`00c4fd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4f/00c4fcf4.md#insn-00c4fd70)

~~~diff
- 00c4c3e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4c3e4 ["INT_ADD", "register:40f0:8", ["const:c4c3e4:8", "const:4:8"]]
- 00c4c3e4 ["CALLIND", null, ["register:0:8"]]
+ 00c4fd20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4fd20 ["INT_ADD", "register:40f0:8", ["const:c4fd20:8", "const:4:8"]]
+ 00c4fd20 ["CALLIND", null, ["register:0:8"]]
- 00c4c3e4 bytes 00013fd6
+ 00c4fd20 bytes 00013fd6
- 00c4c408 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4c408 ["INT_ADD", "register:40f0:8", ["const:c4c408:8", "const:4:8"]]
- 00c4c408 ["CALLIND", null, ["register:0:8"]]
+ 00c4fd44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4fd44 ["INT_ADD", "register:40f0:8", ["const:c4fd44:8", "const:4:8"]]
+ 00c4fd44 ["CALLIND", null, ["register:0:8"]]
- 00c4c408 bytes 00013fd6
+ 00c4fd44 bytes 00013fd6
- 00c4c434 ["INT_ADD", "register:40f0:8", ["const:c4c434:8", "const:4:8"]]
- 00c4c434 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c4fd70 ["INT_ADD", "register:40f0:8", ["const:c4fd70:8", "const:4:8"]]
+ 00c4fd70 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4c434 bytes e73b0094
+ 00c4fd70 bytes e03b0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a342d51ab4f440618ddc97fcb56a84c2"></a>

### [`00c4c6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md) → [`00c50004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50004.md) FUN_00c50004

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c4eac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c4e/00c4eac4.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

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
      "definition_site": "00c5006c",
      "incomplete_value": true,
      "site": "00c50078",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1e6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c730",
      "incomplete_value": true,
      "site": "00c4c73c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:566:8"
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
      "definition_site": "00c500f8",
      "incomplete_value": false,
      "site": "00c500fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:8e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4c7bc",
      "incomplete_value": false,
      "site": "00c4c7c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c99000:8"
          ],
          [
            "leaf",
            "const:bc0:8"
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
      "00c5006c",
      "READ",
      [
        "storage",
        "002ac566",
        null,
        "string"
      ]
    ],
    [
      "00c500fc",
      "DATA",
      [
        "storage",
        "00c99bc0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c5006c",
      "READ",
      [
        "storage",
        "002ad1e6",
        null,
        "string"
      ]
    ],
    [
      "00c500fc",
      "DATA",
      [
        "storage",
        "00c9d8e0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4c710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md#insn-00c4c710) · [`00c4c724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md#insn-00c4c724) · [`00c4c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md#insn-00c4c728)
- 新版 [`00c5004c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50004.md#insn-00c5004c) · [`00c50060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50004.md#insn-00c50060) · [`00c50064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50004.md#insn-00c50064)

~~~diff
- 00c4c710 ["INT_ADD", "register:40f0:8", ["const:c4c710:8", "const:4:8"]]
- 00c4c710 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5004c ["INT_ADD", "register:40f0:8", ["const:c5004c:8", "const:4:8"]]
+ 00c5004c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4c710 bytes 303b0094
+ 00c5004c bytes 293b0094
- 00c4c724 ["COPY", "register:4050:8", ["const:2ac000:8"]]
+ 00c50060 ["COPY", "register:4050:8", ["const:2ad000:8"]]
- 00c4c724 bytes 0ab3ff90
+ 00c50060 bytes eab2ffb0
- 00c4c728 ["COPY", "tmp:0:8", ["const:566:8"]]
- 00c4c728 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4c728 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4c728 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c50064 ["COPY", "tmp:0:8", ["const:1e6:8"]]
+ 00c50064 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50064 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50064 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4c728 bytes 4a991591
+ 00c50064 bytes 4a990791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-039a73669a6753c0da496913823a2ee0"></a>

### [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) → [`00c503fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md) FUN_00c503fc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) · 呼出先 6件 [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) [`00c4ce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 1件 [`00c482bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c48/00c482bc.md) · 呼出先 6件 [`00c42c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md) [`00c43214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md) [`00c50278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50278.md) [`00c507ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c507ac.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.34% / 新版 96.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c504fc",
      "incomplete_value": false,
      "site": "00c504fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4cbc0",
      "incomplete_value": false,
      "site": "00c4cbc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c505a4",
      "incomplete_value": false,
      "site": "00c505a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:f00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4cc68",
      "incomplete_value": false,
      "site": "00c4cc68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:1e0:8"
          ]
        ]
      ]
    },
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50664",
      "incomplete_value": false,
      "site": "00c50664",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:590:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4cd28",
      "incomplete_value": false,
      "site": "00c4cd28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:870:8"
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
      "00c504fc",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ],
    [
      "00c505a4",
      "DATA",
      [
        "storage",
        "00c9a1e0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50664",
      "DATA",
      [
        "storage",
        "00c9a870",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c504fc",
      "DATA",
      [
        "storage",
        "00c9e590",
        null,
        "undefined *"
      ]
    ],
    [
      "00c505a4",
      "DATA",
      [
        "storage",
        "00c9df00",
        null,
        "undefined *"
      ]
    ],
    [
      "00c50664",
      "DATA",
      [
        "storage",
        "00c9e590",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4cb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md#insn-00c4cb2c) · [`00c4cb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md#insn-00c4cb3c) · [`00c4cb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md#insn-00c4cb68)
- 新版 [`00c50468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md#insn-00c50468) · [`00c50478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md#insn-00c50478) · [`00c504a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md#insn-00c504a4)

~~~diff
- 00c4cb2c ["INT_ADD", "register:40f0:8", ["const:c4cb2c:8", "const:4:8"]]
- 00c4cb2c ["CALL", null, ["callee:00c507ac:8"]]
+ 00c50468 ["INT_ADD", "register:40f0:8", ["const:c50468:8", "const:4:8"]]
+ 00c50468 ["CALL", null, ["callee:00c507ac:8"]]
- 00c4cb2c bytes d1000094
+ 00c50468 bytes d1000094
- 00c4cb3c ["INT_ADD", "register:40f0:8", ["const:c4cb3c:8", "const:4:8"]]
- 00c4cb3c ["CALL", null, ["callee:00c42c00:8"]]
+ 00c50478 ["INT_ADD", "register:40f0:8", ["const:c50478:8", "const:4:8"]]
+ 00c50478 ["CALL", null, ["callee:00c42c00:8"]]
- 00c4cb3c bytes e2c9ff97
+ 00c50478 bytes e2c9ff97
- 00c4cb68 ["INT_ADD", "register:40f0:8", ["const:c4cb68:8", "const:4:8"]]
- 00c4cb68 ["CALL", null, ["callee:00c43214:8"]]
+ 00c504a4 ["INT_ADD", "register:40f0:8", ["const:c504a4:8", "const:4:8"]]
+ 00c504a4 ["CALL", null, ["callee:00c43214:8"]]
- 00c4cb68 bytes 5ccbff97
+ 00c504a4 bytes 5ccbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f0dd50a8404021b8fa677401cfbbf0e"></a>

### [`00c4ce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md) → [`00c507ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c507ac.md) FUN_00c507ac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) · 呼出先 5件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3f2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f2c4.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) [`00c503fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c503fc.md) · 呼出先 5件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c42c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c42/00c42c00.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.29% / 新版 97.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c508f8",
      "incomplete_value": false,
      "site": "00c508f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9d000:8"
          ],
          [
            "leaf",
            "const:f70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4cfbc",
      "incomplete_value": false,
      "site": "00c4cfbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:250:8"
          ]
        ]
      ]
    },
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50ae4",
      "incomplete_value": false,
      "site": "00c50ae4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d1a8",
      "incomplete_value": false,
      "site": "00c4d1a8",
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
            "const:970:8"
          ]
        ]
      ]
    },
    "ordinal": 38,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c50804",
      "READ",
      [
        "storage",
        "00c98c90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c50814",
      "READ",
      [
        "storage",
        "00c98c91",
        null,
        "undefined1"
      ]
    ],
    [
      "00c50840",
      "READ",
      [
        "storage",
        "00c98ca0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c50804",
      "READ",
      [
        "storage",
        "00c9c9b0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c50814",
      "READ",
      [
        "storage",
        "00c9c9b1",
        null,
        "undefined1"
      ]
    ],
    [
      "00c50840",
      "READ",
      [
        "storage",
        "00c9c9c0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4cea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md#insn-00c4cea8) · [`00c4cf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md#insn-00c4cf54) · [`00c4cf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4ce70.md#insn-00c4cf88)
- 新版 [`00c507e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c507ac.md#insn-00c507e4) · [`00c50890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c507ac.md#insn-00c50890) · [`00c508c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c507ac.md#insn-00c508c4)

~~~diff
- 00c4cea8 ["COPY", "register:4060:8", ["const:c98ab0:8"]]
+ 00c507e4 ["COPY", "register:4060:8", ["const:c9c7d0:8"]]
- 00c4cea8 bytes 4ce02510
+ 00c507e4 bytes 6cff2510
- 00c4cf54 ["INT_ADD", "register:40f0:8", ["const:c4cf54:8", "const:4:8"]]
- 00c4cf54 ["CALL", null, ["callee:00c3f91c:8"]]
+ 00c50890 ["INT_ADD", "register:40f0:8", ["const:c50890:8", "const:4:8"]]
+ 00c50890 ["CALL", null, ["callee:00c3f91c:8"]]
- 00c4cf54 bytes 23bcff97
+ 00c50890 bytes 23bcff97
- 00c4cf88 ["INT_ADD", "register:40f0:8", ["const:c4cf88:8", "const:4:8"]]
- 00c4cf88 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c508c4 ["INT_ADD", "register:40f0:8", ["const:c508c4:8", "const:4:8"]]
+ 00c508c4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4cf88 bytes f2380094
+ 00c508c4 bytes eb380094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f875370c9575ec3d7854f91dd3bd3bec"></a>

### [`00c4d28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md) → [`00c50bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50bc8.md) FUN_00c50bc8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.55% / 新版 94.55%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50c2c",
      "incomplete_value": true,
      "site": "00c50c3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:42d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d2f0",
      "incomplete_value": true,
      "site": "00c4d300",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:68b:8"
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
      "00c50c2c",
      "READ",
      [
        "storage",
        "002bd68b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c50c2c",
      "READ",
      [
        "storage",
        "002be42d",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md#insn-00c4d2d0) · [`00c4d2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md#insn-00c4d2e4) · [`00c4d2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d28c.md#insn-00c4d2e8)
- 新版 [`00c50c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50bc8.md#insn-00c50c0c) · [`00c50c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50bc8.md#insn-00c50c20) · [`00c50c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50bc8.md#insn-00c50c24)

~~~diff
- 00c4d2d0 ["INT_ADD", "register:40f0:8", ["const:c4d2d0:8", "const:4:8"]]
- 00c4d2d0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c50c0c ["INT_ADD", "register:40f0:8", ["const:c50c0c:8", "const:4:8"]]
+ 00c50c0c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4d2d0 bytes 40380094
+ 00c50c0c bytes 39380094
- 00c4d2e4 ["COPY", "register:4050:8", ["const:2bd000:8"]]
+ 00c50c20 ["COPY", "register:4050:8", ["const:2be000:8"]]
- 00c4d2e4 bytes 8ab3ff90
+ 00c50c20 bytes 6ab3ffd0
- 00c4d2e8 ["COPY", "tmp:0:8", ["const:68b:8"]]
- 00c4d2e8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d2e8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d2e8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c50c24 ["COPY", "tmp:0:8", ["const:42d:8"]]
+ 00c50c24 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50c24 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50c24 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4d2e8 bytes 4a2d1a91
+ 00c50c24 bytes 4ab51091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46621ffba315fc91d6651ac30df7fedb"></a>

### [`00c4d370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md) → [`00c50cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50cac.md) FUN_00c50cac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.64% / 新版 94.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c50d10",
      "incomplete_value": true,
      "site": "00c50d20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:7:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d3d4",
      "incomplete_value": true,
      "site": "00c4d3e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:2f4:8"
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
      "00c50d10",
      "READ",
      [
        "storage",
        "002bc2f4",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c50d10",
      "READ",
      [
        "storage",
        "002bd007",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md#insn-00c4d3b4) · [`00c4d3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md#insn-00c4d3c8) · [`00c4d3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d370.md#insn-00c4d3cc)
- 新版 [`00c50cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50cac.md#insn-00c50cf0) · [`00c50d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50cac.md#insn-00c50d04) · [`00c50d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50cac.md#insn-00c50d08)

~~~diff
- 00c4d3b4 ["INT_ADD", "register:40f0:8", ["const:c4d3b4:8", "const:4:8"]]
- 00c4d3b4 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c50cf0 ["INT_ADD", "register:40f0:8", ["const:c50cf0:8", "const:4:8"]]
+ 00c50cf0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4d3b4 bytes 07380094
+ 00c50cf0 bytes 00380094
- 00c4d3c8 ["COPY", "register:4050:8", ["const:2bc000:8"]]
+ 00c50d04 ["COPY", "register:4050:8", ["const:2bd000:8"]]
- 00c4d3c8 bytes 6ab3fff0
+ 00c50d04 bytes 6ab3ffb0
- 00c4d3cc ["COPY", "tmp:0:8", ["const:2f4:8"]]
- 00c4d3cc ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d3cc ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4d3cc ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c50d08 ["COPY", "tmp:0:8", ["const:7:8"]]
+ 00c50d08 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50d08 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c50d08 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4d3cc bytes 4ad10b91
+ 00c50d08 bytes 4a1d0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7610710c8b6a42f908238bc1d82baf7b"></a>

### [`00c4d64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md) → [`00c50f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50f88.md) FUN_00c50f88

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.82% / 新版 91.82%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5111c",
      "incomplete_value": false,
      "site": "00c51134",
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
            "const:b55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d7e0",
      "incomplete_value": false,
      "site": "00c4d7f8",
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
            "const:ed5:8"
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
      "definition_site": "00c51124",
      "incomplete_value": false,
      "site": "00c51134",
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
            "const:58a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d7e8",
      "incomplete_value": false,
      "site": "00c4d7f8",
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
            "const:886:8"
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
      "definition_site": "00c5112c",
      "incomplete_value": false,
      "site": "00c51134",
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
      "definition_site": "00c4d7f0",
      "incomplete_value": false,
      "site": "00c4d7f8",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5108c",
      "READ",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ],
    [
      "00c5108c",
      "READ",
      [
        "storage",
        "002bd695",
        null,
        "string"
      ]
    ],
    [
      "00c5108c",
      "READ",
      [
        "storage",
        "002b8d7f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5108c",
      "READ",
      [
        "storage",
        "002bac3e",
        null,
        "string"
      ]
    ],
    [
      "00c5108c",
      "READ",
      [
        "storage",
        "002be437",
        null,
        "string"
      ]
    ],
    [
      "00c5108c",
      "READ",
      [
        "storage",
        "002b9a92",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md#insn-00c4d7f8) · [`00c4d694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md#insn-00c4d694) · [`00c4d6e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d64c.md#insn-00c4d6e4)
- 新版 [`00c51134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50f88.md#insn-00c51134) · [`00c50fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50f88.md#insn-00c50fd0) · [`00c51020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c50/00c50f88.md#insn-00c51020)

~~~diff
- 00c4d7f8 ["INT_ADD", "register:40f0:8", ["const:c4d7f8:8", "const:4:8"]]
- 00c4d7f8 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c51134 ["INT_ADD", "register:40f0:8", ["const:c51134:8", "const:4:8"]]
+ 00c51134 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c4d7f8 bytes caaeff97
+ 00c51134 bytes caaeff97
- 00c4d694 ["INT_ADD", "register:40f0:8", ["const:c4d694:8", "const:4:8"]]
- 00c4d694 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c50fd0 ["INT_ADD", "register:40f0:8", ["const:c50fd0:8", "const:4:8"]]
+ 00c50fd0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4d694 bytes 4f370094
+ 00c50fd0 bytes 48370094
- 00c4d6e4 ["COPY", "register:40a8:8", ["const:2b9000:8"]]
+ 00c51020 ["COPY", "register:40a8:8", ["const:2ba000:8"]]
- 00c4d6e4 bytes 75b3ff90
+ 00c51020 bytes 55b3ffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef0c155008eb399216bc32addfb6c31a"></a>

### [`00c4d804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md) → [`00c51140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51140.md) FUN_00c51140

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 83.64% / 新版 83.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c51200",
      "incomplete_value": false,
      "site": "00c51218",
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
            "const:b55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d8c4",
      "incomplete_value": false,
      "site": "00c4d8dc",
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
            "const:ed5:8"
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
      "definition_site": "00c51208",
      "incomplete_value": false,
      "site": "00c51218",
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
            "const:58a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4d8cc",
      "incomplete_value": false,
      "site": "00c4d8dc",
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
            "const:886:8"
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
      "definition_site": "00c51210",
      "incomplete_value": false,
      "site": "00c51218",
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
      "definition_site": "00c4d8d4",
      "incomplete_value": false,
      "site": "00c4d8dc",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c51160",
      "DATA",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ],
    [
      "00c51190",
      "DATA",
      [
        "storage",
        "002b7f2b",
        null,
        "string"
      ]
    ],
    [
      "00c511c8",
      "READ",
      [
        "storage",
        "002b9f0a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c51160",
      "DATA",
      [
        "storage",
        "002bac3e",
        null,
        "string"
      ]
    ],
    [
      "00c51190",
      "DATA",
      [
        "storage",
        "002b8c80",
        null,
        "string"
      ]
    ],
    [
      "00c511c8",
      "READ",
      [
        "storage",
        "002bac3e",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md#insn-00c4d8dc) · [`00c4d820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md#insn-00c4d820) · [`00c4d824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d804.md#insn-00c4d824)
- 新版 [`00c51218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51140.md#insn-00c51218) · [`00c5115c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51140.md#insn-00c5115c) · [`00c51160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51140.md#insn-00c51160)

~~~diff
- 00c4d8dc ["INT_ADD", "register:40f0:8", ["const:c4d8dc:8", "const:4:8"]]
- 00c4d8dc ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c51218 ["INT_ADD", "register:40f0:8", ["const:c51218:8", "const:4:8"]]
+ 00c51218 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c4d8dc bytes 91aeff97
+ 00c51218 bytes 91aeff97
- 00c4d820 ["COPY", "register:4000:8", ["const:2b9000:8"]]
+ 00c5115c ["COPY", "register:4000:8", ["const:2ba000:8"]]
- 00c4d820 bytes 60b3ff90
+ 00c5115c bytes 40b3ffb0
- 00c4d824 ["COPY", "tmp:0:8", ["const:f0a:8"]]
- 00c4d824 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c4d824 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c4d824 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c51160 ["COPY", "tmp:0:8", ["const:c3e:8"]]
+ 00c51160 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c51160 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c51160 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c4d824 bytes 00283c91
+ 00c51160 bytes 00f83091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a44220713d49769082dc6081f337c969"></a>

### [`00c4d8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md) → [`00c51224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51224.md) FUN_00c51224

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.01% / 新版 93.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c51364",
      "incomplete_value": true,
      "site": "00c5136c",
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
                "const:85f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4da28",
      "incomplete_value": true,
      "site": "00c4da30",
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
                "const:aa0:8"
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
      "definition_site": "00c51368",
      "incomplete_value": true,
      "site": "00c51370",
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
      "definition_site": "00c4da2c",
      "incomplete_value": true,
      "site": "00c4da34",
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
    "ordinal": 17,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c513d0",
      "incomplete_value": true,
      "site": "00c513d8",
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
                "const:e90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4da94",
      "incomplete_value": true,
      "site": "00c4da9c",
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
                "const:17d:8"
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
      "00c51364",
      "READ",
      [
        "storage",
        "002b4aa0",
        null,
        "string"
      ]
    ],
    [
      "00c51368",
      "READ",
      [
        "storage",
        "002b4aad",
        null,
        "string"
      ]
    ],
    [
      "00c513d0",
      "READ",
      [
        "storage",
        "002bb17d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c51364",
      "READ",
      [
        "storage",
        "002b585f",
        null,
        "string"
      ]
    ],
    [
      "00c51368",
      "READ",
      [
        "storage",
        "002b586c",
        null,
        "string"
      ]
    ],
    [
      "00c513d0",
      "READ",
      [
        "storage",
        "002bbe90",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4d930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md#insn-00c4d930) · [`00c4d974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md#insn-00c4d974) · [`00c4d9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d8e8.md#insn-00c4d9ac)
- 新版 [`00c5126c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51224.md#insn-00c5126c) · [`00c512b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51224.md#insn-00c512b0) · [`00c512e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51224.md#insn-00c512e8)

~~~diff
- 00c4d930 ["INT_ADD", "register:40f0:8", ["const:c4d930:8", "const:4:8"]]
- 00c4d930 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5126c ["INT_ADD", "register:40f0:8", ["const:c5126c:8", "const:4:8"]]
+ 00c5126c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4d930 bytes a8360094
+ 00c5126c bytes a1360094
- 00c4d974 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4d974 ["INT_ADD", "register:40f0:8", ["const:c4d974:8", "const:4:8"]]
- 00c4d974 ["CALLIND", null, ["register:0:8"]]
+ 00c512b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c512b0 ["INT_ADD", "register:40f0:8", ["const:c512b0:8", "const:4:8"]]
+ 00c512b0 ["CALLIND", null, ["register:0:8"]]
- 00c4d974 bytes 00013fd6
+ 00c512b0 bytes 00013fd6
- 00c4d9ac ["INT_ADD", "register:40f0:8", ["const:c4d9ac:8", "const:4:8"]]
- 00c4d9ac ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c512e8 ["INT_ADD", "register:40f0:8", ["const:c512e8:8", "const:4:8"]]
+ 00c512e8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4d9ac bytes 89360094
+ 00c512e8 bytes 82360094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43e3adc537543f740090c73a56ef6584"></a>

### [`00c4db24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db24.md) → [`00c51460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51460.md) FUN_00c51460

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 40.00% / 新版 40.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c51480",
      "incomplete_value": true,
      "site": "00c51484",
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
                "const:315000:8"
              ],
              [
                "leaf",
                "const:360:8"
              ]
            ]
          ],
          [
            "INT_SEXT",
            "8",
            [
              "LOAD"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4db44",
      "incomplete_value": true,
      "site": "00c4db48",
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
                "const:313000:8"
              ],
              [
                "leaf",
                "const:e08:8"
              ]
            ]
          ],
          [
            "INT_SEXT",
            "8",
            [
              "LOAD"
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
      "00c51470",
      "DATA",
      [
        "storage",
        "00313dd8",
        null,
        null
      ]
    ],
    [
      "00c5147c",
      "DATA",
      [
        "storage",
        "00313e08",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c51470",
      "DATA",
      [
        "storage",
        "00315330",
        null,
        null
      ]
    ],
    [
      "00c5147c",
      "DATA",
      [
        "storage",
        "00315360",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4db2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db24.md#insn-00c4db2c) · [`00c4db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db24.md#insn-00c4db30) · [`00c4db38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db24.md#insn-00c4db38)
- 新版 [`00c51468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51460.md#insn-00c51468) · [`00c5146c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51460.md#insn-00c5146c)

~~~diff
- 00c4db2c ["COPY", "register:4048:8", ["const:313000:8"]]
+ 00c51468 ["COPY", "register:4048:8", ["const:315000:8"]]
- 00c4db2c bytes 29b6ffd0
+ 00c51468 bytes 29b6ff90
- 00c4db30 ["COPY", "tmp:0:8", ["const:dd8:8"]]
- 00c4db30 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4db30 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4db30 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c5146c ["COPY", "tmp:0:8", ["const:330:8"]]
+ 00c5146c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c5146c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c5146c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4db30 bytes 29613791
+ 00c5146c bytes 29c10c91
- 00c4db38 ["COPY", "register:4048:8", ["const:313000:8"]]
- 00c4db38 bytes 29b6ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d00a0b95aa550a5462a7065880030ae5"></a>

### [`00c4de18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md) → [`00c51754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51754.md) FUN_00c51754

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c40624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40624.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c43f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43f60.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c517c4",
      "incomplete_value": false,
      "site": "00c517c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:280:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4de88",
      "incomplete_value": false,
      "site": "00c4de88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:560:8"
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
      "00c517c4",
      "DATA",
      [
        "storage",
        "00c9a560",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c517c4",
      "DATA",
      [
        "storage",
        "00c9e280",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4de58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md#insn-00c4de58) · [`00c4de80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md#insn-00c4de80) · [`00c4de84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4de18.md#insn-00c4de84)
- 新版 [`00c51794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51754.md#insn-00c51794) · [`00c517bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51754.md#insn-00c517bc) · [`00c517c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51754.md#insn-00c517c0)

~~~diff
- 00c4de58 ["INT_ADD", "register:40f0:8", ["const:c4de58:8", "const:4:8"]]
- 00c4de58 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c51794 ["INT_ADD", "register:40f0:8", ["const:c51794:8", "const:4:8"]]
+ 00c51794 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4de58 bytes 3e350094
+ 00c51794 bytes 37350094
- 00c4de80 ["COPY", "register:4048:8", ["const:c9a000:8"]]
+ 00c517bc ["COPY", "register:4048:8", ["const:c9e000:8"]]
- 00c4de80 bytes 690200b0
+ 00c517bc bytes 690200b0
- 00c4de84 ["COPY", "tmp:0:8", ["const:560:8"]]
- 00c4de84 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c4de84 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c4de84 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c517c0 ["COPY", "tmp:0:8", ["const:280:8"]]
+ 00c517c0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c517c0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c517c0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c4de84 bytes 29811591
+ 00c517c0 bytes 29010a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bf6c6d3c6ee68fcf48390d4f92c5dde"></a>

### [`00c4e100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md) → [`00c51a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51a3c.md) FUN_00c51a3c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.71% / 新版 95.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c51ad4",
      "incomplete_value": true,
      "site": "00c51ae4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f22:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4e198",
      "incomplete_value": true,
      "site": "00c4e1a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:278:8"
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
      "00c51ad4",
      "READ",
      [
        "storage",
        "002a5278",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c51ad4",
      "READ",
      [
        "storage",
        "002a5f22",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4e12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md#insn-00c4e12c) · [`00c4e150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md#insn-00c4e150) · [`00c4e17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e100.md#insn-00c4e17c)
- 新版 [`00c51a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51a3c.md#insn-00c51a68) · [`00c51a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51a3c.md#insn-00c51a8c) · [`00c51ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51a3c.md#insn-00c51ab8)

~~~diff
- 00c4e12c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e12c ["INT_ADD", "register:40f0:8", ["const:c4e12c:8", "const:4:8"]]
- 00c4e12c ["CALLIND", null, ["register:0:8"]]
+ 00c51a68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51a68 ["INT_ADD", "register:40f0:8", ["const:c51a68:8", "const:4:8"]]
+ 00c51a68 ["CALLIND", null, ["register:0:8"]]
- 00c4e12c bytes 00013fd6
+ 00c51a68 bytes 00013fd6
- 00c4e150 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e150 ["INT_ADD", "register:40f0:8", ["const:c4e150:8", "const:4:8"]]
- 00c4e150 ["CALLIND", null, ["register:0:8"]]
+ 00c51a8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51a8c ["INT_ADD", "register:40f0:8", ["const:c51a8c:8", "const:4:8"]]
+ 00c51a8c ["CALLIND", null, ["register:0:8"]]
- 00c4e150 bytes 00013fd6
+ 00c51a8c bytes 00013fd6
- 00c4e17c ["INT_ADD", "register:40f0:8", ["const:c4e17c:8", "const:4:8"]]
- 00c4e17c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c51ab8 ["INT_ADD", "register:40f0:8", ["const:c51ab8:8", "const:4:8"]]
+ 00c51ab8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4e17c bytes 95340094
+ 00c51ab8 bytes 8e340094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7dc4ca21ac70f784417e5ac7f68cb372"></a>

### [`00c4e404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md) → [`00c51d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51d40.md) FUN_00c51d40

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) · 呼出先 3件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c51dac",
      "incomplete_value": false,
      "site": "00c51dac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4e470",
      "incomplete_value": false,
      "site": "00c4e470",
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
            "const:970:8"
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
      "00c51dac",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c51dac",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4e438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md#insn-00c4e438) · [`00c4e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md#insn-00c4e460) · [`00c4e464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e404.md#insn-00c4e464)
- 新版 [`00c51d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51d40.md#insn-00c51d74) · [`00c51d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51d40.md#insn-00c51d9c) · [`00c51da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51d40.md#insn-00c51da0)

~~~diff
- 00c4e438 ["INT_ADD", "register:40f0:8", ["const:c4e438:8", "const:4:8"]]
- 00c4e438 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c51d74 ["INT_ADD", "register:40f0:8", ["const:c51d74:8", "const:4:8"]]
+ 00c51d74 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4e438 bytes c6330094
+ 00c51d74 bytes bf330094
- 00c4e460 ["INT_ADD", "register:40f0:8", ["const:c4e460:8", "const:4:8"]]
- 00c4e460 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c51d9c ["INT_ADD", "register:40f0:8", ["const:c51d9c:8", "const:4:8"]]
+ 00c51d9c ["CALL", null, ["callee:00c5cc30:8"]]
- 00c4e460 bytes ac2b0094
+ 00c51d9c bytes a52b0094
- 00c4e464 ["COPY", "register:4048:8", ["const:c98000:8"]]
+ 00c51da0 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 00c4e464 bytes 490200d0
+ 00c51da0 bytes 490200f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41e9838972b9487cea7765304c54b398"></a>

### [`00c4e4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md) → [`00c51dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51dec.md) FUN_00c51dec

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c51e54",
      "incomplete_value": false,
      "site": "00c51e54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:440:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4e518",
      "incomplete_value": false,
      "site": "00c4e518",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:720:8"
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
      "00c51e54",
      "DATA",
      [
        "storage",
        "00c9a720",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c51e54",
      "DATA",
      [
        "storage",
        "00c9e440",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4e4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md#insn-00c4e4e8) · [`00c4e508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md#insn-00c4e508) · [`00c4e50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e4b0.md#insn-00c4e50c)
- 新版 [`00c51e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51dec.md#insn-00c51e24) · [`00c51e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51dec.md#insn-00c51e44) · [`00c51e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c51/00c51dec.md#insn-00c51e48)

~~~diff
- 00c4e4e8 ["INT_ADD", "register:40f0:8", ["const:c4e4e8:8", "const:4:8"]]
- 00c4e4e8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c51e24 ["INT_ADD", "register:40f0:8", ["const:c51e24:8", "const:4:8"]]
+ 00c51e24 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4e4e8 bytes 9a330094
+ 00c51e24 bytes 93330094
- 00c4e508 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c51e44 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c4e508 bytes 68020090
+ 00c51e44 bytes 680200b0
- 00c4e50c ["COPY", "tmp:0:8", ["const:720:8"]]
- 00c4e50c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4e50c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4e50c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c51e48 ["COPY", "tmp:0:8", ["const:440:8"]]
+ 00c51e48 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51e48 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c51e48 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4e50c bytes 08811c91
+ 00c51e48 bytes 08011191
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec791a1205efdf7c7e0f6c87f598e4a5"></a>

### [`00c4eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md) → [`00c5241c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5241c.md) FUN_00c5241c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c52480",
      "incomplete_value": true,
      "site": "00c52494",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b3a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4eb44",
      "incomplete_value": true,
      "site": "00c4eb58",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e6f:8"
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
      "00c52480",
      "READ",
      [
        "storage",
        "002a3e6f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c52480",
      "READ",
      [
        "storage",
        "002a4b3a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4eb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md#insn-00c4eb24) · [`00c4eb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md#insn-00c4eb38) · [`00c4eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eae0.md#insn-00c4eb3c)
- 新版 [`00c52460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5241c.md#insn-00c52460) · [`00c52474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5241c.md#insn-00c52474) · [`00c52478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c5241c.md#insn-00c52478)

~~~diff
- 00c4eb24 ["INT_ADD", "register:40f0:8", ["const:c4eb24:8", "const:4:8"]]
- 00c4eb24 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c52460 ["INT_ADD", "register:40f0:8", ["const:c52460:8", "const:4:8"]]
+ 00c52460 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4eb24 bytes 2b320094
+ 00c52460 bytes 24320094
- 00c4eb38 ["COPY", "register:4050:8", ["const:2a3000:8"]]
+ 00c52474 ["COPY", "register:4050:8", ["const:2a4000:8"]]
- 00c4eb38 bytes aab2ffb0
+ 00c52474 bytes 8ab2ffd0
- 00c4eb3c ["COPY", "tmp:0:8", ["const:e6f:8"]]
- 00c4eb3c ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c4eb3c ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c4eb3c ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c52478 ["COPY", "tmp:0:8", ["const:b3a:8"]]
+ 00c52478 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c52478 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c52478 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c4eb3c bytes 4abd3991
+ 00c52478 bytes 4ae92c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a7271bcf4aba3b87952248a14d1f457"></a>

### [`00c4eddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md) → [`00c52718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52718.md) FUN_00c52718

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.47% / 新版 96.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c528b0",
      "incomplete_value": true,
      "site": "00c528bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:445:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4ef74",
      "incomplete_value": true,
      "site": "00c4ef80",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6a3:8"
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
      "definition_site": "00c52918",
      "incomplete_value": true,
      "site": "00c52924",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:89b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4efdc",
      "incomplete_value": true,
      "site": "00c4efe8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b8d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c52a78",
      "incomplete_value": true,
      "site": "00c52a88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f13c",
      "incomplete_value": true,
      "site": "00c4f14c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:eda:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 41,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c528b0",
      "READ",
      [
        "storage",
        "002bd6a3",
        null,
        "string"
      ]
    ],
    [
      "00c52918",
      "READ",
      [
        "storage",
        "002beb8d",
        null,
        "string"
      ]
    ],
    [
      "00c52a78",
      "READ",
      [
        "storage",
        "002c0eda",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c528b0",
      "READ",
      [
        "storage",
        "002be445",
        null,
        "string"
      ]
    ],
    [
      "00c52918",
      "READ",
      [
        "storage",
        "002bf89b",
        null,
        "string"
      ]
    ],
    [
      "00c52a78",
      "READ",
      [
        "storage",
        "002c1ba6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4ee2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md#insn-00c4ee2c) · [`00c4ee54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md#insn-00c4ee54) · [`00c4ee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4eddc.md#insn-00c4ee8c)
- 新版 [`00c52768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52718.md#insn-00c52768) · [`00c52790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52718.md#insn-00c52790) · [`00c527c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52718.md#insn-00c527c8)

~~~diff
- 00c4ee2c ["INT_ADD", "register:40f0:8", ["const:c4ee2c:8", "const:4:8"]]
- 00c4ee2c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c52768 ["INT_ADD", "register:40f0:8", ["const:c52768:8", "const:4:8"]]
+ 00c52768 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4ee2c bytes 69310094
+ 00c52768 bytes 62310094
- 00c4ee54 ["INT_ADD", "register:40f0:8", ["const:c4ee54:8", "const:4:8"]]
- 00c4ee54 ["CALL", null, ["callee:00c49d94:8"]]
+ 00c52790 ["INT_ADD", "register:40f0:8", ["const:c52790:8", "const:4:8"]]
+ 00c52790 ["CALL", null, ["callee:00c49d94:8"]]
- 00c4ee54 bytes 81ddff97
+ 00c52790 bytes 81ddff97
- 00c4ee8c ["INT_ADD", "register:40f0:8", ["const:c4ee8c:8", "const:4:8"]]
- 00c4ee8c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c527c8 ["INT_ADD", "register:40f0:8", ["const:c527c8:8", "const:4:8"]]
+ 00c527c8 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4ee8c bytes 51310094
+ 00c527c8 bytes 4a310094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4fd223044ec215a5dd4a33a334e5fad"></a>

### [`00c4f354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md) → [`00c52c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52c90.md) FUN_00c52c90

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 8件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3e0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e0f4.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 8件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c41a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c41/00c41a30.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.24% / 新版 97.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c52e88",
      "incomplete_value": false,
      "site": "00c52e88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f54c",
      "incomplete_value": false,
      "site": "00c4f54c",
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
            "const:970:8"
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
      "definition_site": "00c52eac",
      "incomplete_value": false,
      "site": "00c52eac",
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
            "const:6bf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f570",
      "incomplete_value": false,
      "site": "00c4f570",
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
            "const:a60:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c52f38",
      "incomplete_value": false,
      "site": "00c52f38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:8a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4f5fc",
      "incomplete_value": false,
      "site": "00c4f5fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:b80:8"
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
      "00c52e88",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c52eac",
      "DATA",
      [
        "storage",
        "002a8a60",
        null,
        "string"
      ]
    ],
    [
      "00c52f38",
      "DATA",
      [
        "storage",
        "00c9ab80",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c52e88",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c52eac",
      "DATA",
      [
        "storage",
        "002a96bf",
        null,
        "string"
      ]
    ],
    [
      "00c52f38",
      "DATA",
      [
        "storage",
        "00c9e8a0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4f458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md#insn-00c4f458) · [`00c4f4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md#insn-00c4f4a0) · [`00c4f4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f354.md#insn-00c4f4d0)
- 新版 [`00c52d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52c90.md#insn-00c52d94) · [`00c52ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52c90.md#insn-00c52ddc) · [`00c52e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c52/00c52c90.md#insn-00c52e0c)

~~~diff
- 00c4f458 ["INT_ADD", "register:40f0:8", ["const:c4f458:8", "const:4:8"]]
- 00c4f458 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c52d94 ["INT_ADD", "register:40f0:8", ["const:c52d94:8", "const:4:8"]]
+ 00c52d94 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c4f458 bytes de2f0094
+ 00c52d94 bytes d72f0094
- 00c4f4a0 ["INT_ADD", "register:40f0:8", ["const:c4f4a0:8", "const:4:8"]]
- 00c4f4a0 ["CALL", null, ["callee:00c3f91c:8"]]
+ 00c52ddc ["INT_ADD", "register:40f0:8", ["const:c52ddc:8", "const:4:8"]]
+ 00c52ddc ["CALL", null, ["callee:00c3f91c:8"]]
- 00c4f4a0 bytes d0b2ff97
+ 00c52ddc bytes d0b2ff97
- 00c4f4d0 ["INT_ADD", "register:40f0:8", ["const:c4f4d0:8", "const:4:8"]]
- 00c4f4d0 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c52e0c ["INT_ADD", "register:40f0:8", ["const:c52e0c:8", "const:4:8"]]
+ 00c52e0c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4f4d0 bytes a02f0094
+ 00c52e0c bytes 992f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-063c89c584a66752764a885320b40709"></a>

### [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) → [`00c53238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53238.md) FUN_00c53238

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) · 呼出先 5件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c3f8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f8d8.md) [`00c4f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 2件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c53238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53238.md) · 呼出先 5件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c43214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c43/00c43214.md) [`00c53238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53238.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.56% / 新版 97.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53430",
      "incomplete_value": false,
      "site": "00c53430",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:ad0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4faf4",
      "incomplete_value": false,
      "site": "00c4faf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:db0:8"
          ]
        ]
      ]
    },
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c534b8",
      "incomplete_value": false,
      "site": "00c534b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:a60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fb7c",
      "incomplete_value": false,
      "site": "00c4fb7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:d40:8"
          ]
        ]
      ]
    },
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c535c8",
      "incomplete_value": false,
      "site": "00c535c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:9f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fc8c",
      "incomplete_value": false,
      "site": "00c4fc8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:cd0:8"
          ]
        ]
      ]
    },
    "ordinal": 45,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c53430",
      "DATA",
      [
        "storage",
        "00c9adb0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c534b8",
      "DATA",
      [
        "storage",
        "00c9ad40",
        null,
        "undefined *"
      ]
    ],
    [
      "00c535c8",
      "DATA",
      [
        "storage",
        "00c9acd0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c53430",
      "DATA",
      [
        "storage",
        "00c9ead0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c534b8",
      "DATA",
      [
        "storage",
        "00c9ea60",
        null,
        "undefined *"
      ]
    ],
    [
      "00c535c8",
      "DATA",
      [
        "storage",
        "00c9e9f0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md#insn-00c4fa18) · [`00c4fa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md#insn-00c4fa94) · [`00c4fabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f8fc.md#insn-00c4fabc)
- 新版 [`00c53354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53238.md#insn-00c53354) · [`00c533d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53238.md#insn-00c533d0) · [`00c533f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53238.md#insn-00c533f8)

~~~diff
- 00c4fa18 ["INT_ADD", "register:40f0:8", ["const:c4fa18:8", "const:4:8"]]
- 00c4fa18 ["CALL", null, ["callee:00c43214:8"]]
+ 00c53354 ["INT_ADD", "register:40f0:8", ["const:c53354:8", "const:4:8"]]
+ 00c53354 ["CALL", null, ["callee:00c43214:8"]]
- 00c4fa18 bytes b0bfff97
+ 00c53354 bytes b0bfff97
- 00c4fa94 ["INT_ADD", "register:40f0:8", ["const:c4fa94:8", "const:4:8"]]
- 00c4fa94 ["CALL", null, ["callee:00c3f91c:8"]]
+ 00c533d0 ["INT_ADD", "register:40f0:8", ["const:c533d0:8", "const:4:8"]]
+ 00c533d0 ["CALL", null, ["callee:00c3f91c:8"]]
- 00c4fa94 bytes 53b1ff97
+ 00c533d0 bytes 53b1ff97
- 00c4fabc ["INT_ADD", "register:40f0:8", ["const:c4fabc:8", "const:4:8"]]
- 00c4fabc ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c533f8 ["INT_ADD", "register:40f0:8", ["const:c533f8:8", "const:4:8"]]
+ 00c533f8 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4fabc bytes 252e0094
+ 00c533f8 bytes 1e2e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f11f6f1dbf52cf42152254cdf84fc00b"></a>

### [`00c4fcd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md) → [`00c53610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53610.md) FUN_00c53610

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 3件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c5367c",
      "incomplete_value": false,
      "site": "00c5367c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fd40",
      "incomplete_value": false,
      "site": "00c4fd40",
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
            "const:970:8"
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
      "00c5367c",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c5367c",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md#insn-00c4fd08) · [`00c4fd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md#insn-00c4fd30) · [`00c4fd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fcd4.md#insn-00c4fd34)
- 新版 [`00c53644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53610.md#insn-00c53644) · [`00c5366c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53610.md#insn-00c5366c) · [`00c53670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53610.md#insn-00c53670)

~~~diff
- 00c4fd08 ["INT_ADD", "register:40f0:8", ["const:c4fd08:8", "const:4:8"]]
- 00c4fd08 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c53644 ["INT_ADD", "register:40f0:8", ["const:c53644:8", "const:4:8"]]
+ 00c53644 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4fd08 bytes 922d0094
+ 00c53644 bytes 8b2d0094
- 00c4fd30 ["INT_ADD", "register:40f0:8", ["const:c4fd30:8", "const:4:8"]]
- 00c4fd30 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c5366c ["INT_ADD", "register:40f0:8", ["const:c5366c:8", "const:4:8"]]
+ 00c5366c ["CALL", null, ["callee:00c5cc30:8"]]
- 00c4fd30 bytes 78250094
+ 00c5366c bytes 71250094
- 00c4fd34 ["COPY", "register:4048:8", ["const:c98000:8"]]
+ 00c53670 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 00c4fd34 bytes 490200b0
+ 00c53670 bytes 490200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1552b5e0027e9f4a38818169addf2fb"></a>

### [`00c4fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md) → [`00c536bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c536bc.md) FUN_00c536bc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 3件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53728",
      "incomplete_value": false,
      "site": "00c53728",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fdec",
      "incomplete_value": false,
      "site": "00c4fdec",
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
            "const:970:8"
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
      "00c53728",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c53728",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md#insn-00c4fdb4) · [`00c4fddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md#insn-00c4fddc) · [`00c4fde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fd80.md#insn-00c4fde0)
- 新版 [`00c536f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c536bc.md#insn-00c536f0) · [`00c53718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c536bc.md#insn-00c53718) · [`00c5371c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c536bc.md#insn-00c5371c)

~~~diff
- 00c4fdb4 ["INT_ADD", "register:40f0:8", ["const:c4fdb4:8", "const:4:8"]]
- 00c4fdb4 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c536f0 ["INT_ADD", "register:40f0:8", ["const:c536f0:8", "const:4:8"]]
+ 00c536f0 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4fdb4 bytes 672d0094
+ 00c536f0 bytes 602d0094
- 00c4fddc ["INT_ADD", "register:40f0:8", ["const:c4fddc:8", "const:4:8"]]
- 00c4fddc ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c53718 ["INT_ADD", "register:40f0:8", ["const:c53718:8", "const:4:8"]]
+ 00c53718 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c4fddc bytes 4d250094
+ 00c53718 bytes 46250094
- 00c4fde0 ["COPY", "register:4048:8", ["const:c98000:8"]]
+ 00c5371c ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 00c4fde0 bytes 490200b0
+ 00c5371c bytes 490200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0f6b59095bc038a63e3ca2302de01ae"></a>

### [`00c4fe2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md) → [`00c53768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53768.md) FUN_00c53768

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 3件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c537d4",
      "incomplete_value": false,
      "site": "00c537d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4fe98",
      "incomplete_value": false,
      "site": "00c4fe98",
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
            "const:970:8"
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
      "00c537d4",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c537d4",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md#insn-00c4fe60) · [`00c4fe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md#insn-00c4fe88) · [`00c4fe8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fe2c.md#insn-00c4fe8c)
- 新版 [`00c5379c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53768.md#insn-00c5379c) · [`00c537c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53768.md#insn-00c537c4) · [`00c537c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53768.md#insn-00c537c8)

~~~diff
- 00c4fe60 ["INT_ADD", "register:40f0:8", ["const:c4fe60:8", "const:4:8"]]
- 00c4fe60 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c5379c ["INT_ADD", "register:40f0:8", ["const:c5379c:8", "const:4:8"]]
+ 00c5379c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4fe60 bytes 3c2d0094
+ 00c5379c bytes 352d0094
- 00c4fe88 ["INT_ADD", "register:40f0:8", ["const:c4fe88:8", "const:4:8"]]
- 00c4fe88 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00c537c4 ["INT_ADD", "register:40f0:8", ["const:c537c4:8", "const:4:8"]]
+ 00c537c4 ["CALL", null, ["callee:00c5cc30:8"]]
- 00c4fe88 bytes 22250094
+ 00c537c4 bytes 1b250094
- 00c4fe8c ["COPY", "register:4048:8", ["const:c98000:8"]]
+ 00c537c8 ["COPY", "register:4048:8", ["const:c9c000:8"]]
- 00c4fe8c bytes 490200b0
+ 00c537c8 bytes 490200b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ce5c6b395117fab24ced1b8ef83b8f7"></a>

### [`00c4fed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md) → [`00c53814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53814.md) FUN_00c53814

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c5387c",
      "incomplete_value": false,
      "site": "00c5387c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:b40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4ff40",
      "incomplete_value": false,
      "site": "00c4ff40",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:e20:8"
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
      "00c5387c",
      "DATA",
      [
        "storage",
        "00c9ae20",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c5387c",
      "DATA",
      [
        "storage",
        "00c9eb40",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4ff10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md#insn-00c4ff10) · [`00c4ff30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md#insn-00c4ff30) · [`00c4ff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4fed8.md#insn-00c4ff34)
- 新版 [`00c5384c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53814.md#insn-00c5384c) · [`00c5386c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53814.md#insn-00c5386c) · [`00c53870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53814.md#insn-00c53870)

~~~diff
- 00c4ff10 ["INT_ADD", "register:40f0:8", ["const:c4ff10:8", "const:4:8"]]
- 00c4ff10 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c5384c ["INT_ADD", "register:40f0:8", ["const:c5384c:8", "const:4:8"]]
+ 00c5384c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4ff10 bytes 102d0094
+ 00c5384c bytes 092d0094
- 00c4ff30 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c5386c ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c4ff30 bytes 480200f0
+ 00c5386c bytes 480200f0
- 00c4ff34 ["COPY", "tmp:0:8", ["const:e20:8"]]
- 00c4ff34 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4ff34 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4ff34 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c53870 ["COPY", "tmp:0:8", ["const:b40:8"]]
+ 00c53870 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53870 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53870 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4ff34 bytes 08813891
+ 00c53870 bytes 08012d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f22ea65f4f21a49df66d4e7f0649791d"></a>

### [`00c4ff84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md) → [`00c538c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c538c0.md) FUN_00c538c0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53924",
      "incomplete_value": false,
      "site": "00c53924",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:bb0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c4ffe8",
      "incomplete_value": false,
      "site": "00c4ffe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:e90:8"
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
      "00c53924",
      "DATA",
      [
        "storage",
        "00c9ae90",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c53924",
      "DATA",
      [
        "storage",
        "00c9ebb0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c4ffb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md#insn-00c4ffb8) · [`00c4ffd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md#insn-00c4ffd8) · [`00c4ffdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4ff84.md#insn-00c4ffdc)
- 新版 [`00c538f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c538c0.md#insn-00c538f4) · [`00c53914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c538c0.md#insn-00c53914) · [`00c53918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c538c0.md#insn-00c53918)

~~~diff
- 00c4ffb8 ["INT_ADD", "register:40f0:8", ["const:c4ffb8:8", "const:4:8"]]
- 00c4ffb8 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c538f4 ["INT_ADD", "register:40f0:8", ["const:c538f4:8", "const:4:8"]]
+ 00c538f4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c4ffb8 bytes e62c0094
+ 00c538f4 bytes df2c0094
- 00c4ffd8 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c53914 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c4ffd8 bytes 480200f0
+ 00c53914 bytes 480200f0
- 00c4ffdc ["COPY", "tmp:0:8", ["const:e90:8"]]
- 00c4ffdc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c4ffdc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c4ffdc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c53918 ["COPY", "tmp:0:8", ["const:bb0:8"]]
+ 00c53918 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53918 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53918 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c4ffdc bytes 08413a91
+ 00c53918 bytes 08c12e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3aa1bfb39bef7773543c449feb18ce22"></a>

### [`00c50024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md) → [`00c53960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53960.md) FUN_00c53960

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c539c8",
      "incomplete_value": false,
      "site": "00c539c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:c20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5008c",
      "incomplete_value": false,
      "site": "00c5008c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f00:8"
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
      "00c539c8",
      "DATA",
      [
        "storage",
        "00c9af00",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c539c8",
      "DATA",
      [
        "storage",
        "00c9ec20",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5005c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md#insn-00c5005c) · [`00c5007c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md#insn-00c5007c) · [`00c50080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50024.md#insn-00c50080)
- 新版 [`00c53998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53960.md#insn-00c53998) · [`00c539b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53960.md#insn-00c539b8) · [`00c539bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53960.md#insn-00c539bc)

~~~diff
- 00c5005c ["INT_ADD", "register:40f0:8", ["const:c5005c:8", "const:4:8"]]
- 00c5005c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c53998 ["INT_ADD", "register:40f0:8", ["const:c53998:8", "const:4:8"]]
+ 00c53998 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c5005c bytes bd2c0094
+ 00c53998 bytes b62c0094
- 00c5007c ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c539b8 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c5007c bytes 480200d0
+ 00c539b8 bytes 480200f0
- 00c50080 ["COPY", "tmp:0:8", ["const:f00:8"]]
- 00c50080 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c50080 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c50080 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c539bc ["COPY", "tmp:0:8", ["const:c20:8"]]
+ 00c539bc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c539bc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c539bc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c50080 bytes 08013c91
+ 00c539bc bytes 08813091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb357a019a26ee8c66c78ecf2f53fedc"></a>

### [`00c500d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md) → [`00c53a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53a0c.md) FUN_00c53a0c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53a74",
      "incomplete_value": false,
      "site": "00c53a74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50138",
      "incomplete_value": false,
      "site": "00c50138",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f70:8"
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
      "00c53a74",
      "DATA",
      [
        "storage",
        "00c9af70",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c53a74",
      "DATA",
      [
        "storage",
        "00c9ec90",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c50108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md#insn-00c50108) · [`00c50128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md#insn-00c50128) · [`00c5012c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c500d0.md#insn-00c5012c)
- 新版 [`00c53a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53a0c.md#insn-00c53a44) · [`00c53a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53a0c.md#insn-00c53a64) · [`00c53a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53a0c.md#insn-00c53a68)

~~~diff
- 00c50108 ["INT_ADD", "register:40f0:8", ["const:c50108:8", "const:4:8"]]
- 00c50108 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c53a44 ["INT_ADD", "register:40f0:8", ["const:c53a44:8", "const:4:8"]]
+ 00c53a44 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c50108 bytes 922c0094
+ 00c53a44 bytes 8b2c0094
- 00c50128 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c53a64 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c50128 bytes 480200d0
+ 00c53a64 bytes 480200f0
- 00c5012c ["COPY", "tmp:0:8", ["const:f70:8"]]
- 00c5012c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c5012c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c5012c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c53a68 ["COPY", "tmp:0:8", ["const:c90:8"]]
+ 00c53a68 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53a68 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53a68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c5012c bytes 08c13d91
+ 00c53a68 bytes 08413291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67cfad1c1909c0fddf7f4ca59bfb8c9a"></a>

### [`00c5017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md) → [`00c53ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ab8.md) FUN_00c53ab8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 6件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c51b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md) [`00c51be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 6件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) [`00c449cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c44/00c449cc.md) [`00c55480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55480.md) [`00c55520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55520.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.57% / 新版 96.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53bb4",
      "incomplete_value": false,
      "site": "00c53bb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9c000:8"
          ],
          [
            "leaf",
            "const:690:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50278",
      "incomplete_value": false,
      "site": "00c50278",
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
            "const:970:8"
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
      "definition_site": "00c53c90",
      "incomplete_value": false,
      "site": "00c53c90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50354",
      "incomplete_value": false,
      "site": "00c50354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:50:8"
          ]
        ]
      ]
    },
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53d2c",
      "incomplete_value": false,
      "site": "00c53d2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c503f0",
      "incomplete_value": false,
      "site": "00c503f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:50:8"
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
      "00c53bb4",
      "DATA",
      [
        "storage",
        "00c98970",
        null,
        "undefined *"
      ]
    ],
    [
      "00c53c90",
      "DATA",
      [
        "storage",
        "00c9b050",
        null,
        "undefined *"
      ]
    ],
    [
      "00c53d2c",
      "DATA",
      [
        "storage",
        "00c9b050",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c53bb4",
      "DATA",
      [
        "storage",
        "00c9c690",
        null,
        "undefined *"
      ]
    ],
    [
      "00c53c90",
      "DATA",
      [
        "storage",
        "00c9ed70",
        null,
        "undefined *"
      ]
    ],
    [
      "00c53d2c",
      "DATA",
      [
        "storage",
        "00c9ed70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c50240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md#insn-00c50240) · [`00c50270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md#insn-00c50270) · [`00c50274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md#insn-00c50274)
- 新版 [`00c53b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ab8.md#insn-00c53b7c) · [`00c53bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ab8.md#insn-00c53bac) · [`00c53bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ab8.md#insn-00c53bb0)

~~~diff
- 00c50240 ["INT_ADD", "register:40f0:8", ["const:c50240:8", "const:4:8"]]
- 00c50240 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c53b7c ["INT_ADD", "register:40f0:8", ["const:c53b7c:8", "const:4:8"]]
+ 00c53b7c ["CALL", null, ["callee:00c5ec70:8"]]
- 00c50240 bytes 442c0094
+ 00c53b7c bytes 3d2c0094
- 00c50270 ["COPY", "register:4040:8", ["const:c98000:8"]]
+ 00c53bac ["COPY", "register:4040:8", ["const:c9c000:8"]]
- 00c50270 bytes 48020090
+ 00c53bac bytes 480200b0
- 00c50274 ["COPY", "tmp:0:8", ["const:970:8"]]
- 00c50274 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c50274 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c50274 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c53bb0 ["COPY", "tmp:0:8", ["const:690:8"]]
+ 00c53bb0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53bb0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53bb0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c50274 bytes 08c12591
+ 00c53bb0 bytes 08411a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f3f06222d3a3666412f55e53c5282d3"></a>

### [`00c50438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md) → [`00c53d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53d74.md) FUN_00c53d74

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 3件 [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 3件 [`00c40e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c40/00c40e5c.md) [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.05% / 新版 94.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53e80",
      "incomplete_value": false,
      "site": "00c53e80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:ec0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50544",
      "incomplete_value": false,
      "site": "00c50544",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:1a0:8"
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
      "00c53e80",
      "DATA",
      [
        "storage",
        "00c9b1a0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c53ea0",
      "DATA",
      [
        "storage",
        "002b363c",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c53e80",
      "DATA",
      [
        "storage",
        "00c9eec0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c53ea0",
      "DATA",
      [
        "storage",
        "002b43da",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c504ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md#insn-00c504ac) · [`00c504b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md#insn-00c504b0) · [`00c504bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50438.md#insn-00c504bc)
- 新版 [`00c53de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53d74.md#insn-00c53de8) · [`00c53dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53d74.md#insn-00c53dec) · [`00c53df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53d74.md#insn-00c53df8)

~~~diff
- 00c504ac ["COPY", "register:4098:8", ["const:2b3000:8"]]
+ 00c53de8 ["COPY", "register:4098:8", ["const:2b4000:8"]]
- 00c504ac bytes 13b3fff0
+ 00c53de8 bytes 13b3ffb0
- 00c504b0 ["COPY", "tmp:0:8", ["const:63c:8"]]
- 00c504b0 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00c504b0 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00c504b0 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00c53dec ["COPY", "tmp:0:8", ["const:3da:8"]]
+ 00c53dec ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00c53dec ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00c53dec ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00c504b0 bytes 73f21891
+ 00c53dec bytes 736a0f91
- 00c504bc ["COPY", "register:4098:8", ["const:2c1000:8"]]
+ 00c53df8 ["COPY", "register:4098:8", ["const:2c2000:8"]]
- 00c504bc bytes 93b3ffb0
+ 00c53df8 bytes 73b3fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d7817e0dcb1571049c0560a7f0682a4c"></a>

### [`00c50588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md) → [`00c53ec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ec4.md) FUN_00c53ec4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53f2c",
      "incomplete_value": false,
      "site": "00c53f2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:f30:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c505f0",
      "incomplete_value": false,
      "site": "00c505f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:210:8"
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
      "00c53f2c",
      "DATA",
      [
        "storage",
        "00c9b210",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c53f2c",
      "DATA",
      [
        "storage",
        "00c9ef30",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c505bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md#insn-00c505bc) · [`00c505e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md#insn-00c505e4) · [`00c505e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50588.md#insn-00c505e8)
- 新版 [`00c53ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ec4.md#insn-00c53ef8) · [`00c53f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ec4.md#insn-00c53f20) · [`00c53f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ec4.md#insn-00c53f24)

~~~diff
- 00c505bc ["INT_ADD", "register:40f0:8", ["const:c505bc:8", "const:4:8"]]
- 00c505bc ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c53ef8 ["INT_ADD", "register:40f0:8", ["const:c53ef8:8", "const:4:8"]]
+ 00c53ef8 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c505bc bytes 652b0094
+ 00c53ef8 bytes 5e2b0094
- 00c505e4 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00c53f20 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c505e4 bytes 480200f0
+ 00c53f20 bytes 480200f0
- 00c505e8 ["COPY", "tmp:0:8", ["const:210:8"]]
- 00c505e8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c505e8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c505e8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c53f24 ["COPY", "tmp:0:8", ["const:f30:8"]]
+ 00c53f24 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53f24 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c53f24 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c505e8 bytes 08410891
+ 00c53f24 bytes 08c13c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0abba6970597765fa3042ddba5aeebfa"></a>

### [`00c50634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md) → [`00c53f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53f70.md) FUN_00c53f70

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.74% / 新版 95.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c53fe4",
      "incomplete_value": false,
      "site": "00c53fe4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:fa0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c506a8",
      "incomplete_value": false,
      "site": "00c506a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:280:8"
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
      "00c53fe4",
      "DATA",
      [
        "storage",
        "00c9b280",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c53fe4",
      "DATA",
      [
        "storage",
        "00c9efa0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5066c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md#insn-00c5066c) · [`00c50694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md#insn-00c50694) · [`00c50698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50634.md#insn-00c50698)
- 新版 [`00c53fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53f70.md#insn-00c53fa8) · [`00c53fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53f70.md#insn-00c53fd0) · [`00c53fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53f70.md#insn-00c53fd4)

~~~diff
- 00c5066c ["INT_ADD", "register:40f0:8", ["const:c5066c:8", "const:4:8"]]
- 00c5066c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c53fa8 ["INT_ADD", "register:40f0:8", ["const:c53fa8:8", "const:4:8"]]
+ 00c53fa8 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c5066c bytes 392b0094
+ 00c53fa8 bytes 322b0094
- 00c50694 ["COPY", "register:4050:8", ["const:c9b000:8"]]
+ 00c53fd0 ["COPY", "register:4050:8", ["const:c9e000:8"]]
- 00c50694 bytes 4a0200f0
+ 00c53fd0 bytes 4a0200f0
- 00c50698 ["COPY", "tmp:0:8", ["const:280:8"]]
- 00c50698 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c50698 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c50698 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c53fd4 ["COPY", "tmp:0:8", ["const:fa0:8"]]
+ 00c53fd4 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c53fd4 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c53fd4 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c50698 bytes 4a010a91
+ 00c53fd4 bytes 4a813e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c0e8a215ca214d5e9a7cc8205bed2f9"></a>

### [`00c506f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md) → [`00c5402c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5402c.md) FUN_00c5402c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c54090",
      "incomplete_value": false,
      "site": "00c54090",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50754",
      "incomplete_value": false,
      "site": "00c50754",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f70:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c540b0",
      "incomplete_value": false,
      "site": "00c540b0",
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
            "const:21a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50774",
      "incomplete_value": false,
      "site": "00c50774",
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
            "const:54f:8"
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
      "00c54090",
      "DATA",
      [
        "storage",
        "00c9af70",
        null,
        "undefined *"
      ]
    ],
    [
      "00c540b0",
      "DATA",
      [
        "storage",
        "002a754f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c54090",
      "DATA",
      [
        "storage",
        "00c9ec90",
        null,
        "undefined *"
      ]
    ],
    [
      "00c540b0",
      "DATA",
      [
        "storage",
        "002a821a",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c50724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md#insn-00c50724) · [`00c50744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md#insn-00c50744) · [`00c50748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c506f0.md#insn-00c50748)
- 新版 [`00c54060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5402c.md#insn-00c54060) · [`00c54080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5402c.md#insn-00c54080) · [`00c54084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c5402c.md#insn-00c54084)

~~~diff
- 00c50724 ["INT_ADD", "register:40f0:8", ["const:c50724:8", "const:4:8"]]
- 00c50724 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c54060 ["INT_ADD", "register:40f0:8", ["const:c54060:8", "const:4:8"]]
+ 00c54060 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c50724 bytes 0b2b0094
+ 00c54060 bytes 042b0094
- 00c50744 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c54080 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c50744 bytes 480200d0
+ 00c54080 bytes 480200d0
- 00c50748 ["COPY", "tmp:0:8", ["const:f70:8"]]
- 00c50748 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c50748 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c50748 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c54084 ["COPY", "tmp:0:8", ["const:c90:8"]]
+ 00c54084 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c54084 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c54084 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c50748 bytes 08c13d91
+ 00c54084 bytes 08413291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f489e8fc7cd0e902156c76ebf8951e0"></a>

### [`00c507a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md) → [`00c540dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c540dc.md) FUN_00c540dc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c54140",
      "incomplete_value": false,
      "site": "00c54140",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:c90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50804",
      "incomplete_value": false,
      "site": "00c50804",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:f70:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c54160",
      "incomplete_value": false,
      "site": "00c54160",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50824",
      "incomplete_value": false,
      "site": "00c50824",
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
            "const:ef9:8"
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
      "00c54140",
      "DATA",
      [
        "storage",
        "00c9af70",
        null,
        "undefined *"
      ]
    ],
    [
      "00c54160",
      "DATA",
      [
        "storage",
        "002a0ef9",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c54140",
      "DATA",
      [
        "storage",
        "00c9ec90",
        null,
        "undefined *"
      ]
    ],
    [
      "00c54160",
      "DATA",
      [
        "storage",
        "002a1b79",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c507d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md#insn-00c507d4) · [`00c507f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md#insn-00c507f4) · [`00c507f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c507a0.md#insn-00c507f8)
- 新版 [`00c54110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c540dc.md#insn-00c54110) · [`00c54130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c540dc.md#insn-00c54130) · [`00c54134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c540dc.md#insn-00c54134)

~~~diff
- 00c507d4 ["INT_ADD", "register:40f0:8", ["const:c507d4:8", "const:4:8"]]
- 00c507d4 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c54110 ["INT_ADD", "register:40f0:8", ["const:c54110:8", "const:4:8"]]
+ 00c54110 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c507d4 bytes df2a0094
+ 00c54110 bytes d82a0094
- 00c507f4 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c54130 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c507f4 bytes 480200d0
+ 00c54130 bytes 480200d0
- 00c507f8 ["COPY", "tmp:0:8", ["const:f70:8"]]
- 00c507f8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c507f8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c507f8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c54134 ["COPY", "tmp:0:8", ["const:c90:8"]]
+ 00c54134 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c54134 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c54134 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c507f8 bytes 08c13d91
+ 00c54134 bytes 08413291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-245e5f1601fedfd7fbee943b59d8cc6e"></a>

### [`00c50cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md) → [`00c545f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c545f0.md) FUN_00c545f0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c49d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c49/00c49d94.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.38% / 新版 97.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c54780",
      "incomplete_value": true,
      "site": "00c5478c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:445:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50e44",
      "incomplete_value": true,
      "site": "00c50e50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6a3:8"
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
      "definition_site": "00c547e8",
      "incomplete_value": true,
      "site": "00c547f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:89b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c50eac",
      "incomplete_value": true,
      "site": "00c50eb8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b8d:8"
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
      "00c54780",
      "READ",
      [
        "storage",
        "002bd6a3",
        null,
        "string"
      ]
    ],
    [
      "00c547e8",
      "READ",
      [
        "storage",
        "002beb8d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c54780",
      "READ",
      [
        "storage",
        "002be445",
        null,
        "string"
      ]
    ],
    [
      "00c547e8",
      "READ",
      [
        "storage",
        "002bf89b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c50d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md#insn-00c50d00) · [`00c50d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md#insn-00c50d28) · [`00c50d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50cb4.md#insn-00c50d60)
- 新版 [`00c5463c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c545f0.md#insn-00c5463c) · [`00c54664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c545f0.md#insn-00c54664) · [`00c5469c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c545f0.md#insn-00c5469c)

~~~diff
- 00c50d00 ["INT_ADD", "register:40f0:8", ["const:c50d00:8", "const:4:8"]]
- 00c50d00 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5463c ["INT_ADD", "register:40f0:8", ["const:c5463c:8", "const:4:8"]]
+ 00c5463c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c50d00 bytes b4290094
+ 00c5463c bytes ad290094
- 00c50d28 ["INT_ADD", "register:40f0:8", ["const:c50d28:8", "const:4:8"]]
- 00c50d28 ["CALL", null, ["callee:00c49d94:8"]]
+ 00c54664 ["INT_ADD", "register:40f0:8", ["const:c54664:8", "const:4:8"]]
+ 00c54664 ["CALL", null, ["callee:00c49d94:8"]]
- 00c50d28 bytes ccd5ff97
+ 00c54664 bytes ccd5ff97
- 00c50d60 ["INT_ADD", "register:40f0:8", ["const:c50d60:8", "const:4:8"]]
- 00c50d60 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5469c ["INT_ADD", "register:40f0:8", ["const:c5469c:8", "const:4:8"]]
+ 00c5469c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c50d60 bytes 9c290094
+ 00c5469c bytes 95290094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c553cb101dc5be17cb179dd908ca584"></a>

### [`00c513c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md) → [`00c54d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54d04.md) FUN_00c54d04

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c54ddc",
      "incomplete_value": true,
      "site": "00c54de8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:445:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c514a0",
      "incomplete_value": true,
      "site": "00c514ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6a3:8"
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
      "definition_site": "00c54e44",
      "incomplete_value": true,
      "site": "00c54e50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:89b:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51508",
      "incomplete_value": true,
      "site": "00c51514",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b8d:8"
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
      "00c54ddc",
      "READ",
      [
        "storage",
        "002bd6a3",
        null,
        "string"
      ]
    ],
    [
      "00c54e44",
      "READ",
      [
        "storage",
        "002beb8d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c54ddc",
      "READ",
      [
        "storage",
        "002be445",
        null,
        "string"
      ]
    ],
    [
      "00c54e44",
      "READ",
      [
        "storage",
        "002bf89b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c513ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md#insn-00c513ec) · [`00c51420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md#insn-00c51420) · [`00c51484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c513c8.md#insn-00c51484)
- 新版 [`00c54d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54d04.md#insn-00c54d28) · [`00c54d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54d04.md#insn-00c54d5c) · [`00c54dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c54/00c54d04.md#insn-00c54dc0)

~~~diff
- 00c513ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c513ec ["INT_ADD", "register:40f0:8", ["const:c513ec:8", "const:4:8"]]
- 00c513ec ["CALLIND", null, ["register:0:8"]]
+ 00c54d28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c54d28 ["INT_ADD", "register:40f0:8", ["const:c54d28:8", "const:4:8"]]
+ 00c54d28 ["CALLIND", null, ["register:0:8"]]
- 00c513ec bytes 00013fd6
+ 00c54d28 bytes 00013fd6
- 00c51420 ["INT_ADD", "register:40f0:8", ["const:c51420:8", "const:4:8"]]
- 00c51420 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54d5c ["INT_ADD", "register:40f0:8", ["const:c54d5c:8", "const:4:8"]]
+ 00c54d5c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51420 bytes ec270094
+ 00c54d5c bytes e5270094
- 00c51484 ["INT_ADD", "register:40f0:8", ["const:c51484:8", "const:4:8"]]
- 00c51484 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c54dc0 ["INT_ADD", "register:40f0:8", ["const:c54dc0:8", "const:4:8"]]
+ 00c54dc0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51484 bytes d3270094
+ 00c54dc0 bytes cc270094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89926bb562b03796c1db9c9da19626ef"></a>

### [`00c517b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md) → [`00c550ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c550ec.md) FUN_00c550ec

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.37% / 新版 98.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c55154",
      "incomplete_value": true,
      "site": "00c55160",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:223:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51818",
      "incomplete_value": true,
      "site": "00c51824",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:558:8"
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
      "00c55154",
      "READ",
      [
        "storage",
        "002a7558",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c55154",
      "READ",
      [
        "storage",
        "002a8223",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c517fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md#insn-00c517fc) · [`00c5180c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md#insn-00c5180c) · [`00c51810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c517b0.md#insn-00c51810)
- 新版 [`00c55138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c550ec.md#insn-00c55138) · [`00c55148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c550ec.md#insn-00c55148) · [`00c5514c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c550ec.md#insn-00c5514c)

~~~diff
- 00c517fc ["INT_ADD", "register:40f0:8", ["const:c517fc:8", "const:4:8"]]
- 00c517fc ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c55138 ["INT_ADD", "register:40f0:8", ["const:c55138:8", "const:4:8"]]
+ 00c55138 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c517fc bytes f5260094
+ 00c55138 bytes ee260094
- 00c5180c ["COPY", "register:4048:8", ["const:2a7000:8"]]
+ 00c55148 ["COPY", "register:4048:8", ["const:2a8000:8"]]
- 00c5180c bytes a9b2ffd0
+ 00c55148 bytes 89b2fff0
- 00c51810 ["COPY", "tmp:0:8", ["const:558:8"]]
- 00c51810 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c51810 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c51810 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c5514c ["COPY", "tmp:0:8", ["const:223:8"]]
+ 00c5514c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c5514c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c5514c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c51810 bytes 29611591
+ 00c5514c bytes 298d0891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0370396129c54153eaf4d662e5971372"></a>

### [`00c51b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md) → [`00c55480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55480.md) FUN_00c55480

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c53ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ab8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c554e4",
      "incomplete_value": false,
      "site": "00c554e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51ba8",
      "incomplete_value": false,
      "site": "00c51ba8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9a000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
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
      "00c554e4",
      "DATA",
      [
        "storage",
        "00c9afe0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c554e4",
      "DATA",
      [
        "storage",
        "00c9ed00",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md#insn-00c51b78) · [`00c51b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md#insn-00c51b98) · [`00c51b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51b44.md#insn-00c51b9c)
- 新版 [`00c554b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55480.md#insn-00c554b4) · [`00c554d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55480.md#insn-00c554d4) · [`00c554d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55480.md#insn-00c554d8)

~~~diff
- 00c51b78 ["INT_ADD", "register:40f0:8", ["const:c51b78:8", "const:4:8"]]
- 00c51b78 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c554b4 ["INT_ADD", "register:40f0:8", ["const:c554b4:8", "const:4:8"]]
+ 00c554b4 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c51b78 bytes f6250094
+ 00c554b4 bytes ef250094
- 00c51b98 ["COPY", "register:4040:8", ["const:c9a000:8"]]
+ 00c554d4 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c51b98 bytes 480200b0
+ 00c554d4 bytes 480200b0
- 00c51b9c ["COPY", "tmp:0:8", ["const:fe0:8"]]
- 00c51b9c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c51b9c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c51b9c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c554d8 ["COPY", "tmp:0:8", ["const:d00:8"]]
+ 00c554d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c554d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c554d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c51b9c bytes 08813f91
+ 00c554d8 bytes 08013491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d2472915d3e0b10a571689eb79d810a"></a>

### [`00c51be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md) → [`00c55520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55520.md) FUN_00c55520

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c5017c.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c53ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c53/00c53ab8.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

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
      "definition_site": "00c55588",
      "incomplete_value": false,
      "site": "00c55588",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51c4c",
      "incomplete_value": false,
      "site": "00c51c4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:50:8"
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
      "00c55588",
      "DATA",
      [
        "storage",
        "00c9b050",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c55588",
      "DATA",
      [
        "storage",
        "00c9ed70",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md#insn-00c51c1c) · [`00c51c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md#insn-00c51c3c) · [`00c51c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51be4.md#insn-00c51c40)
- 新版 [`00c55558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55520.md#insn-00c55558) · [`00c55578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55520.md#insn-00c55578) · [`00c5557c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55520.md#insn-00c5557c)

~~~diff
- 00c51c1c ["INT_ADD", "register:40f0:8", ["const:c51c1c:8", "const:4:8"]]
- 00c51c1c ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c55558 ["INT_ADD", "register:40f0:8", ["const:c55558:8", "const:4:8"]]
+ 00c55558 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c51c1c bytes cd250094
+ 00c55558 bytes c6250094
- 00c51c3c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00c55578 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c51c3c bytes 480200d0
+ 00c55578 bytes 480200b0
- 00c51c40 ["COPY", "tmp:0:8", ["const:50:8"]]
- 00c51c40 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c51c40 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c51c40 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c5557c ["COPY", "tmp:0:8", ["const:d70:8"]]
+ 00c5557c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c5557c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c5557c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c51c40 bytes 08410191
+ 00c5557c bytes 08c13591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e53b8f3e74fbbf3aac42b876d45af94e"></a>

### [`00c51c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md) → [`00c555c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c555c8.md) FUN_00c555c8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.06% / 新版 93.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c5562c",
      "incomplete_value": true,
      "site": "00c55638",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:8df:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51cf0",
      "incomplete_value": true,
      "site": "00c51cfc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bf2:8"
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
    "kind": "store_value",
    "new": {
      "definition_site": "00c5563c",
      "incomplete_value": true,
      "site": "00c5563c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00c51d00",
      "incomplete_value": true,
      "site": "00c51d00",
      "value": [
        "LOAD",
        "8",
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
      "00c5562c",
      "READ",
      [
        "storage",
        "002bfbf2",
        null,
        "string"
      ]
    ],
    [
      "00c55630",
      "READ",
      [
        "storage",
        "002bfbf7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5562c",
      "READ",
      [
        "storage",
        "002c08df",
        null,
        "string"
      ]
    ],
    [
      "00c55630",
      "READ",
      [
        "storage",
        "002c08e4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md#insn-00c51cd0) · [`00c51ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md#insn-00c51ce4) · [`00c51ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md#insn-00c51ce8)
- 新版 [`00c5560c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c555c8.md#insn-00c5560c) · [`00c55620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c555c8.md#insn-00c55620) · [`00c55624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c555c8.md#insn-00c55624)

~~~diff
- 00c51cd0 ["INT_ADD", "register:40f0:8", ["const:c51cd0:8", "const:4:8"]]
- 00c51cd0 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5560c ["INT_ADD", "register:40f0:8", ["const:c5560c:8", "const:4:8"]]
+ 00c5560c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c51cd0 bytes c0250094
+ 00c5560c bytes b9250094
- 00c51ce4 ["COPY", "register:4050:8", ["const:2bf000:8"]]
+ 00c55620 ["COPY", "register:4050:8", ["const:2c0000:8"]]
- 00c51ce4 bytes 6ab3ffd0
+ 00c55620 bytes 4ab3fff0
- 00c51ce8 ["COPY", "tmp:0:8", ["const:bf2:8"]]
- 00c51ce8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 00c51ce8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 00c51ce8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 00c55624 ["COPY", "tmp:0:8", ["const:8df:8"]]
+ 00c55624 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 00c55624 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 00c55624 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 00c51ce8 bytes 4ac92f91
+ 00c55624 bytes 4a7d2391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5d5548552397220c175d39d45fdffb0"></a>

### [`00c51f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md) → [`00c5584c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5584c.md) FUN_00c5584c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.12% / 新版 95.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c558b4",
      "incomplete_value": false,
      "site": "00c558b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:de0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c51f78",
      "incomplete_value": false,
      "site": "00c51f78",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:c0:8"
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
      "00c558b4",
      "DATA",
      [
        "storage",
        "00c9b0c0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c558b4",
      "DATA",
      [
        "storage",
        "00c9ede0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c51f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md#insn-00c51f48) · [`00c51f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md#insn-00c51f68) · [`00c51f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51f10.md#insn-00c51f6c)
- 新版 [`00c55884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5584c.md#insn-00c55884) · [`00c558a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5584c.md#insn-00c558a4) · [`00c558a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5584c.md#insn-00c558a8)

~~~diff
- 00c51f48 ["INT_ADD", "register:40f0:8", ["const:c51f48:8", "const:4:8"]]
- 00c51f48 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c55884 ["INT_ADD", "register:40f0:8", ["const:c55884:8", "const:4:8"]]
+ 00c55884 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c51f48 bytes 02250094
+ 00c55884 bytes fb240094
- 00c51f68 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00c558a4 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c51f68 bytes 480200d0
+ 00c558a4 bytes 480200b0
- 00c51f6c ["COPY", "tmp:0:8", ["const:c0:8"]]
- 00c51f6c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c51f6c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c51f6c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c558a8 ["COPY", "tmp:0:8", ["const:de0:8"]]
+ 00c558a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c558a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c558a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c51f6c bytes 08010391
+ 00c558a8 bytes 08813791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d9737f4f1d4d328a008b91d475171a5"></a>

### [`00c51fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md) → [`00c5591c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5591c.md) FUN_00c5591c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.14% / 新版 97.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55a98",
      "incomplete_value": false,
      "site": "00c55ab0",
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
            "const:b55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5215c",
      "incomplete_value": false,
      "site": "00c52174",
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
            "const:ed5:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c55aa0",
      "incomplete_value": false,
      "site": "00c55ab0",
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
            "const:1f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c52164",
      "incomplete_value": false,
      "site": "00c52174",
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
            "const:570:8"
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
      "definition_site": "00c55aa8",
      "incomplete_value": false,
      "site": "00c55ab0",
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
      "definition_site": "00c5216c",
      "incomplete_value": false,
      "site": "00c52174",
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
    "ordinal": 5,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c55a98",
      "PARAM",
      [
        "storage",
        "002a0ed5",
        null,
        "string"
      ]
    ],
    [
      "00c55aa0",
      "PARAM",
      [
        "storage",
        "002ac570",
        null,
        "string"
      ]
    ],
    [
      "00c55aa8",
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
      "00c55a98",
      "PARAM",
      [
        "storage",
        "002a1b55",
        null,
        "string"
      ]
    ],
    [
      "00c55aa0",
      "PARAM",
      [
        "storage",
        "002ad1f0",
        null,
        "string"
      ]
    ],
    [
      "00c55aa8",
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

- 旧版 [`00c52174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md#insn-00c52174) · [`00c5203c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md#insn-00c5203c) · [`00c52084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51fe0.md#insn-00c52084)
- 新版 [`00c55ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5591c.md#insn-00c55ab0) · [`00c55978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5591c.md#insn-00c55978) · [`00c559c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c5591c.md#insn-00c559c0)

~~~diff
- 00c52174 ["INT_ADD", "register:40f0:8", ["const:c52174:8", "const:4:8"]]
- 00c52174 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c55ab0 ["INT_ADD", "register:40f0:8", ["const:c55ab0:8", "const:4:8"]]
+ 00c55ab0 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c52174 bytes 6b9cff97
+ 00c55ab0 bytes 6b9cff97
- 00c5203c ["INT_ADD", "register:40f0:8", ["const:c5203c:8", "const:4:8"]]
- 00c5203c ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c55978 ["INT_ADD", "register:40f0:8", ["const:c55978:8", "const:4:8"]]
+ 00c55978 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c5203c bytes e5240094
+ 00c55978 bytes de240094
- 00c52084 ["INT_ADD", "register:40f0:8", ["const:c52084:8", "const:4:8"]]
- 00c52084 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c559c0 ["INT_ADD", "register:40f0:8", ["const:c559c0:8", "const:4:8"]]
+ 00c559c0 ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c52084 bytes d3240094
+ 00c559c0 bytes cc240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3aa8d0f073e09af12a067a08a5fec82d"></a>

### [`00c5218c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md) → [`00c55ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55ac8.md) FUN_00c55ac8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c3f91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3f/00c3f91c.md) · 呼出先 2件 [`00c5cc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc70.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c55b34",
      "incomplete_value": false,
      "site": "00c55b34",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9e000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c521f8",
      "incomplete_value": false,
      "site": "00c521f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:130:8"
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
      "00c55b34",
      "DATA",
      [
        "storage",
        "00c9b130",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00c55b34",
      "DATA",
      [
        "storage",
        "00c9ee50",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c521c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md#insn-00c521c4) · [`00c521ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md#insn-00c521ec) · [`00c521f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5218c.md#insn-00c521f0)
- 新版 [`00c55b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55ac8.md#insn-00c55b00) · [`00c55b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55ac8.md#insn-00c55b28) · [`00c55b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c55/00c55ac8.md#insn-00c55b2c)

~~~diff
- 00c521c4 ["INT_ADD", "register:40f0:8", ["const:c521c4:8", "const:4:8"]]
- 00c521c4 ["CALL", null, ["callee:00c5ec70:8"]]
+ 00c55b00 ["INT_ADD", "register:40f0:8", ["const:c55b00:8", "const:4:8"]]
+ 00c55b00 ["CALL", null, ["callee:00c5ec70:8"]]
- 00c521c4 bytes 63240094
+ 00c55b00 bytes 5c240094
- 00c521ec ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00c55b28 ["COPY", "register:4040:8", ["const:c9e000:8"]]
- 00c521ec bytes 480200b0
+ 00c55b28 bytes 480200b0
- 00c521f0 ["COPY", "tmp:0:8", ["const:130:8"]]
- 00c521f0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c521f0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c521f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c55b2c ["COPY", "tmp:0:8", ["const:e50:8"]]
+ 00c55b2c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c55b2c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c55b2c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c521f0 bytes 08c10491
+ 00c55b2c bytes 08413991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fa0a6f638d5bb7848b870afacc858a1"></a>

### [`00c52e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md) → [`00c567c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c567c4.md) FUN_00c567c4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c52b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52b50.md) [`00c52d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md) · 呼出先 6件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md)
- 新版 呼出元 2件 [`00c5648c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5648c.md) [`00c5669c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c5669c.md) · 呼出先 6件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c5ecf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ecf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5692c",
      "incomplete_value": false,
      "site": "00c56944",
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
            "const:b55:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c52ff0",
      "incomplete_value": false,
      "site": "00c53008",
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
            "const:ed5:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c56934",
      "incomplete_value": false,
      "site": "00c56944",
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
            "const:58a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c52ff8",
      "incomplete_value": false,
      "site": "00c53008",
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
            "const:886:8"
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
      "definition_site": "00c5693c",
      "incomplete_value": false,
      "site": "00c56944",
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
            "const:681:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c53000",
      "incomplete_value": false,
      "site": "00c53008",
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
            "const:a22:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5692c",
      "PARAM",
      [
        "storage",
        "002a0ed5",
        null,
        "string"
      ]
    ],
    [
      "00c56934",
      "PARAM",
      [
        "storage",
        "002b2886",
        null,
        "string"
      ]
    ],
    [
      "00c5693c",
      "PARAM",
      [
        "storage",
        "002a8a22",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5692c",
      "PARAM",
      [
        "storage",
        "002a1b55",
        null,
        "string"
      ]
    ],
    [
      "00c56934",
      "PARAM",
      [
        "storage",
        "002b358a",
        null,
        "string"
      ]
    ],
    [
      "00c5693c",
      "PARAM",
      [
        "storage",
        "002a9681",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md#insn-00c53008) · [`00c52ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md#insn-00c52ee0) · [`00c52f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md#insn-00c52f20)
- 新版 [`00c56944`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c567c4.md#insn-00c56944) · [`00c5681c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c567c4.md#insn-00c5681c) · [`00c5685c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c567c4.md#insn-00c5685c)

~~~diff
- 00c53008 ["INT_ADD", "register:40f0:8", ["const:c53008:8", "const:4:8"]]
- 00c53008 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c56944 ["INT_ADD", "register:40f0:8", ["const:c56944:8", "const:4:8"]]
+ 00c56944 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c53008 bytes c698ff97
+ 00c56944 bytes c698ff97
- 00c52ee0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52ee0 ["INT_ADD", "register:40f0:8", ["const:c52ee0:8", "const:4:8"]]
- 00c52ee0 ["CALLIND", null, ["register:0:8"]]
+ 00c5681c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5681c ["INT_ADD", "register:40f0:8", ["const:c5681c:8", "const:4:8"]]
+ 00c5681c ["CALLIND", null, ["register:0:8"]]
- 00c52ee0 bytes 00013fd6
+ 00c5681c bytes 00013fd6
- 00c52f20 ["INT_ADD", "register:40f0:8", ["const:c52f20:8", "const:4:8"]]
- 00c52f20 ["CALL", null, ["callee:00c5ecf0:8"]]
+ 00c5685c ["INT_ADD", "register:40f0:8", ["const:c5685c:8", "const:4:8"]]
+ 00c5685c ["CALL", null, ["callee:00c5ecf0:8"]]
- 00c52f20 bytes 2c210094
+ 00c5685c bytes 25210094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1891bfc27ccfbfef8885e02738c7477b"></a>

### [`00c53278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53278.md) → [`00c56bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56bb4.md) __cxa_free_exception

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59250.md) · 呼出先 1件 [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md)
- 新版 呼出元 1件 [`00c5cb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb70.md) · 呼出先 1件 [`00c57468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57468.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 87.50% / 新版 87.50%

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
      "site": "00c56bc4",
      "value": [
        "leaf",
        "ram:c57468:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53288",
      "value": [
        "leaf",
        "ram:c53b2c:8"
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
      "00c56bc4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ],
  "added": [
    [
      "00c56bc4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c57468"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53278.md#insn-00c53288)
- 新版 [`00c56bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56bb4.md#insn-00c56bc4)

~~~diff
- 00c53288 ["INT_ADD", "register:40f0:8", ["const:c53288:8", "const:4:8"]]
- 00c53288 ["CALL", null, ["ram:c53b2c:8"]]
+ 00c56bc4 ["INT_ADD", "register:40f0:8", ["const:c56bc4:8", "const:4:8"]]
+ 00c56bc4 ["CALL", null, ["ram:c57468:8"]]
- 00c53288 bytes 29020094
+ 00c56bc4 bytes 29020094
~~~


<a id="compare-7d1d371a61c6ca51b9a755c3ee179038"></a>

### [`00c5330c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md) → [`00c56c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56c48.md) FUN_00c56c48

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5329c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5329c.md) · 呼出先 4件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c56bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56bd8.md) · 呼出先 4件 [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`00c3c530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md) [`00c57468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57468.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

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
      "site": "00c56c8c",
      "value": [
        "leaf",
        "ram:c57468:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53350",
      "value": [
        "leaf",
        "ram:c53b2c:8"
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
      "00c56c8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ],
  "added": [
    [
      "00c56c8c",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c57468"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md#insn-00c53350) · [`00c53330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md#insn-00c53330) · [`00c53348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5330c.md#insn-00c53348)
- 新版 [`00c56c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56c48.md#insn-00c56c8c) · [`00c56c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56c48.md#insn-00c56c6c) · [`00c56c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56c48.md#insn-00c56c84)

~~~diff
- 00c53350 ["INT_ADD", "register:40f0:8", ["const:c53350:8", "const:4:8"]]
- 00c53350 ["CALL", null, ["ram:c53b2c:8"]]
+ 00c56c8c ["INT_ADD", "register:40f0:8", ["const:c56c8c:8", "const:4:8"]]
+ 00c56c8c ["CALL", null, ["ram:c57468:8"]]
- 00c53350 bytes f7010094
+ 00c56c8c bytes f7010094
- 00c53330 ["INT_ADD", "register:40f0:8", ["const:c53330:8", "const:4:8"]]
- 00c53330 ["CALL", null, ["callee:00c58950:8"]]
+ 00c56c6c ["INT_ADD", "register:40f0:8", ["const:c56c6c:8", "const:4:8"]]
+ 00c56c6c ["CALL", null, ["callee:00c58950:8"]]
- 00c53330 bytes 3c070094
+ 00c56c6c bytes 39070094
- 00c53348 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c53348 ["INT_ADD", "register:40f0:8", ["const:c53348:8", "const:4:8"]]
- 00c53348 ["CALLIND", null, ["register:0:8"]]
+ 00c56c84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c56c84 ["INT_ADD", "register:40f0:8", ["const:c56c84:8", "const:4:8"]]
+ 00c56c84 ["CALLIND", null, ["register:0:8"]]
- 00c53348 bytes 00013fd6
+ 00c56c84 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1cce4fdd040062ac9b6a7cb147e9e3d"></a>

### [`00c53444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md) → [`00c56d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d80.md) __cxa_end_catch

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59600.md) · 呼出先 4件 [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5545c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5545c.md) [`00c600d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c600d0.md)
- 新版 呼出元 1件 [`00c5cf20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf20.md) · 呼出先 4件 [`00c57468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57468.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c58d8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d8c.md) [`00c639f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c639f0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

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
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c56df0",
      "value": [
        "leaf",
        "ram:c57468:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c534b4",
      "value": [
        "leaf",
        "ram:c53b2c:8"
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
      "site": "00c56e20",
      "value": [
        "leaf",
        "ram:c57468:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c534e4",
      "value": [
        "leaf",
        "ram:c53b2c:8"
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
      "00c56df0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ],
    [
      "00c56e20",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ],
  "added": [
    [
      "00c56df0",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c57468"
      ]
    ],
    [
      "00c56e20",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c57468"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c534b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md#insn-00c534b4) · [`00c534e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md#insn-00c534e4) · [`00c53454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53444.md#insn-00c53454)
- 新版 [`00c56df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d80.md#insn-00c56df0) · [`00c56e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d80.md#insn-00c56e20) · [`00c56d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56d80.md#insn-00c56d90)

~~~diff
- 00c534b4 ["INT_ADD", "register:40f0:8", ["const:c534b4:8", "const:4:8"]]
- 00c534b4 ["CALL", null, ["ram:c53b2c:8"]]
+ 00c56df0 ["INT_ADD", "register:40f0:8", ["const:c56df0:8", "const:4:8"]]
+ 00c56df0 ["CALL", null, ["ram:c57468:8"]]
- 00c534b4 bytes 9e010094
+ 00c56df0 bytes 9e010094
- 00c534e4 ["INT_ADD", "register:40f0:8", ["const:c534e4:8", "const:4:8"]]
- 00c534e4 ["CALL", null, ["ram:c53b2c:8"]]
+ 00c56e20 ["INT_ADD", "register:40f0:8", ["const:c56e20:8", "const:4:8"]]
+ 00c56e20 ["CALL", null, ["ram:c57468:8"]]
- 00c534e4 bytes 92010094
+ 00c56e20 bytes 92010094
- 00c53454 ["INT_ADD", "register:40f0:8", ["const:c53454:8", "const:4:8"]]
- 00c53454 ["CALL", null, ["callee:00c639f0:8"]]
+ 00c56d90 ["INT_ADD", "register:40f0:8", ["const:c56d90:8", "const:4:8"]]
+ 00c56d90 ["CALL", null, ["callee:00c639f0:8"]]
- 00c53454 bytes 1f330094
+ 00c56d90 bytes 18330094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9b4076a0bb66f4e365ed8602127baad"></a>

### [`00c53530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md) → [`00c56e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56e6c.md) __cxa_decrement_exception_refcount

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f240.md) · 呼出先 2件 [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c62b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b60.md) · 呼出先 2件 [`00c57468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57468.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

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
      "site": "00c56eac",
      "value": [
        "leaf",
        "ram:c57468:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c53570",
      "value": [
        "leaf",
        "ram:c53b2c:8"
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
      "00c56eac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ],
  "added": [
    [
      "00c56eac",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c57468"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md#insn-00c53570) · [`00c53550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md#insn-00c53550) · [`00c53568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53530.md#insn-00c53568)
- 新版 [`00c56eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56e6c.md#insn-00c56eac) · [`00c56e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56e6c.md#insn-00c56e8c) · [`00c56ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56e6c.md#insn-00c56ea4)

~~~diff
- 00c53570 ["INT_ADD", "register:40f0:8", ["const:c53570:8", "const:4:8"]]
- 00c53570 ["CALL", null, ["ram:c53b2c:8"]]
+ 00c56eac ["INT_ADD", "register:40f0:8", ["const:c56eac:8", "const:4:8"]]
+ 00c56eac ["CALL", null, ["ram:c57468:8"]]
- 00c53570 bytes 6f010094
+ 00c56eac bytes 6f010094
- 00c53550 ["INT_ADD", "register:40f0:8", ["const:c53550:8", "const:4:8"]]
- 00c53550 ["CALL", null, ["callee:00c58950:8"]]
+ 00c56e8c ["INT_ADD", "register:40f0:8", ["const:c56e8c:8", "const:4:8"]]
+ 00c56e8c ["CALL", null, ["callee:00c58950:8"]]
- 00c53550 bytes b4060094
+ 00c56e8c bytes b1060094
- 00c53568 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c53568 ["INT_ADD", "register:40f0:8", ["const:c53568:8", "const:4:8"]]
- 00c53568 ["CALLIND", null, ["register:0:8"]]
+ 00c56ea4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c56ea4 ["INT_ADD", "register:40f0:8", ["const:c56ea4:8", "const:4:8"]]
+ 00c56ea4 ["CALLIND", null, ["register:0:8"]]
- 00c53568 bytes 00013fd6
+ 00c56ea4 bytes 00013fd6
~~~


<a id="compare-c5b93ae2d2c28ddca2238f773a84730f"></a>

### [`00c5388c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md) → [`00c571c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c571c8.md) FUN_00c571c8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5376c.md) · 呼出先 4件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c53b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53b2c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c570a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c570a8.md) · 呼出先 4件 [`004431dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004431dc.md) [`00c3c530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md) [`00c57468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57468.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call, call_target, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 92.86% / 新版 92.86%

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
      "site": "00c57214",
      "value": [
        "leaf",
        "ram:c57468:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "00c538d8",
      "value": [
        "leaf",
        "ram:c53b2c:8"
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
      "00c57214",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ],
    [
      "00c57228",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c53b2c"
      ]
    ]
  ],
  "added": [
    [
      "00c57214",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c57468"
      ]
    ],
    [
      "00c57228",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "00c57468"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c538d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md#insn-00c538d8) · [`00c538b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md#insn-00c538b8) · [`00c538d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5388c.md#insn-00c538d0)
- 新版 [`00c57214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c571c8.md#insn-00c57214) · [`00c571f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c571c8.md#insn-00c571f4) · [`00c5720c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c571c8.md#insn-00c5720c)

~~~diff
- 00c538d8 ["INT_ADD", "register:40f0:8", ["const:c538d8:8", "const:4:8"]]
- 00c538d8 ["CALL", null, ["ram:c53b2c:8"]]
+ 00c57214 ["INT_ADD", "register:40f0:8", ["const:c57214:8", "const:4:8"]]
+ 00c57214 ["CALL", null, ["ram:c57468:8"]]
- 00c538d8 bytes 95000094
+ 00c57214 bytes 95000094
- 00c538b8 ["INT_ADD", "register:40f0:8", ["const:c538b8:8", "const:4:8"]]
- 00c538b8 ["CALL", null, ["callee:00c58950:8"]]
+ 00c571f4 ["INT_ADD", "register:40f0:8", ["const:c571f4:8", "const:4:8"]]
+ 00c571f4 ["CALL", null, ["callee:00c58950:8"]]
- 00c538b8 bytes da050094
+ 00c571f4 bytes d7050094
- 00c538d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c538d0 ["INT_ADD", "register:40f0:8", ["const:c538d0:8", "const:4:8"]]
- 00c538d0 ["CALLIND", null, ["register:0:8"]]
+ 00c5720c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5720c ["INT_ADD", "register:40f0:8", ["const:c5720c:8", "const:4:8"]]
+ 00c5720c ["CALLIND", null, ["register:0:8"]]
- 00c538d0 bytes 00013fd6
+ 00c5720c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e0eb78f5a009329539233a055a03081"></a>

### [`00c539a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md) → [`00c572e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c572e0.md) FUN_00c572e0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) · 呼出先 3件 [`00c39320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39320.md) [`00c5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9d0.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)
- 新版 呼出元 1件 [`00c57294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57294.md) · 呼出先 3件 [`00c3cc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cc5c.md) [`00c602f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c602f0.md) [`00c60300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60300.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 82.02% / 新版 82.02%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 8件, `store_destination` 3件, `store_value` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c57330",
      "incomplete_value": true,
      "site": "00c57330",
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
    "old": {
      "definition_site": "00c539f4",
      "incomplete_value": true,
      "site": "00c539f4",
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
            "const:dd0:8"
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
      "definition_site": "00c57328",
      "incomplete_value": false,
      "site": "00c57330",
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
            "const:c5c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c539ec",
      "incomplete_value": false,
      "site": "00c539f4",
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
            "const:dec:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c57334",
      "incomplete_value": false,
      "site": "00c57334",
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
            "const:c5c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c539f8",
      "incomplete_value": false,
      "site": "00c539f8",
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
            "const:dec:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c572f8",
      "PARAM",
      [
        "storage",
        "01129da8",
        null,
        null
      ]
    ],
    [
      "00c57304",
      "READ",
      [
        "storage",
        "01129dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00c57330",
      "WRITE",
      [
        "storage",
        "01129dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c572f8",
      "PARAM",
      [
        "storage",
        "01158c18",
        null,
        null
      ]
    ],
    [
      "00c57304",
      "READ",
      [
        "storage",
        "01158c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00c57330",
      "WRITE",
      [
        "storage",
        "01158c40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c539c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md#insn-00c539c0) · [`00c539f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md#insn-00c539f4) · [`00c53aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c539a4.md#insn-00c53aa4)
- 新版 [`00c572fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c572e0.md#insn-00c572fc) · [`00c57330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c572e0.md#insn-00c57330) · [`00c573e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c572e0.md#insn-00c573e0)

~~~diff
- 00c539c0 ["INT_ADD", "register:40f0:8", ["const:c539c0:8", "const:4:8"]]
- 00c539c0 ["CALL", null, ["callee:00c602f0:8"]]
+ 00c572fc ["INT_ADD", "register:40f0:8", ["const:c572fc:8", "const:4:8"]]
+ 00c572fc ["CALL", null, ["callee:00c602f0:8"]]
- 00c539c0 bytes 04240094
+ 00c572fc bytes fd230094
- 00c539f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:dd0:8"]]
- 00c539f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4070:8"]]
+ 00c57330 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c40:8"]]
+ 00c57330 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4070:8"]]
- 00c539f4 bytes 0ee906f9
+ 00c57330 bytes 0e2106f9
- 00c53aa4 ["INT_ADD", "register:40f0:8", ["const:c53aa4:8", "const:4:8"]]
- 00c53aa4 ["CALL", null, ["callee:00c3cc5c:8"]]
+ 00c573e0 ["INT_ADD", "register:40f0:8", ["const:c573e0:8", "const:4:8"]]
+ 00c573e0 ["CALL", null, ["callee:00c3cc5c:8"]]
- 00c53aa4 bytes 1f96ff97
+ 00c573e0 bytes 1f96ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d601a9473b0b99ec15d684ede83d012f"></a>

### [`00c53c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md) → [`00c57598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md) __gxx_personality_v0

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c5315c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5315c.md) [`00c54414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54414.md) [`00c545bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c545bc.md) [`00c553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c553f4.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00c3c530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md) [`00c56a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56a98.md) [`00c57d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57d50.md) [`00c57ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57ef8.md) [`00c58d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58d24.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.89% / 新版 98.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c578ec",
      "incomplete_value": true,
      "site": "00c578ec",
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
            "INT_MULT",
            "8",
            [
              "LOAD",
              [
                "live",
                "register:40d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c53fb0",
      "incomplete_value": true,
      "site": "00c53fb0",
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
            "INT_MULT",
            "8",
            [
              "LOAD",
              [
                "live",
                "register:40d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 31,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c578dc",
      "DATA",
      [
        "storage",
        "00313e28",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c578dc",
      "DATA",
      [
        "storage",
        "00315380",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c53cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md#insn-00c53cdc) · [`00c53cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md#insn-00c53cec) · [`00c53cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53c5c.md#insn-00c53cf8)
- 新版 [`00c57618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md#insn-00c57618) · [`00c57628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md#insn-00c57628) · [`00c57634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57598.md#insn-00c57634)

~~~diff
- 00c53cdc ["INT_ADD", "register:40f0:8", ["const:c53cdc:8", "const:4:8"]]
- 00c53cdc ["CALL", null, ["callee:00c58da8:8"]]
+ 00c57618 ["INT_ADD", "register:40f0:8", ["const:c57618:8", "const:4:8"]]
+ 00c57618 ["CALL", null, ["callee:00c58da8:8"]]
- 00c53cdc bytes e7050094
+ 00c57618 bytes e4050094
- 00c53cec ["INT_ADD", "register:40f0:8", ["const:c53cec:8", "const:4:8"]]
- 00c53cec ["CALL", null, ["callee:00c58da8:8"]]
+ 00c57628 ["INT_ADD", "register:40f0:8", ["const:c57628:8", "const:4:8"]]
+ 00c57628 ["CALL", null, ["callee:00c58da8:8"]]
- 00c53cec bytes e3050094
+ 00c57628 bytes e0050094
- 00c53cf8 ["INT_ADD", "register:40f0:8", ["const:c53cf8:8", "const:4:8"]]
- 00c53cf8 ["CALL", null, ["callee:00c58de0:8"]]
+ 00c57634 ["INT_ADD", "register:40f0:8", ["const:c57634:8", "const:4:8"]]
+ 00c57634 ["CALL", null, ["callee:00c58de0:8"]]
- 00c53cf8 bytes ee050094
+ 00c57634 bytes eb050094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-992faeb661fcff853cf853b2ca13e5d4"></a>

### [`00c541f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md) → [`00c57b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57b34.md) __cxa_call_unexpected

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 18件 [`00c38ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38ba8.md) [`00c38bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38bf4.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c5315c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5315c.md) [`00c53168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53168.md)
- 新版 呼出元 0件  · 呼出先 18件 [`00c3c4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c4e4.md) [`00c3c530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c530.md) [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c56a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56a98.md) [`00c56aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c56/00c56aa4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.69% / 新版 97.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c57c88",
      "incomplete_value": true,
      "site": "00c57c8c",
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
      "definition_site": "00c5434c",
      "incomplete_value": true,
      "site": "00c54350",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c57c9c",
      "incomplete_value": true,
      "site": "00c57cb0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:eb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54360",
      "incomplete_value": true,
      "site": "00c54374",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:190:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 14,
    "slot": 4
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c57ce8",
      "incomplete_value": true,
      "site": "00c57cf0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:eb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c543ac",
      "incomplete_value": true,
      "site": "00c543b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:190:8"
              ]
            ]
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
      "00c57c84",
      "READ",
      [
        "storage",
        "00c9d188",
        null,
        "pointer"
      ]
    ],
    [
      "00c57c8c",
      "DATA",
      [
        "storage",
        "00c97998",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "00c57c9c",
      "READ",
      [
        "storage",
        "00c9d190",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c57c84",
      "READ",
      [
        "storage",
        "00ca0ea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c57c8c",
      "DATA",
      [
        "storage",
        "00c9b6b8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "00c57c9c",
      "READ",
      [
        "storage",
        "00ca0eb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md#insn-00c54374) · [`00c543b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md#insn-00c543b4) · [`00c54220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c541f8.md#insn-00c54220)
- 新版 [`00c57cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57b34.md#insn-00c57cb0) · [`00c57cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57b34.md#insn-00c57cf0) · [`00c57b5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c57/00c57b34.md#insn-00c57b5c)

~~~diff
- 00c54374 ["INT_ADD", "register:40f0:8", ["const:c54374:8", "const:4:8"]]
- 00c54374 ["CALL", null, ["callee:00c57ef8:8"]]
+ 00c57cb0 ["INT_ADD", "register:40f0:8", ["const:c57cb0:8", "const:4:8"]]
+ 00c57cb0 ["CALL", null, ["callee:00c57ef8:8"]]
- 00c54374 bytes 92000094
+ 00c57cb0 bytes 92000094
- 00c543b4 ["INT_ADD", "register:40f0:8", ["const:c543b4:8", "const:4:8"]]
- 00c543b4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c57cf0 ["INT_ADD", "register:40f0:8", ["const:c57cf0:8", "const:4:8"]]
+ 00c57cf0 ["CALL", null, ["callee:00c5cb60:8"]]
- 00c543b4 bytes a3130094
+ 00c57cf0 bytes 9c130094
- 00c54220 ["INT_ADD", "register:40f0:8", ["const:c54220:8", "const:4:8"]]
- 00c54220 ["CALL", null, ["callee:00c5cc60:8"]]
+ 00c57b5c ["INT_ADD", "register:40f0:8", ["const:c57b5c:8", "const:4:8"]]
+ 00c57b5c ["CALL", null, ["callee:00c5cc60:8"]]
- 00c54220 bytes 48140094
+ 00c57b5c bytes 41140094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47f500cbb3dd0d59eb550004f90f7072"></a>

### [`00c54818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md) → [`00c58154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58154.md) __emutls_get_address

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b620.md) · 呼出先 11件 [`00c54a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)
- 新版 呼出元 1件 [`00c5ef40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef40.md) · 呼出先 11件 [`00c5837c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c5837c.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 95.93% / 新版 95.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_destination` 1件

アドレスに依存する影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c58210",
      "incomplete_value": false,
      "site": "00c58210",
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
            "const:e60:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c548d4",
      "incomplete_value": false,
      "site": "00c548d4",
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
            "const:ff0:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c58208",
      "incomplete_value": true,
      "site": "00c58210",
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
            "const:1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c548cc",
      "incomplete_value": true,
      "site": "00c548d4",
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
            "const:1:8"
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
      "definition_site": "00c58208",
      "incomplete_value": true,
      "site": "00c58214",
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
            "const:1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c548cc",
      "incomplete_value": true,
      "site": "00c548d8",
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
            "const:1:8"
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
      "00c5817c",
      "READ",
      [
        "storage",
        "01129fe4",
        null,
        "undefined4"
      ]
    ],
    [
      "00c581e4",
      "PARAM",
      [
        "storage",
        "00c54a40",
        null,
        null
      ]
    ],
    [
      "00c581e8",
      "PARAM",
      [
        "storage",
        "01129fe8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c5817c",
      "READ",
      [
        "storage",
        "01158e54",
        null,
        "undefined4"
      ]
    ],
    [
      "00c581e4",
      "PARAM",
      [
        "storage",
        "00c5837c",
        null,
        null
      ]
    ],
    [
      "00c581e8",
      "PARAM",
      [
        "storage",
        "01158e58",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md#insn-00c54844) · [`00c548b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md#insn-00c548b0) · [`00c548d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md#insn-00c548d4)
- 新版 [`00c58180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58154.md#insn-00c58180) · [`00c581ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58154.md#insn-00c581ec) · [`00c58210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58154.md#insn-00c58210)

~~~diff
- 00c54844 ["INT_ADD", "register:40f0:8", ["const:c54844:8", "const:4:8"]]
- 00c54844 ["CALL", null, ["callee:00c62e40:8"]]
+ 00c58180 ["INT_ADD", "register:40f0:8", ["const:c58180:8", "const:4:8"]]
+ 00c58180 ["CALL", null, ["callee:00c62e40:8"]]
- 00c54844 bytes 372b0094
+ 00c58180 bytes 302b0094
- 00c548b0 ["INT_ADD", "register:40f0:8", ["const:c548b0:8", "const:4:8"]]
- 00c548b0 ["CALL", null, ["callee:00c60310:8"]]
+ 00c581ec ["INT_ADD", "register:40f0:8", ["const:c581ec:8", "const:4:8"]]
+ 00c581ec ["CALL", null, ["callee:00c60310:8"]]
- 00c548b0 bytes 50200094
+ 00c581ec bytes 49200094
- 00c548d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ff0:8"]]
- 00c548d4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
+ 00c58210 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e60:8"]]
+ 00c58210 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b0:8"]]
- 00c548d4 bytes 16f907f9
+ 00c58210 bytes 163107f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a10b3a65d6e6225e5cc23e6c88abc4c6"></a>

### [`00c54a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md) → [`00c58340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58340.md) FUN_00c58340

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`0043b198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b198.md) · 呼出先 1件 [`00c60240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60240.md)
- 新版 呼出元 1件 [`0043d3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043d3c8.md) · 呼出先 1件 [`00c63b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58364",
      "incomplete_value": true,
      "site": "00c58368",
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
      "definition_site": "00c54a28",
      "incomplete_value": true,
      "site": "00c54a2c",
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
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c58348",
      "READ",
      [
        "storage",
        "01129fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c58364",
      "READ",
      [
        "storage",
        "01129fe4",
        null,
        "undefined4"
      ]
    ],
    [
      "00c5836c",
      "WRITE",
      [
        "storage",
        "01129fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c58348",
      "READ",
      [
        "storage",
        "01158e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c58364",
      "READ",
      [
        "storage",
        "01158e54",
        null,
        "undefined4"
      ]
    ],
    [
      "00c5836c",
      "WRITE",
      [
        "storage",
        "01158e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md#insn-00c54a2c) · [`00c54a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md#insn-00c54a08) · [`00c54a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a04.md#insn-00c54a0c)
- 新版 [`00c58368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58340.md#insn-00c58368) · [`00c58344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58340.md#insn-00c58344) · [`00c58348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58340.md#insn-00c58348)

~~~diff
- 00c54a2c ["INT_ADD", "register:40f0:8", ["const:c54a2c:8", "const:4:8"]]
- 00c54a2c ["CALL", null, ["callee:00c63b60:8"]]
+ 00c58368 ["INT_ADD", "register:40f0:8", ["const:c58368:8", "const:4:8"]]
+ 00c58368 ["CALL", null, ["callee:00c63b60:8"]]
- 00c54a2c bytes 052e0094
+ 00c58368 bytes fe2d0094
- 00c54a08 ["COPY", "register:4040:8", ["const:1129000:8"]]
+ 00c58344 ["COPY", "register:4040:8", ["const:1158000:8"]]
- 00c54a08 bytes a82600b0
+ 00c58344 bytes 08280090
- 00c54a0c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:fe0:8"]]
- 00c54a0c ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
- 00c54a0c ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
+ 00c58348 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e50:8"]]
+ 00c58348 ["LOAD", "tmp:1:1", ["const:1b1:8", "tmp:0:8"]]
+ 00c58348 ["INT_ZEXT", "register:4040:8", ["tmp:1:1"]]
- 00c54a0c bytes 08817f39
+ 00c58348 bytes 08417939
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7aaab2355abeacf7696087a720d24f08"></a>

### [`00c54a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md) → [`00c5837c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c5837c.md) FUN_00c5837c

採用 · 移動量 `+0x393c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c54818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54818.md) · 呼出先 3件 [`00c54a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a7c.md) [`00c5b630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b630.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c58154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58154.md) · 呼出先 3件 [`00c583b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c583b8.md) [`00c5ef50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 86.67% / 新版 86.67%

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
      "definition_site": "00c583a4",
      "incomplete_value": false,
      "site": "00c583a4",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54a68",
      "incomplete_value": false,
      "site": "00c54a68",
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
      "definition_site": "00c58388",
      "incomplete_value": false,
      "site": "00c58394",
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
            "const:e54:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54a4c",
      "incomplete_value": false,
      "site": "00c54a58",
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
            "const:fe4:8"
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
      "definition_site": "00c58390",
      "incomplete_value": false,
      "site": "00c58394",
      "value": [
        "leaf",
        "const:c583b8:8"
      ]
    },
    "old": {
      "definition_site": "00c54a54",
      "incomplete_value": false,
      "site": "00c54a58",
      "value": [
        "leaf",
        "const:c54a7c:8"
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
      "00c58388",
      "PARAM",
      [
        "storage",
        "01129fe4",
        null,
        "undefined4"
      ]
    ],
    [
      "00c58390",
      "PARAM",
      [
        "storage",
        "00c54a7c",
        null,
        null
      ]
    ],
    [
      "00c583a4",
      "WRITE",
      [
        "storage",
        "01129fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c58388",
      "PARAM",
      [
        "storage",
        "01158e54",
        null,
        "undefined4"
      ]
    ],
    [
      "00c58390",
      "PARAM",
      [
        "storage",
        "00c583b8",
        null,
        null
      ]
    ],
    [
      "00c583a4",
      "WRITE",
      [
        "storage",
        "01158e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md#insn-00c54a58) · [`00c54a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md#insn-00c54a68) · [`00c54a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54a40.md#insn-00c54a48)
- 新版 [`00c58394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c5837c.md#insn-00c58394) · [`00c583a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c5837c.md#insn-00c583a4) · [`00c58384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c5837c.md#insn-00c58384)

~~~diff
- 00c54a58 ["INT_ADD", "register:40f0:8", ["const:c54a58:8", "const:4:8"]]
- 00c54a58 ["CALL", null, ["callee:00c5ef50:8"]]
+ 00c58394 ["INT_ADD", "register:40f0:8", ["const:c58394:8", "const:4:8"]]
+ 00c58394 ["CALL", null, ["callee:00c5ef50:8"]]
- 00c54a58 bytes f61a0094
+ 00c58394 bytes ef1a0094
- 00c54a68 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00c54a68 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:fe0:8"]]
- 00c54a68 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00c583a4 ["COPY", "tmp:0:4", ["register:4048:4"]]
+ 00c583a4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:e50:8"]]
+ 00c583a4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00c54a68 bytes 09813f39
+ 00c583a4 bytes 09413939
- 00c54a48 ["COPY", "register:4000:8", ["const:1129000:8"]]
+ 00c58384 ["COPY", "register:4000:8", ["const:1158000:8"]]
- 00c54a48 bytes a02600b0
+ 00c58384 bytes 00280090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23b1be19ad40efa9191c199729401ccc"></a>

### [`00c54b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md) → [`00c58474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58474.md) _INIT_0

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md) [`00c60250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60250.md) [`00c60260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60260.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c61d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d80.md) [`00c63b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b70.md) [`00c63b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 86.84% / 新版 86.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_destination` 3件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c58494",
      "incomplete_value": false,
      "site": "00c58494",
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
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54b64",
      "incomplete_value": false,
      "site": "00c54b64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:20:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c584e0",
      "incomplete_value": false,
      "site": "00c584e0",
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
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54bb0",
      "incomplete_value": false,
      "site": "00c54bb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:20:8"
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
      "definition_site": "00c584fc",
      "incomplete_value": false,
      "site": "00c584fc",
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
            "const:e90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54bcc",
      "incomplete_value": false,
      "site": "00c54bcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c58494",
      "WRITE",
      [
        "storage",
        "0112a020",
        null,
        "undefined1"
      ]
    ],
    [
      "00c584a8",
      "PARAM",
      [
        "storage",
        "002a63b5",
        null,
        "string"
      ]
    ],
    [
      "00c584c0",
      "PARAM",
      [
        "storage",
        "002a9a56",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c58494",
      "WRITE",
      [
        "storage",
        "01158e90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c584a8",
      "PARAM",
      [
        "storage",
        "002a7080",
        null,
        "string"
      ]
    ],
    [
      "00c584c0",
      "PARAM",
      [
        "storage",
        "002aa6b5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md#insn-00c54b64) · [`00c54b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md#insn-00c54b80) · [`00c54b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54b44.md#insn-00c54b9c)
- 新版 [`00c58494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58474.md#insn-00c58494) · [`00c584b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58474.md#insn-00c584b0) · [`00c584cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58474.md#insn-00c584cc)

~~~diff
- 00c54b64 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00c54b64 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00c54b64 ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:20:8"]]
- 00c54b64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00c58494 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00c58494 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00c58494 ["INT_ADD", "tmp:2:8", ["register:4048:8", "const:e90:8"]]
+ 00c58494 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00c54b64 bytes 3f810039
+ 00c58494 bytes 3f413a39
- 00c54b80 ["INT_ADD", "register:40f0:8", ["const:c54b80:8", "const:4:8"]]
- 00c54b80 ["CALL", null, ["callee:00c63b80:8"]]
+ 00c584b0 ["INT_ADD", "register:40f0:8", ["const:c584b0:8", "const:4:8"]]
+ 00c584b0 ["CALL", null, ["callee:00c63b80:8"]]
- 00c54b80 bytes b82d0094
+ 00c584b0 bytes b42d0094
- 00c54b9c ["INT_ADD", "register:40f0:8", ["const:c54b9c:8", "const:4:8"]]
- 00c54b9c ["CALL", null, ["callee:00c61d80:8"]]
+ 00c584cc ["INT_ADD", "register:40f0:8", ["const:c584cc:8", "const:4:8"]]
+ 00c584cc ["CALL", null, ["callee:00c61d80:8"]]
- 00c54b9c bytes 31260094
+ 00c584cc bytes 2d260094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-977e8eaa672079865b6662d1251c0f9e"></a>

### [`00c54e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md) → [`00c587b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c587b8.md) _INIT_1

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c54bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54bdc.md) [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md) [`00c60250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60250.md) [`00c60260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60260.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5850c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c5850c.md) [`00c61d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d80.md) [`00c63b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b70.md) [`00c63b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b80.md)

変更の種類 branch_value, call, call_argument_candidate, call_target, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c587c4",
      "incomplete_value": true,
      "site": "00c587c4",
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
      "definition_site": "00c54e94",
      "incomplete_value": true,
      "site": "00c54e94",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c587dc",
      "incomplete_value": false,
      "site": "00c587e4",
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
            "const:80:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54eac",
      "incomplete_value": false,
      "site": "00c54eb4",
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
            "const:3b5:8"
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
      "definition_site": "00c587f4",
      "incomplete_value": false,
      "site": "00c58800",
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
            "const:6b5:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c54ec4",
      "incomplete_value": false,
      "site": "00c54ed0",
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
            "const:a56:8"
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
      "00c587c0",
      "READ",
      [
        "storage",
        "0112a028",
        null,
        "undefined8"
      ]
    ],
    [
      "00c587dc",
      "PARAM",
      [
        "storage",
        "002a63b5",
        null,
        "string"
      ]
    ],
    [
      "00c587f4",
      "PARAM",
      [
        "storage",
        "002a9a56",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c587c0",
      "READ",
      [
        "storage",
        "01158e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00c587dc",
      "PARAM",
      [
        "storage",
        "002a7080",
        null,
        "string"
      ]
    ],
    [
      "00c587f4",
      "PARAM",
      [
        "storage",
        "002aa6b5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c54eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md#insn-00c54eb4) · [`00c54ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md#insn-00c54ed0) · [`00c54f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54e88.md#insn-00c54f00)
- 新版 [`00c587e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c587b8.md#insn-00c587e4) · [`00c58800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c587b8.md#insn-00c58800) · [`00c58830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c587b8.md#insn-00c58830)

~~~diff
- 00c54eb4 ["INT_ADD", "register:40f0:8", ["const:c54eb4:8", "const:4:8"]]
- 00c54eb4 ["CALL", null, ["callee:00c63b80:8"]]
+ 00c587e4 ["INT_ADD", "register:40f0:8", ["const:c587e4:8", "const:4:8"]]
+ 00c587e4 ["CALL", null, ["callee:00c63b80:8"]]
- 00c54eb4 bytes eb2c0094
+ 00c587e4 bytes e72c0094
- 00c54ed0 ["INT_ADD", "register:40f0:8", ["const:c54ed0:8", "const:4:8"]]
- 00c54ed0 ["CALL", null, ["callee:00c61d80:8"]]
+ 00c58800 ["INT_ADD", "register:40f0:8", ["const:c58800:8", "const:4:8"]]
+ 00c58800 ["CALL", null, ["callee:00c61d80:8"]]
- 00c54ed0 bytes 64250094
+ 00c58800 bytes 60250094
- 00c54f00 ["INT_ADD", "register:40f0:8", ["const:c54f00:8", "const:4:8"]]
- 00c54f00 ["CALL", null, ["ram:c54bdc:8"]]
+ 00c58830 ["INT_ADD", "register:40f0:8", ["const:c58830:8", "const:4:8"]]
+ 00c58830 ["CALL", null, ["ram:c5850c:8"]]
- 00c54f00 bytes 37ffff97
+ 00c58830 bytes 37ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87b8426e31cdc912bc451f63d97cad6b"></a>

### [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) → [`00c58a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md) FUN_00c58a78

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) · 呼出先 9件 [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) [`00c55568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55568.md) [`00c556e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556e4.md) [`00c556f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c556f8.md) [`00c55738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55738.md)
- 新版 呼出元 2件 [`00c58980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) · 呼出先 9件 [`00c58df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58df0.md) [`00c58e98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58e98.md) [`00c59014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59014.md) [`00c59028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59028.md) [`00c59068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59068.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58b50",
      "incomplete_value": true,
      "site": "00c58b54",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55220",
      "incomplete_value": true,
      "site": "00c55224",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58b38",
      "incomplete_value": false,
      "site": "00c58b54",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55208",
      "incomplete_value": false,
      "site": "00c55224",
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
            "const:f04:8"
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
      "definition_site": "00c58b44",
      "incomplete_value": false,
      "site": "00c58b54",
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
            "const:205:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55214",
      "incomplete_value": false,
      "site": "00c55224",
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
            "const:564:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c58b38",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c58b3c",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c58b44",
      "PARAM",
      [
        "storage",
        "002ad564",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c58b38",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c58b3c",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c58b44",
      "PARAM",
      [
        "storage",
        "002ae205",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md#insn-00c55224) · [`00c55170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md#insn-00c55170) · [`00c55178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md#insn-00c55178)
- 新版 [`00c58b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md#insn-00c58b54) · [`00c58aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md#insn-00c58aa0) · [`00c58aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md#insn-00c58aa8)

~~~diff
- 00c55224 ["INT_ADD", "register:40f0:8", ["const:c55224:8", "const:4:8"]]
- 00c55224 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c58b54 ["INT_ADD", "register:40f0:8", ["const:c58b54:8", "const:4:8"]]
+ 00c58b54 ["CALL", null, ["callee:00c63b90:8"]]
- 00c55224 bytes 132c0094
+ 00c58b54 bytes 0f2c0094
- 00c55170 ["INT_ADD", "register:40f0:8", ["const:c55170:8", "const:4:8"]]
- 00c55170 ["CALL", null, ["callee:00c58df0:8"]]
+ 00c58aa0 ["INT_ADD", "register:40f0:8", ["const:c58aa0:8", "const:4:8"]]
+ 00c58aa0 ["CALL", null, ["callee:00c58df0:8"]]
- 00c55170 bytes d4000094
+ 00c58aa0 bytes d4000094
- 00c55178 ["INT_ADD", "register:40f0:8", ["const:c55178:8", "const:4:8"]]
- 00c55178 ["CALL", null, ["callee:00c59014:8"]]
+ 00c58aa8 ["INT_ADD", "register:40f0:8", ["const:c58aa8:8", "const:4:8"]]
+ 00c58aa8 ["CALL", null, ["callee:00c59014:8"]]
- 00c55178 bytes 5b010094
+ 00c58aa8 bytes 5b010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-662534369aa143ff2f226e8486ae872b"></a>

### [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) → [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) FUN_00c58bac

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 257件 [`00461820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461820.md) [`00461b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00461/00461b88.md) [`0046836c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/0046836c.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004784b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md) · 呼出先 7件 [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) [`00c58f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58f68.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 257件 [`00463a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463a50.md) [`00463db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00463/00463db8.md) [`0046a59c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a59c.md) [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`0047a6e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a6e8.md) · 呼出先 7件 [`00c58a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md) [`00c58c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md) [`00c5c898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c898.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 84.85% / 新版 84.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c58c1c",
      "incomplete_value": true,
      "site": "00c58c20",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c552ec",
      "incomplete_value": true,
      "site": "00c552f0",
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
            "const:130:8"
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
      "definition_site": "00c58c04",
      "incomplete_value": false,
      "site": "00c58c20",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c552d4",
      "incomplete_value": false,
      "site": "00c552f0",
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
            "const:f04:8"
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
      "definition_site": "00c58c10",
      "incomplete_value": false,
      "site": "00c58c20",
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
            "const:455:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c552e0",
      "incomplete_value": false,
      "site": "00c552f0",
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
            "const:6b3:8"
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
      "00c58c04",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c58c08",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c58c10",
      "PARAM",
      [
        "storage",
        "002bd6b3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c58c04",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c58c08",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c58c10",
      "PARAM",
      [
        "storage",
        "002be455",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c552f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md#insn-00c552f0) · [`00c55298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md#insn-00c55298) · [`00c552b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md#insn-00c552b0)
- 新版 [`00c58c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md#insn-00c58c20) · [`00c58bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md#insn-00c58bc8) · [`00c58be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md#insn-00c58be0)

~~~diff
- 00c552f0 ["INT_ADD", "register:40f0:8", ["const:c552f0:8", "const:4:8"]]
- 00c552f0 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c58c20 ["INT_ADD", "register:40f0:8", ["const:c58c20:8", "const:4:8"]]
+ 00c58c20 ["CALL", null, ["callee:00c63b90:8"]]
- 00c552f0 bytes e02b0094
+ 00c58c20 bytes dc2b0094
- 00c55298 ["INT_ADD", "register:40f0:8", ["const:c55298:8", "const:4:8"]]
- 00c55298 ["CALL", null, ["callee:00c5c898:8"]]
+ 00c58bc8 ["INT_ADD", "register:40f0:8", ["const:c58bc8:8", "const:4:8"]]
+ 00c58bc8 ["CALL", null, ["callee:00c5c898:8"]]
- 00c55298 bytes 340f0094
+ 00c58bc8 bytes 340f0094
- 00c552b0 ["INT_ADD", "register:40f0:8", ["const:c552b0:8", "const:4:8"]]
- 00c552b0 ["CALL", null, ["callee:00c58a78:8"]]
+ 00c58be0 ["INT_ADD", "register:40f0:8", ["const:c58be0:8", "const:4:8"]]
+ 00c58be0 ["CALL", null, ["callee:00c58a78:8"]]
- 00c552b0 bytes a6ffff97
+ 00c58be0 bytes a6ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72b49e7d7e8b0ff5e8f165e1161c1c49"></a>

### [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) → [`00c58df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58df0.md) FUN_00c58df0

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 3件 [`00c55050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55050.md) [`00c55148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55148.md) [`00c55300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55300.md) · 呼出先 2件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 3件 [`00c58980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58980.md) [`00c58a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58a78.md) [`00c58c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58c30.md) · 呼出先 2件 [`00c598b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.48% / 新版 90.48%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c58e1c",
      "incomplete_value": false,
      "site": "00c58e1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9f000:8"
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c554ec",
      "incomplete_value": false,
      "site": "00c554ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c9b000:8"
          ],
          [
            "leaf",
            "const:2f0:8"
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
      "definition_site": "00c58e1c",
      "incomplete_value": false,
      "site": "00c58e1c",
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
            "const:ea0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c554ec",
      "incomplete_value": false,
      "site": "00c554ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:30:8"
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
      "00c58e1c",
      "DATA",
      [
        "storage",
        "00c9b2f0",
        null,
        "undefined *"
      ]
    ],
    [
      "00c58e1c",
      "DATA",
      [
        "storage",
        "0112a030",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c58e1c",
      "DATA",
      [
        "storage",
        "00c9f010",
        null,
        "undefined *"
      ]
    ],
    [
      "00c58e1c",
      "DATA",
      [
        "storage",
        "01158ea0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c554d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md#insn-00c554d0) · [`00c554d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md#insn-00c554d4) · [`00c554d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md#insn-00c554d8)
- 新版 [`00c58e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58df0.md#insn-00c58e00) · [`00c58e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58df0.md#insn-00c58e04)

~~~diff
- 00c554d0 ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 00c58e00 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00c554d0 bytes 280200d0
+ 00c58e00 bytes 280200f0
- 00c554d4 ["COPY", "tmp:0:8", ["const:2f0:8"]]
- 00c554d4 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 00c554d4 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 00c554d4 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00c58e04 ["COPY", "tmp:0:8", ["const:10:8"]]
+ 00c58e04 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00c58e04 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00c58e04 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 00c554d4 bytes 08c10b91
+ 00c58e04 bytes 08410091
- 00c554d8 ["COPY", "register:4048:8", ["const:112a000:8"]]
- 00c554d8 bytes a92600b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92d9abf8596a14f9c9603e21a323999c"></a>

### [`00c558f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md) → [`00c59220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59220.md) FUN_00c59220

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c58a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58a7c.md) · 呼出先 6件 [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md)
- 新版 呼出元 2件 [`00c59090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59090.md) [`00c5c3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c3ac.md) · 呼出先 6件 [`00c5af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md) [`00c5b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.07% / 新版 96.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c594d4",
      "incomplete_value": true,
      "site": "00c594d8",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55ba4",
      "incomplete_value": true,
      "site": "00c55ba8",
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
      "definition_site": "00c594bc",
      "incomplete_value": false,
      "site": "00c594d8",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55b8c",
      "incomplete_value": false,
      "site": "00c55ba8",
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
            "const:f04:8"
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
      "definition_site": "00c594c8",
      "incomplete_value": false,
      "site": "00c594d8",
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
            "const:5ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55b98",
      "incomplete_value": false,
      "site": "00c55ba8",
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
            "const:84f:8"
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
      "00c59284",
      "DATA",
      [
        "storage",
        "002bd706",
        null,
        "string"
      ]
    ],
    [
      "00c59360",
      "DATA",
      [
        "storage",
        "002a3ee2",
        null,
        "string"
      ]
    ],
    [
      "00c594bc",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c59284",
      "DATA",
      [
        "storage",
        "002be4a8",
        null,
        "string"
      ]
    ],
    [
      "00c59360",
      "DATA",
      [
        "storage",
        "002a4bad",
        null,
        "string"
      ]
    ],
    [
      "00c594bc",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md#insn-00c55ba8) · [`00c55950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md#insn-00c55950) · [`00c55954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c558f0.md#insn-00c55954)
- 新版 [`00c594d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59220.md#insn-00c594d8) · [`00c59280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59220.md#insn-00c59280) · [`00c59284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59220.md#insn-00c59284)

~~~diff
- 00c55ba8 ["INT_ADD", "register:40f0:8", ["const:c55ba8:8", "const:4:8"]]
- 00c55ba8 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c594d8 ["INT_ADD", "register:40f0:8", ["const:c594d8:8", "const:4:8"]]
+ 00c594d8 ["CALL", null, ["callee:00c63b90:8"]]
- 00c55ba8 bytes b2290094
+ 00c594d8 bytes ae290094
- 00c55950 ["COPY", "register:4000:8", ["const:2bd000:8"]]
+ 00c59280 ["COPY", "register:4000:8", ["const:2be000:8"]]
- 00c55950 bytes 40b3ff90
+ 00c59280 bytes 20b3ffb0
- 00c55954 ["COPY", "tmp:0:8", ["const:706:8"]]
- 00c55954 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00c55954 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00c55954 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00c59284 ["COPY", "tmp:0:8", ["const:4a8:8"]]
+ 00c59284 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00c59284 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00c59284 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00c55954 bytes 00181c91
+ 00c59284 bytes 00a01291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea9830ae475308a0b70909e78dc0d64a"></a>

### [`00c55c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md) → [`00c5953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c5953c.md) FUN_00c5953c

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.38% / 新版 91.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c59610",
      "incomplete_value": true,
      "site": "00c59614",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55ce0",
      "incomplete_value": true,
      "site": "00c55ce4",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c595f8",
      "incomplete_value": false,
      "site": "00c59614",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55cc8",
      "incomplete_value": false,
      "site": "00c55ce4",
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
            "const:f04:8"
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
      "definition_site": "00c59604",
      "incomplete_value": false,
      "site": "00c59614",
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
            "const:431:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55cd4",
      "incomplete_value": false,
      "site": "00c55ce4",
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
            "const:77a:8"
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
      "00c595f8",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c595fc",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c59604",
      "PARAM",
      [
        "storage",
        "002af77a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c595f8",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c595fc",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c59604",
      "PARAM",
      [
        "storage",
        "002b0431",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md#insn-00c55ce4) · [`00c55cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md#insn-00c55cc0) · [`00c55cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55c0c.md#insn-00c55cc4)
- 新版 [`00c59614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c5953c.md#insn-00c59614) · [`00c595f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c5953c.md#insn-00c595f0) · [`00c595f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c5953c.md#insn-00c595f4)

~~~diff
- 00c55ce4 ["INT_ADD", "register:40f0:8", ["const:c55ce4:8", "const:4:8"]]
- 00c55ce4 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c59614 ["INT_ADD", "register:40f0:8", ["const:c59614:8", "const:4:8"]]
+ 00c59614 ["CALL", null, ["callee:00c63b90:8"]]
- 00c55ce4 bytes 63290094
+ 00c59614 bytes 5f290094
- 00c55cc0 ["COPY", "register:4098:8", ["const:c9c000:8"]]
+ 00c595f0 ["COPY", "register:4098:8", ["const:ca0000:8"]]
- 00c55cc0 bytes 330200f0
+ 00c595f0 bytes 330200f0
- 00c55cc4 ["COPY", "register:4008:8", ["const:2a0000:8"]]
+ 00c595f4 ["COPY", "register:4008:8", ["const:2a1000:8"]]
- 00c55cc4 bytes 41b2fff0
+ 00c595f4 bytes 41b2ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5eedd12fb8114264ac492ff0fa5bea26"></a>

### [`00c55cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md) → [`00c59624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59624.md) FUN_00c59624

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 91.38% / 新版 91.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c596f8",
      "incomplete_value": true,
      "site": "00c596fc",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55dc8",
      "incomplete_value": true,
      "site": "00c55dcc",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c596e0",
      "incomplete_value": false,
      "site": "00c596fc",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55db0",
      "incomplete_value": false,
      "site": "00c55dcc",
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
            "const:f04:8"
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
      "definition_site": "00c596ec",
      "incomplete_value": false,
      "site": "00c596fc",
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
            "const:ba7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c55dbc",
      "incomplete_value": false,
      "site": "00c55dcc",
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
            "const:dc7:8"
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
      "00c596e0",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c596e4",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c596ec",
      "PARAM",
      [
        "storage",
        "002b5dc7",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c596e0",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c596e4",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c596ec",
      "PARAM",
      [
        "storage",
        "002b6ba7",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md#insn-00c55dcc) · [`00c55da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md#insn-00c55da8) · [`00c55dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55cf4.md#insn-00c55dac)
- 新版 [`00c596fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59624.md#insn-00c596fc) · [`00c596d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59624.md#insn-00c596d8) · [`00c596dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59624.md#insn-00c596dc)

~~~diff
- 00c55dcc ["INT_ADD", "register:40f0:8", ["const:c55dcc:8", "const:4:8"]]
- 00c55dcc ["CALL", null, ["callee:00c63b90:8"]]
+ 00c596fc ["INT_ADD", "register:40f0:8", ["const:c596fc:8", "const:4:8"]]
+ 00c596fc ["CALL", null, ["callee:00c63b90:8"]]
- 00c55dcc bytes 29290094
+ 00c596fc bytes 25290094
- 00c55da8 ["COPY", "register:4098:8", ["const:c9c000:8"]]
+ 00c596d8 ["COPY", "register:4098:8", ["const:ca0000:8"]]
- 00c55da8 bytes 330200f0
+ 00c596d8 bytes 330200f0
- 00c55dac ["COPY", "register:4008:8", ["const:2a0000:8"]]
+ 00c596dc ["COPY", "register:4008:8", ["const:2a1000:8"]]
- 00c55dac bytes 41b2fff0
+ 00c596dc bytes 41b2ff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06f8fb5f949ec2f52dcd3b5c671ea6c9"></a>

### [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) → [`00c598b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md) FUN_00c598b8

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c554c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c554c0.md) · 呼出先 10件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) [`00c5882c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c5882c.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c58df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58df0.md) · 呼出先 10件 [`00c59090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59090.md) [`00c5a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md) [`00c5be88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md) [`00c5c15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5c15c.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.50% / 新版 96.50%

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
      "definition_site": "00c59908",
      "incomplete_value": false,
      "site": "00c59918",
      "value": [
        "leaf",
        "const:c5c15c:8"
      ]
    },
    "old": {
      "definition_site": "00c55fd8",
      "incomplete_value": false,
      "site": "00c55fe8",
      "value": [
        "leaf",
        "const:c5882c:8"
      ]
    },
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c59944",
      "incomplete_value": false,
      "site": "00c59948",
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
            "const:ea4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c56014",
      "incomplete_value": false,
      "site": "00c56018",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:34:8"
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
      "definition_site": "00c5998c",
      "incomplete_value": false,
      "site": "00c59990",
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
            "const:ea4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5605c",
      "incomplete_value": false,
      "site": "00c56060",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:112a000:8"
          ],
          [
            "leaf",
            "const:34:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c59908",
      "PARAM",
      [
        "storage",
        "00c5882c",
        null,
        null
      ]
    ],
    [
      "00c59944",
      "PARAM",
      [
        "storage",
        "0112a034",
        null,
        null
      ]
    ],
    [
      "00c59954",
      "READ",
      [
        "storage",
        "00ca5bd8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c59908",
      "PARAM",
      [
        "storage",
        "00c5c15c",
        null,
        null
      ]
    ],
    [
      "00c59944",
      "PARAM",
      [
        "storage",
        "01158ea4",
        null,
        null
      ]
    ],
    [
      "00c59954",
      "READ",
      [
        "storage",
        "00ca98f8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c55fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md#insn-00c55fe8) · [`00c56018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md#insn-00c56018) · [`00c56060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md#insn-00c56060)
- 新版 [`00c59918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md#insn-00c59918) · [`00c59948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md#insn-00c59948) · [`00c59990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md#insn-00c59990)

~~~diff
- 00c55fe8 ["INT_ADD", "register:40f0:8", ["const:c55fe8:8", "const:4:8"]]
- 00c55fe8 ["CALL", null, ["callee:00c63bc0:8"]]
+ 00c59918 ["INT_ADD", "register:40f0:8", ["const:c59918:8", "const:4:8"]]
+ 00c59918 ["CALL", null, ["callee:00c63bc0:8"]]
- 00c55fe8 bytes ae280094
+ 00c59918 bytes aa280094
- 00c56018 ["INT_ADD", "register:40f0:8", ["const:c56018:8", "const:4:8"]]
- 00c56018 ["CALL", null, ["callee:00c63bd0:8"]]
+ 00c59948 ["INT_ADD", "register:40f0:8", ["const:c59948:8", "const:4:8"]]
+ 00c59948 ["CALL", null, ["callee:00c63bd0:8"]]
- 00c56018 bytes a6280094
+ 00c59948 bytes a2280094
- 00c56060 ["INT_ADD", "register:40f0:8", ["const:c56060:8", "const:4:8"]]
- 00c56060 ["CALL", null, ["callee:00c63bb0:8"]]
+ 00c59990 ["INT_ADD", "register:40f0:8", ["const:c59990:8", "const:4:8"]]
+ 00c59990 ["CALL", null, ["callee:00c63bb0:8"]]
- 00c56060 bytes 8c280094
+ 00c59990 bytes 88280094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61053666b0b7d3bdfacc10ad626e9673"></a>

### [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) → [`00c59c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md) FUN_00c59c20

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c55e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55e10.md) · 呼出先 11件 [`00c55760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55760.md) [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) [`00c572fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md) [`00c57430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md) [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md)
- 新版 呼出元 1件 [`00c59740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59740.md) · 呼出先 11件 [`00c59090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59090.md) [`00c5a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md) [`00c5ac2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ac2c.md) [`00c5ad60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ad60.md) [`00c5b4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.88% / 新版 94.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5a038",
      "incomplete_value": true,
      "site": "00c5a03c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c56708",
      "incomplete_value": true,
      "site": "00c5670c",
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
            "const:130:8"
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
      "definition_site": "00c5a020",
      "incomplete_value": false,
      "site": "00c5a03c",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c566f0",
      "incomplete_value": false,
      "site": "00c5670c",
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
            "const:f04:8"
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
      "definition_site": "00c5a02c",
      "incomplete_value": false,
      "site": "00c5a03c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a2000:8"
          ],
          [
            "leaf",
            "const:a1b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c566fc",
      "incomplete_value": false,
      "site": "00c5670c",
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
            "const:d9b:8"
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
      "00c5a020",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c5a024",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5a02c",
      "PARAM",
      [
        "storage",
        "002a1d9b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5a020",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c5a024",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5a02c",
      "PARAM",
      [
        "storage",
        "002a2a1b",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c5670c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md#insn-00c5670c) · [`00c56740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md#insn-00c56740) · [`00c56774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md#insn-00c56774)
- 新版 [`00c5a03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md#insn-00c5a03c) · [`00c5a070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md#insn-00c5a070) · [`00c5a0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md#insn-00c5a0a4)

~~~diff
- 00c5670c ["INT_ADD", "register:40f0:8", ["const:c5670c:8", "const:4:8"]]
- 00c5670c ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5a03c ["INT_ADD", "register:40f0:8", ["const:c5a03c:8", "const:4:8"]]
+ 00c5a03c ["CALL", null, ["callee:00c63b90:8"]]
- 00c5670c bytes d9260094
+ 00c5a03c bytes d5260094
- 00c56740 ["INT_ADD", "register:40f0:8", ["const:c56740:8", "const:4:8"]]
- 00c56740 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5a070 ["INT_ADD", "register:40f0:8", ["const:c5a070:8", "const:4:8"]]
+ 00c5a070 ["CALL", null, ["callee:00c63b90:8"]]
- 00c56740 bytes cc260094
+ 00c5a070 bytes c8260094
- 00c56774 ["INT_ADD", "register:40f0:8", ["const:c56774:8", "const:4:8"]]
- 00c56774 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5a0a4 ["INT_ADD", "register:40f0:8", ["const:c5a0a4:8", "const:4:8"]]
+ 00c5a0a4 ["CALL", null, ["callee:00c63b90:8"]]
- 00c56774 bytes bf260094
+ 00c5a0a4 bytes bb260094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-827a427be129dfbb5c78347e784371d4"></a>

### [`00c56784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md) → [`00c5a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md) FUN_00c5a0b4

採用 · 移動量 `+0x3930` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 3件 [`00c55f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55f88.md) [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) [`00c58558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c58/00c58558.md) · 呼出先 8件 [`00c57640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57640.md) [`00c579cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c579cc.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)
- 新版 呼出元 3件 [`00c598b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c598b8.md) [`00c59c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md) [`00c5be88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5be88.md) · 呼出先 8件 [`00c5af70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5af70.md) [`00c5b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b2fc.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5ee70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.10% / 新版 92.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 18件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5aa94",
      "incomplete_value": true,
      "site": "00c5aa98",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57164",
      "incomplete_value": true,
      "site": "00c57168",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5aa88",
      "incomplete_value": false,
      "site": "00c5aa98",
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
            "const:b47:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57158",
      "incomplete_value": false,
      "site": "00c57168",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2a3000:8"
          ],
          [
            "leaf",
            "const:e7c:8"
          ]
        ]
      ]
    },
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5ab2c",
      "incomplete_value": true,
      "site": "00c5ab30",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c571fc",
      "incomplete_value": true,
      "site": "00c57200",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "ordinal": 28,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c5a18c",
      "DATA",
      [
        "storage",
        "00313e90",
        "switchD_00c56864::switchdataD_00313e90",
        "ushort"
      ]
    ],
    [
      "00c5a9b0",
      "PARAM",
      [
        "storage",
        "002bc340",
        null,
        "string"
      ]
    ],
    [
      "00c5a9c0",
      "PARAM",
      [
        "storage",
        "002b7f42",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5a18c",
      "DATA",
      [
        "storage",
        "003153e8",
        "switchD_00c5a194::switchdataD_003153e8",
        "ushort"
      ]
    ],
    [
      "00c5a9b0",
      "PARAM",
      [
        "storage",
        "002bd053",
        null,
        "string"
      ]
    ],
    [
      "00c5a9c0",
      "PARAM",
      [
        "storage",
        "002b8c97",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c57168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md#insn-00c57168) · [`00c57200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md#insn-00c57200) · [`00c57250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c56784.md#insn-00c57250)
- 新版 [`00c5aa98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md#insn-00c5aa98) · [`00c5ab30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md#insn-00c5ab30) · [`00c5ab80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5a0b4.md#insn-00c5ab80)

~~~diff
- 00c57168 ["INT_ADD", "register:40f0:8", ["const:c57168:8", "const:4:8"]]
- 00c57168 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5aa98 ["INT_ADD", "register:40f0:8", ["const:c5aa98:8", "const:4:8"]]
+ 00c5aa98 ["CALL", null, ["callee:00c63b90:8"]]
- 00c57168 bytes 42240094
+ 00c5aa98 bytes 3e240094
- 00c57200 ["INT_ADD", "register:40f0:8", ["const:c57200:8", "const:4:8"]]
- 00c57200 ["CALL", null, ["callee:00c5ee00:8"]]
+ 00c5ab30 ["INT_ADD", "register:40f0:8", ["const:c5ab30:8", "const:4:8"]]
+ 00c5ab30 ["CALL", null, ["callee:00c5ee00:8"]]
- 00c57200 bytes b8100094
+ 00c5ab30 bytes b4100094
- 00c57250 ["INT_ADD", "register:40f0:8", ["const:c57250:8", "const:4:8"]]
- 00c57250 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5ab80 ["INT_ADD", "register:40f0:8", ["const:c5ab80:8", "const:4:8"]]
+ 00c5ab80 ["CALL", null, ["callee:00c63b90:8"]]
- 00c57250 bytes 08240094
+ 00c5ab80 bytes 04240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a28b334e424249e7ae266485a19e5e54"></a>

### [`00c572fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md) → [`00c5ac2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ac2c.md) FUN_00c5ac2c

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) · 呼出先 5件 [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 1件 [`00c59c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md) · 呼出先 5件 [`00c5b4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.51% / 新版 93.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5ad4c",
      "incomplete_value": true,
      "site": "00c5ad50",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c5741c",
      "incomplete_value": true,
      "site": "00c57420",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5ad34",
      "incomplete_value": false,
      "site": "00c5ad50",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57404",
      "incomplete_value": false,
      "site": "00c57420",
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
            "const:f04:8"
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
      "definition_site": "00c5ad40",
      "incomplete_value": false,
      "site": "00c5ad50",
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
            "const:431:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c57410",
      "incomplete_value": false,
      "site": "00c57420",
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
            "const:77a:8"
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
      "00c5ad34",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c5ad38",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5ad40",
      "PARAM",
      [
        "storage",
        "002af77a",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5ad34",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c5ad38",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5ad40",
      "PARAM",
      [
        "storage",
        "002b0431",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c57420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md#insn-00c57420) · [`00c573fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md#insn-00c573fc) · [`00c57400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c572fc.md#insn-00c57400)
- 新版 [`00c5ad50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ac2c.md#insn-00c5ad50) · [`00c5ad2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ac2c.md#insn-00c5ad2c) · [`00c5ad30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ac2c.md#insn-00c5ad30)

~~~diff
- 00c57420 ["INT_ADD", "register:40f0:8", ["const:c57420:8", "const:4:8"]]
- 00c57420 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5ad50 ["INT_ADD", "register:40f0:8", ["const:c5ad50:8", "const:4:8"]]
+ 00c5ad50 ["CALL", null, ["callee:00c63b90:8"]]
- 00c57420 bytes 94230094
+ 00c5ad50 bytes 90230094
- 00c573fc ["COPY", "register:4098:8", ["const:c9c000:8"]]
+ 00c5ad2c ["COPY", "register:4098:8", ["const:ca0000:8"]]
- 00c573fc bytes 330200b0
+ 00c5ad2c bytes 330200d0
- 00c57400 ["COPY", "register:4008:8", ["const:2a0000:8"]]
+ 00c5ad30 ["COPY", "register:4008:8", ["const:2a1000:8"]]
- 00c57400 bytes 41b2ffb0
+ 00c5ad30 bytes 21b2fff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd49805b3f9573895a4e4753f38ba484"></a>

### [`00c57430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md) → [`00c5ad60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ad60.md) FUN_00c5ad60

採用 · 移動量 `+0x3930` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c562f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c56/00c562f0.md) · 呼出先 5件 [`00c57b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57b94.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c60270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60270.md) [`0112b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b8f0.md)
- 新版 呼出元 1件 [`00c59c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c59/00c59c20.md) · 呼出先 5件 [`00c5b4c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5b/00c5b4c4.md) [`00c5ee00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ee00.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md) [`00c63b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63b90.md) [`0115a8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a8f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.42% / 新版 92.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c5af28",
      "incomplete_value": true,
      "site": "00c5af2c",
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
            "const:130:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c575f8",
      "incomplete_value": true,
      "site": "00c575fc",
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
            "const:130:8"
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
      "definition_site": "00c5af10",
      "incomplete_value": false,
      "site": "00c5af2c",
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
            "const:b84:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c575e0",
      "incomplete_value": false,
      "site": "00c575fc",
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
            "const:f04:8"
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
      "definition_site": "00c5af1c",
      "incomplete_value": false,
      "site": "00c5af2c",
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
            "const:2e4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c575ec",
      "incomplete_value": false,
      "site": "00c575fc",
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
            "const:62d:8"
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
      "00c5af10",
      "PARAM",
      [
        "storage",
        "002a0f04",
        null,
        "string"
      ]
    ],
    [
      "00c5af14",
      "READ",
      [
        "storage",
        "00c9cea8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5af1c",
      "PARAM",
      [
        "storage",
        "002ae62d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c5af10",
      "PARAM",
      [
        "storage",
        "002a1b84",
        null,
        "string"
      ]
    ],
    [
      "00c5af14",
      "READ",
      [
        "storage",
        "00ca0bc8",
        null,
        "pointer"
      ]
    ],
    [
      "00c5af1c",
      "PARAM",
      [
        "storage",
        "002af2e4",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c575fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md#insn-00c575fc) · [`00c57630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md#insn-00c57630) · [`00c574c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c57/00c57430.md#insn-00c574c0)
- 新版 [`00c5af2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ad60.md#insn-00c5af2c) · [`00c5af60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ad60.md#insn-00c5af60) · [`00c5adf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5a/00c5ad60.md#insn-00c5adf0)

~~~diff
- 00c575fc ["INT_ADD", "register:40f0:8", ["const:c575fc:8", "const:4:8"]]
- 00c575fc ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5af2c ["INT_ADD", "register:40f0:8", ["const:c5af2c:8", "const:4:8"]]
+ 00c5af2c ["CALL", null, ["callee:00c63b90:8"]]
- 00c575fc bytes 1d230094
+ 00c5af2c bytes 19230094
- 00c57630 ["INT_ADD", "register:40f0:8", ["const:c57630:8", "const:4:8"]]
- 00c57630 ["CALL", null, ["callee:00c63b90:8"]]
+ 00c5af60 ["INT_ADD", "register:40f0:8", ["const:c5af60:8", "const:4:8"]]
+ 00c5af60 ["CALL", null, ["callee:00c63b90:8"]]
- 00c57630 bytes 10230094
+ 00c5af60 bytes 0c230094
- 00c574c0 ["INT_ADD", "register:40f0:8", ["const:c574c0:8", "const:4:8"]]
- 00c574c0 ["CALL", null, ["callee:00c5b4c4:8"]]
+ 00c5adf0 ["INT_ADD", "register:40f0:8", ["const:c5adf0:8", "const:4:8"]]
+ 00c5adf0 ["CALL", null, ["callee:00c5b4c4:8"]]
- 00c574c0 bytes b5010094
+ 00c5adf0 bytes b5010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

