# v16.0.4 → v16.1.0 · 最優先の変更候補 (11)

[一覧の目次](README.md)

<a id="compare-d52f694ef176638f46e7cd391b94ff34"></a>

### [`004fcb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb2c.md) → [`004fed5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed5c.md) _ZN5Botan17deallocate_memoryEPvmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5abb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5abb0.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00c5e4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e4d0.md) · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 86.67% / 新版 86.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004fed80",
      "incomplete_value": true,
      "site": "004fed80",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fcb50",
      "incomplete_value": true,
      "site": "004fcb50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004fed78",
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
      "004fed78",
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

- 旧版 [`004fcb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb2c.md#insn-004fcb50) · [`004fcb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb2c.md#insn-004fcb40) · [`004fcb48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb2c.md#insn-004fcb48)
- 新版 [`004fed80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed5c.md#insn-004fed80) · [`004fed70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed5c.md#insn-004fed70) · [`004fed78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed5c.md#insn-004fed78)

~~~diff
- 004fcb50 ["COPY", "register:0:8", ["register:4040:8"]]
- 004fcb50 ["INT_ADD", "register:40f0:8", ["const:4fcb50:8", "const:4:8"]]
- 004fcb50 ["CALLIND", null, ["register:0:8"]]
+ 004fed80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004fed80 ["INT_ADD", "register:40f0:8", ["const:4fed80:8", "const:4:8"]]
+ 004fed80 ["CALLIND", null, ["register:0:8"]]
- 004fcb50 bytes 00013fd6
+ 004fed80 bytes 00013fd6
- 004fcb40 ["COPY", "register:4040:8", ["const:c68000:8"]]
+ 004fed70 ["COPY", "register:4040:8", ["const:c6c000:8"]]
- 004fcb40 bytes 683b0090
+ 004fed70 bytes 683b00d0
- 004fcb48 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:a68:8"]]
- 004fcb48 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fed78 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:388:8"]]
+ 004fed78 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fcb48 bytes 083545f9
+ 004fed78 bytes 08c541f9
~~~


<a id="compare-5ca90b66dd31a988ce1dda42f2dbc080"></a>

### [`004fcb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md) → [`004fedb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fedb8.md) _ZN5Botan2OS25run_cpu_instruction_probeENSt6__ndk18functionIFivEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`004fcd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcd88.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`004fefb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fefb8.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.28% / 新版 95.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004fedec",
      "incomplete_value": false,
      "site": "004fedf4",
      "value": [
        "leaf",
        "const:4fefb8:8"
      ]
    },
    "old": {
      "definition_site": "004fcbbc",
      "incomplete_value": false,
      "site": "004fcbc4",
      "value": [
        "leaf",
        "const:4fcd88:8"
      ]
    },
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fee18",
      "incomplete_value": false,
      "site": "004fee20",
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
            "const:318:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fcbe8",
      "incomplete_value": false,
      "site": "004fcbf0",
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
            "const:5d8:8"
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
      "definition_site": "004feea4",
      "incomplete_value": false,
      "site": "004feeac",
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
            "const:698:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fcc74",
      "incomplete_value": false,
      "site": "004fcc7c",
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
            "const:9e1:8"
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
      "004fedf4",
      "DATA",
      [
        "storage",
        "004fcd88",
        null,
        null
      ]
    ],
    [
      "004fee18",
      "PARAM",
      [
        "storage",
        "00ca65d8",
        null,
        null
      ]
    ],
    [
      "004feea4",
      "PARAM",
      [
        "storage",
        "002af9e1",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fedf4",
      "DATA",
      [
        "storage",
        "004fefb8",
        null,
        null
      ]
    ],
    [
      "004fee18",
      "PARAM",
      [
        "storage",
        "00caa318",
        null,
        null
      ]
    ],
    [
      "004feea4",
      "PARAM",
      [
        "storage",
        "002b0698",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fcbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md#insn-004fcbf0) · [`004fcc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md#insn-004fcc7c) · [`004fccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcb88.md#insn-004fccb8)
- 新版 [`004fee20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fedb8.md#insn-004fee20) · [`004feeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fedb8.md#insn-004feeac) · [`004feee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fedb8.md#insn-004feee8)

~~~diff
- 004fcbf0 ["INT_ADD", "register:40f0:8", ["const:4fcbf0:8", "const:4:8"]]
- 004fcbf0 ["CALL", null, ["callee:00c5e520:8"]]
+ 004fee20 ["INT_ADD", "register:40f0:8", ["const:4fee20:8", "const:4:8"]]
+ 004fee20 ["CALL", null, ["callee:00c5e520:8"]]
- 004fcbf0 bytes 04781d94
+ 004fee20 bytes c07d1d94
- 004fcc7c ["INT_ADD", "register:40f0:8", ["const:4fcc7c:8", "const:4:8"]]
- 004fcc7c ["CALL", null, ["callee:00440378:8"]]
+ 004feeac ["INT_ADD", "register:40f0:8", ["const:4feeac:8", "const:4:8"]]
+ 004feeac ["CALL", null, ["callee:00440378:8"]]
- 004fcc7c bytes 3305fd97
+ 004feeac bytes 3305fd97
- 004fccb8 ["INT_ADD", "register:40f0:8", ["const:4fccb8:8", "const:4:8"]]
- 004fccb8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004feee8 ["INT_ADD", "register:40f0:8", ["const:4feee8:8", "const:4:8"]]
+ 004feee8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004fccb8 bytes 62711d94
+ 004feee8 bytes 1e771d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e08e907534cda5166c6a4309e0dfbdb"></a>

### [`004fcda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md) → [`004fefd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fefd0.md) _ZN5Botan9to_uint16ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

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
      "definition_site": "004ff034",
      "incomplete_value": false,
      "site": "004ff03c",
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
            "const:ec1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fce04",
      "incomplete_value": false,
      "site": "004fce0c",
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
            "const:1d5:8"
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
      "definition_site": "004ff070",
      "incomplete_value": true,
      "site": "004ff07c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fce40",
      "incomplete_value": true,
      "site": "004fce4c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ff06c",
      "incomplete_value": false,
      "site": "004ff07c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004fce3c",
      "incomplete_value": false,
      "site": "004fce4c",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "004ff034",
      "PARAM",
      [
        "storage",
        "002a31d5",
        null,
        "string"
      ]
    ],
    [
      "004ff06c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ff070",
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
      "004ff034",
      "PARAM",
      [
        "storage",
        "002a3ec1",
        null,
        "string"
      ]
    ],
    [
      "004ff06c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004ff070",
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

- 旧版 [`004fce0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md#insn-004fce0c) · [`004fce4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md#insn-004fce4c) · [`004fcdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcda0.md#insn-004fcdc0)
- 新版 [`004ff03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fefd0.md#insn-004ff03c) · [`004ff07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fefd0.md#insn-004ff07c) · [`004feff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fefd0.md#insn-004feff0)

~~~diff
- 004fce0c ["INT_ADD", "register:40f0:8", ["const:4fce0c:8", "const:4:8"]]
- 004fce0c ["CALL", null, ["callee:00440378:8"]]
+ 004ff03c ["INT_ADD", "register:40f0:8", ["const:4ff03c:8", "const:4:8"]]
+ 004ff03c ["CALL", null, ["callee:00440378:8"]]
- 004fce0c bytes cf04fd97
+ 004ff03c bytes cf04fd97
- 004fce4c ["INT_ADD", "register:40f0:8", ["const:4fce4c:8", "const:4:8"]]
- 004fce4c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ff07c ["INT_ADD", "register:40f0:8", ["const:4ff07c:8", "const:4:8"]]
+ 004ff07c ["CALL", null, ["callee:00c5cb60:8"]]
- 004fce4c bytes fd701d94
+ 004ff07c bytes b9761d94
- 004fcdc0 ["INT_ADD", "register:40f0:8", ["const:4fcdc0:8", "const:4:8"]]
- 004fcdc0 ["CALL", null, ["callee:00c5d440:8"]]
+ 004feff0 ["INT_ADD", "register:40f0:8", ["const:4feff0:8", "const:4:8"]]
+ 004feff0 ["CALL", null, ["callee:00c5d440:8"]]
- 004fcdc0 bytes 58731d94
+ 004feff0 bytes 14791d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-500503bf967c815a3bd3fa11186883d1"></a>

### [`004fcea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md) → [`004ff0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff0d0.md) _ZN5Botan18timespec_to_u32bitERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 12件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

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
      "definition_site": "004ff298",
      "incomplete_value": false,
      "site": "004ff2a4",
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
            "const:bc3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd068",
      "incomplete_value": false,
      "site": "004fd074",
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
            "const:e04:8"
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
      "definition_site": "004ff2d4",
      "incomplete_value": true,
      "site": "004ff2e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd0a4",
      "incomplete_value": true,
      "site": "004fd0b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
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
      "definition_site": "004ff2d0",
      "incomplete_value": false,
      "site": "004ff2e0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004fd0a0",
      "incomplete_value": false,
      "site": "004fd0b0",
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
      "004ff298",
      "PARAM",
      [
        "storage",
        "002b4e04",
        null,
        "string"
      ]
    ],
    [
      "004ff2d0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ff2d4",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ff298",
      "PARAM",
      [
        "storage",
        "002b5bc3",
        null,
        "string"
      ]
    ],
    [
      "004ff2d0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004ff2d4",
      "READ",
      [
        "storage",
        "00c9fda0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fd074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md#insn-004fd074) · [`004fd0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md#insn-004fd0b0) · [`004fcf44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcea0.md#insn-004fcf44)
- 新版 [`004ff2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff0d0.md#insn-004ff2a4) · [`004ff2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff0d0.md#insn-004ff2e0) · [`004ff174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff0d0.md#insn-004ff174)

~~~diff
- 004fd074 ["INT_ADD", "register:40f0:8", ["const:4fd074:8", "const:4:8"]]
- 004fd074 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004ff2a4 ["INT_ADD", "register:40f0:8", ["const:4ff2a4:8", "const:4:8"]]
+ 004ff2a4 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fd074 bytes db701d94
+ 004ff2a4 bytes 97761d94
- 004fd0b0 ["INT_ADD", "register:40f0:8", ["const:4fd0b0:8", "const:4:8"]]
- 004fd0b0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ff2e0 ["INT_ADD", "register:40f0:8", ["const:4ff2e0:8", "const:4:8"]]
+ 004ff2e0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004fd0b0 bytes 64701d94
+ 004ff2e0 bytes 20761d94
- 004fcf44 ["INT_ADD", "register:40f0:8", ["const:4fcf44:8", "const:4:8"]]
- 004fcf44 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004ff174 ["INT_ADD", "register:40f0:8", ["const:4ff174:8", "const:4:8"]]
+ 004ff174 ["CALL", null, ["callee:00c5cae0:8"]]
- 004fcf44 bytes 9f701d94
+ 004ff174 bytes 5b761d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cde2f460971878cac649e51034a92b95"></a>

### [`004fd118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md) → [`004ff348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff348.md) _ZN5Botan13split_on_predERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_8functionIFbcEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2e0.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5dc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc00.md) · 呼出先 11件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.68% / 新版 98.68%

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
      "definition_site": "004ff558",
      "incomplete_value": false,
      "site": "004ff564",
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
            "const:4a3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd328",
      "incomplete_value": false,
      "site": "004fd334",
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
            "const:802:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ff594",
      "incomplete_value": true,
      "site": "004ff5a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fd364",
      "incomplete_value": true,
      "site": "004fd370",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 11,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ff590",
      "incomplete_value": false,
      "site": "004ff5a0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004fd360",
      "incomplete_value": false,
      "site": "004fd370",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 11,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ff558",
      "PARAM",
      [
        "storage",
        "002ad802",
        null,
        "string"
      ]
    ],
    [
      "004ff590",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ff594",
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
      "004ff558",
      "PARAM",
      [
        "storage",
        "002ae4a3",
        null,
        "string"
      ]
    ],
    [
      "004ff590",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004ff594",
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

- 旧版 [`004fd334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md#insn-004fd334) · [`004fd370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md#insn-004fd370) · [`004fd190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd118.md#insn-004fd190)
- 新版 [`004ff564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff348.md#insn-004ff564) · [`004ff5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff348.md#insn-004ff5a0) · [`004ff3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff348.md#insn-004ff3c0)

~~~diff
- 004fd334 ["INT_ADD", "register:40f0:8", ["const:4fd334:8", "const:4:8"]]
- 004fd334 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004ff564 ["INT_ADD", "register:40f0:8", ["const:4ff564:8", "const:4:8"]]
+ 004ff564 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fd334 bytes 2b701d94
+ 004ff564 bytes e7751d94
- 004fd370 ["INT_ADD", "register:40f0:8", ["const:4fd370:8", "const:4:8"]]
- 004fd370 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ff5a0 ["INT_ADD", "register:40f0:8", ["const:4ff5a0:8", "const:4:8"]]
+ 004ff5a0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004fd370 bytes b46f1d94
+ 004ff5a0 bytes 70751d94
- 004fd190 ["INT_ADD", "register:40f0:8", ["const:4fd190:8", "const:4:8"]]
- 004fd190 ["CALL", null, ["callee:00c5d250:8"]]
+ 004ff3c0 ["INT_ADD", "register:40f0:8", ["const:4ff3c0:8", "const:4:8"]]
+ 004ff3c0 ["CALL", null, ["callee:00c5d250:8"]]
- 004fd190 bytes e8711d94
+ 004ff3c0 bytes a4771d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98b2103e68c6086d66cabc00d827f18a"></a>

### [`004fd6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md) → [`004ff8ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff8ec.md) _ZN5Botan14string_to_ipv4ERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ac30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac30.md) · 呼出先 11件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e550.md) · 呼出先 11件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0054a10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a10c.md) [`0054a110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a110.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.28% / 新版 95.28%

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
      "definition_site": "004ff910",
      "incomplete_value": false,
      "site": "004ff924",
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
      "definition_site": "004fd6e0",
      "incomplete_value": false,
      "site": "004fd6f4",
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
      "definition_site": "004ffa3c",
      "incomplete_value": false,
      "site": "004ffa48",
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
            "const:90c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd80c",
      "incomplete_value": false,
      "site": "004fd818",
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
            "const:b6e:8"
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
      "definition_site": "004ffa78",
      "incomplete_value": true,
      "site": "004ffa84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fd848",
      "incomplete_value": true,
      "site": "004fd854",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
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
      "004ff924",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004ff960",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "004ff960",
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
      "004ff924",
      "DATA",
      [
        "storage",
        "00c6f300",
        null,
        "undefined *"
      ]
    ],
    [
      "004ff960",
      "READ",
      [
        "storage",
        "00c6f320",
        null,
        "pointer"
      ]
    ],
    [
      "004ff960",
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

- 旧版 [`004fd818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md#insn-004fd818) · [`004fd854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md#insn-004fd854) · [`004fd878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fd6bc.md#insn-004fd878)
- 新版 [`004ffa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff8ec.md#insn-004ffa48) · [`004ffa84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff8ec.md#insn-004ffa84) · [`004ffaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ff8ec.md#insn-004ffaa8)

~~~diff
- 004fd818 ["INT_ADD", "register:40f0:8", ["const:4fd818:8", "const:4:8"]]
- 004fd818 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004ffa48 ["INT_ADD", "register:40f0:8", ["const:4ffa48:8", "const:4:8"]]
+ 004ffa48 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fd818 bytes f26e1d94
+ 004ffa48 bytes ae741d94
- 004fd854 ["INT_ADD", "register:40f0:8", ["const:4fd854:8", "const:4:8"]]
- 004fd854 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ffa84 ["INT_ADD", "register:40f0:8", ["const:4ffa84:8", "const:4:8"]]
+ 004ffa84 ["CALL", null, ["callee:00c5cb60:8"]]
- 004fd854 bytes 7b6e1d94
+ 004ffa84 bytes 37741d94
- 004fd878 ["INT_ADD", "register:40f0:8", ["const:4fd878:8", "const:4:8"]]
- 004fd878 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004ffaa8 ["INT_ADD", "register:40f0:8", ["const:4ffaa8:8", "const:4:8"]]
+ 004ffaa8 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fd878 bytes da6e1d94
+ 004ffaa8 bytes 96741d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e662f192dfed8affb48a25a6c3dc68e"></a>

### [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) → [`004fff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004fff1c.md) _ZN5Botan19host_wildcard_matchERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ac50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac50.md) · 呼出先 15件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e70.md) [`00442130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442130.md) [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md)
- 新版 呼出元 1件 [`00c5e570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e570.md) · 呼出先 15件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004430a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004430a0.md) [`00444360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444360.md) [`00444434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444434.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.42% / 新版 99.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00500394",
      "incomplete_value": false,
      "site": "005003a0",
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
            "const:15a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fe164",
      "incomplete_value": false,
      "site": "004fe170",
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
            "const:37a:8"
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
      "definition_site": "005003e8",
      "incomplete_value": false,
      "site": "005003f4",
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
      "definition_site": "004fe1b8",
      "incomplete_value": false,
      "site": "004fe1c4",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00500468",
      "incomplete_value": false,
      "site": "00500470",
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
      "definition_site": "004fe238",
      "incomplete_value": false,
      "site": "004fe240",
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
      "00500394",
      "PARAM",
      [
        "storage",
        "002b737a",
        null,
        null
      ]
    ],
    [
      "005003e8",
      "PARAM",
      [
        "storage",
        "002a63ce",
        null,
        "undefined1"
      ]
    ],
    [
      "00500468",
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
      "00500394",
      "PARAM",
      [
        "storage",
        "002b815a",
        null,
        null
      ]
    ],
    [
      "005003e8",
      "PARAM",
      [
        "storage",
        "002a7099",
        null,
        "undefined1"
      ]
    ],
    [
      "00500468",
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

- 旧版 [`004fe170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md#insn-004fe170) · [`004fe1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md#insn-004fe1c4) · [`004fe240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md#insn-004fe240)
- 新版 [`005003a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004fff1c.md#insn-005003a0) · [`005003f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004fff1c.md#insn-005003f4) · [`00500470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004fff1c.md#insn-00500470)

~~~diff
- 004fe170 ["INT_ADD", "register:40f0:8", ["const:4fe170:8", "const:4:8"]]
- 004fe170 ["CALL", null, ["callee:00444434:8"]]
+ 005003a0 ["INT_ADD", "register:40f0:8", ["const:5003a0:8", "const:4:8"]]
+ 005003a0 ["CALL", null, ["callee:00444434:8"]]
- 004fe170 bytes 2510fd97
+ 005003a0 bytes 2510fd97
- 004fe1c4 ["INT_ADD", "register:40f0:8", ["const:4fe1c4:8", "const:4:8"]]
- 004fe1c4 ["CALL", null, ["callee:00440378:8"]]
+ 005003f4 ["INT_ADD", "register:40f0:8", ["const:5003f4:8", "const:4:8"]]
+ 005003f4 ["CALL", null, ["callee:00440378:8"]]
- 004fe1c4 bytes e1fffc97
+ 005003f4 bytes e1fffc97
- 004fe240 ["INT_ADD", "register:40f0:8", ["const:4fe240:8", "const:4:8"]]
- 004fe240 ["CALL", null, ["callee:00440378:8"]]
+ 00500470 ["INT_ADD", "register:40f0:8", ["const:500470:8", "const:4:8"]]
+ 00500470 ["CALL", null, ["callee:00440378:8"]]
- 004fe240 bytes c2fffc97
+ 00500470 bytes c2fffc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d558c722fc50e054dad187af6dffc745"></a>

### [`004fe798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md) → [`005009c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/005009c8.md) _ZN5Botan8read_cfgERNSt6__ndk113basic_istreamIcNS0_11char_traitsIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 23件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00494fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md) [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)
- 新版 呼出元 0件  · 呼出先 23件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`0049721c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049721c.md) [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.55% / 新版 98.55%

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
      "definition_site": "00500dcc",
      "incomplete_value": false,
      "site": "00500dd0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c9000:8"
          ],
          [
            "leaf",
            "const:42d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004feb9c",
      "incomplete_value": false,
      "site": "004feba0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:2c8000:8"
          ],
          [
            "leaf",
            "const:785:8"
          ]
        ]
      ]
    },
    "ordinal": 20,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00500e28",
      "incomplete_value": false,
      "site": "00500e34",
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
            "const:23f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004febf8",
      "incomplete_value": false,
      "site": "004fec04",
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
            "const:595:8"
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
      "definition_site": "00500e3c",
      "incomplete_value": false,
      "site": "00500e44",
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
            "const:d4b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fec0c",
      "incomplete_value": false,
      "site": "004fec14",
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
            "const:cb:8"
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
      "00500a80",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00500ab4",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00500dcc",
      "PARAM",
      [
        "storage",
        "002c8785",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00500a80",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00500ab4",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00500dcc",
      "PARAM",
      [
        "storage",
        "002c942d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004feba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md#insn-004feba0) · [`004fec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md#insn-004fec04) · [`004fec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md#insn-004fec14)
- 新版 [`00500dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/005009c8.md#insn-00500dd0) · [`00500e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/005009c8.md#insn-00500e34) · [`00500e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/005009c8.md#insn-00500e44)

~~~diff
- 004feba0 ["INT_ADD", "register:40f0:8", ["const:4feba0:8", "const:4:8"]]
- 004feba0 ["CALL", null, ["callee:0049721c:8"]]
+ 00500dd0 ["INT_ADD", "register:40f0:8", ["const:500dd0:8", "const:4:8"]]
+ 00500dd0 ["CALL", null, ["callee:0049721c:8"]]
- 004feba0 bytes 1359fe97
+ 00500dd0 bytes 1359fe97
- 004fec04 ["INT_ADD", "register:40f0:8", ["const:4fec04:8", "const:4:8"]]
- 004fec04 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00500e34 ["INT_ADD", "register:40f0:8", ["const:500e34:8", "const:4:8"]]
+ 00500e34 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fec04 bytes f7691d94
+ 00500e34 bytes b36f1d94
- 004fec14 ["INT_ADD", "register:40f0:8", ["const:4fec14:8", "const:4:8"]]
- 004fec14 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00500e44 ["INT_ADD", "register:40f0:8", ["const:500e44:8", "const:4:8"]]
+ 00500e44 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fec14 bytes a3691d94
+ 00500e44 bytes 5f6f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a4341dacc9c0cbe421b4b472e574243"></a>

### [`004fee88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee88.md) → [`005010b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005010b8.md) _ZN5Botan18short_version_cstrEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "005010bc",
      "incomplete_value": false,
      "site": "005010c0",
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
            "const:6c3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fee8c",
      "incomplete_value": false,
      "site": "004fee90",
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
            "const:a0c:8"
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
      "005010bc",
      "DATA",
      [
        "storage",
        "002afa0c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005010bc",
      "DATA",
      [
        "storage",
        "002b06c3",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fee88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee88.md#insn-004fee88) · [`004fee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee88.md#insn-004fee8c)
- 新版 [`005010b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005010b8.md#insn-005010b8) · [`005010bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005010b8.md#insn-005010bc)

~~~diff
- 004fee88 ["COPY", "register:4000:8", ["const:2af000:8"]]
+ 005010b8 ["COPY", "register:4000:8", ["const:2b0000:8"]]
- 004fee88 bytes 80edffb0
+ 005010b8 bytes 60edfff0
- 004fee8c ["COPY", "tmp:0:8", ["const:a0c:8"]]
- 004fee8c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fee8c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fee8c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005010bc ["COPY", "tmp:0:8", ["const:6c3:8"]]
+ 005010bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005010bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005010bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fee8c bytes 00302891
+ 005010bc bytes 000c1b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66fbd6b44855f3063b7e35f5e039a544"></a>

### [`004fee94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee94.md) → [`005010c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005010c4.md) _ZN5Botan12version_cstrEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "005010c8",
      "incomplete_value": false,
      "site": "005010cc",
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
            "const:2c8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fee98",
      "incomplete_value": false,
      "site": "004fee9c",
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
            "const:5b5:8"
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
      "005010c8",
      "DATA",
      [
        "storage",
        "002bc5b5",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005010c8",
      "DATA",
      [
        "storage",
        "002bd2c8",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fee94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee94.md#insn-004fee94) · [`004fee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fee94.md#insn-004fee98)
- 新版 [`005010c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005010c4.md#insn-005010c4) · [`005010c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005010c4.md#insn-005010c8)

~~~diff
- 004fee94 ["COPY", "register:4000:8", ["const:2bc000:8"]]
+ 005010c4 ["COPY", "register:4000:8", ["const:2bd000:8"]]
- 004fee94 bytes e0edffd0
+ 005010c4 bytes e0edff90
- 004fee98 ["COPY", "tmp:0:8", ["const:5b5:8"]]
- 004fee98 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fee98 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fee98 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 005010c8 ["COPY", "tmp:0:8", ["const:2c8:8"]]
+ 005010c8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 005010c8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 005010c8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fee98 bytes 00d41691
+ 005010c8 bytes 00200b91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7395a5d0751774c020093cf0355c20fd"></a>

### [`004fef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md) → [`0050117c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050117c.md) _ZN5Botan21runtime_version_checkEjjj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md) [`00c592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592e0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md) [`00c5cc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 88.65% / 新版 88.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005011c4",
      "incomplete_value": true,
      "site": "005011d4",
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
      "definition_site": "004fef94",
      "incomplete_value": true,
      "site": "004fefa4",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005011cc",
      "incomplete_value": true,
      "site": "005011dc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004fef9c",
      "incomplete_value": true,
      "site": "004fefac",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "005011e4",
      "incomplete_value": true,
      "site": "005011e4",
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
                "const:28:8"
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
      "definition_site": "004fefb4",
      "incomplete_value": true,
      "site": "004fefb4",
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
                "const:28:8"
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
      "005011b0",
      "READ",
      [
        "storage",
        "00c9bfb8",
        null,
        "pointer"
      ]
    ],
    [
      "005011b4",
      "READ",
      [
        "storage",
        "00c9bee8",
        null,
        "pointer"
      ]
    ],
    [
      "005011cc",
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
      "005011b0",
      "READ",
      [
        "storage",
        "00c9fcd8",
        null,
        "pointer"
      ]
    ],
    [
      "005011b4",
      "READ",
      [
        "storage",
        "00c9fc08",
        null,
        "pointer"
      ]
    ],
    [
      "005011cc",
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

- 旧版 [`004ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md#insn-004ff034) · [`004ff070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md#insn-004ff070) · [`004ff080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fef4c.md#insn-004ff080)
- 新版 [`00501264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050117c.md#insn-00501264) · [`005012a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050117c.md#insn-005012a0) · [`005012b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050117c.md#insn-005012b0)

~~~diff
- 004ff034 ["INT_ADD", "register:40f0:8", ["const:4ff034:8", "const:4:8"]]
- 004ff034 ["CALL", null, ["callee:0045ba70:8"]]
+ 00501264 ["INT_ADD", "register:40f0:8", ["const:501264:8", "const:4:8"]]
+ 00501264 ["CALL", null, ["callee:0045ba70:8"]]
- 004ff034 bytes 036afd97
+ 00501264 bytes 036afd97
- 004ff070 ["INT_ADD", "register:40f0:8", ["const:4ff070:8", "const:4:8"]]
- 004ff070 ["CALL", null, ["callee:0045ba70:8"]]
+ 005012a0 ["INT_ADD", "register:40f0:8", ["const:5012a0:8", "const:4:8"]]
+ 005012a0 ["CALL", null, ["callee:0045ba70:8"]]
- 004ff070 bytes f469fd97
+ 005012a0 bytes f469fd97
- 004ff080 ["INT_ADD", "register:40f0:8", ["const:4ff080:8", "const:4:8"]]
- 004ff080 ["CALL", null, ["callee:0045ba70:8"]]
+ 005012b0 ["INT_ADD", "register:40f0:8", ["const:5012b0:8", "const:4:8"]]
+ 005012b0 ["CALL", null, ["callee:0045ba70:8"]]
- 004ff080 bytes f069fd97
+ 005012b0 bytes f069fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb22db7eee3022d569764b0af507213c"></a>

### [`004ff1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md) → [`00501410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501410.md) _ZN5Botan15AlternativeNameC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_S9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ae40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae40.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac80.md)
- 新版 呼出元 1件 [`00c5e760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e760.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5a0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050145c",
      "incomplete_value": true,
      "site": "00501484",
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
      "definition_site": "004ff22c",
      "incomplete_value": true,
      "site": "004ff254",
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
      "00501440",
      "READ",
      [
        "storage",
        "00c9c3f8",
        null,
        "pointer"
      ]
    ],
    [
      "00501484",
      "DATA",
      [
        "storage",
        "00c68a98",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00501440",
      "READ",
      [
        "storage",
        "00ca0118",
        null,
        "pointer"
      ]
    ],
    [
      "00501484",
      "DATA",
      [
        "storage",
        "00c6c3b8",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ff204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md#insn-004ff204) · [`004ff210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md#insn-004ff210) · [`004ff27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff1e0.md#insn-004ff27c)
- 新版 [`00501434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501410.md#insn-00501434) · [`00501440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501410.md#insn-00501440) · [`005014ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501410.md#insn-005014ac)

~~~diff
- 004ff204 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00501434 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 004ff204 bytes e93c00b0
+ 00501434 bytes e93c00f0
- 004ff210 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:3f8:8"]]
- 004ff210 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 00501440 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:118:8"]]
+ 00501440 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004ff210 bytes 29fd41f9
+ 00501440 bytes 298d40f9
- 004ff27c ["INT_ADD", "register:40f0:8", ["const:4ff27c:8", "const:4:8"]]
- 004ff27c ["CALL", null, ["callee:00c5e5a0:8"]]
+ 005014ac ["INT_ADD", "register:40f0:8", ["const:5014ac:8", "const:4:8"]]
+ 005014ac ["CALL", null, ["callee:00c5e5a0:8"]]
- 004ff27c bytes 816e1d94
+ 005014ac bytes 3d741d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8aac3448e42f79bbb0d0e91cbf73df4b"></a>

### [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) → [`0050204c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md) FUN_0050204c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`004ffba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md) · 呼出先 13件 [`0050892c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md) [`00515114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00501dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501dd8.md) · 呼出先 13件 [`0050ab5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050ab5c.md) [`00517344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517344.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0054a638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.15% / 新版 94.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 4件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005020d0",
      "incomplete_value": true,
      "site": "005020d0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004ffea0",
      "incomplete_value": true,
      "site": "004ffea0",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005020d0",
      "incomplete_value": true,
      "site": "005020d0",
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
      "definition_site": "004ffea0",
      "incomplete_value": true,
      "site": "004ffea0",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005020c4",
      "incomplete_value": true,
      "site": "005020d8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004ffe94",
      "incomplete_value": true,
      "site": "004ffea8",
      "value": [
        "LOAD",
        "8",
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
      "005020a8",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "005020c0",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "005020c4",
      "READ",
      [
        "storage",
        "00c94458",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ],
  "added": [
    [
      "005020a8",
      "READ",
      [
        "storage",
        "00c9fc60",
        null,
        "pointer"
      ]
    ],
    [
      "005020c0",
      "READ",
      [
        "storage",
        "00c98138",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "005020c4",
      "READ",
      [
        "storage",
        "00c98178",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005000a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md#insn-005000a8) · [`004ffe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md#insn-004ffe60) · [`004ffe6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md#insn-004ffe6c)
- 新版 [`005022d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md#insn-005022d8) · [`00502090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md#insn-00502090) · [`0050209c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md#insn-0050209c)

~~~diff
- 005000a8 ["INT_ADD", "register:40f0:8", ["const:5000a8:8", "const:4:8"]]
- 005000a8 ["CALL", null, ["callee:00c5ce10:8"]]
+ 005022d8 ["INT_ADD", "register:40f0:8", ["const:5022d8:8", "const:4:8"]]
+ 005022d8 ["CALL", null, ["callee:00c5ce10:8"]]
- 005000a8 bytes 12651d94
+ 005022d8 bytes ce6a1d94
- 004ffe60 ["INT_ADD", "register:40f0:8", ["const:4ffe60:8", "const:4:8"]]
- 004ffe60 ["CALL", null, ["callee:0054a638:8"]]
+ 00502090 ["INT_ADD", "register:40f0:8", ["const:502090:8", "const:4:8"]]
+ 00502090 ["CALL", null, ["callee:0054a638:8"]]
- 004ffe60 bytes 6a210194
+ 00502090 bytes 6a210194
- 004ffe6c ["COPY", "register:4040:8", ["const:c9b000:8"]]
+ 0050209c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004ffe6c bytes e83c0090
+ 0050209c bytes e83c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ab67334e6c8a77f1b2f955b021ee8db"></a>

### [`00500190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md) → [`005023c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/005023c0.md) _ZN5Botan15AlternativeName11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 28件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) [`00507300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md)
- 新版 呼出元 0件  · 呼出先 28件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`0050191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md) [`00509530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/00509530.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.29% / 新版 96.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 7件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00502430",
      "incomplete_value": true,
      "site": "00502434",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00500200",
      "incomplete_value": true,
      "site": "00500204",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00502440",
      "incomplete_value": true,
      "site": "00502440",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00500210",
      "incomplete_value": true,
      "site": "00500210",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00502440",
      "incomplete_value": true,
      "site": "00502440",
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
      "definition_site": "00500210",
      "incomplete_value": true,
      "site": "00500210",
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
      "00502414",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "0050242c",
      "READ",
      [
        "storage",
        "00c94418",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "00502430",
      "READ",
      [
        "storage",
        "00c94458",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ],
  "added": [
    [
      "00502414",
      "READ",
      [
        "storage",
        "00c9fc60",
        null,
        "pointer"
      ]
    ],
    [
      "0050242c",
      "READ",
      [
        "storage",
        "00c98138",
        "_ZTTNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE",
        "pointer __((offset(0x18)))"
      ]
    ],
    [
      "00502430",
      "READ",
      [
        "storage",
        "00c98178",
        null,
        "pointer __((offset(0x68)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005005e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md#insn-005005e4) · [`00500644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md#insn-00500644) · [`00500a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md#insn-00500a30)
- 新版 [`00502814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/005023c0.md#insn-00502814) · [`00502874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/005023c0.md#insn-00502874) · [`00502c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/005023c0.md#insn-00502c60)

~~~diff
- 005005e4 ["INT_ADD", "register:40f0:8", ["const:5005e4:8", "const:4:8"]]
- 005005e4 ["CALL", null, ["callee:00c5ce10:8"]]
+ 00502814 ["INT_ADD", "register:40f0:8", ["const:502814:8", "const:4:8"]]
+ 00502814 ["CALL", null, ["callee:00c5ce10:8"]]
- 005005e4 bytes c3631d94
+ 00502814 bytes 7f691d94
- 00500644 ["COPY", "register:0:8", ["register:4048:8"]]
- 00500644 ["INT_ADD", "register:40f0:8", ["const:500644:8", "const:4:8"]]
- 00500644 ["CALLIND", null, ["register:0:8"]]
+ 00502874 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00502874 ["INT_ADD", "register:40f0:8", ["const:502874:8", "const:4:8"]]
+ 00502874 ["CALLIND", null, ["register:0:8"]]
- 00500644 bytes 20013fd6
+ 00502874 bytes 20013fd6
- 00500a30 ["COPY", "register:0:8", ["register:4048:8"]]
- 00500a30 ["INT_ADD", "register:40f0:8", ["const:500a30:8", "const:4:8"]]
- 00500a30 ["CALLIND", null, ["register:0:8"]]
+ 00502c60 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00502c60 ["INT_ADD", "register:40f0:8", ["const:502c60:8", "const:4:8"]]
+ 00502c60 ["CALLIND", null, ["register:0:8"]]
- 00500a30 bytes 20013fd6
+ 00502c60 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc199fb65916aebe5c34c69e1c040d5f"></a>

### [`00500e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md) → [`0050309c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/0050309c.md) _ZN5BotanlsERNSt6__ndk113basic_ostreamIcNS0_11char_traitsIcEEEERKNS_7X509_DNE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5acd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5acd0.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5f0.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 97.51% / 新版 97.51%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005033dc",
      "incomplete_value": false,
      "site": "005033e4",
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
            "const:72c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005011ac",
      "incomplete_value": false,
      "site": "005011b4",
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
            "const:acd:8"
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
      "00503308",
      "PARAM",
      [
        "storage",
        "002b8fcb",
        null,
        null
      ]
    ],
    [
      "0050335c",
      "PARAM",
      [
        "storage",
        "002a6736",
        null,
        null
      ]
    ],
    [
      "0050338c",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00503308",
      "PARAM",
      [
        "storage",
        "002b9cde",
        null,
        null
      ]
    ],
    [
      "0050335c",
      "PARAM",
      [
        "storage",
        "002a7401",
        null,
        null
      ]
    ],
    [
      "0050338c",
      "PARAM",
      [
        "storage",
        "002b6c5d",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005011b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md#insn-005011b4) · [`00500eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md#insn-00500eac) · [`00500ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500e6c.md#insn-00500ec4)
- 新版 [`005033e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/0050309c.md#insn-005033e4) · [`005030dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/0050309c.md#insn-005030dc) · [`005030f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/0050309c.md#insn-005030f4)

~~~diff
- 005011b4 ["INT_ADD", "register:40f0:8", ["const:5011b4:8", "const:4:8"]]
- 005011b4 ["CALL", null, ["callee:0045ba70:8"]]
+ 005033e4 ["INT_ADD", "register:40f0:8", ["const:5033e4:8", "const:4:8"]]
+ 005033e4 ["CALL", null, ["callee:0045ba70:8"]]
- 005011b4 bytes a361fd97
+ 005033e4 bytes a361fd97
- 00500eac ["INT_ADD", "register:40f0:8", ["const:500eac:8", "const:4:8"]]
- 00500eac ["CALL", null, ["callee:00c5e600:8"]]
+ 005030dc ["INT_ADD", "register:40f0:8", ["const:5030dc:8", "const:4:8"]]
+ 005030dc ["CALL", null, ["callee:00c5e600:8"]]
- 00500eac bytes 8d671d94
+ 005030dc bytes 496d1d94
- 00500ec4 ["COPY", "register:40a0:8", ["const:2b8000:8"]]
+ 005030f4 ["COPY", "register:40a0:8", ["const:2b9000:8"]]
- 00500ec4 bytes d4edff90
+ 005030f4 bytes b4edffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d8f9e76ed507bfd70eb01c050b24396"></a>

### [`005012b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md) → [`005034e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034e0.md) _ZN5Botan9to_stringENS_23Certificate_Status_CodeE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5acf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5acf0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5e610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e610.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 83.46% / 新版 83.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 45件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00503534",
      "incomplete_value": false,
      "site": "00503538",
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
            "const:6d4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00501304",
      "incomplete_value": false,
      "site": "00501308",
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
            "const:a1d:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00503570",
      "incomplete_value": false,
      "site": "00503574",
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
            "const:b75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00501340",
      "incomplete_value": false,
      "site": "00501344",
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
            "const:e67:8"
          ]
        ]
      ]
    },
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "005035a4",
      "incomplete_value": false,
      "site": "005035a8",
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
            "const:3b1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00501374",
      "incomplete_value": false,
      "site": "00501378",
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
            "const:6e6:8"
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
      "00503534",
      "DATA",
      [
        "storage",
        "002afa1d",
        null,
        "string"
      ]
    ],
    [
      "00503570",
      "DATA",
      [
        "storage",
        "002bee67",
        null,
        "string"
      ]
    ],
    [
      "005035a4",
      "DATA",
      [
        "storage",
        "002a66e6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00503534",
      "DATA",
      [
        "storage",
        "002b06d4",
        null,
        "string"
      ]
    ],
    [
      "00503570",
      "DATA",
      [
        "storage",
        "002bfb75",
        null,
        "string"
      ]
    ],
    [
      "005035a4",
      "DATA",
      [
        "storage",
        "002a73b1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00501300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md#insn-00501300) · [`00501304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md#insn-00501304) · [`0050133c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005012b0.md#insn-0050133c)
- 新版 [`00503530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034e0.md#insn-00503530) · [`00503534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034e0.md#insn-00503534) · [`0050356c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034e0.md#insn-0050356c)

~~~diff
- 00501300 ["COPY", "register:4000:8", ["const:2af000:8"]]
+ 00503530 ["COPY", "register:4000:8", ["const:2b0000:8"]]
- 00501300 bytes 60edffd0
+ 00503530 bytes 60edffb0
- 00501304 ["COPY", "tmp:0:8", ["const:a1d:8"]]
- 00501304 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00501304 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00501304 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00503534 ["COPY", "tmp:0:8", ["const:6d4:8"]]
+ 00503534 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00503534 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00503534 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00501304 bytes 00742891
+ 00503534 bytes 00501b91
- 0050133c ["COPY", "register:4000:8", ["const:2be000:8"]]
+ 0050356c ["COPY", "register:4000:8", ["const:2bf000:8"]]
- 0050133c bytes e0edffb0
+ 0050356c bytes e0edff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45e15d242a3ed2d630e7b558be867512"></a>

### [`005016f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md) → [`00503928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503928.md) _ZN5Botan27Certificate_Store_In_Memory15add_certificateERKNS_16X509_CertificateE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ad00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad00.md) · 呼出先 10件 [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md) [`00548718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548718.md) [`00548728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c5e620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e620.md) · 呼出先 10件 [`0053d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d5a0.md) [`0054a948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a948.md) [`0054a958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a958.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.20% / 新版 97.20%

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
      "definition_site": "00503a04",
      "incomplete_value": true,
      "site": "00503a08",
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
      "definition_site": "005017d4",
      "incomplete_value": true,
      "site": "005017d8",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00503a20",
      "incomplete_value": true,
      "site": "00503a28",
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
      "definition_site": "005017f0",
      "incomplete_value": true,
      "site": "005017f8",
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
      "005039fc",
      "READ",
      [
        "storage",
        "00c9c408",
        null,
        "pointer"
      ]
    ],
    [
      "00503a08",
      "DATA",
      [
        "storage",
        "00c6ba70",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00503a1c",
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
      "005039fc",
      "READ",
      [
        "storage",
        "00ca0128",
        null,
        "pointer"
      ]
    ],
    [
      "00503a08",
      "DATA",
      [
        "storage",
        "00c6f390",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00503a1c",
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

- 旧版 [`0050177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md#insn-0050177c) · [`0050178c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md#insn-0050178c) · [`005017ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005016f8.md#insn-005017ac)
- 新版 [`005039ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503928.md#insn-005039ac) · [`005039bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503928.md#insn-005039bc) · [`005039dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503928.md#insn-005039dc)

~~~diff
- 0050177c ["INT_ADD", "register:40f0:8", ["const:50177c:8", "const:4:8"]]
- 0050177c ["CALL", null, ["callee:00c5cca0:8"]]
+ 005039ac ["INT_ADD", "register:40f0:8", ["const:5039ac:8", "const:4:8"]]
+ 005039ac ["CALL", null, ["callee:00c5cca0:8"]]
- 0050177c bytes 015f1d94
+ 005039ac bytes bd641d94
- 0050178c ["INT_ADD", "register:40f0:8", ["const:50178c:8", "const:4:8"]]
- 0050178c ["CALL", null, ["callee:00c5d2f0:8"]]
+ 005039bc ["INT_ADD", "register:40f0:8", ["const:5039bc:8", "const:4:8"]]
+ 005039bc ["CALL", null, ["callee:00c5d2f0:8"]]
- 0050178c bytes 91601d94
+ 005039bc bytes 4d661d94
- 005017ac ["INT_ADD", "register:40f0:8", ["const:5017ac:8", "const:4:8"]]
- 005017ac ["CALL", null, ["callee:00c5cca0:8"]]
+ 005039dc ["INT_ADD", "register:40f0:8", ["const:5039dc:8", "const:4:8"]]
+ 005039dc ["CALL", null, ["callee:00c5cca0:8"]]
- 005017ac bytes f55e1d94
+ 005039dc bytes b1641d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c670eee8cbb591b4b92e9e9d145bcaa"></a>

### [`005021c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md) → [`005043f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/005043f0.md) _ZNK5Botan27Certificate_Store_In_Memory24find_cert_by_pubkey_sha1ERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.69% / 新版 98.69%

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
      "definition_site": "00504608",
      "incomplete_value": false,
      "site": "00504610",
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
            "const:81d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005023d8",
      "incomplete_value": false,
      "site": "005023e0",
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
            "const:b19:8"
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
      "definition_site": "00504640",
      "incomplete_value": true,
      "site": "0050464c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00502410",
      "incomplete_value": true,
      "site": "0050241c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050463c",
      "incomplete_value": false,
      "site": "0050464c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0050240c",
      "incomplete_value": false,
      "site": "0050241c",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "00504608",
      "PARAM",
      [
        "storage",
        "002b2b19",
        null,
        "string"
      ]
    ],
    [
      "0050463c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00504640",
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
      "00504608",
      "PARAM",
      [
        "storage",
        "002b381d",
        null,
        "string"
      ]
    ],
    [
      "0050463c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00504640",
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

- 旧版 [`005023e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md#insn-005023e0) · [`0050241c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md#insn-0050241c) · [`00502234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005021c0.md#insn-00502234)
- 新版 [`00504610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/005043f0.md#insn-00504610) · [`0050464c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/005043f0.md#insn-0050464c) · [`00504464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/005043f0.md#insn-00504464)

~~~diff
- 005023e0 ["INT_ADD", "register:40f0:8", ["const:5023e0:8", "const:4:8"]]
- 005023e0 ["CALL", null, ["callee:00440378:8"]]
+ 00504610 ["INT_ADD", "register:40f0:8", ["const:504610:8", "const:4:8"]]
+ 00504610 ["CALL", null, ["callee:00440378:8"]]
- 005023e0 bytes 5aeffc97
+ 00504610 bytes 5aeffc97
- 0050241c ["INT_ADD", "register:40f0:8", ["const:50241c:8", "const:4:8"]]
- 0050241c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050464c ["INT_ADD", "register:40f0:8", ["const:50464c:8", "const:4:8"]]
+ 0050464c ["CALL", null, ["callee:00c5cb60:8"]]
- 0050241c bytes 895b1d94
+ 0050464c bytes 45611d94
- 00502234 ["INT_ADD", "register:40f0:8", ["const:502234:8", "const:4:8"]]
- 00502234 ["CALL", null, ["callee:00c5da40:8"]]
+ 00504464 ["INT_ADD", "register:40f0:8", ["const:504464:8", "const:4:8"]]
+ 00504464 ["CALL", null, ["callee:00c5da40:8"]]
- 00502234 bytes bb5f1d94
+ 00504464 bytes 77651d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-012656e83b50c065e91ccab6b0f11250"></a>

### [`005024d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md) → [`00504708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504708.md) _ZNK5Botan27Certificate_Store_In_Memory34find_cert_by_raw_subject_dn_sha256ERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.71% / 新版 98.71%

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
      "definition_site": "00504928",
      "incomplete_value": false,
      "site": "00504930",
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
            "const:26f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005026f8",
      "incomplete_value": false,
      "site": "00502700",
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
            "const:5c5:8"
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
      "definition_site": "00504960",
      "incomplete_value": true,
      "site": "0050496c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00502730",
      "incomplete_value": true,
      "site": "0050273c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050495c",
      "incomplete_value": false,
      "site": "0050496c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0050272c",
      "incomplete_value": false,
      "site": "0050273c",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "00504928",
      "PARAM",
      [
        "storage",
        "002a55c5",
        null,
        "string"
      ]
    ],
    [
      "0050495c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00504960",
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
      "00504928",
      "PARAM",
      [
        "storage",
        "002a626f",
        null,
        "string"
      ]
    ],
    [
      "0050495c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00504960",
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

- 旧版 [`00502700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md#insn-00502700) · [`0050273c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md#insn-0050273c) · [`00502554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005024d8.md#insn-00502554)
- 新版 [`00504930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504708.md#insn-00504930) · [`0050496c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504708.md#insn-0050496c) · [`00504784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504708.md#insn-00504784)

~~~diff
- 00502700 ["INT_ADD", "register:40f0:8", ["const:502700:8", "const:4:8"]]
- 00502700 ["CALL", null, ["callee:00440378:8"]]
+ 00504930 ["INT_ADD", "register:40f0:8", ["const:504930:8", "const:4:8"]]
+ 00504930 ["CALL", null, ["callee:00440378:8"]]
- 00502700 bytes 92eefc97
+ 00504930 bytes 92eefc97
- 0050273c ["INT_ADD", "register:40f0:8", ["const:50273c:8", "const:4:8"]]
- 0050273c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050496c ["INT_ADD", "register:40f0:8", ["const:50496c:8", "const:4:8"]]
+ 0050496c ["CALL", null, ["callee:00c5cb60:8"]]
- 0050273c bytes c15a1d94
+ 0050496c bytes 7d601d94
- 00502554 ["INT_ADD", "register:40f0:8", ["const:502554:8", "const:4:8"]]
- 00502554 ["CALL", null, ["callee:00c5da40:8"]]
+ 00504784 ["INT_ADD", "register:40f0:8", ["const:504784:8", "const:4:8"]]
+ 00504784 ["CALL", null, ["callee:00c5da40:8"]]
- 00502554 bytes f35e1d94
+ 00504784 bytes af641d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fb7ad27414b0d7ce10403498e28ad2d"></a>

### [`005027f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md) → [`00504a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504a28.md) _ZN5Botan27Certificate_Store_In_Memory7add_crlERKNS_8X509_CRLE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md) [`00548e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548e38.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0053d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d5a0.md) [`0054b068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b068.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.05% / 新版 96.05%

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
      "definition_site": "00504a70",
      "incomplete_value": true,
      "site": "00504a74",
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
      "definition_site": "00502840",
      "incomplete_value": true,
      "site": "00502844",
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
      "definition_site": "00504a8c",
      "incomplete_value": true,
      "site": "00504a94",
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
      "definition_site": "0050285c",
      "incomplete_value": true,
      "site": "00502864",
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
      "00504a68",
      "READ",
      [
        "storage",
        "00c9c418",
        null,
        "pointer"
      ]
    ],
    [
      "00504a74",
      "DATA",
      [
        "storage",
        "00c6bac0",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00504a88",
      "READ",
      [
        "storage",
        "00c9c420",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00504a68",
      "READ",
      [
        "storage",
        "00ca0138",
        null,
        "pointer"
      ]
    ],
    [
      "00504a74",
      "DATA",
      [
        "storage",
        "00c6f3e0",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00504a88",
      "READ",
      [
        "storage",
        "00ca0140",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00502828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md#insn-00502828) · [`0050282c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md#insn-0050282c) · [`00502838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/005027f8.md#insn-00502838)
- 新版 [`00504a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504a28.md#insn-00504a58) · [`00504a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504a28.md#insn-00504a5c) · [`00504a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504a28.md#insn-00504a68)

~~~diff
- 00502828 ["INT_ADD", "register:40f0:8", ["const:502828:8", "const:4:8"]]
- 00502828 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00504a58 ["INT_ADD", "register:40f0:8", ["const:504a58:8", "const:4:8"]]
+ 00504a58 ["CALL", null, ["callee:00c5cae0:8"]]
- 00502828 bytes 665a1d94
+ 00504a58 bytes 22601d94
- 0050282c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00504a5c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0050282c bytes c83c00d0
+ 00504a5c bytes e83c0090
- 00502838 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:418:8"]]
- 00502838 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00504a68 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:138:8"]]
+ 00504a68 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502838 bytes 080d42f9
+ 00504a68 bytes 089d40f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb327925614d6fd11abbbe7559209370"></a>

### [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) → [`00504d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md) FUN_00504d98

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`00501ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md) [`0050296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md) [`005296a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00529/005296a4.md) [`0052a128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a128.md) [`00548a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md) · 呼出先 4件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0053ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 5件 [`00503ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503ce0.md) [`00504b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504b9c.md) [`0052b8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052b/0052b8d4.md) [`0052c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c358.md) [`0054ac94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ac94.md) · 呼出先 4件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0053d044`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d044.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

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
      "definition_site": "00504dd8",
      "incomplete_value": true,
      "site": "00504de0",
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
      "definition_site": "00502ba8",
      "incomplete_value": true,
      "site": "00502bb0",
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
      "00504dc8",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ],
    [
      "00504de0",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "00504dc8",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ],
    [
      "00504de0",
      "DATA",
      [
        "storage",
        "00c6c648",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00502b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md#insn-00502b8c) · [`00502b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md#insn-00502b98) · [`00502bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md#insn-00502bd8)
- 新版 [`00504dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md#insn-00504dbc) · [`00504dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md#insn-00504dc8) · [`00504e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md#insn-00504e08)

~~~diff
- 00502b8c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00504dbc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00502b8c bytes c83c00d0
+ 00504dbc bytes e83c0090
- 00502b98 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:400:8"]]
- 00502b98 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00504dc8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:120:8"]]
+ 00504dc8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502b98 bytes 080142f9
+ 00504dc8 bytes 089140f9
- 00502bd8 ["INT_ADD", "register:40f0:8", ["const:502bd8:8", "const:4:8"]]
- 00502bd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00504e08 ["INT_ADD", "register:40f0:8", ["const:504e08:8", "const:4:8"]]
+ 00504e08 ["CALL", null, ["callee:00c5cae0:8"]]
- 00502bd8 bytes 7a591d94
+ 00504e08 bytes 365f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6310414eaf093ffb63949889eaafb808"></a>

### [`00502eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502eac.md) → [`005050dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005050dc.md) _ZN5Botan27Certificate_Store_In_MemoryC1ERKNS_16X509_CertificateE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e620.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 78.95% / 新版 78.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00505100",
      "incomplete_value": true,
      "site": "00505104",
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
      "definition_site": "00502ed0",
      "incomplete_value": true,
      "site": "00502ed4",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005050f8",
      "READ",
      [
        "storage",
        "00c9c428",
        null,
        "pointer"
      ]
    ],
    [
      "00505104",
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
      "005050f8",
      "READ",
      [
        "storage",
        "00ca0148",
        null,
        "pointer"
      ]
    ],
    [
      "00505104",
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

- 旧版 [`00502ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502eac.md#insn-00502ec0) · [`00502ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502eac.md#insn-00502ec8) · [`00502ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502eac.md#insn-00502ecc)
- 新版 [`005050f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005050dc.md#insn-005050f0) · [`005050f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005050dc.md#insn-005050f8)

~~~diff
- 00502ec0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005050f0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00502ec0 bytes c83c00d0
+ 005050f0 bytes c83c00f0
- 00502ec8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:428:8"]]
- 00502ec8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005050f8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:148:8"]]
+ 005050f8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502ec8 bytes 081542f9
+ 005050f8 bytes 08a540f9
- 00502ecc ["COPY", "register:40a0:8", ["register:4000:8"]]
- 00502ecc bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a58fa2963ecb5aef0ac5f69ea2e27555"></a>

### [`00502fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md) → [`005051dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005051dc.md) _ZN5Botan27Certificate_Store_In_MemoryC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00548728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548728.md) [`005490e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005490e8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0054a958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a958.md) [`0054b318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b318.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.58% / 新版 97.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00505214",
      "incomplete_value": true,
      "site": "0050521c",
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
      "definition_site": "00502fe4",
      "incomplete_value": true,
      "site": "00502fec",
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
      "00505208",
      "READ",
      [
        "storage",
        "00c9c428",
        null,
        "pointer"
      ]
    ],
    [
      "0050521c",
      "DATA",
      [
        "storage",
        "00c68ac8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00505264",
      "READ",
      [
        "storage",
        "00c9c430",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00505208",
      "READ",
      [
        "storage",
        "00ca0148",
        null,
        "pointer"
      ]
    ],
    [
      "0050521c",
      "DATA",
      [
        "storage",
        "00c6c3e8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00505264",
      "READ",
      [
        "storage",
        "00ca0150",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00502fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md#insn-00502fcc) · [`00502fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md#insn-00502fd8) · [`00503020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502fac.md#insn-00503020)
- 新版 [`005051fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005051dc.md#insn-005051fc) · [`00505208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005051dc.md#insn-00505208) · [`00505250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005051dc.md#insn-00505250)

~~~diff
- 00502fcc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005051fc ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00502fcc bytes c83c00d0
+ 005051fc bytes c83c00f0
- 00502fd8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:428:8"]]
- 00502fd8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00505208 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:148:8"]]
+ 00505208 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00502fd8 bytes 081542f9
+ 00505208 bytes 08a540f9
- 00503020 ["INT_ADD", "register:40f0:8", ["const:503020:8", "const:4:8"]]
- 00503020 ["CALL", null, ["callee:00c5e480:8"]]
+ 00505250 ["INT_ADD", "register:40f0:8", ["const:505250:8", "const:4:8"]]
+ 00505250 ["CALL", null, ["callee:00c5e480:8"]]
- 00503020 bytes d05e1d94
+ 00505250 bytes 8c641d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9043ed404dd3aa3b9477422fea5f4df3"></a>

### [`00503280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md) → [`005054b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005054b0.md) _ZN5Botan9CRL_EntryC2ERKNS_16X509_CertificateENS_8CRL_CodeE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`005491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0054b408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.30% / 新版 91.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005054e8",
      "incomplete_value": true,
      "site": "005054f0",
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
      "definition_site": "005032b8",
      "incomplete_value": true,
      "site": "005032c0",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050551c",
      "incomplete_value": true,
      "site": "0050551c",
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
      "definition_site": "005032ec",
      "incomplete_value": true,
      "site": "005032ec",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00505540",
      "incomplete_value": true,
      "site": "00505540",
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
      "definition_site": "00503310",
      "incomplete_value": true,
      "site": "00503310",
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
      "005054d8",
      "READ",
      [
        "storage",
        "00c9c438",
        null,
        "pointer"
      ]
    ],
    [
      "005054f0",
      "DATA",
      [
        "storage",
        "00c68b18",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050550c",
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
      "005054d8",
      "READ",
      [
        "storage",
        "00ca0158",
        null,
        "pointer"
      ]
    ],
    [
      "005054f0",
      "DATA",
      [
        "storage",
        "00c6c438",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050550c",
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

- 旧版 [`0050329c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md#insn-0050329c) · [`005032a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md#insn-005032a8) · [`005032d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503280.md#insn-005032d0)
- 新版 [`005054cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005054b0.md#insn-005054cc) · [`005054d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005054b0.md#insn-005054d8) · [`00505500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/005054b0.md#insn-00505500)

~~~diff
- 0050329c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 005054cc ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 0050329c bytes c93c00b0
+ 005054cc bytes c93c00f0
- 005032a8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:438:8"]]
- 005032a8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 005054d8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:158:8"]]
+ 005054d8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 005032a8 bytes 291d42f9
+ 005054d8 bytes 29ad40f9
- 005032d0 ["INT_ADD", "register:40f0:8", ["const:5032d0:8", "const:4:8"]]
- 005032d0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00505500 ["INT_ADD", "register:40f0:8", ["const:505500:8", "const:4:8"]]
+ 00505500 ["CALL", null, ["callee:00c5cae0:8"]]
- 005032d0 bytes bc571d94
+ 00505500 bytes 785d1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-013ded2615e409fdb7f7cb5fd53cef84"></a>

### [`00503434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md) → [`00505664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505664.md) _ZN5Botan10Extensions3addEPNS_21Certificate_ExtensionEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5adb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adb0.md) · 呼出先 17件 [`00516f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0053da98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da98.md) [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md)
- 新版 呼出元 1件 [`00c5e6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6d0.md) · 呼出先 17件 [`00519164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519164.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`0053fcc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fcc8.md) [`0054dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.75% / 新版 97.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00505838",
      "incomplete_value": true,
      "site": "00505838",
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
      "definition_site": "00503608",
      "incomplete_value": true,
      "site": "00503608",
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
      "definition_site": "0050587c",
      "incomplete_value": true,
      "site": "00505880",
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
      "definition_site": "0050364c",
      "incomplete_value": true,
      "site": "00503650",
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
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050578c",
      "incomplete_value": false,
      "site": "00505794",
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
            "const:943:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050355c",
      "incomplete_value": false,
      "site": "00503564",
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
            "const:c8c:8"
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
      "0050578c",
      "PARAM",
      [
        "storage",
        "002b0c8c",
        null,
        "string"
      ]
    ],
    [
      "005057d8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005057dc",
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
      "0050578c",
      "PARAM",
      [
        "storage",
        "002b1943",
        null,
        "string"
      ]
    ],
    [
      "005057d8",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005057dc",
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

- 旧版 [`00503564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md#insn-00503564) · [`005035b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md#insn-005035b8) · [`00503474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503434.md#insn-00503474)
- 新版 [`00505794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505664.md#insn-00505794) · [`005057e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505664.md#insn-005057e8) · [`005056a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505664.md#insn-005056a4)

~~~diff
- 00503564 ["INT_ADD", "register:40f0:8", ["const:503564:8", "const:4:8"]]
- 00503564 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00505794 ["INT_ADD", "register:40f0:8", ["const:505794:8", "const:4:8"]]
+ 00505794 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00503564 bytes 4f571d94
+ 00505794 bytes 0b5d1d94
- 005035b8 ["INT_ADD", "register:40f0:8", ["const:5035b8:8", "const:4:8"]]
- 005035b8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005057e8 ["INT_ADD", "register:40f0:8", ["const:5057e8:8", "const:4:8"]]
+ 005057e8 ["CALL", null, ["callee:00c5cb60:8"]]
- 005035b8 bytes 22571d94
+ 005057e8 bytes de5c1d94
- 00503474 ["COPY", "register:0:8", ["register:4048:8"]]
- 00503474 ["INT_ADD", "register:40f0:8", ["const:503474:8", "const:4:8"]]
- 00503474 ["CALLIND", null, ["register:0:8"]]
+ 005056a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005056a4 ["INT_ADD", "register:40f0:8", ["const:5056a4:8", "const:4:8"]]
+ 005056a4 ["CALLIND", null, ["register:0:8"]]
- 00503474 bytes 20013fd6
+ 005056a4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e220d37889898697fc72a7449c44bea8"></a>

### [`00503adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md) → [`00505d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505d0c.md) _ZN5Botan9CRL_Entry11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ade0.md) · 呼出先 16件 [`004aede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aede4.md) [`00503e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md) [`005179c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/005179c0.md) [`00549144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549144.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)
- 新版 呼出元 1件 [`00c5e700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e700.md) · 呼出先 16件 [`004b1014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1014.md) [`00506080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506080.md) [`00519bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519bf0.md) [`0054b374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b374.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.94% / 新版 94.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00505d60",
      "incomplete_value": true,
      "site": "00505d60",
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
      "definition_site": "00503b30",
      "incomplete_value": true,
      "site": "00503b30",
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
      "definition_site": "00505d84",
      "incomplete_value": true,
      "site": "00505d84",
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
      "definition_site": "00503b54",
      "incomplete_value": true,
      "site": "00503b54",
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
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00505e6c",
      "incomplete_value": true,
      "site": "00505e6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:223:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00503c3c",
      "incomplete_value": true,
      "site": "00503c3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:558:8"
              ]
            ]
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
      "00505d50",
      "READ",
      [
        "storage",
        "00c9c0e0",
        null,
        "pointer"
      ]
    ],
    [
      "00505d60",
      "DATA",
      [
        "storage",
        "00c676a8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00505d70",
      "READ",
      [
        "storage",
        "00c9c440",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00505d50",
      "READ",
      [
        "storage",
        "00c9fe00",
        null,
        "pointer"
      ]
    ],
    [
      "00505d60",
      "DATA",
      [
        "storage",
        "00c6afc8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00505d70",
      "READ",
      [
        "storage",
        "00ca0160",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00503d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md#insn-00503d30) · [`00503d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md#insn-00503d70) · [`00503b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md#insn-00503b18)
- 新版 [`00505f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505d0c.md#insn-00505f60) · [`00505fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505d0c.md#insn-00505fa0) · [`00505d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505d0c.md#insn-00505d48)

~~~diff
- 00503d30 ["COPY", "register:0:8", ["register:4048:8"]]
- 00503d30 ["INT_ADD", "register:40f0:8", ["const:503d30:8", "const:4:8"]]
- 00503d30 ["CALLIND", null, ["register:0:8"]]
+ 00505f60 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00505f60 ["INT_ADD", "register:40f0:8", ["const:505f60:8", "const:4:8"]]
+ 00505f60 ["CALLIND", null, ["register:0:8"]]
- 00503d30 bytes 20013fd6
+ 00505f60 bytes 20013fd6
- 00503d70 ["COPY", "register:0:8", ["register:4048:8"]]
- 00503d70 ["INT_ADD", "register:40f0:8", ["const:503d70:8", "const:4:8"]]
- 00503d70 ["CALLIND", null, ["register:0:8"]]
+ 00505fa0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00505fa0 ["INT_ADD", "register:40f0:8", ["const:505fa0:8", "const:4:8"]]
+ 00505fa0 ["CALLIND", null, ["register:0:8"]]
- 00503d70 bytes 20013fd6
+ 00505fa0 bytes 20013fd6
- 00503b18 ["INT_ADD", "register:40f0:8", ["const:503b18:8", "const:4:8"]]
- 00503b18 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00505d48 ["INT_ADD", "register:40f0:8", ["const:505d48:8", "const:4:8"]]
+ 00505d48 ["CALL", null, ["callee:00c5cae0:8"]]
- 00503b18 bytes aa551d94
+ 00505d48 bytes 665b1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4bb4102861305d3aec95a5db6816735d"></a>

### [`00503e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md) → [`00506080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506080.md) FUN_00506080

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00503adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503adc.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00505d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00505/00505d0c.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 96.00% / 新版 96.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "005060bc",
      "incomplete_value": true,
      "site": "005060bc",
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
      "definition_site": "00503e8c",
      "incomplete_value": true,
      "site": "00503e8c",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005060f8",
      "incomplete_value": false,
      "site": "00506100",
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
            "const:fce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00503ec8",
      "incomplete_value": false,
      "site": "00503ed0",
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
            "const:303:8"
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
      "definition_site": "00506134",
      "incomplete_value": true,
      "site": "00506140",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00503f04",
      "incomplete_value": true,
      "site": "00503f10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "005060ac",
      "READ",
      [
        "storage",
        "00c9c448",
        null,
        "pointer"
      ]
    ],
    [
      "005060f8",
      "PARAM",
      [
        "storage",
        "002a4303",
        null,
        "string"
      ]
    ],
    [
      "00506130",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005060ac",
      "READ",
      [
        "storage",
        "00ca0168",
        null,
        "pointer"
      ]
    ],
    [
      "005060f8",
      "PARAM",
      [
        "storage",
        "002a4fce",
        null,
        "string"
      ]
    ],
    [
      "00506130",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00503ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md#insn-00503ed0) · [`00503f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md#insn-00503f10) · [`00503e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503e50.md#insn-00503e70)
- 新版 [`00506100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506080.md#insn-00506100) · [`00506140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506080.md#insn-00506140) · [`005060a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506080.md#insn-005060a0)

~~~diff
- 00503ed0 ["INT_ADD", "register:40f0:8", ["const:503ed0:8", "const:4:8"]]
- 00503ed0 ["CALL", null, ["callee:00440378:8"]]
+ 00506100 ["INT_ADD", "register:40f0:8", ["const:506100:8", "const:4:8"]]
+ 00506100 ["CALL", null, ["callee:00440378:8"]]
- 00503ed0 bytes 9ee8fc97
+ 00506100 bytes 9ee8fc97
- 00503f10 ["INT_ADD", "register:40f0:8", ["const:503f10:8", "const:4:8"]]
- 00503f10 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00506140 ["INT_ADD", "register:40f0:8", ["const:506140:8", "const:4:8"]]
+ 00506140 ["CALL", null, ["callee:00c5cb60:8"]]
- 00503f10 bytes cc541d94
+ 00506140 bytes 885a1d94
- 00503e70 ["INT_ADD", "register:40f0:8", ["const:503e70:8", "const:4:8"]]
- 00503e70 ["CALL", null, ["callee:00c5e710:8"]]
+ 005060a0 ["INT_ADD", "register:40f0:8", ["const:5060a0:8", "const:4:8"]]
+ 005060a0 ["CALL", null, ["callee:00c5e710:8"]]
- 00503e70 bytes e05b1d94
+ 005060a0 bytes 9c611d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1607fbe4a909ea447777400c4939bc43"></a>

### [`00503f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503f64.md) → [`00506194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506194.md) FUN_00506194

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
      "definition_site": "005061cc",
      "incomplete_value": true,
      "site": "005061cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:223:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00503f9c",
      "incomplete_value": true,
      "site": "00503f9c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:558:8"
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
      "005061bc",
      "READ",
      [
        "storage",
        "002a6558",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005061bc",
      "READ",
      [
        "storage",
        "002a7223",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00503f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503f64.md#insn-00503f7c) · [`00503f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503f64.md#insn-00503f80) · [`00503fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503f64.md#insn-00503fa8)
- 新版 [`005061ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506194.md#insn-005061ac) · [`005061b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506194.md#insn-005061b0) · [`005061d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506194.md#insn-005061d8)

~~~diff
- 00503f7c ["COPY", "register:4048:8", ["const:2a6000:8"]]
+ 005061ac ["COPY", "register:4048:8", ["const:2a7000:8"]]
- 00503f7c bytes 09edfff0
+ 005061ac bytes 09edffb0
- 00503f80 ["COPY", "tmp:0:8", ["const:558:8"]]
- 00503f80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00503f80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00503f80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005061b0 ["COPY", "tmp:0:8", ["const:223:8"]]
+ 005061b0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005061b0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005061b0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00503f80 bytes 29611591
+ 005061b0 bytes 298d0891
- 00503fa8 ["INT_ADD", "register:40f0:8", ["const:503fa8:8", "const:4:8"]]
- 00503fa8 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 005061d8 ["INT_ADD", "register:40f0:8", ["const:5061d8:8", "const:4:8"]]
+ 005061d8 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00503fa8 bytes 86561d94
+ 005061d8 bytes 425c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5cc6c82fe52f6e7e09ed0c0665da6426"></a>

### [`0050400c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md) → [`0050623c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/0050623c.md) _ZNK5Botan9CRL_Entry4dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5add0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5add0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5e6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6f0.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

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
      "definition_site": "0050629c",
      "incomplete_value": false,
      "site": "005062a4",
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
            "const:e40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050406c",
      "incomplete_value": false,
      "site": "00504074",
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
            "const:1c0:8"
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
      "definition_site": "005062d8",
      "incomplete_value": true,
      "site": "005062e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005040a8",
      "incomplete_value": true,
      "site": "005040b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005062d4",
      "incomplete_value": false,
      "site": "005062e4",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "005040a4",
      "incomplete_value": false,
      "site": "005040b4",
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
      "0050629c",
      "PARAM",
      [
        "storage",
        "002a11c0",
        null,
        "string"
      ]
    ],
    [
      "005062d4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005062d8",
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
      "0050629c",
      "PARAM",
      [
        "storage",
        "002a1e40",
        null,
        "string"
      ]
    ],
    [
      "005062d4",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005062d8",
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

- 旧版 [`00504074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md#insn-00504074) · [`005040b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md#insn-005040b4) · [`00504060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/0050400c.md#insn-00504060)
- 新版 [`005062a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/0050623c.md#insn-005062a4) · [`005062e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/0050623c.md#insn-005062e4) · [`00506290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/0050623c.md#insn-00506290)

~~~diff
- 00504074 ["INT_ADD", "register:40f0:8", ["const:504074:8", "const:4:8"]]
- 00504074 ["CALL", null, ["callee:00440378:8"]]
+ 005062a4 ["INT_ADD", "register:40f0:8", ["const:5062a4:8", "const:4:8"]]
+ 005062a4 ["CALL", null, ["callee:00440378:8"]]
- 00504074 bytes 35e8fc97
+ 005062a4 bytes 35e8fc97
- 005040b4 ["INT_ADD", "register:40f0:8", ["const:5040b4:8", "const:4:8"]]
- 005040b4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005062e4 ["INT_ADD", "register:40f0:8", ["const:5062e4:8", "const:4:8"]]
+ 005062e4 ["CALL", null, ["callee:00c5cb60:8"]]
- 005040b4 bytes 63541d94
+ 005062e4 bytes 1f5a1d94
- 00504060 ["INT_ADD", "register:40f0:8", ["const:504060:8", "const:4:8"]]
- 00504060 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00506290 ["INT_ADD", "register:40f0:8", ["const:506290:8", "const:4:8"]]
+ 00506290 ["CALL", null, ["callee:00c5cb40:8"]]
- 00504060 bytes 70541d94
+ 00506290 bytes 2c5a1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-835431a5f19335793cdf6b97f1c1c539"></a>

### [`00504628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md) → [`00506858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506858.md) _ZNK5Botan10Data_Store4get1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.26% / 新版 96.26%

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
      "definition_site": "00506958",
      "incomplete_value": false,
      "site": "00506964",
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
            "const:efb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00504728",
      "incomplete_value": false,
      "site": "00504734",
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
            "const:230:8"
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
      "definition_site": "00506994",
      "incomplete_value": true,
      "site": "005069a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00504764",
      "incomplete_value": true,
      "site": "00504770",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00506990",
      "incomplete_value": false,
      "site": "005069a0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00504760",
      "incomplete_value": false,
      "site": "00504770",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00506958",
      "PARAM",
      [
        "storage",
        "002a4230",
        null,
        "string"
      ]
    ],
    [
      "00506990",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00506994",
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
      "00506958",
      "PARAM",
      [
        "storage",
        "002a4efb",
        null,
        "string"
      ]
    ],
    [
      "00506990",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00506994",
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

- 旧版 [`00504734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md#insn-00504734) · [`00504770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md#insn-00504770) · [`00504794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504628.md#insn-00504794)
- 新版 [`00506964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506858.md#insn-00506964) · [`005069a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506858.md#insn-005069a0) · [`005069c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506858.md#insn-005069c4)

~~~diff
- 00504734 ["INT_ADD", "register:40f0:8", ["const:504734:8", "const:4:8"]]
- 00504734 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00506964 ["INT_ADD", "register:40f0:8", ["const:506964:8", "const:4:8"]]
+ 00506964 ["CALL", null, ["callee:00c5cd00:8"]]
- 00504734 bytes 2b531d94
+ 00506964 bytes e7581d94
- 00504770 ["INT_ADD", "register:40f0:8", ["const:504770:8", "const:4:8"]]
- 00504770 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005069a0 ["INT_ADD", "register:40f0:8", ["const:5069a0:8", "const:4:8"]]
+ 005069a0 ["CALL", null, ["callee:00c5cb60:8"]]
- 00504770 bytes b4521d94
+ 005069a0 bytes 70581d94
- 00504794 ["INT_ADD", "register:40f0:8", ["const:504794:8", "const:4:8"]]
- 00504794 ["CALL", null, ["callee:00c5cd00:8"]]
+ 005069c4 ["INT_ADD", "register:40f0:8", ["const:5069c4:8", "const:4:8"]]
+ 005069c4 ["CALL", null, ["callee:00c5cd00:8"]]
- 00504794 bytes 13531d94
+ 005069c4 bytes cf581d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2671d79d37e1491d606b4150123684f"></a>

### [`00504838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504838.md) → [`00506a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506a68.md) _ZNK5Botan10Data_Store4get1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.73% / 新版 97.73%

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
      "definition_site": "00506b78",
      "incomplete_value": false,
      "site": "00506b84",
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
            "const:55e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00504948",
      "incomplete_value": false,
      "site": "00504954",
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
            "const:920:8"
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
      "definition_site": "00506bb4",
      "incomplete_value": true,
      "site": "00506bc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00504984",
      "incomplete_value": true,
      "site": "00504990",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00506bb0",
      "incomplete_value": false,
      "site": "00506bc0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00504980",
      "incomplete_value": false,
      "site": "00504990",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00506b78",
      "PARAM",
      [
        "storage",
        "002a7920",
        null,
        "string"
      ]
    ],
    [
      "00506bb0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00506bb4",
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
      "00506b78",
      "PARAM",
      [
        "storage",
        "002a855e",
        null,
        "string"
      ]
    ],
    [
      "00506bb0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00506bb4",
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

- 旧版 [`00504954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504838.md#insn-00504954) · [`00504990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504838.md#insn-00504990) · [`00504868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504838.md#insn-00504868)
- 新版 [`00506b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506a68.md#insn-00506b84) · [`00506bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506a68.md#insn-00506bc0) · [`00506a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506a68.md#insn-00506a98)

~~~diff
- 00504954 ["INT_ADD", "register:40f0:8", ["const:504954:8", "const:4:8"]]
- 00504954 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00506b84 ["INT_ADD", "register:40f0:8", ["const:506b84:8", "const:4:8"]]
+ 00506b84 ["CALL", null, ["callee:00c5cd00:8"]]
- 00504954 bytes a3521d94
+ 00506b84 bytes 5f581d94
- 00504990 ["INT_ADD", "register:40f0:8", ["const:504990:8", "const:4:8"]]
- 00504990 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00506bc0 ["INT_ADD", "register:40f0:8", ["const:506bc0:8", "const:4:8"]]
+ 00506bc0 ["CALL", null, ["callee:00c5cb60:8"]]
- 00504990 bytes 2c521d94
+ 00506bc0 bytes e8571d94
- 00504868 ["INT_ADD", "register:40f0:8", ["const:504868:8", "const:4:8"]]
- 00504868 ["CALL", null, ["callee:00c5e730:8"]]
+ 00506a98 ["INT_ADD", "register:40f0:8", ["const:506a98:8", "const:4:8"]]
+ 00506a98 ["CALL", null, ["callee:00c5e730:8"]]
- 00504868 bytes 6a591d94
+ 00506a98 bytes 265f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25857522ab60f760cdc194d8a53ea452"></a>

### [`005049f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005049f0.md) → [`00506c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506c20.md) _ZNK5Botan10Data_Store11get1_memvecERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 9件 [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.70% / 新版 97.70%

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
      "definition_site": "00506d2c",
      "incomplete_value": false,
      "site": "00506d38",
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
            "const:bac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00504afc",
      "incomplete_value": false,
      "site": "00504b08",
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
            "const:ebf:8"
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
      "definition_site": "00506d68",
      "incomplete_value": true,
      "site": "00506d74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00504b38",
      "incomplete_value": true,
      "site": "00504b44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00506d64",
      "incomplete_value": false,
      "site": "00506d74",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00504b34",
      "incomplete_value": false,
      "site": "00504b44",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00506d2c",
      "PARAM",
      [
        "storage",
        "002bfebf",
        null,
        "string"
      ]
    ],
    [
      "00506d64",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00506d68",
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
      "00506d2c",
      "PARAM",
      [
        "storage",
        "002c0bac",
        null,
        "string"
      ]
    ],
    [
      "00506d64",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00506d68",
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

- 旧版 [`00504b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005049f0.md#insn-00504b08) · [`00504b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005049f0.md#insn-00504b44) · [`00504a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/005049f0.md#insn-00504a1c)
- 新版 [`00506d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506c20.md#insn-00506d38) · [`00506d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506c20.md#insn-00506d74) · [`00506c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506c20.md#insn-00506c4c)

~~~diff
- 00504b08 ["INT_ADD", "register:40f0:8", ["const:504b08:8", "const:4:8"]]
- 00504b08 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00506d38 ["INT_ADD", "register:40f0:8", ["const:506d38:8", "const:4:8"]]
+ 00506d38 ["CALL", null, ["callee:00c5cd00:8"]]
- 00504b08 bytes 36521d94
+ 00506d38 bytes f2571d94
- 00504b44 ["INT_ADD", "register:40f0:8", ["const:504b44:8", "const:4:8"]]
- 00504b44 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00506d74 ["INT_ADD", "register:40f0:8", ["const:506d74:8", "const:4:8"]]
+ 00506d74 ["CALL", null, ["callee:00c5cb60:8"]]
- 00504b44 bytes bf511d94
+ 00506d74 bytes 7b571d94
- 00504a1c ["INT_ADD", "register:40f0:8", ["const:504a1c:8", "const:4:8"]]
- 00504a1c ["CALL", null, ["callee:00c5e730:8"]]
+ 00506c4c ["INT_ADD", "register:40f0:8", ["const:506c4c:8", "const:4:8"]]
+ 00506c4c ["CALL", null, ["callee:00c5e730:8"]]
- 00504a1c bytes fd581d94
+ 00506c4c bytes b95e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-081ad07b9c520ff6f0adf77ae8caa6ca"></a>

### [`00504ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504ba4.md) → [`00506dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506dd4.md) _ZNK5Botan10Data_Store11get1_uint32ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 9件 [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.44% / 新版 97.44%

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
      "definition_site": "00506ebc",
      "incomplete_value": false,
      "site": "00506ec8",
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
            "const:2bc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00504c8c",
      "incomplete_value": false,
      "site": "00504c98",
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
            "const:612:8"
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
      "definition_site": "00506ef8",
      "incomplete_value": true,
      "site": "00506f04",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00504cc8",
      "incomplete_value": true,
      "site": "00504cd4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00506ef4",
      "incomplete_value": false,
      "site": "00506f04",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00504cc4",
      "incomplete_value": false,
      "site": "00504cd4",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00506ebc",
      "PARAM",
      [
        "storage",
        "002a5612",
        null,
        "string"
      ]
    ],
    [
      "00506ef4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00506ef8",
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
      "00506ebc",
      "PARAM",
      [
        "storage",
        "002a62bc",
        null,
        "string"
      ]
    ],
    [
      "00506ef4",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00506ef8",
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

- 旧版 [`00504c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504ba4.md#insn-00504c98) · [`00504cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504ba4.md#insn-00504cd4) · [`00504bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504ba4.md#insn-00504bd0)
- 新版 [`00506ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506dd4.md#insn-00506ec8) · [`00506f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506dd4.md#insn-00506f04) · [`00506e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506dd4.md#insn-00506e00)

~~~diff
- 00504c98 ["INT_ADD", "register:40f0:8", ["const:504c98:8", "const:4:8"]]
- 00504c98 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00506ec8 ["INT_ADD", "register:40f0:8", ["const:506ec8:8", "const:4:8"]]
+ 00506ec8 ["CALL", null, ["callee:00c5cd00:8"]]
- 00504c98 bytes d2511d94
+ 00506ec8 bytes 8e571d94
- 00504cd4 ["INT_ADD", "register:40f0:8", ["const:504cd4:8", "const:4:8"]]
- 00504cd4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00506f04 ["INT_ADD", "register:40f0:8", ["const:506f04:8", "const:4:8"]]
+ 00506f04 ["CALL", null, ["callee:00c5cb60:8"]]
- 00504cd4 bytes 5b511d94
+ 00506f04 bytes 17571d94
- 00504bd0 ["INT_ADD", "register:40f0:8", ["const:504bd0:8", "const:4:8"]]
- 00504bd0 ["CALL", null, ["callee:00c5e730:8"]]
+ 00506e00 ["INT_ADD", "register:40f0:8", ["const:506e00:8", "const:4:8"]]
+ 00506e00 ["CALL", null, ["callee:00c5e730:8"]]
- 00504bd0 bytes 90581d94
+ 00506e00 bytes 4c5e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-baa0bfa46a5525195f1e0126620615fd"></a>

### [`00505180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505180.md) → [`005073b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005073b0.md) _ZN5Botan9create_dnERKNS_10Data_StoreE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`005495bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005495bc.md) [`005495c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005495c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0054b7ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7ec.md) [`0054b7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b7f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "005073d0",
      "incomplete_value": false,
      "site": "005073e0",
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
      "definition_site": "005051a0",
      "incomplete_value": false,
      "site": "005051b0",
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050744c",
      "incomplete_value": true,
      "site": "0050744c",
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
      "definition_site": "0050521c",
      "incomplete_value": true,
      "site": "0050521c",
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
      "005073e0",
      "DATA",
      [
        "storage",
        "00c6bbb0",
        null,
        "undefined *"
      ]
    ],
    [
      "00507418",
      "READ",
      [
        "storage",
        "00c6bbd0",
        null,
        "pointer"
      ]
    ],
    [
      "00507418",
      "READ",
      [
        "storage",
        "00c6bbd8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "005073e0",
      "DATA",
      [
        "storage",
        "00c6f4d0",
        null,
        "undefined *"
      ]
    ],
    [
      "00507418",
      "READ",
      [
        "storage",
        "00c6f4f0",
        null,
        "pointer"
      ]
    ],
    [
      "00507418",
      "READ",
      [
        "storage",
        "00c6f4f8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050519c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505180.md#insn-0050519c) · [`005051a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505180.md#insn-005051a0) · [`005051c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505180.md#insn-005051c0)
- 新版 [`005073cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005073b0.md#insn-005073cc) · [`005073d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005073b0.md#insn-005073d0) · [`005073f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005073b0.md#insn-005073f0)

~~~diff
- 0050519c ["COPY", "register:4048:8", ["const:c6b000:8"]]
+ 005073cc ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 0050519c bytes 293b00d0
+ 005073cc bytes 493b0090
- 005051a0 ["COPY", "tmp:0:8", ["const:bb0:8"]]
- 005051a0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005051a0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005051a0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005073d0 ["COPY", "tmp:0:8", ["const:4d0:8"]]
+ 005073d0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005073d0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005073d0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005051a0 bytes 29c12e91
+ 005073d0 bytes 29411391
- 005051c0 ["INT_ADD", "register:40f0:8", ["const:5051c0:8", "const:4:8"]]
- 005051c0 ["CALL", null, ["callee:00c5e720:8"]]
+ 005073f0 ["INT_ADD", "register:40f0:8", ["const:5073f0:8", "const:4:8"]]
+ 005073f0 ["CALL", null, ["callee:00c5e720:8"]]
- 005051c0 bytes 10571d94
+ 005073f0 bytes cc5c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dab25c431a7fd35e7f336f085570584e"></a>

### [`005053f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/005053f0.md) → [`00507620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507620.md) _ZN5Botan15create_alt_nameERKNS_10Data_StoreE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`005496c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005496c4.md) [`005496c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005496c8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0054b8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8f4.md) [`0054b8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b8f8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.96% / 新版 97.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00507650",
      "incomplete_value": false,
      "site": "00507650",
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
      "definition_site": "00505420",
      "incomplete_value": false,
      "site": "00505420",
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
      "00507650",
      "DATA",
      [
        "storage",
        "00c6bc40",
        null,
        "undefined *"
      ]
    ],
    [
      "00507688",
      "READ",
      [
        "storage",
        "00c6bc60",
        null,
        "pointer"
      ]
    ],
    [
      "00507688",
      "READ",
      [
        "storage",
        "00c6bc68",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "00507650",
      "DATA",
      [
        "storage",
        "00c6f560",
        null,
        "undefined *"
      ]
    ],
    [
      "00507688",
      "READ",
      [
        "storage",
        "00c6f580",
        null,
        "pointer"
      ]
    ],
    [
      "00507688",
      "READ",
      [
        "storage",
        "00c6f588",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050540c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/005053f0.md#insn-0050540c) · [`00505410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/005053f0.md#insn-00505410) · [`00505430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/005053f0.md#insn-00505430)
- 新版 [`0050763c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507620.md#insn-0050763c) · [`00507640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507620.md#insn-00507640) · [`00507660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507620.md#insn-00507660)

~~~diff
- 0050540c ["COPY", "register:4048:8", ["const:c6b000:8"]]
+ 0050763c ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 0050540c bytes 293b00d0
+ 0050763c bytes 493b0090
- 00505410 ["COPY", "tmp:0:8", ["const:c40:8"]]
- 00505410 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00505410 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00505410 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00507640 ["COPY", "tmp:0:8", ["const:560:8"]]
+ 00507640 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00507640 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00507640 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00505410 bytes 29013191
+ 00507640 bytes 29811591
- 00505430 ["INT_ADD", "register:40f0:8", ["const:505430:8", "const:4:8"]]
- 00505430 ["CALL", null, ["callee:00c5e720:8"]]
+ 00507660 ["INT_ADD", "register:40f0:8", ["const:507660:8", "const:4:8"]]
+ 00507660 ["CALL", null, ["callee:00c5e720:8"]]
- 00505430 bytes 74561d94
+ 00507660 bytes 305c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-248c535a5b09aafbfc45649bf531b6af"></a>

### [`00505674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505674.md) → [`005078a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005078a4.md) _ZN5Botan25key_constraints_to_stringENS_15Key_ConstraintsE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5ae50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae50.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5e770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e770.md) · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.80% / 新版 88.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 33件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00507910",
      "incomplete_value": true,
      "site": "00507910",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:589:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005056e0",
      "incomplete_value": true,
      "site": "005056e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:94b:8"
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
      "definition_site": "00507914",
      "incomplete_value": true,
      "site": "00507914",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "005056e4",
      "incomplete_value": true,
      "site": "005056e4",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 19,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00507948",
      "incomplete_value": true,
      "site": "00507948",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:860:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00505718",
      "incomplete_value": true,
      "site": "00505718",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b5c:8"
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
      "00507900",
      "READ",
      [
        "storage",
        "002a794b",
        null,
        "string"
      ]
    ],
    [
      "00507904",
      "READ",
      [
        "storage",
        "002a7951",
        null,
        "string"
      ]
    ],
    [
      "00507930",
      "READ",
      [
        "storage",
        "002b2b5c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00507900",
      "READ",
      [
        "storage",
        "002a8589",
        null,
        "string"
      ]
    ],
    [
      "00507904",
      "READ",
      [
        "storage",
        "002a858f",
        null,
        "string"
      ]
    ],
    [
      "00507930",
      "READ",
      [
        "storage",
        "002b3860",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005056c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505674.md#insn-005056c4) · [`005056c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505674.md#insn-005056c8) · [`005056f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505674.md#insn-005056f0)
- 新版 [`005078f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005078a4.md#insn-005078f4) · [`005078f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005078a4.md#insn-005078f8) · [`00507920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/005078a4.md#insn-00507920)

~~~diff
- 005056c4 ["COPY", "register:4048:8", ["const:2a7000:8"]]
+ 005078f4 ["COPY", "register:4048:8", ["const:2a8000:8"]]
- 005056c4 bytes 09edffd0
+ 005078f4 bytes 09edffb0
- 005056c8 ["COPY", "tmp:0:8", ["const:94b:8"]]
- 005056c8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005056c8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005056c8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 005078f8 ["COPY", "tmp:0:8", ["const:589:8"]]
+ 005078f8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 005078f8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 005078f8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005056c8 bytes 292d2591
+ 005078f8 bytes 29251691
- 005056f0 ["INT_ADD", "register:40f0:8", ["const:5056f0:8", "const:4:8"]]
- 005056f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00507920 ["INT_ADD", "register:40f0:8", ["const:507920:8", "const:4:8"]]
+ 00507920 ["CALL", null, ["callee:00c5cae0:8"]]
- 005056f0 bytes b44e1d94
+ 00507920 bytes 70541d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ae15152349a1d5603cff14e24da6158"></a>

### [`0050626c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/0050626c.md) → [`0050849c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/0050849c.md) _ZN5Botan42verify_cert_constraints_valid_for_key_typeERKNS_10Public_KeyENS_15Key_ConstraintsE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ae60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae60.md) · 呼出先 10件 [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5e780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e780.md) · 呼出先 10件 [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.58% / 新版 98.58%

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
      "definition_site": "00508754",
      "incomplete_value": false,
      "site": "00508760",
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
            "const:dc9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00506524",
      "incomplete_value": false,
      "site": "00506530",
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
            "const:149:8"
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
      "definition_site": "00508768",
      "incomplete_value": false,
      "site": "00508770",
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
            "const:3f3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00506538",
      "incomplete_value": false,
      "site": "00506540",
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
            "const:728:8"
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
      "definition_site": "005087d8",
      "incomplete_value": true,
      "site": "005087e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005065a8",
      "incomplete_value": true,
      "site": "005065b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00508754",
      "PARAM",
      [
        "storage",
        "002a0149",
        null,
        "string"
      ]
    ],
    [
      "00508768",
      "PARAM",
      [
        "storage",
        "002a6728",
        null,
        "string"
      ]
    ],
    [
      "005087d4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00508754",
      "PARAM",
      [
        "storage",
        "002a0dc9",
        null,
        "string"
      ]
    ],
    [
      "00508768",
      "PARAM",
      [
        "storage",
        "002a73f3",
        null,
        "string"
      ]
    ],
    [
      "005087d4",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00506530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/0050626c.md#insn-00506530) · [`00506540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/0050626c.md#insn-00506540) · [`005065b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/0050626c.md#insn-005065b4)
- 新版 [`00508760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/0050849c.md#insn-00508760) · [`00508770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/0050849c.md#insn-00508770) · [`005087e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/0050849c.md#insn-005087e4)

~~~diff
- 00506530 ["INT_ADD", "register:40f0:8", ["const:506530:8", "const:4:8"]]
- 00506530 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00508760 ["INT_ADD", "register:40f0:8", ["const:508760:8", "const:4:8"]]
+ 00508760 ["CALL", null, ["callee:00c5cd00:8"]]
- 00506530 bytes ac4b1d94
+ 00508760 bytes 68511d94
- 00506540 ["INT_ADD", "register:40f0:8", ["const:506540:8", "const:4:8"]]
- 00506540 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00508770 ["INT_ADD", "register:40f0:8", ["const:508770:8", "const:4:8"]]
+ 00508770 ["CALL", null, ["callee:00c5cbc0:8"]]
- 00506540 bytes 584b1d94
+ 00508770 bytes 14511d94
- 005065b4 ["INT_ADD", "register:40f0:8", ["const:5065b4:8", "const:4:8"]]
- 005065b4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005087e4 ["INT_ADD", "register:40f0:8", ["const:5087e4:8", "const:4:8"]]
+ 005087e4 ["CALL", null, ["callee:00c5cb60:8"]]
- 005065b4 bytes 234b1d94
+ 005087e4 bytes df501d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24b47a6bb9c2a5a2e5006b8d394e503d"></a>

### [`005066a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005066a0.md) → [`005088d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/005088d0.md) _ZN5Botan11GeneralNameC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aeb0.md) · 呼出先 12件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5e7d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7d0.md) · 呼出先 12件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.14% / 新版 97.14%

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
      "definition_site": "00508914",
      "incomplete_value": true,
      "site": "0050891c",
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
      "definition_site": "005066e4",
      "incomplete_value": true,
      "site": "005066ec",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00508af8",
      "incomplete_value": false,
      "site": "00508b00",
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
            "const:9ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005068c8",
      "incomplete_value": false,
      "site": "005068d0",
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
            "const:d2b:8"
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
      "definition_site": "00508b30",
      "incomplete_value": true,
      "site": "00508b3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00506900",
      "incomplete_value": true,
      "site": "0050690c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "005088fc",
      "READ",
      [
        "storage",
        "00c9c458",
        null,
        "pointer"
      ]
    ],
    [
      "0050891c",
      "DATA",
      [
        "storage",
        "00c69400",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00508af8",
      "PARAM",
      [
        "storage",
        "002b1d2b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005088fc",
      "READ",
      [
        "storage",
        "00ca0178",
        null,
        "pointer"
      ]
    ],
    [
      "0050891c",
      "DATA",
      [
        "storage",
        "00c6cd20",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00508af8",
      "PARAM",
      [
        "storage",
        "002b29ed",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005068d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005066a0.md#insn-005068d0) · [`0050690c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005066a0.md#insn-0050690c) · [`005066c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005066a0.md#insn-005066c0)
- 新版 [`00508b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/005088d0.md#insn-00508b00) · [`00508b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/005088d0.md#insn-00508b3c) · [`005088f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/005088d0.md#insn-005088f0)

~~~diff
- 005068d0 ["INT_ADD", "register:40f0:8", ["const:5068d0:8", "const:4:8"]]
- 005068d0 ["CALL", null, ["callee:00440378:8"]]
+ 00508b00 ["INT_ADD", "register:40f0:8", ["const:508b00:8", "const:4:8"]]
+ 00508b00 ["CALL", null, ["callee:00440378:8"]]
- 005068d0 bytes 1edefc97
+ 00508b00 bytes 1edefc97
- 0050690c ["INT_ADD", "register:40f0:8", ["const:50690c:8", "const:4:8"]]
- 0050690c ["CALL", null, ["callee:00c5cb60:8"]]
+ 00508b3c ["INT_ADD", "register:40f0:8", ["const:508b3c:8", "const:4:8"]]
+ 00508b3c ["CALL", null, ["callee:00c5cb60:8"]]
- 0050690c bytes 4d4a1d94
+ 00508b3c bytes 09501d94
- 005066c0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005088f0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005066c0 bytes a83c00d0
+ 005088f0 bytes c83c0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d8310e292ab4721a2e1eb03dc2baf70"></a>

### [`005069b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005069b8.md) → [`00508be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508be8.md) _ZNK5Botan11GeneralName11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a810.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5e130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e130.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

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
      "definition_site": "00508c1c",
      "incomplete_value": true,
      "site": "00508c38",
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
                "const:b8f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005069ec",
      "incomplete_value": true,
      "site": "00506a08",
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
                "const:e81:8"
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
      "definition_site": "00508c64",
      "incomplete_value": true,
      "site": "00508c70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00506a34",
      "incomplete_value": true,
      "site": "00506a40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:300:8"
              ]
            ]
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
      "definition_site": "00508c60",
      "incomplete_value": false,
      "site": "00508c70",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00506a30",
      "incomplete_value": false,
      "site": "00506a40",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 2,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00508c1c",
      "READ",
      [
        "storage",
        "002bee81",
        null,
        "string"
      ]
    ],
    [
      "00508c60",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00508c64",
      "READ",
      [
        "storage",
        "00c9c300",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00508c1c",
      "READ",
      [
        "storage",
        "002bfb8f",
        null,
        "string"
      ]
    ],
    [
      "00508c60",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00508c64",
      "READ",
      [
        "storage",
        "00ca0020",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00506a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005069b8.md#insn-00506a40) · [`005069dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005069b8.md#insn-005069dc) · [`005069e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/005069b8.md#insn-005069e0)
- 新版 [`00508c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508be8.md#insn-00508c70) · [`00508c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508be8.md#insn-00508c0c) · [`00508c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508be8.md#insn-00508c10)

~~~diff
- 00506a40 ["INT_ADD", "register:40f0:8", ["const:506a40:8", "const:4:8"]]
- 00506a40 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00508c70 ["INT_ADD", "register:40f0:8", ["const:508c70:8", "const:4:8"]]
+ 00508c70 ["CALL", null, ["callee:00c5cb60:8"]]
- 00506a40 bytes 004a1d94
+ 00508c70 bytes bc4f1d94
- 005069dc ["INT_ADD", "register:40f0:8", ["const:5069dc:8", "const:4:8"]]
- 005069dc ["CALL", null, ["callee:00c5cb40:8"]]
+ 00508c0c ["INT_ADD", "register:40f0:8", ["const:508c0c:8", "const:4:8"]]
+ 00508c0c ["CALL", null, ["callee:00c5cb40:8"]]
- 005069dc bytes 114a1d94
+ 00508c0c bytes cd4f1d94
- 005069e0 ["COPY", "register:4048:8", ["const:2be000:8"]]
+ 00508c10 ["COPY", "register:4048:8", ["const:2bf000:8"]]
- 005069e0 bytes c9edff90
+ 00508c10 bytes a9edfff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-188ef2aa39c31df6f61d754f2d408687"></a>

### [`00506a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/00506a88.md) → [`00508cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508cb8.md) _ZN5Botan11GeneralName11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 29件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)
- 新版 呼出元 0件  · 呼出先 29件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 94.50% / 新版 94.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `store_destination` 1件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 4件, `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00508d44",
      "incomplete_value": true,
      "site": "00508d44",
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
      "definition_site": "00506b14",
      "incomplete_value": true,
      "site": "00506b14",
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
      "definition_site": "00508dc8",
      "incomplete_value": true,
      "site": "00508dd0",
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
      "definition_site": "00506b98",
      "incomplete_value": true,
      "site": "00506ba0",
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
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00508dd8",
      "incomplete_value": true,
      "site": "00508dd8",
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
                "const:b0:8"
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
      "definition_site": "00506ba8",
      "incomplete_value": true,
      "site": "00506ba8",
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
                "const:b0:8"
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
      "00508d2c",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ],
    [
      "00508d44",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00508db0",
      "PARAM",
      [
        "storage",
        "002ba311",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00508d2c",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ],
    [
      "00508d44",
      "DATA",
      [
        "storage",
        "00c6c648",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00508db0",
      "PARAM",
      [
        "storage",
        "002bb045",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00506b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/00506a88.md#insn-00506b88) · [`00506c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/00506a88.md#insn-00506c24) · [`00506e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00506/00506a88.md#insn-00506e2c)
- 新版 [`00508db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508cb8.md#insn-00508db8) · [`00508e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508cb8.md#insn-00508e54) · [`0050905c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00508/00508cb8.md#insn-0050905c)

~~~diff
- 00506b88 ["INT_ADD", "register:40f0:8", ["const:506b88:8", "const:4:8"]]
- 00506b88 ["CALL", null, ["callee:00c5cde0:8"]]
+ 00508db8 ["INT_ADD", "register:40f0:8", ["const:508db8:8", "const:4:8"]]
+ 00508db8 ["CALL", null, ["callee:00c5cde0:8"]]
- 00506b88 bytes 4e4a1d94
+ 00508db8 bytes 0a501d94
- 00506c24 ["COPY", "register:0:8", ["register:4048:8"]]
- 00506c24 ["INT_ADD", "register:40f0:8", ["const:506c24:8", "const:4:8"]]
- 00506c24 ["CALLIND", null, ["register:0:8"]]
+ 00508e54 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00508e54 ["INT_ADD", "register:40f0:8", ["const:508e54:8", "const:4:8"]]
+ 00508e54 ["CALLIND", null, ["register:0:8"]]
- 00506c24 bytes 20013fd6
+ 00508e54 bytes 20013fd6
- 00506e2c ["COPY", "register:0:8", ["register:4048:8"]]
- 00506e2c ["INT_ADD", "register:40f0:8", ["const:506e2c:8", "const:4:8"]]
- 00506e2c ["CALLIND", null, ["register:0:8"]]
+ 0050905c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050905c ["INT_ADD", "register:40f0:8", ["const:50905c:8", "const:4:8"]]
+ 0050905c ["CALLIND", null, ["register:0:8"]]
- 00506e2c bytes 20013fd6
+ 0050905c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ec5418a20e68b9b7bbc54f38ee2ba41"></a>

### [`00507300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md) → [`00509530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/00509530.md) _ZN5Botan7X509_DN11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00500190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md) [`00513620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513620.md) [`00c5ae70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae70.md) · 呼出先 12件 [`004a5cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md) [`005491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 3件 [`005023c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/005023c0.md) [`00515850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515850.md) [`00c5e790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e790.md) · 呼出先 12件 [`004a7f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7f20.md) [`0054b408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.85% / 新版 95.85%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005095c4",
      "incomplete_value": true,
      "site": "005095c4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00507394",
      "incomplete_value": true,
      "site": "00507394",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "005096fc",
      "incomplete_value": true,
      "site": "005096fc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "005074cc",
      "incomplete_value": true,
      "site": "005074cc",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 19,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00509784",
      "incomplete_value": true,
      "site": "00509784",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00507554",
      "incomplete_value": true,
      "site": "00507554",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 26,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005095b4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "005096ec",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00509774",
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
      "005095b4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "005096ec",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00509774",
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

- 旧版 [`00507394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md#insn-00507394) · [`005074cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md#insn-005074cc) · [`00507554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md#insn-00507554)
- 新版 [`005095c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/00509530.md#insn-005095c4) · [`005096fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/00509530.md#insn-005096fc) · [`00509784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/00509530.md#insn-00509784)

~~~diff
- 00507394 ["COPY", "register:0:8", ["register:4048:8"]]
- 00507394 ["INT_ADD", "register:40f0:8", ["const:507394:8", "const:4:8"]]
- 00507394 ["CALLIND", null, ["register:0:8"]]
+ 005095c4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005095c4 ["INT_ADD", "register:40f0:8", ["const:5095c4:8", "const:4:8"]]
+ 005095c4 ["CALLIND", null, ["register:0:8"]]
- 00507394 bytes 20013fd6
+ 005095c4 bytes 20013fd6
- 005074cc ["COPY", "register:0:8", ["register:4048:8"]]
- 005074cc ["INT_ADD", "register:40f0:8", ["const:5074cc:8", "const:4:8"]]
- 005074cc ["CALLIND", null, ["register:0:8"]]
+ 005096fc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005096fc ["INT_ADD", "register:40f0:8", ["const:5096fc:8", "const:4:8"]]
+ 005096fc ["CALLIND", null, ["register:0:8"]]
- 005074cc bytes 20013fd6
+ 005096fc bytes 20013fd6
- 00507554 ["COPY", "register:0:8", ["register:4048:8"]]
- 00507554 ["INT_ADD", "register:40f0:8", ["const:507554:8", "const:4:8"]]
- 00507554 ["CALLIND", null, ["register:0:8"]]
+ 00509784 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00509784 ["INT_ADD", "register:40f0:8", ["const:509784:8", "const:4:8"]]
+ 00509784 ["CALLIND", null, ["register:0:8"]]
- 00507554 bytes 20013fd6
+ 00509784 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44208d1458917e039b21aba37d00efec"></a>

### [`005076dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md) → [`0050990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md) _ZNK5Botan11GeneralName7matchesERKNS_16X509_CertificateE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ae80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae80.md) · 呼出先 23件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00507e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e24.md)
- 新版 呼出元 1件 [`00c5e7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7a0.md) · 呼出先 23件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0050a054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a054.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 95.49% / 新版 95.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 9件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005099dc",
      "incomplete_value": true,
      "site": "005099dc",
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
      "definition_site": "005077ac",
      "incomplete_value": true,
      "site": "005077ac",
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005099dc",
      "incomplete_value": true,
      "site": "005099dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:188:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005077ac",
      "incomplete_value": true,
      "site": "005077ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:468:8"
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
      "definition_site": "00509a5c",
      "incomplete_value": true,
      "site": "00509a5c",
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
      "definition_site": "0050782c",
      "incomplete_value": true,
      "site": "0050782c",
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
      "005099bc",
      "READ",
      [
        "storage",
        "00c9c460",
        null,
        "pointer"
      ]
    ],
    [
      "005099c0",
      "READ",
      [
        "storage",
        "00c9c468",
        null,
        "pointer"
      ]
    ],
    [
      "005099dc",
      "DATA",
      [
        "storage",
        "00c6bcc0",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "005099bc",
      "READ",
      [
        "storage",
        "00ca0180",
        null,
        "pointer"
      ]
    ],
    [
      "005099c0",
      "READ",
      [
        "storage",
        "00ca0188",
        null,
        "pointer"
      ]
    ],
    [
      "005099dc",
      "DATA",
      [
        "storage",
        "00c6f5e0",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00507720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md#insn-00507720) · [`0050772c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md#insn-0050772c) · [`00507780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md#insn-00507780)
- 新版 [`00509950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md#insn-00509950) · [`0050995c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md#insn-0050995c) · [`005099b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md#insn-005099b0)

~~~diff
- 00507720 ["INT_ADD", "register:40f0:8", ["const:507720:8", "const:4:8"]]
- 00507720 ["CALL", null, ["callee:00c5e640:8"]]
+ 00509950 ["INT_ADD", "register:40f0:8", ["const:509950:8", "const:4:8"]]
+ 00509950 ["CALL", null, ["callee:00c5e640:8"]]
- 00507720 bytes 804d1d94
+ 00509950 bytes 3c531d94
- 0050772c ["INT_ADD", "register:40f0:8", ["const:50772c:8", "const:4:8"]]
- 0050772c ["CALL", null, ["callee:00c5e640:8"]]
+ 0050995c ["INT_ADD", "register:40f0:8", ["const:50995c:8", "const:4:8"]]
+ 0050995c ["CALL", null, ["callee:00c5e640:8"]]
- 0050772c bytes 7d4d1d94
+ 0050995c bytes 39531d94
- 00507780 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005099b0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00507780 bytes a83c00b0
+ 005099b0 bytes a83c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29247885d891723b953efc90a18f1baf"></a>

### [`00507e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e3c.md) → [`0050a06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a06c.md) _ZNK5Botan11GeneralName11matches_dnsERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005076dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md) · 呼出先 9件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0050990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md) · 呼出先 9件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.49% / 新版 99.49%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050a178",
      "incomplete_value": false,
      "site": "0050a188",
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
            "const:9a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00507f48",
      "incomplete_value": false,
      "site": "00507f58",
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
            "const:3cf:8"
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
      "0050a178",
      "PARAM",
      [
        "storage",
        "002a63cf",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0050a178",
      "PARAM",
      [
        "storage",
        "002a709a",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00507f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e3c.md#insn-00507f58) · [`00507ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e3c.md#insn-00507ed4) · [`00507f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507e3c.md#insn-00507f44)
- 新版 [`0050a188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a06c.md#insn-0050a188) · [`0050a104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a06c.md#insn-0050a104) · [`0050a174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a06c.md#insn-0050a174)

~~~diff
- 00507f58 ["INT_ADD", "register:40f0:8", ["const:507f58:8", "const:4:8"]]
- 00507f58 ["CALL", null, ["callee:00c5cd00:8"]]
+ 0050a188 ["INT_ADD", "register:40f0:8", ["const:50a188:8", "const:4:8"]]
+ 0050a188 ["CALL", null, ["callee:00c5cd00:8"]]
- 00507f58 bytes 22451d94
+ 0050a188 bytes de4a1d94
- 00507ed4 ["INT_ADD", "register:40f0:8", ["const:507ed4:8", "const:4:8"]]
- 00507ed4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 0050a104 ["INT_ADD", "register:40f0:8", ["const:50a104:8", "const:4:8"]]
+ 0050a104 ["CALL", null, ["callee:00c5cca0:8"]]
- 00507ed4 bytes 2b451d94
+ 0050a104 bytes e74a1d94
- 00507f44 ["COPY", "register:4000:8", ["const:2a6000:8"]]
+ 0050a174 ["COPY", "register:4000:8", ["const:2a7000:8"]]
- 00507f44 bytes e0ecfff0
+ 0050a174 bytes e0ecffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01b2c5ba25cc7fa71cc57b038bf1d598"></a>

### [`00508318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508318.md) → [`0050a548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a548.md) _ZNK5Botan11GeneralName10matches_dnERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005076dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md) · 呼出先 13件 [`0050892c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md) [`00508f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508f98.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) [`00549a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549a38.md)
- 新版 呼出元 1件 [`0050990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md) · 呼出先 13件 [`0050ab5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050ab5c.md) [`0050b1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b1c8.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`0054bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md) [`0054bc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc68.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 94.66% / 新版 94.66%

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
      "definition_site": "0050a5b8",
      "incomplete_value": true,
      "site": "0050a5b8",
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
      "definition_site": "00508388",
      "incomplete_value": true,
      "site": "00508388",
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050a5c4",
      "incomplete_value": true,
      "site": "0050a5c4",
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
      "definition_site": "00508394",
      "incomplete_value": true,
      "site": "00508394",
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
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050a7b4",
      "incomplete_value": true,
      "site": "0050a7bc",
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
      "definition_site": "00508584",
      "incomplete_value": true,
      "site": "0050858c",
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
      "0050a5a0",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ],
    [
      "0050a5b8",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050a5c4",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "0050a5a0",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ],
    [
      "0050a5b8",
      "DATA",
      [
        "storage",
        "00c6c648",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050a5c4",
      "DATA",
      [
        "storage",
        "00c6c648",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00508350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508318.md#insn-00508350) · [`00508360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508318.md#insn-00508360) · [`00508364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508318.md#insn-00508364)
- 新版 [`0050a580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a548.md#insn-0050a580) · [`0050a590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a548.md#insn-0050a590) · [`0050a594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a548.md#insn-0050a594)

~~~diff
- 00508350 ["INT_ADD", "register:40f0:8", ["const:508350:8", "const:4:8"]]
- 00508350 ["CALL", null, ["callee:0050ab5c:8"]]
+ 0050a580 ["INT_ADD", "register:40f0:8", ["const:50a580:8", "const:4:8"]]
+ 0050a580 ["CALL", null, ["callee:0050ab5c:8"]]
- 00508350 bytes 77010094
+ 0050a580 bytes 77010094
- 00508360 ["INT_ADD", "register:40f0:8", ["const:508360:8", "const:4:8"]]
- 00508360 ["CALL", null, ["callee:0050ab5c:8"]]
+ 0050a590 ["INT_ADD", "register:40f0:8", ["const:50a590:8", "const:4:8"]]
+ 0050a590 ["CALL", null, ["callee:0050ab5c:8"]]
- 00508360 bytes 73010094
+ 0050a590 bytes 73010094
- 00508364 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0050a594 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00508364 bytes a83c0090
+ 0050a594 bytes a83c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-150dd3037ffd235dad1123452f111c6c"></a>

### [`005086d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/005086d4.md) → [`0050a904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a904.md) _ZNK5Botan11GeneralName10matches_ipERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`005076dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/005076dc.md) · 呼出先 12件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004870e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/004870e8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md)
- 新版 呼出元 1件 [`0050990c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/0050990c.md) · 呼出先 12件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00489318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489318.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0054a10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a10c.md) [`0054a110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a110.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.46% / 新版 96.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0050a938",
      "incomplete_value": false,
      "site": "0050a940",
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
      "definition_site": "00508708",
      "incomplete_value": false,
      "site": "00508710",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050aa64",
      "incomplete_value": false,
      "site": "0050aa6c",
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
            "const:dd2:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00508834",
      "incomplete_value": false,
      "site": "0050883c",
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
            "const:152:8"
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
      "definition_site": "0050aa9c",
      "incomplete_value": true,
      "site": "0050aaa8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050886c",
      "incomplete_value": true,
      "site": "00508878",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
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
      "0050a940",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "0050a988",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "0050a988",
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
      "0050a940",
      "DATA",
      [
        "storage",
        "00c6f300",
        null,
        "undefined *"
      ]
    ],
    [
      "0050a988",
      "READ",
      [
        "storage",
        "00c6f320",
        null,
        "pointer"
      ]
    ],
    [
      "0050a988",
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

- 旧版 [`0050883c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/005086d4.md#insn-0050883c) · [`00508878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/005086d4.md#insn-00508878) · [`00508700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/005086d4.md#insn-00508700)
- 新版 [`0050aa6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a904.md#insn-0050aa6c) · [`0050aaa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a904.md#insn-0050aaa8) · [`0050a930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a904.md#insn-0050a930)

~~~diff
- 0050883c ["INT_ADD", "register:40f0:8", ["const:50883c:8", "const:4:8"]]
- 0050883c ["CALL", null, ["callee:00440378:8"]]
+ 0050aa6c ["INT_ADD", "register:40f0:8", ["const:50aa6c:8", "const:4:8"]]
+ 0050aa6c ["CALL", null, ["callee:00440378:8"]]
- 0050883c bytes 43d6fc97
+ 0050aa6c bytes 43d6fc97
- 00508878 ["INT_ADD", "register:40f0:8", ["const:508878:8", "const:4:8"]]
- 00508878 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050aaa8 ["INT_ADD", "register:40f0:8", ["const:50aaa8:8", "const:4:8"]]
+ 0050aaa8 ["CALL", null, ["callee:00c5cb60:8"]]
- 00508878 bytes 72421d94
+ 0050aaa8 bytes 2e481d94
- 00508700 ["INT_ADD", "register:40f0:8", ["const:508700:8", "const:4:8"]]
- 00508700 ["CALL", null, ["callee:00c5e550:8"]]
+ 0050a930 ["INT_ADD", "register:40f0:8", ["const:50a930:8", "const:4:8"]]
+ 0050a930 ["CALL", null, ["callee:00c5e550:8"]]
- 00508700 bytes 4c491d94
+ 0050a930 bytes 084f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6755f8ad8fbb519c67cc92d42f8c8460"></a>

### [`0050892c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md) → [`0050ab5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050ab5c.md) FUN_0050ab5c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) [`00508318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508318.md) · 呼出先 4件 [`005485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005485c8.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c59520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59520.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)
- 新版 呼出元 2件 [`0050204c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md) [`0050a548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a548.md) · 呼出先 4件 [`0054a7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a7f8.md) [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md) [`00c5ce40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce40.md) [`00c5d080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d080.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 78.08% / 新版 78.08%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050abac",
      "incomplete_value": true,
      "site": "0050abac",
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
            "const:68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050897c",
      "incomplete_value": true,
      "site": "0050897c",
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
            "const:68:8"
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
      "definition_site": "0050abb0",
      "incomplete_value": true,
      "site": "0050abb0",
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
      "definition_site": "00508980",
      "incomplete_value": true,
      "site": "00508980",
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
    "ordinal": 14,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050aba8",
      "incomplete_value": true,
      "site": "0050abb8",
      "value": [
        "LOAD",
        "8",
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
                "const:10:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00508978",
      "incomplete_value": true,
      "site": "00508988",
      "value": [
        "LOAD",
        "8",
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
      "0050ab84",
      "READ",
      [
        "storage",
        "00c9bf48",
        null,
        "pointer"
      ]
    ],
    [
      "0050ab90",
      "READ",
      [
        "storage",
        "00c9bf40",
        null,
        "pointer"
      ]
    ],
    [
      "0050aba8",
      "READ",
      [
        "storage",
        "00c94428",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "0050ab84",
      "READ",
      [
        "storage",
        "00c9fc68",
        null,
        "pointer"
      ]
    ],
    [
      "0050ab90",
      "READ",
      [
        "storage",
        "00c9fc60",
        null,
        "pointer"
      ]
    ],
    [
      "0050aba8",
      "READ",
      [
        "storage",
        "00c98148",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00508948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md#insn-00508948) · [`0050894c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md#insn-0050894c) · [`00508954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/0050892c.md#insn-00508954)
- 新版 [`0050ab78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050ab5c.md#insn-0050ab78) · [`0050ab7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050ab5c.md#insn-0050ab7c) · [`0050ab84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050ab5c.md#insn-0050ab84)

~~~diff
- 00508948 ["COPY", "register:40c8:8", ["const:c9b000:8"]]
+ 0050ab78 ["COPY", "register:40c8:8", ["const:c9f000:8"]]
- 00508948 bytes 993c00f0
+ 0050ab78 bytes b93c00b0
- 0050894c ["COPY", "register:40c0:8", ["const:c9b000:8"]]
+ 0050ab7c ["COPY", "register:40c0:8", ["const:c9f000:8"]]
- 0050894c bytes 983c00f0
+ 0050ab7c bytes b83c00b0
- 00508954 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:f48:8"]]
- 00508954 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 0050ab84 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:c68:8"]]
+ 0050ab84 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 00508954 bytes 39a747f9
+ 0050ab84 bytes 393746f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54d0089b7d23c60fb19a5386bce39123"></a>

### [`00508a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508a98.md) → [`0050acc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050acc8.md) _ZN5BotanrsERNSt6__ndk113basic_istreamIcNS0_11char_traitsIcEEEERNS_7X509_DNE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5acc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5acc0.md) · 呼出先 12件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`005156e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/005156e0.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5e0.md) · 呼出先 12件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00517910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517910.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.02% / 新版 99.02%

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
      "definition_site": "0050afac",
      "incomplete_value": false,
      "site": "0050afb4",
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
            "const:403:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00508d7c",
      "incomplete_value": false,
      "site": "00508d84",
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
            "const:738:8"
          ]
        ]
      ]
    },
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050afe4",
      "incomplete_value": true,
      "site": "0050aff0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00508db4",
      "incomplete_value": true,
      "site": "00508dc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050afe0",
      "incomplete_value": false,
      "site": "0050aff0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00508db0",
      "incomplete_value": false,
      "site": "00508dc0",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 18,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0050afac",
      "PARAM",
      [
        "storage",
        "002a6738",
        null,
        "string"
      ]
    ],
    [
      "0050afe0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0050afe4",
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
      "0050afac",
      "PARAM",
      [
        "storage",
        "002a7403",
        null,
        "string"
      ]
    ],
    [
      "0050afe0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0050afe4",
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

- 旧版 [`00508d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508a98.md#insn-00508d84) · [`00508dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508a98.md#insn-00508dc0) · [`00508b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508a98.md#insn-00508b24)
- 新版 [`0050afb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050acc8.md#insn-0050afb4) · [`0050aff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050acc8.md#insn-0050aff0) · [`0050ad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050acc8.md#insn-0050ad54)

~~~diff
- 00508d84 ["INT_ADD", "register:40f0:8", ["const:508d84:8", "const:4:8"]]
- 00508d84 ["CALL", null, ["callee:00440378:8"]]
+ 0050afb4 ["INT_ADD", "register:40f0:8", ["const:50afb4:8", "const:4:8"]]
+ 0050afb4 ["CALL", null, ["callee:00440378:8"]]
- 00508d84 bytes f1d4fc97
+ 0050afb4 bytes f1d4fc97
- 00508dc0 ["INT_ADD", "register:40f0:8", ["const:508dc0:8", "const:4:8"]]
- 00508dc0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050aff0 ["INT_ADD", "register:40f0:8", ["const:50aff0:8", "const:4:8"]]
+ 0050aff0 ["CALL", null, ["callee:00c5cb60:8"]]
- 00508dc0 bytes 20411d94
+ 0050aff0 bytes dc461d94
- 00508b24 ["INT_ADD", "register:40f0:8", ["const:508b24:8", "const:4:8"]]
- 00508b24 ["CALL", null, ["callee:00517910:8"]]
+ 0050ad54 ["INT_ADD", "register:40f0:8", ["const:50ad54:8", "const:4:8"]]
+ 0050ad54 ["CALL", null, ["callee:00517910:8"]]
- 00508b24 bytes ef320094
+ 0050ad54 bytes ef320094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1528a6ee4744309dbab3abee4fde8d3d"></a>

### [`00508f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508f98.md) → [`0050b1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b1c8.md) FUN_0050b1c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00508318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508318.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0050a548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050a/0050a548.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "0050b200",
      "incomplete_value": true,
      "site": "0050b204",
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
      "definition_site": "00508fd0",
      "incomplete_value": true,
      "site": "00508fd4",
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
      "0050b1f0",
      "READ",
      [
        "storage",
        "00c9c070",
        null,
        "pointer"
      ]
    ],
    [
      "0050b204",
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
      "0050b1f0",
      "READ",
      [
        "storage",
        "00c9fd90",
        null,
        "pointer"
      ]
    ],
    [
      "0050b204",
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

- 旧版 [`00508fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508f98.md#insn-00508fb4) · [`00508fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508f98.md#insn-00508fc0) · [`00508fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00508/00508f98.md#insn-00508fe8)
- 新版 [`0050b1e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b1c8.md#insn-0050b1e4) · [`0050b1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b1c8.md#insn-0050b1f0) · [`0050b218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b1c8.md#insn-0050b218)

~~~diff
- 00508fb4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0050b1e4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 00508fb4 bytes a83c0090
+ 0050b1e4 bytes a83c0090
- 00508fc0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:70:8"]]
- 00508fc0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0050b1f0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d90:8"]]
+ 0050b1f0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00508fc0 bytes 083940f9
+ 0050b1f0 bytes 08c946f9
- 00508fe8 ["INT_ADD", "register:40f0:8", ["const:508fe8:8", "const:4:8"]]
- 00508fe8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0050b218 ["INT_ADD", "register:40f0:8", ["const:50b218:8", "const:4:8"]]
+ 0050b218 ["CALL", null, ["callee:00c5cae0:8"]]
- 00508fe8 bytes 76401d94
+ 0050b218 bytes 32461d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc6e400e7d17e871f21653bb426f86c0"></a>

### [`005090b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005090b8.md) → [`0050b2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b2e8.md) _ZN5Botan14GeneralSubtreeC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.63% / 新版 96.63%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050b338",
      "incomplete_value": true,
      "site": "0050b338",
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
      "definition_site": "00509108",
      "incomplete_value": true,
      "site": "00509108",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050b338",
      "incomplete_value": true,
      "site": "0050b338",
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
      "definition_site": "00509108",
      "incomplete_value": true,
      "site": "00509108",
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
      "definition_site": "0050b5dc",
      "incomplete_value": false,
      "site": "0050b5e4",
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
            "const:9ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005093ac",
      "incomplete_value": false,
      "site": "005093b4",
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
            "const:d2b:8"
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
      "0050b314",
      "READ",
      [
        "storage",
        "00c9c480",
        null,
        "pointer"
      ]
    ],
    [
      "0050b31c",
      "READ",
      [
        "storage",
        "00c9c458",
        null,
        "pointer"
      ]
    ],
    [
      "0050b338",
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
      "0050b314",
      "READ",
      [
        "storage",
        "00ca01a0",
        null,
        "pointer"
      ]
    ],
    [
      "0050b31c",
      "READ",
      [
        "storage",
        "00ca0178",
        null,
        "pointer"
      ]
    ],
    [
      "0050b338",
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

- 旧版 [`005093b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005090b8.md#insn-005093b4) · [`005093f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005090b8.md#insn-005093f0) · [`005090dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005090b8.md#insn-005090dc)
- 新版 [`0050b5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b2e8.md#insn-0050b5e4) · [`0050b620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b2e8.md#insn-0050b620) · [`0050b30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b2e8.md#insn-0050b30c)

~~~diff
- 005093b4 ["INT_ADD", "register:40f0:8", ["const:5093b4:8", "const:4:8"]]
- 005093b4 ["CALL", null, ["callee:00440378:8"]]
+ 0050b5e4 ["INT_ADD", "register:40f0:8", ["const:50b5e4:8", "const:4:8"]]
+ 0050b5e4 ["CALL", null, ["callee:00440378:8"]]
- 005093b4 bytes 65d3fc97
+ 0050b5e4 bytes 65d3fc97
- 005093f0 ["INT_ADD", "register:40f0:8", ["const:5093f0:8", "const:4:8"]]
- 005093f0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050b620 ["INT_ADD", "register:40f0:8", ["const:50b620:8", "const:4:8"]]
+ 0050b620 ["CALL", null, ["callee:00c5cb60:8"]]
- 005093f0 bytes 943f1d94
+ 0050b620 bytes 50451d94
- 005090dc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0050b30c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005090dc bytes 883c00f0
+ 0050b30c bytes a83c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-631440082b5dee05a9ed9089e977150e"></a>

### [`005094dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005094dc.md) → [`0050b70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b70c.md) _ZNK5Botan14GeneralSubtree11encode_intoERNS_11DER_EncoderE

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
      "definition_site": "0050b74c",
      "incomplete_value": true,
      "site": "0050b760",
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
                "const:ce0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050951c",
      "incomplete_value": true,
      "site": "00509530",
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
                "const:60:8"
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
      "definition_site": "0050b750",
      "incomplete_value": true,
      "site": "0050b764",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00509520",
      "incomplete_value": true,
      "site": "00509534",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050b754",
      "incomplete_value": true,
      "site": "0050b768",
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
      "definition_site": "00509524",
      "incomplete_value": true,
      "site": "00509538",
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
      "0050b74c",
      "READ",
      [
        "storage",
        "002a2060",
        null,
        "string"
      ]
    ],
    [
      "0050b750",
      "READ",
      [
        "storage",
        "002a2070",
        null,
        "string"
      ]
    ],
    [
      "0050b754",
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
      "0050b74c",
      "READ",
      [
        "storage",
        "002a2ce0",
        null,
        "string"
      ]
    ],
    [
      "0050b750",
      "READ",
      [
        "storage",
        "002a2cf0",
        null,
        "string"
      ]
    ],
    [
      "0050b754",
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

- 旧版 [`00509574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005094dc.md#insn-00509574) · [`00509500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005094dc.md#insn-00509500) · [`0050950c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005094dc.md#insn-0050950c)
- 新版 [`0050b7a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b70c.md#insn-0050b7a4) · [`0050b730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b70c.md#insn-0050b730) · [`0050b73c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b70c.md#insn-0050b73c)

~~~diff
- 00509574 ["INT_ADD", "register:40f0:8", ["const:509574:8", "const:4:8"]]
- 00509574 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050b7a4 ["INT_ADD", "register:40f0:8", ["const:50b7a4:8", "const:4:8"]]
+ 0050b7a4 ["CALL", null, ["callee:00c5cb60:8"]]
- 00509574 bytes 333f1d94
+ 0050b7a4 bytes ef441d94
- 00509500 ["INT_ADD", "register:40f0:8", ["const:509500:8", "const:4:8"]]
- 00509500 ["CALL", null, ["callee:00c5cb40:8"]]
+ 0050b730 ["INT_ADD", "register:40f0:8", ["const:50b730:8", "const:4:8"]]
+ 0050b730 ["CALL", null, ["callee:00c5cb40:8"]]
- 00509500 bytes 483f1d94
+ 0050b730 bytes 04451d94
- 0050950c ["INT_ADD", "register:40f0:8", ["const:50950c:8", "const:4:8"]]
- 0050950c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0050b73c ["INT_ADD", "register:40f0:8", ["const:50b73c:8", "const:4:8"]]
+ 0050b73c ["CALL", null, ["callee:00c5cae0:8"]]
- 0050950c bytes 2d3f1d94
+ 0050b73c bytes e9441d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8106d5953fb330b545dd3eee7c819973"></a>

### [`005095c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005095c4.md) → [`0050b7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b7f4.md) _ZN5Botan14GeneralSubtree11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5aec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aec0.md) · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5e7e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7e0.md) · 呼出先 11件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.53% / 新版 97.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0050b89c",
      "incomplete_value": true,
      "site": "0050b89c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0050966c",
      "incomplete_value": true,
      "site": "0050966c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050b8ec",
      "incomplete_value": false,
      "site": "0050b8f4",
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
            "const:97d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005096bc",
      "incomplete_value": false,
      "site": "005096c4",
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
            "const:d1e:8"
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
      "definition_site": "0050b924",
      "incomplete_value": true,
      "site": "0050b930",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005096f4",
      "incomplete_value": true,
      "site": "00509700",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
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
      "0050b88c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0050b8ec",
      "PARAM",
      [
        "storage",
        "002a8d1e",
        null,
        "string"
      ]
    ],
    [
      "0050b920",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0050b88c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0050b8ec",
      "PARAM",
      [
        "storage",
        "002a997d",
        null,
        "string"
      ]
    ],
    [
      "0050b920",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050966c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005095c4.md#insn-0050966c) · [`005096c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005095c4.md#insn-005096c4) · [`00509700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/005095c4.md#insn-00509700)
- 新版 [`0050b89c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b7f4.md#insn-0050b89c) · [`0050b8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b7f4.md#insn-0050b8f4) · [`0050b930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b7f4.md#insn-0050b930)

~~~diff
- 0050966c ["COPY", "register:0:8", ["register:4048:8"]]
- 0050966c ["INT_ADD", "register:40f0:8", ["const:50966c:8", "const:4:8"]]
- 0050966c ["CALLIND", null, ["register:0:8"]]
+ 0050b89c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050b89c ["INT_ADD", "register:40f0:8", ["const:50b89c:8", "const:4:8"]]
+ 0050b89c ["CALLIND", null, ["register:0:8"]]
- 0050966c bytes 20013fd6
+ 0050b89c bytes 20013fd6
- 005096c4 ["INT_ADD", "register:40f0:8", ["const:5096c4:8", "const:4:8"]]
- 005096c4 ["CALL", null, ["callee:00440378:8"]]
+ 0050b8f4 ["INT_ADD", "register:40f0:8", ["const:50b8f4:8", "const:4:8"]]
+ 0050b8f4 ["CALL", null, ["callee:00440378:8"]]
- 005096c4 bytes a1d2fc97
+ 0050b8f4 bytes a1d2fc97
- 00509700 ["INT_ADD", "register:40f0:8", ["const:509700:8", "const:4:8"]]
- 00509700 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050b930 ["INT_ADD", "register:40f0:8", ["const:50b930:8", "const:4:8"]]
+ 0050b930 ["CALL", null, ["callee:00c5cb60:8"]]
- 00509700 bytes d03e1d94
+ 0050b930 bytes 8c441d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0907a3f9c334163290844b2931a4892"></a>

### [`00509768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509768.md) → [`0050b998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b998.md) FUN_0050b998

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0051b19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b19c.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59530.md)
- 新版 呼出元 1件 [`0051d3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d3cc.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ce50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.47% / 新版 92.47%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050ba04",
      "incomplete_value": true,
      "site": "0050ba08",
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
      "definition_site": "005097d4",
      "incomplete_value": true,
      "site": "005097d8",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050b9d4",
      "incomplete_value": false,
      "site": "0050b9d8",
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
            "const:72c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005097a4",
      "incomplete_value": false,
      "site": "005097a8",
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
            "const:acd:8"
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
      "definition_site": "0050ba90",
      "incomplete_value": false,
      "site": "0050ba98",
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
            "const:66e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00509860",
      "incomplete_value": false,
      "site": "00509868",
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
            "const:9b7:8"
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
      "0050b9d4",
      "PARAM",
      [
        "storage",
        "002a9acd",
        null,
        null
      ]
    ],
    [
      "0050b9e4",
      "PARAM",
      [
        "storage",
        "002a9acd",
        null,
        null
      ]
    ],
    [
      "0050b9fc",
      "READ",
      [
        "storage",
        "00c9c458",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0050b9d4",
      "PARAM",
      [
        "storage",
        "002aa72c",
        null,
        null
      ]
    ],
    [
      "0050b9e4",
      "PARAM",
      [
        "storage",
        "002aa72c",
        null,
        null
      ]
    ],
    [
      "0050b9fc",
      "READ",
      [
        "storage",
        "00ca0178",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005097a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509768.md#insn-005097a8) · [`00509868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509768.md#insn-00509868) · [`00509794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509768.md#insn-00509794)
- 新版 [`0050b9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b998.md#insn-0050b9d8) · [`0050ba98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b998.md#insn-0050ba98) · [`0050b9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050b998.md#insn-0050b9c4)

~~~diff
- 005097a8 ["INT_ADD", "register:40f0:8", ["const:5097a8:8", "const:4:8"]]
- 005097a8 ["CALL", null, ["callee:0045ba70:8"]]
+ 0050b9d8 ["INT_ADD", "register:40f0:8", ["const:50b9d8:8", "const:4:8"]]
+ 0050b9d8 ["CALL", null, ["callee:0045ba70:8"]]
- 005097a8 bytes 2640fd97
+ 0050b9d8 bytes 2640fd97
- 00509868 ["INT_ADD", "register:40f0:8", ["const:509868:8", "const:4:8"]]
- 00509868 ["CALL", null, ["callee:0045ba70:8"]]
+ 0050ba98 ["INT_ADD", "register:40f0:8", ["const:50ba98:8", "const:4:8"]]
+ 0050ba98 ["CALL", null, ["callee:0045ba70:8"]]
- 00509868 bytes f63ffd97
+ 0050ba98 bytes f63ffd97
- 00509794 ["INT_ADD", "register:40f0:8", ["const:509794:8", "const:4:8"]]
- 00509794 ["CALL", null, ["callee:00c5ce50:8"]]
+ 0050b9c4 ["INT_ADD", "register:40f0:8", ["const:50b9c4:8", "const:4:8"]]
+ 0050b9c4 ["CALL", null, ["callee:00c5ce50:8"]]
- 00509794 bytes 673f1d94
+ 0050b9c4 bytes 23451d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2db979e9938d1dda3d885cfe5f3b8ba"></a>

### [`00509918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509918.md) → [`0050bb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bb48.md) _ZN5Botan4OCSP7RequestC2ERKNS_16X509_CertificateES4_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0053d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d5a0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.87% / 新版 97.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050bb84",
      "incomplete_value": true,
      "site": "0050bb88",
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
      "definition_site": "00509954",
      "incomplete_value": true,
      "site": "00509958",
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
    "kind": "call_target",
    "new": {
      "definition_site": "0050bc08",
      "incomplete_value": true,
      "site": "0050bc08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005099d8",
      "incomplete_value": true,
      "site": "005099d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050bc74",
      "incomplete_value": false,
      "site": "0050bc7c",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00509a44",
      "incomplete_value": false,
      "site": "00509a4c",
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
            "const:e50:8"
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
      "0050bb80",
      "READ",
      [
        "storage",
        "00c9c410",
        null,
        "pointer"
      ]
    ],
    [
      "0050bb88",
      "DATA",
      [
        "storage",
        "00c68db8",
        null,
        "undefined1[72]"
      ]
    ],
    [
      "0050bbf8",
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
      "0050bb80",
      "READ",
      [
        "storage",
        "00ca0130",
        null,
        "pointer"
      ]
    ],
    [
      "0050bb88",
      "DATA",
      [
        "storage",
        "00c6c6d8",
        null,
        "undefined1[72]"
      ]
    ],
    [
      "0050bbf8",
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

- 旧版 [`005099d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509918.md#insn-005099d8) · [`00509a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509918.md#insn-00509a4c) · [`00509a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509918.md#insn-00509a88)
- 新版 [`0050bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bb48.md#insn-0050bc08) · [`0050bc7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bb48.md#insn-0050bc7c) · [`0050bcb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bb48.md#insn-0050bcb8)

~~~diff
- 005099d8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005099d8 ["INT_ADD", "register:40f0:8", ["const:5099d8:8", "const:4:8"]]
- 005099d8 ["CALLIND", null, ["register:0:8"]]
+ 0050bc08 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050bc08 ["INT_ADD", "register:40f0:8", ["const:50bc08:8", "const:4:8"]]
+ 0050bc08 ["CALLIND", null, ["register:0:8"]]
- 005099d8 bytes 20013fd6
+ 0050bc08 bytes 20013fd6
- 00509a4c ["INT_ADD", "register:40f0:8", ["const:509a4c:8", "const:4:8"]]
- 00509a4c ["CALL", null, ["callee:00440378:8"]]
+ 0050bc7c ["INT_ADD", "register:40f0:8", ["const:50bc7c:8", "const:4:8"]]
+ 0050bc7c ["CALL", null, ["callee:00440378:8"]]
- 00509a4c bytes bfd1fc97
+ 0050bc7c bytes bfd1fc97
- 00509a88 ["INT_ADD", "register:40f0:8", ["const:509a88:8", "const:4:8"]]
- 00509a88 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050bcb8 ["INT_ADD", "register:40f0:8", ["const:50bcb8:8", "const:4:8"]]
+ 0050bcb8 ["CALL", null, ["callee:00c5cb60:8"]]
- 00509a88 bytes ee3d1d94
+ 0050bcb8 bytes aa431d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff52f6ca106f4716dec3fc259ad438f6"></a>

### [`00509bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509bc4.md) → [`0050bdf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bdf4.md) FUN_0050bdf4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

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
      "definition_site": "0050be10",
      "incomplete_value": true,
      "site": "0050be14",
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
      "definition_site": "00509be0",
      "incomplete_value": true,
      "site": "00509be4",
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
    "kind": "store_value",
    "new": {
      "definition_site": "0050be50",
      "incomplete_value": true,
      "site": "0050be54",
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
      "definition_site": "00509c20",
      "incomplete_value": true,
      "site": "00509c24",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0050be08",
      "READ",
      [
        "storage",
        "00c9c410",
        null,
        "pointer"
      ]
    ],
    [
      "0050be14",
      "DATA",
      [
        "storage",
        "00c68db8",
        null,
        "undefined1[72]"
      ]
    ],
    [
      "0050be48",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0050be08",
      "READ",
      [
        "storage",
        "00ca0130",
        null,
        "pointer"
      ]
    ],
    [
      "0050be14",
      "DATA",
      [
        "storage",
        "00c6c6d8",
        null,
        "undefined1[72]"
      ]
    ],
    [
      "0050be48",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00509bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509bc4.md#insn-00509bd0) · [`00509bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509bc4.md#insn-00509bd8) · [`00509bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509bc4.md#insn-00509bf4)
- 新版 [`0050be00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bdf4.md#insn-0050be00) · [`0050be08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bdf4.md#insn-0050be08) · [`0050be24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bdf4.md#insn-0050be24)

~~~diff
- 00509bd0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0050be00 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00509bd0 bytes 883c00f0
+ 0050be00 bytes a83c00b0
- 00509bd8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:410:8"]]
- 00509bd8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0050be08 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:130:8"]]
+ 0050be08 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00509bd8 bytes 080942f9
+ 0050be08 bytes 089940f9
- 00509bf4 ["INT_ADD", "register:40f0:8", ["const:509bf4:8", "const:4:8"]]
- 00509bf4 ["CALL", null, ["callee:00c58950:8"]]
+ 0050be24 ["INT_ADD", "register:40f0:8", ["const:50be24:8", "const:4:8"]]
+ 0050be24 ["CALL", null, ["callee:00c58950:8"]]
- 00509bf4 bytes 0b2d1d94
+ 0050be24 bytes cb321d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba8f8075b8963fbf418a07a40d254cb5"></a>

### [`00509cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509cf4.md) → [`0050bf24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bf24.md) _ZNK5Botan4OCSP7Request10BER_encodeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5aee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aee0.md) · 呼出先 10件 [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 1件 [`00c5e800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e800.md) · 呼出先 10件 [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.36% / 新版 96.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0050bfd0",
      "incomplete_value": true,
      "site": "0050bfd0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00509da0",
      "incomplete_value": true,
      "site": "00509da0",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0050c0a4",
      "incomplete_value": true,
      "site": "0050c0a4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00509e74",
      "incomplete_value": true,
      "site": "00509e74",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 18,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0050bfc0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "0050c094",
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
      "0050bfc0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "0050c094",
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

- 旧版 [`00509da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509cf4.md#insn-00509da0) · [`00509e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509cf4.md#insn-00509e74) · [`00509d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509cf4.md#insn-00509d38)
- 新版 [`0050bfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bf24.md#insn-0050bfd0) · [`0050c0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bf24.md#insn-0050c0a4) · [`0050bf68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050b/0050bf24.md#insn-0050bf68)

~~~diff
- 00509da0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00509da0 ["INT_ADD", "register:40f0:8", ["const:509da0:8", "const:4:8"]]
- 00509da0 ["CALLIND", null, ["register:0:8"]]
+ 0050bfd0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050bfd0 ["INT_ADD", "register:40f0:8", ["const:50bfd0:8", "const:4:8"]]
+ 0050bfd0 ["CALLIND", null, ["register:0:8"]]
- 00509da0 bytes 20013fd6
+ 0050bfd0 bytes 20013fd6
- 00509e74 ["COPY", "register:0:8", ["register:4048:8"]]
- 00509e74 ["INT_ADD", "register:40f0:8", ["const:509e74:8", "const:4:8"]]
- 00509e74 ["CALLIND", null, ["register:0:8"]]
+ 0050c0a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050c0a4 ["INT_ADD", "register:40f0:8", ["const:50c0a4:8", "const:4:8"]]
+ 0050c0a4 ["CALLIND", null, ["register:0:8"]]
- 00509e74 bytes 20013fd6
+ 0050c0a4 bytes 20013fd6
- 00509d38 ["INT_ADD", "register:40f0:8", ["const:509d38:8", "const:4:8"]]
- 00509d38 ["CALL", null, ["callee:00c5d300:8"]]
+ 0050bf68 ["INT_ADD", "register:40f0:8", ["const:50bf68:8", "const:4:8"]]
+ 0050bf68 ["CALL", null, ["callee:00c5d300:8"]]
- 00509d38 bytes 2a3f1d94
+ 0050bf68 bytes e6441d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14c6d9423a007f68ef483615cec810e1"></a>

### [`00509f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md) → [`0050c1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c1b4.md) _ZN5Botan4OCSP8ResponseC2EPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 41件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a5cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md) [`004aede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aede4.md) [`0050acec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050a/0050acec.md)
- 新版 呼出元 0件  · 呼出先 41件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004a7d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7d1c.md) [`004a7f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7f20.md) [`004b1014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1014.md) [`0050cf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050cf1c.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.76% / 新版 94.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 10件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050c23c",
      "incomplete_value": true,
      "site": "0050c23c",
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
      "definition_site": "0050a00c",
      "incomplete_value": true,
      "site": "0050a00c",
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
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050c264",
      "incomplete_value": true,
      "site": "0050c264",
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
      "definition_site": "0050a034",
      "incomplete_value": true,
      "site": "0050a034",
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
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050c290",
      "incomplete_value": true,
      "site": "0050c290",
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
      "definition_site": "0050a060",
      "incomplete_value": true,
      "site": "0050a060",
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
      "0050c230",
      "READ",
      [
        "storage",
        "00c9c0e0",
        null,
        "pointer"
      ]
    ],
    [
      "0050c23c",
      "DATA",
      [
        "storage",
        "00c676a8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050c24c",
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
      "0050c230",
      "READ",
      [
        "storage",
        "00c9fe00",
        null,
        "pointer"
      ]
    ],
    [
      "0050c23c",
      "DATA",
      [
        "storage",
        "00c6afc8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050c24c",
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

- 旧版 [`0050a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md#insn-0050a100) · [`0050a1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md#insn-0050a1bc) · [`0050a2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md#insn-0050a2ec)
- 新版 [`0050c330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c1b4.md#insn-0050c330) · [`0050c3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c1b4.md#insn-0050c3ec) · [`0050c51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c1b4.md#insn-0050c51c)

~~~diff
- 0050a100 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050a100 ["INT_ADD", "register:40f0:8", ["const:50a100:8", "const:4:8"]]
- 0050a100 ["CALLIND", null, ["register:0:8"]]
+ 0050c330 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050c330 ["INT_ADD", "register:40f0:8", ["const:50c330:8", "const:4:8"]]
+ 0050c330 ["CALLIND", null, ["register:0:8"]]
- 0050a100 bytes 20013fd6
+ 0050c330 bytes 20013fd6
- 0050a1bc ["COPY", "register:0:8", ["register:4048:8"]]
- 0050a1bc ["INT_ADD", "register:40f0:8", ["const:50a1bc:8", "const:4:8"]]
- 0050a1bc ["CALLIND", null, ["register:0:8"]]
+ 0050c3ec ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050c3ec ["INT_ADD", "register:40f0:8", ["const:50c3ec:8", "const:4:8"]]
+ 0050c3ec ["CALLIND", null, ["register:0:8"]]
- 0050a1bc bytes 20013fd6
+ 0050c3ec bytes 20013fd6
- 0050a2ec ["COPY", "register:0:8", ["register:4048:8"]]
- 0050a2ec ["INT_ADD", "register:40f0:8", ["const:50a2ec:8", "const:4:8"]]
- 0050a2ec ["CALLIND", null, ["register:0:8"]]
+ 0050c51c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050c51c ["INT_ADD", "register:40f0:8", ["const:50c51c:8", "const:4:8"]]
+ 0050c51c ["CALLIND", null, ["register:0:8"]]
- 0050a2ec bytes 20013fd6
+ 0050c51c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73b91d80cfedf78e1bca42e8e29f0b23"></a>

### [`0050acec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050a/0050acec.md) → [`0050cf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050cf1c.md) FUN_0050cf1c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00509f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`0050c1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c1b4.md) · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.57% / 新版 98.57%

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
      "definition_site": "0050d024",
      "incomplete_value": true,
      "site": "0050d02c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050adf4",
      "incomplete_value": true,
      "site": "0050adfc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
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
      "definition_site": "0050d020",
      "incomplete_value": false,
      "site": "0050d02c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0050adf0",
      "incomplete_value": false,
      "site": "0050adfc",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "0050d020",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0050d024",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ],
    [
      "0050d024",
      "PARAM",
      [
        "storage",
        "00c675f0",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "0050d020",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0050d024",
      "READ",
      [
        "storage",
        "00c9fda0",
        null,
        "pointer"
      ]
    ],
    [
      "0050d024",
      "PARAM",
      [
        "storage",
        "00c6af10",
        "_ZTIN5Botan14Decoding_ErrorE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050adfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050a/0050acec.md#insn-0050adfc) · [`0050ad24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050a/0050acec.md#insn-0050ad24) · [`0050ad34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050a/0050acec.md#insn-0050ad34)
- 新版 [`0050d02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050cf1c.md#insn-0050d02c) · [`0050cf54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050cf1c.md#insn-0050cf54) · [`0050cf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050cf1c.md#insn-0050cf64)

~~~diff
- 0050adfc ["INT_ADD", "register:40f0:8", ["const:50adfc:8", "const:4:8"]]
- 0050adfc ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050d02c ["INT_ADD", "register:40f0:8", ["const:50d02c:8", "const:4:8"]]
+ 0050d02c ["CALL", null, ["callee:00c5cb60:8"]]
- 0050adfc bytes 11391d94
+ 0050d02c bytes cd3e1d94
- 0050ad24 ["INT_ADD", "register:40f0:8", ["const:50ad24:8", "const:4:8"]]
- 0050ad24 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 0050cf54 ["INT_ADD", "register:40f0:8", ["const:50cf54:8", "const:4:8"]]
+ 0050cf54 ["CALL", null, ["callee:00c5d2e0:8"]]
- 0050ad24 bytes 273b1d94
+ 0050cf54 bytes e3401d94
- 0050ad34 ["INT_ADD", "register:40f0:8", ["const:50ad34:8", "const:4:8"]]
- 0050ad34 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050cf64 ["INT_ADD", "register:40f0:8", ["const:50cf64:8", "const:4:8"]]
+ 0050cf64 ["CALL", null, ["callee:00c5cb00:8"]]
- 0050ad34 bytes 2b391d94
+ 0050cf64 bytes e73e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cbffacaa93ead7ffdf9ca0a645394d39"></a>

### [`0050b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b1e8.md) → [`0050d418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d418.md) _ZN5Botan11BER_Decoder11decode_listINS_4OCSP14SingleResponseEEERS0_RNSt6__ndk16vectorIT_NS5_9allocatorIS7_EEEENS_8ASN1_TagESC_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5af10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af10.md) · 呼出先 10件 [`0050d224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d224.md) [`00549bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549bf8.md) [`00549dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549dfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e830.md) · 呼出先 10件 [`0050f454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f454.md) [`0054be28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054be28.md) [`0054c02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054c02c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.53% / 新版 90.53%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050d55c",
      "incomplete_value": true,
      "site": "0050d55c",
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
      "definition_site": "0050b32c",
      "incomplete_value": true,
      "site": "0050b32c",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050d57c",
      "incomplete_value": true,
      "site": "0050d57c",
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
      "definition_site": "0050b34c",
      "incomplete_value": true,
      "site": "0050b34c",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050d578",
      "incomplete_value": true,
      "site": "0050d588",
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
      "definition_site": "0050b348",
      "incomplete_value": true,
      "site": "0050b358",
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
      "0050d46c",
      "READ",
      [
        "storage",
        "00c9c490",
        null,
        "pointer"
      ]
    ],
    [
      "0050d470",
      "READ",
      [
        "storage",
        "00c9c498",
        null,
        "pointer"
      ]
    ],
    [
      "0050d474",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "0050d46c",
      "READ",
      [
        "storage",
        "00ca01b0",
        null,
        "pointer"
      ]
    ],
    [
      "0050d470",
      "READ",
      [
        "storage",
        "00ca01b8",
        null,
        "pointer"
      ]
    ],
    [
      "0050d474",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b1e8.md#insn-0050b3b0) · [`0050b444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b1e8.md#insn-0050b444) · [`0050b22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b1e8.md#insn-0050b22c)
- 新版 [`0050d5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d418.md#insn-0050d5e0) · [`0050d674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d418.md#insn-0050d674) · [`0050d45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d418.md#insn-0050d45c)

~~~diff
- 0050b3b0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050b3b0 ["INT_ADD", "register:40f0:8", ["const:50b3b0:8", "const:4:8"]]
- 0050b3b0 ["CALLIND", null, ["register:0:8"]]
+ 0050d5e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050d5e0 ["INT_ADD", "register:40f0:8", ["const:50d5e0:8", "const:4:8"]]
+ 0050d5e0 ["CALLIND", null, ["register:0:8"]]
- 0050b3b0 bytes 20013fd6
+ 0050d5e0 bytes 20013fd6
- 0050b444 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050b444 ["INT_ADD", "register:40f0:8", ["const:50b444:8", "const:4:8"]]
- 0050b444 ["CALLIND", null, ["register:0:8"]]
+ 0050d674 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050d674 ["INT_ADD", "register:40f0:8", ["const:50d674:8", "const:4:8"]]
+ 0050d674 ["CALLIND", null, ["register:0:8"]]
- 0050b444 bytes 20013fd6
+ 0050d674 bytes 20013fd6
- 0050b22c ["INT_ADD", "register:40f0:8", ["const:50b22c:8", "const:4:8"]]
- 0050b22c ["CALL", null, ["callee:00c5d350:8"]]
+ 0050d45c ["INT_ADD", "register:40f0:8", ["const:50d45c:8", "const:4:8"]]
+ 0050d45c ["CALL", null, ["callee:00c5d350:8"]]
- 0050b22c bytes 013a1d94
+ 0050d45c bytes bd3f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-012baaddfc24a37ed330dc6ca3b30241"></a>

### [`0050b834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b834.md) → [`0050da64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050da64.md) _ZNK5Botan4OCSP8Response16verify_signatureERKNS_16X509_CertificateE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5af30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af30.md) · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6f8c.md) [`00547e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547e84.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md) [`00547ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547ee0.md)
- 新版 呼出元 1件 [`00c5e850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e850.md) · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004a91bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a91bc.md) [`0054a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a0b4.md) [`0054a10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a10c.md) [`0054a110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a110.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 98.95% / 新版 98.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "0050dab4",
      "incomplete_value": false,
      "site": "0050dab4",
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
      "definition_site": "0050b884",
      "incomplete_value": false,
      "site": "0050b884",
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
      "0050dab4",
      "DATA",
      [
        "storage",
        "00c6b9e0",
        null,
        "undefined *"
      ]
    ],
    [
      "0050daf8",
      "READ",
      [
        "storage",
        "00c6ba00",
        null,
        "pointer"
      ]
    ],
    [
      "0050daf8",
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
      "0050dab4",
      "DATA",
      [
        "storage",
        "00c6f300",
        null,
        "undefined *"
      ]
    ],
    [
      "0050daf8",
      "READ",
      [
        "storage",
        "00c6f320",
        null,
        "pointer"
      ]
    ],
    [
      "0050daf8",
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

- 旧版 [`0050b864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b834.md#insn-0050b864) · [`0050b874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b834.md#insn-0050b874) · [`0050b878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b834.md#insn-0050b878)
- 新版 [`0050da94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050da64.md#insn-0050da94) · [`0050daa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050da64.md#insn-0050daa4) · [`0050daa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050da64.md#insn-0050daa8)

~~~diff
- 0050b864 ["INT_ADD", "register:40f0:8", ["const:50b864:8", "const:4:8"]]
- 0050b864 ["CALL", null, ["callee:00c5e860:8"]]
+ 0050da94 ["INT_ADD", "register:40f0:8", ["const:50da94:8", "const:4:8"]]
+ 0050da94 ["CALL", null, ["callee:00c5e860:8"]]
- 0050b864 bytes b73d1d94
+ 0050da94 bytes 73431d94
- 0050b874 ["INT_ADD", "register:40f0:8", ["const:50b874:8", "const:4:8"]]
- 0050b874 ["CALL", null, ["callee:00c5d500:8"]]
+ 0050daa4 ["INT_ADD", "register:40f0:8", ["const:50daa4:8", "const:4:8"]]
+ 0050daa4 ["CALL", null, ["callee:00c5d500:8"]]
- 0050b874 bytes db381d94
+ 0050daa4 bytes 973e1d94
- 0050b878 ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 0050daa8 ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 0050b878 bytes 083b0090
+ 0050daa8 bytes 083b00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9596ec12694ba8e2d35e0cfd852f272d"></a>

### [`0050bc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050bc5c.md) → [`0050de8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050de8c.md) _ZNK5Botan4OCSP8Response15check_signatureERKNSt6__ndk16vectorIPNS_17Certificate_StoreENS2_9allocatorIS5_EEEERKNS3_INS2_10shared_ptrIKNS_16X5

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5af50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af50.md) · 呼出先 13件 [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5e870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e870.md) · 呼出先 13件 [`0053d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d5a0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.35% / 新版 97.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050e190",
      "incomplete_value": true,
      "site": "0050e19c",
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
      "definition_site": "0050bf60",
      "incomplete_value": true,
      "site": "0050bf6c",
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
    "ordinal": 25,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050e324",
      "incomplete_value": true,
      "site": "0050e328",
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
      "definition_site": "0050c0f4",
      "incomplete_value": true,
      "site": "0050c0f8",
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
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050e358",
      "incomplete_value": true,
      "site": "0050e35c",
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
      "definition_site": "0050c128",
      "incomplete_value": true,
      "site": "0050c12c",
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
      "0050e190",
      "READ",
      [
        "storage",
        "002b4caa",
        null,
        "string"
      ]
    ],
    [
      "0050e31c",
      "READ",
      [
        "storage",
        "00c9c408",
        null,
        "pointer"
      ]
    ],
    [
      "0050e328",
      "DATA",
      [
        "storage",
        "00c6ba70",
        null,
        "undefined1[56]"
      ]
    ]
  ],
  "added": [
    [
      "0050e190",
      "READ",
      [
        "storage",
        "002b5a69",
        null,
        "string"
      ]
    ],
    [
      "0050e31c",
      "READ",
      [
        "storage",
        "00ca0128",
        null,
        "pointer"
      ]
    ],
    [
      "0050e328",
      "DATA",
      [
        "storage",
        "00c6f390",
        null,
        "undefined1[56]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050bce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050bc5c.md#insn-0050bce0) · [`0050bd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050bc5c.md#insn-0050bd00) · [`0050bd18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050bc5c.md#insn-0050bd18)
- 新版 [`0050df10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050de8c.md#insn-0050df10) · [`0050df30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050de8c.md#insn-0050df30) · [`0050df48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050de8c.md#insn-0050df48)

~~~diff
- 0050bce0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050bce0 ["INT_ADD", "register:40f0:8", ["const:50bce0:8", "const:4:8"]]
- 0050bce0 ["CALLIND", null, ["register:0:8"]]
+ 0050df10 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050df10 ["INT_ADD", "register:40f0:8", ["const:50df10:8", "const:4:8"]]
+ 0050df10 ["CALLIND", null, ["register:0:8"]]
- 0050bce0 bytes 20013fd6
+ 0050df10 bytes 20013fd6
- 0050bd00 ["INT_ADD", "register:40f0:8", ["const:50bd00:8", "const:4:8"]]
- 0050bd00 ["CALL", null, ["callee:00c58950:8"]]
+ 0050df30 ["INT_ADD", "register:40f0:8", ["const:50df30:8", "const:4:8"]]
+ 0050df30 ["CALL", null, ["callee:00c58950:8"]]
- 0050bd00 bytes c8241d94
+ 0050df30 bytes 882a1d94
- 0050bd18 ["INT_ADD", "register:40f0:8", ["const:50bd18:8", "const:4:8"]]
- 0050bd18 ["CALL", null, ["callee:00c58950:8"]]
+ 0050df48 ["INT_ADD", "register:40f0:8", ["const:50df48:8", "const:4:8"]]
+ 0050df48 ["CALL", null, ["callee:00c58950:8"]]
- 0050bd18 bytes c2241d94
+ 0050df48 bytes 822a1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c656e08350fc8e85ad3e3b56dd8a67af"></a>

### [`0050c234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c234.md) → [`0050e464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e464.md) _ZNK5Botan16X509_Certificate33subject_public_key_bitstring_sha1Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5af60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af60.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5e880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e880.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.00% / 新版 96.00%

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
      "definition_site": "0050e4dc",
      "incomplete_value": false,
      "site": "0050e4e4",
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
            "const:f05:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050c2ac",
      "incomplete_value": false,
      "site": "0050c2b4",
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
            "const:239:8"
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
      "definition_site": "0050e518",
      "incomplete_value": true,
      "site": "0050e524",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0050c2e8",
      "incomplete_value": true,
      "site": "0050c2f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0050e514",
      "incomplete_value": false,
      "site": "0050e524",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0050c2e4",
      "incomplete_value": false,
      "site": "0050c2f4",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 5,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0050e4dc",
      "PARAM",
      [
        "storage",
        "002c1239",
        null,
        "string"
      ]
    ],
    [
      "0050e514",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0050e518",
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
      "0050e4dc",
      "PARAM",
      [
        "storage",
        "002c1f05",
        null,
        "string"
      ]
    ],
    [
      "0050e514",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0050e518",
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

- 旧版 [`0050c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c234.md#insn-0050c2b4) · [`0050c2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c234.md#insn-0050c2f4) · [`0050c258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c234.md#insn-0050c258)
- 新版 [`0050e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e464.md#insn-0050e4e4) · [`0050e524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e464.md#insn-0050e524) · [`0050e488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e464.md#insn-0050e488)

~~~diff
- 0050c2b4 ["INT_ADD", "register:40f0:8", ["const:50c2b4:8", "const:4:8"]]
- 0050c2b4 ["CALL", null, ["callee:00440378:8"]]
+ 0050e4e4 ["INT_ADD", "register:40f0:8", ["const:50e4e4:8", "const:4:8"]]
+ 0050e4e4 ["CALL", null, ["callee:00440378:8"]]
- 0050c2b4 bytes a5c7fc97
+ 0050e4e4 bytes a5c7fc97
- 0050c2f4 ["INT_ADD", "register:40f0:8", ["const:50c2f4:8", "const:4:8"]]
- 0050c2f4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050e524 ["INT_ADD", "register:40f0:8", ["const:50e524:8", "const:4:8"]]
+ 0050e524 ["CALL", null, ["callee:00c5cb60:8"]]
- 0050c2f4 bytes d3331d94
+ 0050e524 bytes 8f391d94
- 0050c258 ["INT_ADD", "register:40f0:8", ["const:50c258:8", "const:4:8"]]
- 0050c258 ["CALL", null, ["callee:00c5e640:8"]]
+ 0050e488 ["INT_ADD", "register:40f0:8", ["const:50e488:8", "const:4:8"]]
+ 0050e488 ["CALL", null, ["callee:00c5e640:8"]]
- 0050c258 bytes b23a1d94
+ 0050e488 bytes 6e401d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1dea9fd133dc8aaa70d53385b453547"></a>

### [`0050c4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c4a8.md) → [`0050e6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e6d8.md) _ZNK5Botan4OCSP8Response10status_forERKNS_16X509_CertificateES4_NSt6__ndk16chrono10time_pointINS6_12system_clockENS6_8durationIxNS5_5ratioIL

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5af80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af80.md) · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md) [`00c5ada0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ada0.md) [`00c5af90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af90.md)
- 新版 呼出元 1件 [`00c5e8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e8a0.md) · 呼出先 4件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md) [`00c5e6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6c0.md) [`00c5e8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e8b0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.20% / 新版 96.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050e798",
      "incomplete_value": true,
      "site": "0050e7a0",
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
      "definition_site": "0050c568",
      "incomplete_value": true,
      "site": "0050c570",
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
      "0050e78c",
      "READ",
      [
        "storage",
        "00c9c0e0",
        null,
        "pointer"
      ]
    ],
    [
      "0050e7a0",
      "DATA",
      [
        "storage",
        "00c676a8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050e7dc",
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
      "0050e78c",
      "READ",
      [
        "storage",
        "00c9fe00",
        null,
        "pointer"
      ]
    ],
    [
      "0050e7a0",
      "DATA",
      [
        "storage",
        "00c6afc8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050e7dc",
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

- 旧版 [`0050c4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c4a8.md#insn-0050c4f0) · [`0050c538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c4a8.md#insn-0050c538) · [`0050c550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050c4a8.md#insn-0050c550)
- 新版 [`0050e720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e6d8.md#insn-0050e720) · [`0050e768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e6d8.md#insn-0050e768) · [`0050e780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050e6d8.md#insn-0050e780)

~~~diff
- 0050c4f0 ["INT_ADD", "register:40f0:8", ["const:50c4f0:8", "const:4:8"]]
- 0050c4f0 ["CALL", null, ["callee:00c5e8b0:8"]]
+ 0050e720 ["INT_ADD", "register:40f0:8", ["const:50e720:8", "const:4:8"]]
+ 0050e720 ["CALL", null, ["callee:00c5e8b0:8"]]
- 0050c4f0 bytes a83a1d94
+ 0050e720 bytes 64401d94
- 0050c538 ["INT_ADD", "register:40f0:8", ["const:50c538:8", "const:4:8"]]
- 0050c538 ["CALL", null, ["callee:00c5e6c0:8"]]
+ 0050e768 ["INT_ADD", "register:40f0:8", ["const:50e768:8", "const:4:8"]]
+ 0050e768 ["CALL", null, ["callee:00c5e6c0:8"]]
- 0050c538 bytes 1a3a1d94
+ 0050e768 bytes d63f1d94
- 0050c550 ["COPY", "register:4098:8", ["const:c9c000:8"]]
+ 0050e780 ["COPY", "register:4098:8", ["const:c9f000:8"]]
- 0050c550 bytes 933c0090
+ 0050e780 bytes 933c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a0623d6b9e03fc9ac14b7c14ac44906"></a>

### [`0050ca28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050ca28.md) → [`0050ec58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050ec58.md) _ZN5Botan4OCSP6CertIDC2ERKNS_16X509_CertificateERKNS_6BigIntE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5aed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aed0.md) · 呼出先 14件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5e7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7f0.md) · 呼出先 14件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00545c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545c7c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050eca4",
      "incomplete_value": true,
      "site": "0050ecb0",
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
      "definition_site": "0050ca74",
      "incomplete_value": true,
      "site": "0050ca80",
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
      "definition_site": "0050ecb4",
      "incomplete_value": true,
      "site": "0050ecb4",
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
      "definition_site": "0050ca84",
      "incomplete_value": true,
      "site": "0050ca84",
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
      "definition_site": "0050eee8",
      "incomplete_value": true,
      "site": "0050eee8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
      "definition_site": "0050ccb8",
      "incomplete_value": true,
      "site": "0050ccb8",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40d8:8"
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
    "ordinal": 20,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "0050ec94",
      "READ",
      [
        "storage",
        "00c9c498",
        null,
        "pointer"
      ]
    ],
    [
      "0050ec98",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "0050ecb0",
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
      "0050ec94",
      "READ",
      [
        "storage",
        "00ca01b8",
        null,
        "pointer"
      ]
    ],
    [
      "0050ec98",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "0050ecb0",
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

- 旧版 [`0050ccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050ca28.md#insn-0050ccb8) · [`0050cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050ca28.md#insn-0050cda0) · [`0050ca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050c/0050ca28.md#insn-0050ca4c)
- 新版 [`0050eee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050ec58.md#insn-0050eee8) · [`0050efd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050ec58.md#insn-0050efd0) · [`0050ec7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050e/0050ec58.md#insn-0050ec7c)

~~~diff
- 0050ccb8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050ccb8 ["INT_ADD", "register:40f0:8", ["const:50ccb8:8", "const:4:8"]]
- 0050ccb8 ["CALLIND", null, ["register:0:8"]]
+ 0050eee8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050eee8 ["INT_ADD", "register:40f0:8", ["const:50eee8:8", "const:4:8"]]
+ 0050eee8 ["CALLIND", null, ["register:0:8"]]
- 0050ccb8 bytes 20013fd6
+ 0050eee8 bytes 20013fd6
- 0050cda0 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050cda0 ["INT_ADD", "register:40f0:8", ["const:50cda0:8", "const:4:8"]]
- 0050cda0 ["CALLIND", null, ["register:0:8"]]
+ 0050efd0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050efd0 ["INT_ADD", "register:40f0:8", ["const:50efd0:8", "const:4:8"]]
+ 0050efd0 ["CALLIND", null, ["register:0:8"]]
- 0050cda0 bytes 20013fd6
+ 0050efd0 bytes 20013fd6
- 0050ca4c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 0050ec7c ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 0050ca4c bytes 893c0090
+ 0050ec7c bytes 893c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67ecd6f85008befb541c1faf2d864870"></a>

### [`0050d13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d13c.md) → [`0050f36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f36c.md) _ZNK5Botan4OCSP14SingleResponse11encode_intoERNS_11DER_EncoderE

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
      "definition_site": "0050f3ac",
      "incomplete_value": true,
      "site": "0050f3c0",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:ecd:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050d17c",
      "incomplete_value": true,
      "site": "0050d190",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:201:8"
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
      "definition_site": "0050f3b0",
      "incomplete_value": true,
      "site": "0050f3c4",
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
      "definition_site": "0050d180",
      "incomplete_value": true,
      "site": "0050d194",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050f3b4",
      "incomplete_value": true,
      "site": "0050f3c8",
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
      "definition_site": "0050d184",
      "incomplete_value": true,
      "site": "0050d198",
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
      "0050f3ac",
      "READ",
      [
        "storage",
        "002c1201",
        null,
        "string"
      ]
    ],
    [
      "0050f3b0",
      "READ",
      [
        "storage",
        "002c120c",
        null,
        "string"
      ]
    ],
    [
      "0050f3b4",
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
      "0050f3ac",
      "READ",
      [
        "storage",
        "002c1ecd",
        null,
        "string"
      ]
    ],
    [
      "0050f3b0",
      "READ",
      [
        "storage",
        "002c1ed8",
        null,
        "string"
      ]
    ],
    [
      "0050f3b4",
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

- 旧版 [`0050d1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d13c.md#insn-0050d1d4) · [`0050d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d13c.md#insn-0050d160) · [`0050d16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d13c.md#insn-0050d16c)
- 新版 [`0050f404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f36c.md#insn-0050f404) · [`0050f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f36c.md#insn-0050f390) · [`0050f39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f36c.md#insn-0050f39c)

~~~diff
- 0050d1d4 ["INT_ADD", "register:40f0:8", ["const:50d1d4:8", "const:4:8"]]
- 0050d1d4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 0050f404 ["INT_ADD", "register:40f0:8", ["const:50f404:8", "const:4:8"]]
+ 0050f404 ["CALL", null, ["callee:00c5cb60:8"]]
- 0050d1d4 bytes 1b301d94
+ 0050f404 bytes d7351d94
- 0050d160 ["INT_ADD", "register:40f0:8", ["const:50d160:8", "const:4:8"]]
- 0050d160 ["CALL", null, ["callee:00c5cb40:8"]]
+ 0050f390 ["INT_ADD", "register:40f0:8", ["const:50f390:8", "const:4:8"]]
+ 0050f390 ["CALL", null, ["callee:00c5cb40:8"]]
- 0050d160 bytes 30301d94
+ 0050f390 bytes ec351d94
- 0050d16c ["INT_ADD", "register:40f0:8", ["const:50d16c:8", "const:4:8"]]
- 0050d16c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0050f39c ["INT_ADD", "register:40f0:8", ["const:50f39c:8", "const:4:8"]]
+ 0050f39c ["CALL", null, ["callee:00c5cae0:8"]]
- 0050d16c bytes 15301d94
+ 0050f39c bytes d1351d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af83050f3d578bf0348651a93811cae2"></a>

### [`0050d224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d224.md) → [`0050f454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f454.md) _ZN5Botan4OCSP14SingleResponse11decode_fromERNS_11BER_DecoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`0050b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b1e8.md) · 呼出先 10件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a30.md)
- 新版 呼出元 1件 [`0050d418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d418.md) · 呼出先 10件 [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d350.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.97% / 新版 94.97%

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
      "definition_site": "0050f49c",
      "incomplete_value": true,
      "site": "0050f49c",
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
      "definition_site": "0050d26c",
      "incomplete_value": true,
      "site": "0050d26c",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050f524",
      "incomplete_value": true,
      "site": "0050f524",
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
      "definition_site": "0050d2f4",
      "incomplete_value": true,
      "site": "0050d2f4",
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
    "ordinal": 28,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0050f60c",
      "incomplete_value": true,
      "site": "0050f60c",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c8:8"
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
      "definition_site": "0050d3dc",
      "incomplete_value": true,
      "site": "0050d3dc",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40c8:8"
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
      "0050f488",
      "READ",
      [
        "storage",
        "00c9c440",
        null,
        "pointer"
      ]
    ],
    [
      "0050f49c",
      "DATA",
      [
        "storage",
        "00c69bf0",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050f514",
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
      "0050f488",
      "READ",
      [
        "storage",
        "00ca0160",
        null,
        "pointer"
      ]
    ],
    [
      "0050f49c",
      "DATA",
      [
        "storage",
        "00c6d510",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "0050f514",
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

- 旧版 [`0050d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d224.md#insn-0050d3dc) · [`0050d464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d224.md#insn-0050d464) · [`0050d244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d224.md#insn-0050d244)
- 新版 [`0050f60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f454.md#insn-0050f60c) · [`0050f694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f454.md#insn-0050f694) · [`0050f474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f454.md#insn-0050f474)

~~~diff
- 0050d3dc ["COPY", "register:0:8", ["register:4048:8"]]
- 0050d3dc ["INT_ADD", "register:40f0:8", ["const:50d3dc:8", "const:4:8"]]
- 0050d3dc ["CALLIND", null, ["register:0:8"]]
+ 0050f60c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050f60c ["INT_ADD", "register:40f0:8", ["const:50f60c:8", "const:4:8"]]
+ 0050f60c ["CALLIND", null, ["register:0:8"]]
- 0050d3dc bytes 20013fd6
+ 0050f60c bytes 20013fd6
- 0050d464 ["COPY", "register:0:8", ["register:4040:8"]]
- 0050d464 ["INT_ADD", "register:40f0:8", ["const:50d464:8", "const:4:8"]]
- 0050d464 ["CALLIND", null, ["register:0:8"]]
+ 0050f694 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0050f694 ["INT_ADD", "register:40f0:8", ["const:50f694:8", "const:4:8"]]
+ 0050f694 ["CALLIND", null, ["register:0:8"]]
- 0050d464 bytes 00013fd6
+ 0050f694 bytes 00013fd6
- 0050d244 ["COPY", "register:40a0:8", ["const:c9c000:8"]]
+ 0050f474 ["COPY", "register:40a0:8", ["const:ca0000:8"]]
- 0050d244 bytes 743c00f0
+ 0050f474 bytes 943c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d7b813900b40930e50c7c81bbb70660"></a>

### [`0050d6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d6b4.md) → [`0050f8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f8e4.md) _ZNK5Botan14PKCS10_Request9PEM_labelEv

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
      "definition_site": "0050f8f0",
      "incomplete_value": true,
      "site": "0050f904",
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
                "const:ce9:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050d6c0",
      "incomplete_value": true,
      "site": "0050d6d4",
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
                "const:69:8"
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
      "0050f8f0",
      "READ",
      [
        "storage",
        "0029f069",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "0050f8f0",
      "READ",
      [
        "storage",
        "0029fce9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050d6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d6b4.md#insn-0050d6b8)
- 新版 [`0050f8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f8e4.md#insn-0050f8e8)

~~~diff
- 0050d6b8 ["COPY", "tmp:0:8", ["const:69:8"]]
- 0050d6b8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 0050d6b8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 0050d6b8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 0050f8e8 ["COPY", "tmp:0:8", ["const:ce9:8"]]
+ 0050f8e8 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 0050f8e8 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 0050f8e8 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 0050d6b8 bytes 4aa50191
+ 0050f8e8 bytes 4aa53391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d8a0a6ef78b669f5d68ef7777f50836"></a>

### [`0050d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d6e0.md) → [`0050f910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f910.md) _ZNK5Botan14PKCS10_Request20alternate_PEM_labelsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 78.95% / 新版 78.95%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050f944",
      "incomplete_value": true,
      "site": "0050f954",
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
                "const:76c:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050d714",
      "incomplete_value": true,
      "site": "0050d724",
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
                "const:9ca:8"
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
      "definition_site": "0050f958",
      "incomplete_value": true,
      "site": "0050f958",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050d728",
      "incomplete_value": true,
      "site": "0050d728",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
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
      "definition_site": "0050f94c",
      "incomplete_value": true,
      "site": "0050f95c",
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
      "definition_site": "0050d71c",
      "incomplete_value": true,
      "site": "0050d72c",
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
      "0050f944",
      "READ",
      [
        "storage",
        "002bd9ca",
        null,
        "string"
      ]
    ],
    [
      "0050f948",
      "READ",
      [
        "storage",
        "002bd9d9",
        null,
        "string"
      ]
    ],
    [
      "0050f94c",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "0050f944",
      "READ",
      [
        "storage",
        "002be76c",
        null,
        "string"
      ]
    ],
    [
      "0050f948",
      "READ",
      [
        "storage",
        "002be77b",
        null,
        "string"
      ]
    ],
    [
      "0050f94c",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050d704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d6e0.md#insn-0050d704) · [`0050d708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d6e0.md#insn-0050d708) · [`0050d70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d6e0.md#insn-0050d70c)
- 新版 [`0050f934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f910.md#insn-0050f934) · [`0050f938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f910.md#insn-0050f938) · [`0050f93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f910.md#insn-0050f93c)

~~~diff
- 0050d704 ["INT_ADD", "register:40f0:8", ["const:50d704:8", "const:4:8"]]
- 0050d704 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0050f934 ["INT_ADD", "register:40f0:8", ["const:50f934:8", "const:4:8"]]
+ 0050f934 ["CALL", null, ["callee:00c5cae0:8"]]
- 0050d704 bytes af2e1d94
+ 0050f934 bytes 6b341d94
- 0050d708 ["COPY", "register:4040:8", ["const:2bd000:8"]]
+ 0050f938 ["COPY", "register:4040:8", ["const:2be000:8"]]
- 0050d708 bytes 88edff90
+ 0050f938 bytes 68edfff0
- 0050d70c ["COPY", "tmp:0:8", ["const:9ca:8"]]
- 0050d70c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0050d70c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0050d70c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 0050f93c ["COPY", "tmp:0:8", ["const:76c:8"]]
+ 0050f93c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 0050f93c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 0050f93c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0050d70c bytes 08292791
+ 0050f93c bytes 08b11d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd0f59679635f1439f43dc9469f980eb"></a>

### [`0050d7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d7a4.md) → [`0050f9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f9d4.md) _ZN5Botan14PKCS10_RequestC2ERNS_10DataSourceE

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
      "definition_site": "0050fa14",
      "incomplete_value": true,
      "site": "0050fa14",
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
      "definition_site": "0050d7e4",
      "incomplete_value": true,
      "site": "0050d7e4",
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
      "definition_site": "0050fa14",
      "incomplete_value": true,
      "site": "0050fa14",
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
      "definition_site": "0050d7e4",
      "incomplete_value": true,
      "site": "0050d7e4",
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
      "definition_site": "0050fa54",
      "incomplete_value": true,
      "site": "0050fa5c",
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
      "definition_site": "0050d824",
      "incomplete_value": true,
      "site": "0050d82c",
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
      "0050f9f4",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "0050f9fc",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "0050fa14",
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
      "0050f9f4",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "0050f9fc",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "0050fa14",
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

- 旧版 [`0050d7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d7a4.md#insn-0050d7bc) · [`0050d7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d7a4.md#insn-0050d7c0) · [`0050d7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d7a4.md#insn-0050d7c4)
- 新版 [`0050f9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f9d4.md#insn-0050f9ec) · [`0050f9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f9d4.md#insn-0050f9f0) · [`0050f9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050f9d4.md#insn-0050f9f4)

~~~diff
- 0050d7bc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0050f9ec ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0050d7bc bytes 683c00f0
+ 0050f9ec bytes 883c00b0
- 0050d7c0 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 0050f9f0 ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 0050d7c0 bytes 6a3c00f0
+ 0050f9f0 bytes 8a3c0090
- 0050d7c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 0050d7c4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0050f9f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 0050f9f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0050d7c4 bytes 084542f9
+ 0050f9f4 bytes 08d540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f50ddac9d8b302dadb7917f4e7539990"></a>

### [`0050d8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d8a8.md) → [`0050fad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050fad8.md) _ZN5Botan11X509_Object9load_dataERNS_10DataSourceE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5afb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5afb0.md) · 呼出先 18件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/0045002c.md) [`004a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a730c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md)
- 新版 呼出元 1件 [`00c5e8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e8d0.md) · 呼出先 18件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045225c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/0045225c.md) [`004a953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a953c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `call_target` 3件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0050fb70",
      "incomplete_value": true,
      "site": "0050fb70",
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
      "definition_site": "0050d940",
      "incomplete_value": true,
      "site": "0050d940",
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
      "definition_site": "0050fbac",
      "incomplete_value": true,
      "site": "0050fbac",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "0050d97c",
      "incomplete_value": true,
      "site": "0050d97c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "0050fc84",
      "incomplete_value": true,
      "site": "0050fc84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0050da54",
      "incomplete_value": true,
      "site": "0050da54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "0050fb60",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ],
    [
      "0050fb70",
      "DATA",
      [
        "storage",
        "00c686b8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0050fb9c",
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
      "0050fb60",
      "READ",
      [
        "storage",
        "00c9fe30",
        null,
        "pointer"
      ]
    ],
    [
      "0050fb70",
      "DATA",
      [
        "storage",
        "00c6bfd8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0050fb9c",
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

- 旧版 [`0050d97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d8a8.md#insn-0050d97c) · [`0050da54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d8a8.md#insn-0050da54) · [`0050dc4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d8a8.md#insn-0050dc4c)
- 新版 [`0050fbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050fad8.md#insn-0050fbac) · [`0050fc84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050fad8.md#insn-0050fc84) · [`0050fe7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050f/0050fad8.md#insn-0050fe7c)

~~~diff
- 0050d97c ["COPY", "register:0:8", ["register:4048:8"]]
- 0050d97c ["INT_ADD", "register:40f0:8", ["const:50d97c:8", "const:4:8"]]
- 0050d97c ["CALLIND", null, ["register:0:8"]]
+ 0050fbac ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050fbac ["INT_ADD", "register:40f0:8", ["const:50fbac:8", "const:4:8"]]
+ 0050fbac ["CALLIND", null, ["register:0:8"]]
- 0050d97c bytes 20013fd6
+ 0050fbac bytes 20013fd6
- 0050da54 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050da54 ["INT_ADD", "register:40f0:8", ["const:50da54:8", "const:4:8"]]
- 0050da54 ["CALLIND", null, ["register:0:8"]]
+ 0050fc84 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050fc84 ["INT_ADD", "register:40f0:8", ["const:50fc84:8", "const:4:8"]]
+ 0050fc84 ["CALLIND", null, ["register:0:8"]]
- 0050da54 bytes 20013fd6
+ 0050fc84 bytes 20013fd6
- 0050dc4c ["COPY", "register:0:8", ["register:4048:8"]]
- 0050dc4c ["INT_ADD", "register:40f0:8", ["const:50dc4c:8", "const:4:8"]]
- 0050dc4c ["CALLIND", null, ["register:0:8"]]
+ 0050fe7c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0050fe7c ["INT_ADD", "register:40f0:8", ["const:50fe7c:8", "const:4:8"]]
+ 0050fe7c ["CALLIND", null, ["register:0:8"]]
- 0050dc4c bytes 20013fd6
+ 0050fe7c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-589f71bec2cc830f63e1875f346ca80b"></a>

### [`0050e110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e110.md) → [`00510340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/00510340.md) _ZN5Botan14PKCS10_RequestC1ERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b2a0.md) · 呼出先 7件 [`00540738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540738.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00c5ebc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ebc0.md) · 呼出先 7件 [`00542968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542968.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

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
      "definition_site": "00510380",
      "incomplete_value": true,
      "site": "00510380",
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
      "definition_site": "0050e150",
      "incomplete_value": true,
      "site": "0050e150",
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
      "definition_site": "00510380",
      "incomplete_value": true,
      "site": "00510380",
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
      "definition_site": "0050e150",
      "incomplete_value": true,
      "site": "0050e150",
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
      "definition_site": "005103c8",
      "incomplete_value": true,
      "site": "005103d4",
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
      "definition_site": "0050e198",
      "incomplete_value": true,
      "site": "0050e1a4",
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
      "00510360",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "00510368",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00510380",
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
      "00510360",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "00510368",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00510380",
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

- 旧版 [`0050e1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e110.md#insn-0050e1fc) · [`0050e128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e110.md#insn-0050e128) · [`0050e12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e110.md#insn-0050e12c)
- 新版 [`0051042c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/00510340.md#insn-0051042c) · [`00510358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/00510340.md#insn-00510358) · [`0051035c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/00510340.md#insn-0051035c)

~~~diff
- 0050e1fc ["COPY", "register:0:8", ["register:4048:8"]]
- 0050e1fc ["INT_ADD", "register:40f0:8", ["const:50e1fc:8", "const:4:8"]]
- 0050e1fc ["CALLIND", null, ["register:0:8"]]
+ 0051042c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0051042c ["INT_ADD", "register:40f0:8", ["const:51042c:8", "const:4:8"]]
+ 0051042c ["CALLIND", null, ["register:0:8"]]
- 0050e1fc bytes 20013fd6
+ 0051042c bytes 20013fd6
- 0050e128 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00510358 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0050e128 bytes 683c00d0
+ 00510358 bytes 883c0090
- 0050e12c ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 0051035c ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 0050e12c bytes 6a3c00d0
+ 0051035c bytes 6a3c00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cae4c1e67188018e9c2dd122daf4cb9"></a>

### [`0050e288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e288.md) → [`005104b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005104b8.md) _ZN5Botan14PKCS10_RequestC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md) [`00c5e2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2b0.md) [`00c5e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2c0.md)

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
      "definition_site": "005104f8",
      "incomplete_value": true,
      "site": "005104f8",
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
      "definition_site": "0050e2c8",
      "incomplete_value": true,
      "site": "0050e2c8",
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
      "definition_site": "005104f8",
      "incomplete_value": true,
      "site": "005104f8",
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
      "definition_site": "0050e2c8",
      "incomplete_value": true,
      "site": "0050e2c8",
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
      "definition_site": "00510538",
      "incomplete_value": true,
      "site": "00510540",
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
      "definition_site": "0050e308",
      "incomplete_value": true,
      "site": "0050e310",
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
      "005104d8",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "005104e0",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "005104f8",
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
      "005104d8",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "005104e0",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "005104f8",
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

- 旧版 [`0050e2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e288.md#insn-0050e2a0) · [`0050e2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e288.md#insn-0050e2a4) · [`0050e2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e288.md#insn-0050e2a8)
- 新版 [`005104d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005104b8.md#insn-005104d0) · [`005104d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005104b8.md#insn-005104d4) · [`005104d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005104b8.md#insn-005104d8)

~~~diff
- 0050e2a0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005104d0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 0050e2a0 bytes 683c00d0
+ 005104d0 bytes 883c0090
- 0050e2a4 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 005104d4 ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 0050e2a4 bytes 6a3c00d0
+ 005104d4 bytes 6a3c00f0
- 0050e2a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 0050e2a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005104d8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 005104d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0050e2a8 bytes 084542f9
+ 005104d8 bytes 08d540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-481f007f8001ae7a7eea616a4bf78d9b"></a>

### [`0050e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md) → [`005105e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md) _ZN5Botan14PKCS10_Request12force_decodeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 40件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004a6310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6310.md) [`004a6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6f8c.md)
- 新版 呼出元 0件  · 呼出先 40件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004a8540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8540.md) [`004a91bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a91bc.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.45% / 新版 96.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 4件, `call_target` 5件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005107bc",
      "incomplete_value": true,
      "site": "005107dc",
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
      "definition_site": "0050e58c",
      "incomplete_value": true,
      "site": "0050e5ac",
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
    "ordinal": 36,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00510a54",
      "incomplete_value": true,
      "site": "00510a64",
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
                "const:d29:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050e824",
      "incomplete_value": true,
      "site": "0050e834",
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
                "const:3d:8"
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
      "definition_site": "00510a68",
      "incomplete_value": true,
      "site": "00510a68",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050e838",
      "incomplete_value": true,
      "site": "0050e838",
      "value": [
        "LOAD",
        "8",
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
                "const:e:8"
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
      "005107b0",
      "READ",
      [
        "storage",
        "00c9c088",
        null,
        "pointer"
      ]
    ],
    [
      "005107bc",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ],
    [
      "00510804",
      "DATA",
      [
        "storage",
        "00c67508",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "005107b0",
      "READ",
      [
        "storage",
        "00c9fda8",
        null,
        "pointer"
      ]
    ],
    [
      "005107bc",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ],
    [
      "00510804",
      "DATA",
      [
        "storage",
        "00c6ae28",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050e918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md#insn-0050e918) · [`0050e96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md#insn-0050e96c) · [`0050e9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md#insn-0050e9ac)
- 新版 [`00510b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md#insn-00510b48) · [`00510b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md#insn-00510b9c) · [`00510bdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00510/005105e4.md#insn-00510bdc)

~~~diff
- 0050e918 ["COPY", "register:0:8", ["register:4048:8"]]
- 0050e918 ["INT_ADD", "register:40f0:8", ["const:50e918:8", "const:4:8"]]
- 0050e918 ["CALLIND", null, ["register:0:8"]]
+ 00510b48 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00510b48 ["INT_ADD", "register:40f0:8", ["const:510b48:8", "const:4:8"]]
+ 00510b48 ["CALLIND", null, ["register:0:8"]]
- 0050e918 bytes 20013fd6
+ 00510b48 bytes 20013fd6
- 0050e96c ["INT_ADD", "register:40f0:8", ["const:50e96c:8", "const:4:8"]]
- 0050e96c ["CALL", null, ["callee:00440378:8"]]
+ 00510b9c ["INT_ADD", "register:40f0:8", ["const:510b9c:8", "const:4:8"]]
+ 00510b9c ["CALL", null, ["callee:00440378:8"]]
- 0050e96c bytes f7bdfc97
+ 00510b9c bytes f7bdfc97
- 0050e9ac ["INT_ADD", "register:40f0:8", ["const:50e9ac:8", "const:4:8"]]
- 0050e9ac ["CALL", null, ["callee:00c5cb60:8"]]
+ 00510bdc ["INT_ADD", "register:40f0:8", ["const:510bdc:8", "const:4:8"]]
+ 00510bdc ["CALL", null, ["callee:00c5cb60:8"]]
- 0050e9ac bytes 252a1d94
+ 00510bdc bytes e12f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73ba58bec1babf92ac9475183fa4927a"></a>

### [`0050f11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f11c.md) → [`0051134c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051134c.md) _ZNK5Botan11X509_Object15check_signatureEPKNS_10Public_KeyE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5afd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5afd0.md) · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 1件 [`00c5e8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e8f0.md) · 呼出先 8件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.89% / 新版 95.89%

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
      "definition_site": "005113e0",
      "incomplete_value": false,
      "site": "005113ec",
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
            "const:bf0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050f1b0",
      "incomplete_value": false,
      "site": "0050f1bc",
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
            "const:f03:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "0051140c",
      "incomplete_value": false,
      "site": "00511414",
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
            "const:d65:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050f1dc",
      "incomplete_value": false,
      "site": "0050f1e4",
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
            "const:e5:8"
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
      "definition_site": "0051145c",
      "incomplete_value": true,
      "site": "00511468",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0050f22c",
      "incomplete_value": true,
      "site": "0050f238",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "005113e0",
      "PARAM",
      [
        "storage",
        "002bff03",
        null,
        "string"
      ]
    ],
    [
      "0051140c",
      "PARAM",
      [
        "storage",
        "0029f0e5",
        null,
        "string"
      ]
    ],
    [
      "00511458",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005113e0",
      "PARAM",
      [
        "storage",
        "002c0bf0",
        null,
        "string"
      ]
    ],
    [
      "0051140c",
      "PARAM",
      [
        "storage",
        "0029fd65",
        null,
        "string"
      ]
    ],
    [
      "00511458",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050f1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f11c.md#insn-0050f1bc) · [`0050f1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f11c.md#insn-0050f1e4) · [`0050f238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f11c.md#insn-0050f238)
- 新版 [`005113ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051134c.md#insn-005113ec) · [`00511414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051134c.md#insn-00511414) · [`00511468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051134c.md#insn-00511468)

~~~diff
- 0050f1bc ["INT_ADD", "register:40f0:8", ["const:50f1bc:8", "const:4:8"]]
- 0050f1bc ["CALL", null, ["callee:00c5cbb0:8"]]
+ 005113ec ["INT_ADD", "register:40f0:8", ["const:5113ec:8", "const:4:8"]]
+ 005113ec ["CALL", null, ["callee:00c5cbb0:8"]]
- 0050f1bc bytes 35281d94
+ 005113ec bytes f12d1d94
- 0050f1e4 ["INT_ADD", "register:40f0:8", ["const:50f1e4:8", "const:4:8"]]
- 0050f1e4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 00511414 ["INT_ADD", "register:40f0:8", ["const:511414:8", "const:4:8"]]
+ 00511414 ["CALL", null, ["callee:00c5cbc0:8"]]
- 0050f1e4 bytes 2f281d94
+ 00511414 bytes eb2d1d94
- 0050f238 ["INT_ADD", "register:40f0:8", ["const:50f238:8", "const:4:8"]]
- 0050f238 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00511468 ["INT_ADD", "register:40f0:8", ["const:511468:8", "const:4:8"]]
+ 00511468 ["CALL", null, ["callee:00c5cb60:8"]]
- 0050f238 bytes 02281d94
+ 00511468 bytes be2d1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-870db9a24e59b73499dcf92400397bb0"></a>

### [`0050f2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f2fc.md) → [`0051152c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051152c.md) _ZNK5Botan14PKCS10_Request18subject_public_keyEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5afc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5afc0.md) · 呼出先 6件 [`00537074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537074.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa00.md) [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)
- 新版 呼出元 1件 [`00c5e8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e8e0.md) · 呼出先 6件 [`005392a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00539/005392a4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5e320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e320.md) [`00c5e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e910.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00511564",
      "incomplete_value": true,
      "site": "00511564",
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
      "definition_site": "0050f334",
      "incomplete_value": true,
      "site": "0050f334",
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
    "kind": "call_target",
    "new": {
      "definition_site": "005115ac",
      "incomplete_value": true,
      "site": "005115ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0050f37c",
      "incomplete_value": true,
      "site": "0050f37c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "00511554",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ],
    [
      "00511564",
      "DATA",
      [
        "storage",
        "00c686b8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0051159c",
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
      "00511554",
      "READ",
      [
        "storage",
        "00c9fe30",
        null,
        "pointer"
      ]
    ],
    [
      "00511564",
      "DATA",
      [
        "storage",
        "00c6bfd8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "0051159c",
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

- 旧版 [`0050f37c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f2fc.md#insn-0050f37c) · [`0050f31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f2fc.md#insn-0050f31c) · [`0050f320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f2fc.md#insn-0050f320)
- 新版 [`005115ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051152c.md#insn-005115ac) · [`0051154c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051152c.md#insn-0051154c) · [`00511550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051152c.md#insn-00511550)

~~~diff
- 0050f37c ["COPY", "register:0:8", ["register:4048:8"]]
- 0050f37c ["INT_ADD", "register:40f0:8", ["const:50f37c:8", "const:4:8"]]
- 0050f37c ["CALLIND", null, ["register:0:8"]]
+ 005115ac ["COPY", "register:0:8", ["register:4048:8"]]
+ 005115ac ["INT_ADD", "register:40f0:8", ["const:5115ac:8", "const:4:8"]]
+ 005115ac ["CALLIND", null, ["register:0:8"]]
- 0050f37c bytes 20013fd6
+ 005115ac bytes 20013fd6
- 0050f31c ["INT_ADD", "register:40f0:8", ["const:50f31c:8", "const:4:8"]]
- 0050f31c ["CALL", null, ["callee:00c5e910:8"]]
+ 0051154c ["INT_ADD", "register:40f0:8", ["const:51154c:8", "const:4:8"]]
+ 0051154c ["CALL", null, ["callee:00c5e910:8"]]
- 0050f31c bytes 352f1d94
+ 0051154c bytes f1341d94
- 0050f320 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00511550 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 0050f320 bytes 683c00b0
+ 00511550 bytes 683c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c9a22a3f8d1df709f1c4a34d04c49f59"></a>

### [`0050f418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f418.md) → [`00511648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511648.md) _ZNK5Botan14PKCS10_Request4dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e910.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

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
      "definition_site": "005116a8",
      "incomplete_value": false,
      "site": "005116b0",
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
            "const:e5d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050f478",
      "incomplete_value": false,
      "site": "0050f480",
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
            "const:1dd:8"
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
      "definition_site": "005116e4",
      "incomplete_value": true,
      "site": "005116f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:da0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050f4b4",
      "incomplete_value": true,
      "site": "0050f4c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:80:8"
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
      "definition_site": "005116e0",
      "incomplete_value": false,
      "site": "005116f0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0050f4b0",
      "incomplete_value": false,
      "site": "0050f4c0",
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
      "005116a8",
      "PARAM",
      [
        "storage",
        "002a11dd",
        null,
        "string"
      ]
    ],
    [
      "005116e0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005116e4",
      "READ",
      [
        "storage",
        "00c9c080",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005116a8",
      "PARAM",
      [
        "storage",
        "002a1e5d",
        null,
        "string"
      ]
    ],
    [
      "005116e0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005116e4",
      "READ",
      [
        "storage",
        "00c9fda0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050f480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f418.md#insn-0050f480) · [`0050f4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f418.md#insn-0050f4c0) · [`0050f46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f418.md#insn-0050f46c)
- 新版 [`005116b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511648.md#insn-005116b0) · [`005116f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511648.md#insn-005116f0) · [`0051169c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511648.md#insn-0051169c)

~~~diff
- 0050f480 ["INT_ADD", "register:40f0:8", ["const:50f480:8", "const:4:8"]]
- 0050f480 ["CALL", null, ["callee:00440378:8"]]
+ 005116b0 ["INT_ADD", "register:40f0:8", ["const:5116b0:8", "const:4:8"]]
+ 005116b0 ["CALL", null, ["callee:00440378:8"]]
- 0050f480 bytes 32bbfc97
+ 005116b0 bytes 32bbfc97
- 0050f4c0 ["INT_ADD", "register:40f0:8", ["const:50f4c0:8", "const:4:8"]]
- 0050f4c0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005116f0 ["INT_ADD", "register:40f0:8", ["const:5116f0:8", "const:4:8"]]
+ 005116f0 ["CALL", null, ["callee:00c5cb60:8"]]
- 0050f4c0 bytes 60271d94
+ 005116f0 bytes 1c2d1d94
- 0050f46c ["INT_ADD", "register:40f0:8", ["const:50f46c:8", "const:4:8"]]
- 0050f46c ["CALL", null, ["callee:00c5cb40:8"]]
+ 0051169c ["INT_ADD", "register:40f0:8", ["const:51169c:8", "const:4:8"]]
+ 0051169c ["CALL", null, ["callee:00c5cb40:8"]]
- 0050f46c bytes 6d271d94
+ 0051169c bytes 292d1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c749f394571d8f6e93e6068d9bd1f81"></a>

### [`0050f5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f5b0.md) → [`005117e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117e0.md) _ZNK5Botan14PKCS10_Request11constraintsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b000.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5adf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adf0.md) [`00c5aff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aff0.md)
- 新版 呼出元 1件 [`00c5e920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e920.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e710.md) [`00c5e910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e910.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.86% / 新版 92.86%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00511824",
      "incomplete_value": true,
      "site": "00511824",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0050f5f4",
      "incomplete_value": true,
      "site": "0050f5f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00511818",
      "incomplete_value": true,
      "site": "00511828",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "0050f5e8",
      "incomplete_value": true,
      "site": "0050f5f8",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 9,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00511890",
      "incomplete_value": true,
      "site": "00511890",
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
      "definition_site": "0050f660",
      "incomplete_value": true,
      "site": "0050f660",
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
      "00511810",
      "READ",
      [
        "storage",
        "002a9bcb",
        null,
        "string"
      ]
    ],
    [
      "00511818",
      "READ",
      [
        "storage",
        "002a9bd2",
        null,
        "string"
      ]
    ],
    [
      "00511880",
      "READ",
      [
        "storage",
        "00c9c4a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00511810",
      "READ",
      [
        "storage",
        "002aa82a",
        null,
        "string"
      ]
    ],
    [
      "00511818",
      "READ",
      [
        "storage",
        "002aa831",
        null,
        "string"
      ]
    ],
    [
      "00511880",
      "READ",
      [
        "storage",
        "00ca01c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050f5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f5b0.md#insn-0050f5d0) · [`0050f5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f5b0.md#insn-0050f5d8) · [`0050f5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f5b0.md#insn-0050f5dc)
- 新版 [`00511800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117e0.md#insn-00511800) · [`00511808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117e0.md#insn-00511808) · [`0051180c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/005117e0.md#insn-0051180c)

~~~diff
- 0050f5d0 ["INT_ADD", "register:40f0:8", ["const:50f5d0:8", "const:4:8"]]
- 0050f5d0 ["CALL", null, ["callee:00c5e910:8"]]
+ 00511800 ["INT_ADD", "register:40f0:8", ["const:511800:8", "const:4:8"]]
+ 00511800 ["CALL", null, ["callee:00c5e910:8"]]
- 0050f5d0 bytes 882e1d94
+ 00511800 bytes 44341d94
- 0050f5d8 ["COPY", "register:4048:8", ["const:2a9000:8"]]
+ 00511808 ["COPY", "register:4048:8", ["const:2aa000:8"]]
- 0050f5d8 bytes c9ecffd0
+ 00511808 bytes c9ecffb0
- 0050f5dc ["COPY", "tmp:0:8", ["const:bcb:8"]]
- 0050f5dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 0050f5dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 0050f5dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 0051180c ["COPY", "tmp:0:8", ["const:82a:8"]]
+ 0051180c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 0051180c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 0051180c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 0050f5dc bytes 292d2f91
+ 0051180c bytes 29a92091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95c31c25e31a582e8d9c559b025e32b4"></a>

### [`0050f75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f75c.md) → [`0051198c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051198c.md) _ZNK5Botan14PKCS10_Request14ex_constraintsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5b020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b020.md) · 呼出先 12件 [`00531ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531ef4.md) [`0053f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f1e0.md) [`0053f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f374.md) [`00540a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540a44.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`00c5e940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e940.md) · 呼出先 12件 [`00534124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534124.md) [`00541410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541410.md) [`005415a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415a4.md) [`00542c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542c74.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_condition, store_value

命令の説明率　旧版 93.50% / 新版 93.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005119d4",
      "incomplete_value": true,
      "site": "005119e4",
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
      "definition_site": "0050f7a4",
      "incomplete_value": true,
      "site": "0050f7b4",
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005119e8",
      "incomplete_value": true,
      "site": "005119e8",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050f7b8",
      "incomplete_value": true,
      "site": "0050f7b8",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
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
      "definition_site": "005119dc",
      "incomplete_value": true,
      "site": "005119ec",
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
      "definition_site": "0050f7ac",
      "incomplete_value": true,
      "site": "0050f7bc",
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
      "005119d4",
      "READ",
      [
        "storage",
        "002ba1e0",
        null,
        "string"
      ]
    ],
    [
      "005119d8",
      "READ",
      [
        "storage",
        "002ba1ef",
        null,
        "string"
      ]
    ],
    [
      "005119dc",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "005119d4",
      "READ",
      [
        "storage",
        "002baf14",
        null,
        "string"
      ]
    ],
    [
      "005119d8",
      "READ",
      [
        "storage",
        "002baf23",
        null,
        "string"
      ]
    ],
    [
      "005119dc",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f75c.md#insn-0050f788) · [`0050f794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f75c.md#insn-0050f794) · [`0050f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f75c.md#insn-0050f79c)
- 新版 [`005119b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051198c.md#insn-005119b8) · [`005119c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051198c.md#insn-005119c4) · [`005119cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051198c.md#insn-005119cc)

~~~diff
- 0050f788 ["INT_ADD", "register:40f0:8", ["const:50f788:8", "const:4:8"]]
- 0050f788 ["CALL", null, ["callee:00c5e910:8"]]
+ 005119b8 ["INT_ADD", "register:40f0:8", ["const:5119b8:8", "const:4:8"]]
+ 005119b8 ["CALL", null, ["callee:00c5e910:8"]]
- 0050f788 bytes 1a2e1d94
+ 005119b8 bytes d6331d94
- 0050f794 ["INT_ADD", "register:40f0:8", ["const:50f794:8", "const:4:8"]]
- 0050f794 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005119c4 ["INT_ADD", "register:40f0:8", ["const:5119c4:8", "const:4:8"]]
+ 005119c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0050f794 bytes 8b261d94
+ 005119c4 bytes 472c1d94
- 0050f79c ["COPY", "tmp:0:8", ["const:1e0:8"]]
- 0050f79c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0050f79c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0050f79c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 005119cc ["COPY", "tmp:0:8", ["const:f14:8"]]
+ 005119cc ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 005119cc ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 005119cc ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0050f79c bytes 08810791
+ 005119cc bytes 08513c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95bfffa4b3631c26d2d321edecc382d9"></a>

### [`0050f984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f984.md) → [`00511bb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511bb4.md) _ZNK5Botan14PKCS10_Request5is_CAEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5b030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b030.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5adf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5adf0.md)
- 新版 呼出元 1件 [`00c5e950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e950.md) · 呼出先 7件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e710.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.33% / 新版 89.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00511bf0",
      "incomplete_value": true,
      "site": "00511c00",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:d7d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050f9c0",
      "incomplete_value": true,
      "site": "0050f9d0",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:b1:8"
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
      "definition_site": "00511c04",
      "incomplete_value": true,
      "site": "00511c04",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050f9d4",
      "incomplete_value": true,
      "site": "0050f9d4",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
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
      "definition_site": "00511bf8",
      "incomplete_value": true,
      "site": "00511c08",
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
      "definition_site": "0050f9c8",
      "incomplete_value": true,
      "site": "0050f9d8",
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
      "00511bf0",
      "READ",
      [
        "storage",
        "002c10b1",
        null,
        "string"
      ]
    ],
    [
      "00511bf4",
      "READ",
      [
        "storage",
        "002c10c0",
        null,
        "string"
      ]
    ],
    [
      "00511bf8",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00511bf0",
      "READ",
      [
        "storage",
        "002c1d7d",
        null,
        "string"
      ]
    ],
    [
      "00511bf4",
      "READ",
      [
        "storage",
        "002c1d8c",
        null,
        "string"
      ]
    ],
    [
      "00511bf8",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050f9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f984.md#insn-0050f9a4) · [`0050f9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f984.md#insn-0050f9b0) · [`0050f9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f984.md#insn-0050f9b8)
- 新版 [`00511bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511bb4.md#insn-00511bd4) · [`00511be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511bb4.md#insn-00511be0) · [`00511be8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511bb4.md#insn-00511be8)

~~~diff
- 0050f9a4 ["INT_ADD", "register:40f0:8", ["const:50f9a4:8", "const:4:8"]]
- 0050f9a4 ["CALL", null, ["callee:00c5e910:8"]]
+ 00511bd4 ["INT_ADD", "register:40f0:8", ["const:511bd4:8", "const:4:8"]]
+ 00511bd4 ["CALL", null, ["callee:00c5e910:8"]]
- 0050f9a4 bytes 932d1d94
+ 00511bd4 bytes 4f331d94
- 0050f9b0 ["INT_ADD", "register:40f0:8", ["const:50f9b0:8", "const:4:8"]]
- 0050f9b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00511be0 ["INT_ADD", "register:40f0:8", ["const:511be0:8", "const:4:8"]]
+ 00511be0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0050f9b0 bytes 04261d94
+ 00511be0 bytes c02b1d94
- 0050f9b8 ["COPY", "tmp:0:8", ["const:b1:8"]]
- 0050f9b8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0050f9b8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0050f9b8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00511be8 ["COPY", "tmp:0:8", ["const:d7d:8"]]
+ 00511be8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00511be8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00511be8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0050f9b8 bytes 08c50291
+ 00511be8 bytes 08f53591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48855c00ec8debdfd5a97611ff910a70"></a>

### [`0050fb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fb10.md) → [`00511d40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511d40.md) _ZNK5Botan14PKCS10_Request10path_limitEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5b040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b040.md) · 呼出先 9件 [`00531358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531358.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md)
- 新版 呼出元 1件 [`00c5e960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e960.md) · 呼出先 9件 [`00533588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533588.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md)

変更の種類 branch_value, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.24% / 新版 90.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00511d7c",
      "incomplete_value": true,
      "site": "00511d8c",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:d7d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050fb4c",
      "incomplete_value": true,
      "site": "0050fb5c",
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
                "const:2c1000:8"
              ],
              [
                "leaf",
                "const:b1:8"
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
      "definition_site": "00511d90",
      "incomplete_value": true,
      "site": "00511d90",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050fb60",
      "incomplete_value": true,
      "site": "0050fb60",
      "value": [
        "LOAD",
        "8",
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
                "const:f:8"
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
      "definition_site": "00511d84",
      "incomplete_value": true,
      "site": "00511d94",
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
      "definition_site": "0050fb54",
      "incomplete_value": true,
      "site": "0050fb64",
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
      "00511d7c",
      "READ",
      [
        "storage",
        "002c10b1",
        null,
        "string"
      ]
    ],
    [
      "00511d80",
      "READ",
      [
        "storage",
        "002c10c0",
        null,
        "string"
      ]
    ],
    [
      "00511d84",
      "READ",
      [
        "storage",
        "002c24e0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00511d7c",
      "READ",
      [
        "storage",
        "002c1d7d",
        null,
        "string"
      ]
    ],
    [
      "00511d80",
      "READ",
      [
        "storage",
        "002c1d8c",
        null,
        "string"
      ]
    ],
    [
      "00511d84",
      "READ",
      [
        "storage",
        "002c3190",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`0050fb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fb10.md#insn-0050fb30) · [`0050fb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fb10.md#insn-0050fb3c) · [`0050fb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fb10.md#insn-0050fb44)
- 新版 [`00511d60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511d40.md#insn-00511d60) · [`00511d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511d40.md#insn-00511d6c) · [`00511d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511d40.md#insn-00511d74)

~~~diff
- 0050fb30 ["INT_ADD", "register:40f0:8", ["const:50fb30:8", "const:4:8"]]
- 0050fb30 ["CALL", null, ["callee:00c5e910:8"]]
+ 00511d60 ["INT_ADD", "register:40f0:8", ["const:511d60:8", "const:4:8"]]
+ 00511d60 ["CALL", null, ["callee:00c5e910:8"]]
- 0050fb30 bytes 302d1d94
+ 00511d60 bytes ec321d94
- 0050fb3c ["INT_ADD", "register:40f0:8", ["const:50fb3c:8", "const:4:8"]]
- 0050fb3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00511d6c ["INT_ADD", "register:40f0:8", ["const:511d6c:8", "const:4:8"]]
+ 00511d6c ["CALL", null, ["callee:00c5cae0:8"]]
- 0050fb3c bytes a1251d94
+ 00511d6c bytes 5d2b1d94
- 0050fb44 ["COPY", "tmp:0:8", ["const:b1:8"]]
- 0050fb44 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 0050fb44 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 0050fb44 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 00511d74 ["COPY", "tmp:0:8", ["const:d7d:8"]]
+ 00511d74 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 00511d74 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 00511d74 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 0050fb44 bytes 08c50291
+ 00511d74 bytes 08f53591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e03e051e3fcd07deccf99640954f7164"></a>

### [`0050fcb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fcb8.md) → [`00511ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511ee8.md) _ZNK5Botan14Cert_Extension17Basic_Constraints14get_path_limitEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b050.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5e970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e970.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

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
      "definition_site": "00511f4c",
      "incomplete_value": false,
      "site": "00511f54",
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
            "const:8d4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050fd1c",
      "incomplete_value": false,
      "site": "0050fd24",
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
            "const:bd0:8"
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
      "definition_site": "00511f88",
      "incomplete_value": true,
      "site": "00511f94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0050fd58",
      "incomplete_value": true,
      "site": "0050fd64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00511f84",
      "incomplete_value": false,
      "site": "00511f94",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "0050fd54",
      "incomplete_value": false,
      "site": "0050fd64",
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
      "00511f4c",
      "PARAM",
      [
        "storage",
        "002b2bd0",
        null,
        "string"
      ]
    ],
    [
      "00511f84",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "00511f88",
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
      "00511f4c",
      "PARAM",
      [
        "storage",
        "002b38d4",
        null,
        "string"
      ]
    ],
    [
      "00511f84",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "00511f88",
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

- 旧版 [`0050fd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fcb8.md#insn-0050fd24) · [`0050fd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fcb8.md#insn-0050fd64) · [`0050fd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fcb8.md#insn-0050fd10)
- 新版 [`00511f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511ee8.md#insn-00511f54) · [`00511f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511ee8.md#insn-00511f94) · [`00511f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511ee8.md#insn-00511f40)

~~~diff
- 0050fd24 ["INT_ADD", "register:40f0:8", ["const:50fd24:8", "const:4:8"]]
- 0050fd24 ["CALL", null, ["callee:00440378:8"]]
+ 00511f54 ["INT_ADD", "register:40f0:8", ["const:511f54:8", "const:4:8"]]
+ 00511f54 ["CALL", null, ["callee:00440378:8"]]
- 0050fd24 bytes 09b9fc97
+ 00511f54 bytes 09b9fc97
- 0050fd64 ["INT_ADD", "register:40f0:8", ["const:50fd64:8", "const:4:8"]]
- 0050fd64 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00511f94 ["INT_ADD", "register:40f0:8", ["const:511f94:8", "const:4:8"]]
+ 00511f94 ["CALL", null, ["callee:00c5cb60:8"]]
- 0050fd64 bytes 37251d94
+ 00511f94 bytes f32a1d94
- 0050fd10 ["INT_ADD", "register:40f0:8", ["const:50fd10:8", "const:4:8"]]
- 0050fd10 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00511f40 ["INT_ADD", "register:40f0:8", ["const:511f40:8", "const:4:8"]]
+ 00511f40 ["CALL", null, ["callee:00c5cb40:8"]]
- 0050fd10 bytes 44251d94
+ 00511f40 bytes 002b1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45b2d577cd140b48bed9af739448a3f5"></a>

### [`0050fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md) → [`00511fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511fe8.md) _ZN5Botan7X509_CAC2ERKNS_16X509_CertificateERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEERNS_21Ra

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 19件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00510298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510298.md) [`005103d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md)
- 新版 呼出元 0件  · 呼出先 19件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`005124c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/005124c8.md) [`00512600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.38% / 新版 97.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00512030",
      "incomplete_value": true,
      "site": "00512030",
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
      "definition_site": "0050fe00",
      "incomplete_value": true,
      "site": "0050fe00",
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
      "definition_site": "0051206c",
      "incomplete_value": true,
      "site": "00512070",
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
      "definition_site": "0050fe3c",
      "incomplete_value": true,
      "site": "0050fe40",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00512188",
      "incomplete_value": false,
      "site": "00512194",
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
            "const:933:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "0050ff58",
      "incomplete_value": false,
      "site": "0050ff64",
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
            "const:c7c:8"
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
      "00512014",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00512030",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00512068",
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
      "00512014",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00512030",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00512068",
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

- 旧版 [`0050ff64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md#insn-0050ff64) · [`00510108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md#insn-00510108) · [`00510144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md#insn-00510144)
- 新版 [`00512194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511fe8.md#insn-00512194) · [`00512338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511fe8.md#insn-00512338) · [`00512374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511fe8.md#insn-00512374)

~~~diff
- 0050ff64 ["INT_ADD", "register:40f0:8", ["const:50ff64:8", "const:4:8"]]
- 0050ff64 ["CALL", null, ["callee:005124c8:8"]]
+ 00512194 ["INT_ADD", "register:40f0:8", ["const:512194:8", "const:4:8"]]
+ 00512194 ["CALL", null, ["callee:005124c8:8"]]
- 0050ff64 bytes cd000094
+ 00512194 bytes cd000094
- 00510108 ["INT_ADD", "register:40f0:8", ["const:510108:8", "const:4:8"]]
- 00510108 ["CALL", null, ["callee:00440378:8"]]
+ 00512338 ["INT_ADD", "register:40f0:8", ["const:512338:8", "const:4:8"]]
+ 00512338 ["CALL", null, ["callee:00440378:8"]]
- 00510108 bytes 10b8fc97
+ 00512338 bytes 10b8fc97
- 00510144 ["INT_ADD", "register:40f0:8", ["const:510144:8", "const:4:8"]]
- 00510144 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00512374 ["INT_ADD", "register:40f0:8", ["const:512374:8", "const:4:8"]]
+ 00512374 ["CALL", null, ["callee:00c5cb60:8"]]
- 00510144 bytes 3f241d94
+ 00512374 bytes fb291d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2a2fdeb3138b283bd7938b56b186f3d"></a>

### [`005103d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md) → [`00512600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md) FUN_00512600

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`0050fdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050fdb8.md) [`00510d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510d6c.md) [`00512b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512b1c.md) [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 16件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 5件 [`00511fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/00511fe8.md) [`00512f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512f9c.md) [`00514d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514d4c.md) [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 16件 [`00444ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ed0.md) [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.76% / 新版 97.76%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00512768",
      "incomplete_value": false,
      "site": "00512774",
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
            "const:e4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00510538",
      "incomplete_value": false,
      "site": "00510544",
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
            "const:3b0:8"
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
      "definition_site": "005127a8",
      "incomplete_value": true,
      "site": "005127b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00510578",
      "incomplete_value": true,
      "site": "00510584",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 7,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005127a4",
      "incomplete_value": false,
      "site": "005127b4",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00510574",
      "incomplete_value": false,
      "site": "00510584",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 7,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00512768",
      "PARAM",
      [
        "storage",
        "002ba3b0",
        null,
        "string"
      ]
    ],
    [
      "005127a4",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "005127a8",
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
      "00512768",
      "PARAM",
      [
        "storage",
        "002bb0e4",
        null,
        "string"
      ]
    ],
    [
      "005127a4",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "005127a8",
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

- 旧版 [`00510544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md#insn-00510544) · [`00510584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md#insn-00510584) · [`005105d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md#insn-005105d0)
- 新版 [`00512774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md#insn-00512774) · [`005127b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md#insn-005127b4) · [`00512800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md#insn-00512800)

~~~diff
- 00510544 ["INT_ADD", "register:40f0:8", ["const:510544:8", "const:4:8"]]
- 00510544 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00512774 ["INT_ADD", "register:40f0:8", ["const:512774:8", "const:4:8"]]
+ 00512774 ["CALL", null, ["callee:00c5cd00:8"]]
- 00510544 bytes a7231d94
+ 00512774 bytes 63291d94
- 00510584 ["INT_ADD", "register:40f0:8", ["const:510584:8", "const:4:8"]]
- 00510584 ["CALL", null, ["callee:00c5cb60:8"]]
+ 005127b4 ["INT_ADD", "register:40f0:8", ["const:5127b4:8", "const:4:8"]]
+ 005127b4 ["CALL", null, ["callee:00c5cb60:8"]]
- 00510584 bytes 2f231d94
+ 005127b4 bytes eb281d94
- 005105d0 ["INT_ADD", "register:40f0:8", ["const:5105d0:8", "const:4:8"]]
- 005105d0 ["CALL", null, ["callee:00c5cd00:8"]]
+ 00512800 ["INT_ADD", "register:40f0:8", ["const:512800:8", "const:4:8"]]
+ 00512800 ["CALL", null, ["callee:00c5cd00:8"]]
- 005105d0 bytes 84231d94
+ 00512800 bytes 40291d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-321099005ad0f7c18ca29db3a4a813da"></a>

### [`00510d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510d6c.md) → [`00512f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512f9c.md) _ZN5Botan7X509_CAC1ERKNS_16X509_CertificateERKNS_11Private_KeyERKNSt6__ndk13mapINS7_12basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`005103d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/005103d0.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0053b370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b370.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00512600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512600.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`0053d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d5a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.28% / 新版 95.28%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00512fe8",
      "incomplete_value": true,
      "site": "00512fe8",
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
      "definition_site": "00510db8",
      "incomplete_value": true,
      "site": "00510db8",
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
      "definition_site": "00513024",
      "incomplete_value": true,
      "site": "00513028",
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
      "definition_site": "00510df4",
      "incomplete_value": true,
      "site": "00510df8",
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "005130f8",
      "incomplete_value": false,
      "site": "00513100",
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
            "const:cfd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00510ec8",
      "incomplete_value": false,
      "site": "00510ed0",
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
            "const:7d:8"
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
      "00512fc8",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00512fe8",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00513020",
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
      "00512fc8",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00512fe8",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00513020",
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

- 旧版 [`00510ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510d6c.md#insn-00510ed0) · [`00510f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510d6c.md#insn-00510f0c) · [`00510d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00510/00510d6c.md#insn-00510d8c)
- 新版 [`00513100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512f9c.md#insn-00513100) · [`0051313c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512f9c.md#insn-0051313c) · [`00512fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00512/00512f9c.md#insn-00512fbc)

~~~diff
- 00510ed0 ["INT_ADD", "register:40f0:8", ["const:510ed0:8", "const:4:8"]]
- 00510ed0 ["CALL", null, ["callee:00440378:8"]]
+ 00513100 ["INT_ADD", "register:40f0:8", ["const:513100:8", "const:4:8"]]
+ 00513100 ["CALL", null, ["callee:00440378:8"]]
- 00510ed0 bytes 9eb4fc97
+ 00513100 bytes 9eb4fc97
- 00510f0c ["INT_ADD", "register:40f0:8", ["const:510f0c:8", "const:4:8"]]
- 00510f0c ["CALL", null, ["callee:00c5cb60:8"]]
+ 0051313c ["INT_ADD", "register:40f0:8", ["const:51313c:8", "const:4:8"]]
+ 0051313c ["CALL", null, ["callee:00c5cb60:8"]]
- 00510f0c bytes cd201d94
+ 0051313c bytes 89261d94
- 00510d8c ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 00512fbc ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00510d8c bytes 693c0090
+ 00512fbc bytes 693c00b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f29c5d5fd9e3f3eaa3c7fc040ede95fb"></a>

### [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) → [`005132f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md) _ZNK5Botan7X509_CA12sign_requestERKNS_14PKCS10_RequestERNS_21RandomNumberGeneratorERKNS_9X509_TimeES8_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 25件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0050b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md) [`00511594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md) [`005119a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005119a8.md) [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md)
- 新版 呼出元 0件  · 呼出先 25件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`0050d8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050d/0050d8fc.md) [`005137c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md) [`00513bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/00513bd8.md) [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.79% / 新版 96.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 3件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005133e4",
      "incomplete_value": true,
      "site": "005133e8",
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
      "definition_site": "005111b4",
      "incomplete_value": true,
      "site": "005111b8",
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
    "ordinal": 18,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00513418",
      "incomplete_value": true,
      "site": "0051341c",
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
      "definition_site": "005111e8",
      "incomplete_value": true,
      "site": "005111ec",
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
      "definition_site": "00513458",
      "incomplete_value": true,
      "site": "00513464",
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
      "definition_site": "00511228",
      "incomplete_value": true,
      "site": "00511234",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005133d8",
      "READ",
      [
        "storage",
        "00c9c4b8",
        null,
        "pointer"
      ]
    ],
    [
      "005133e8",
      "DATA",
      [
        "storage",
        "00c68c80",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00513410",
      "READ",
      [
        "storage",
        "00c9c4a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005133d8",
      "READ",
      [
        "storage",
        "00ca01d8",
        null,
        "pointer"
      ]
    ],
    [
      "005133e8",
      "DATA",
      [
        "storage",
        "00c6c5a0",
        null,
        "undefined1[96]"
      ]
    ],
    [
      "00513410",
      "READ",
      [
        "storage",
        "00ca01c8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00511114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md#insn-00511114) · [`0051112c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md#insn-0051112c) · [`00511138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md#insn-00511138)
- 新版 [`00513344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md#insn-00513344) · [`0051335c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md#insn-0051335c) · [`00513368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md#insn-00513368)

~~~diff
- 00511114 ["INT_ADD", "register:40f0:8", ["const:511114:8", "const:4:8"]]
- 00511114 ["CALL", null, ["callee:00c5e950:8"]]
+ 00513344 ["INT_ADD", "register:40f0:8", ["const:513344:8", "const:4:8"]]
+ 00513344 ["CALL", null, ["callee:00c5e950:8"]]
- 00511114 bytes c7271d94
+ 00513344 bytes 832d1d94
- 0051112c ["INT_ADD", "register:40f0:8", ["const:51112c:8", "const:4:8"]]
- 0051112c ["CALL", null, ["callee:00c5e8e0:8"]]
+ 0051335c ["INT_ADD", "register:40f0:8", ["const:51335c:8", "const:4:8"]]
+ 0051335c ["CALL", null, ["callee:00c5e8e0:8"]]
- 0051112c bytes a5271d94
+ 0051335c bytes 612d1d94
- 00511138 ["INT_ADD", "register:40f0:8", ["const:511138:8", "const:4:8"]]
- 00511138 ["CALL", null, ["callee:00c5e920:8"]]
+ 00513368 ["INT_ADD", "register:40f0:8", ["const:513368:8", "const:4:8"]]
+ 00513368 ["CALL", null, ["callee:00c5e920:8"]]
- 00511138 bytes b2271d94
+ 00513368 bytes 6e2d1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76e54faed3db84c0b3a36fc8b7a79e97"></a>

### [`00511594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md) → [`005137c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md) FUN_005137c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) [`00526d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md) [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 7件 [`0053c77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c77c.md) [`0053f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f1e0.md) [`0053f374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f374.md) [`00540a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540a44.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 4件 [`005132f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005132f8.md) [`00528f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528f70.md) [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 7件 [`0053e9ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e9ac.md) [`00541410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541410.md) [`005415a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415a4.md) [`00542c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542c74.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00513808",
      "incomplete_value": true,
      "site": "0051381c",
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
      "definition_site": "005115d8",
      "incomplete_value": true,
      "site": "005115ec",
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
      "005137f8",
      "READ",
      [
        "storage",
        "00c9c440",
        null,
        "pointer"
      ]
    ],
    [
      "0051381c",
      "DATA",
      [
        "storage",
        "00c69bf0",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "005137f8",
      "READ",
      [
        "storage",
        "00ca0160",
        null,
        "pointer"
      ]
    ],
    [
      "0051381c",
      "DATA",
      [
        "storage",
        "00c6d510",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005115b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md#insn-005115b8) · [`005115c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md#insn-005115c8) · [`00511608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511594.md#insn-00511608)
- 新版 [`005137e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md#insn-005137e8) · [`005137f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md#insn-005137f8) · [`00513838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/005137c4.md#insn-00513838)

~~~diff
- 005115b8 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 005137e8 ["COPY", "register:4048:8", ["const:ca0000:8"]]
- 005115b8 bytes 493c00f0
+ 005137e8 bytes 693c00b0
- 005115c8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:440:8"]]
- 005115c8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 005137f8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:160:8"]]
+ 005137f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 005115c8 bytes 292142f9
+ 005137f8 bytes 29b140f9
- 00511608 ["INT_ADD", "register:40f0:8", ["const:511608:8", "const:4:8"]]
- 00511608 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00513838 ["INT_ADD", "register:40f0:8", ["const:513838:8", "const:4:8"]]
+ 00513838 ["CALL", null, ["callee:00c5cae0:8"]]
- 00511608 bytes ee1e1d94
+ 00513838 bytes aa241d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82facd7ac521954d7a42e30163eba88e"></a>

### [`0051173c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md) → [`0051396c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md) _ZN5Botan10Extensions7replaceEPNS_21Certificate_ExtensionEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b060.md) · 呼出先 13件 [`00516f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516f34.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`0053da98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053d/0053da98.md) [`0054bcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bcb4.md) [`0054bf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054b/0054bf6c.md)
- 新版 呼出元 1件 [`00c5e980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e980.md) · 呼出先 13件 [`00519164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519164.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`0053fcc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053f/0053fcc8.md) [`0054dee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054dee4.md) [`0054e19c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054e/0054e19c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.83% / 新版 97.83%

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
      "definition_site": "00513a00",
      "incomplete_value": true,
      "site": "00513a00",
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
      "definition_site": "005117d0",
      "incomplete_value": true,
      "site": "005117d0",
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
      "definition_site": "00513a44",
      "incomplete_value": true,
      "site": "00513a48",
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
      "definition_site": "00511814",
      "incomplete_value": true,
      "site": "00511818",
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
      "005139f0",
      "READ",
      [
        "storage",
        "00c9c450",
        null,
        "pointer"
      ]
    ],
    [
      "00513a00",
      "DATA",
      [
        "storage",
        "00c6b768",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00513a38",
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
      "005139f0",
      "READ",
      [
        "storage",
        "00ca0170",
        null,
        "pointer"
      ]
    ],
    [
      "00513a00",
      "DATA",
      [
        "storage",
        "00c6f088",
        null,
        "undefined1[56]"
      ]
    ],
    [
      "00513a38",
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

- 旧版 [`0051177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md#insn-0051177c) · [`00511788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md#insn-00511788) · [`00511798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/0051173c.md#insn-00511798)
- 新版 [`005139ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md#insn-005139ac) · [`005139b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md#insn-005139b8) · [`005139c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/0051396c.md#insn-005139c8)

~~~diff
- 0051177c ["COPY", "register:0:8", ["register:4048:8"]]
- 0051177c ["INT_ADD", "register:40f0:8", ["const:51177c:8", "const:4:8"]]
- 0051177c ["CALLIND", null, ["register:0:8"]]
+ 005139ac ["COPY", "register:0:8", ["register:4048:8"]]
+ 005139ac ["INT_ADD", "register:40f0:8", ["const:5139ac:8", "const:4:8"]]
+ 005139ac ["CALLIND", null, ["register:0:8"]]
- 0051177c bytes 20013fd6
+ 005139ac bytes 20013fd6
- 00511788 ["INT_ADD", "register:40f0:8", ["const:511788:8", "const:4:8"]]
- 00511788 ["CALL", null, ["callee:0054e4b4:8"]]
+ 005139b8 ["INT_ADD", "register:40f0:8", ["const:5139b8:8", "const:4:8"]]
+ 005139b8 ["CALL", null, ["callee:0054e4b4:8"]]
- 00511788 bytes bfea0094
+ 005139b8 bytes bfea0094
- 00511798 ["INT_ADD", "register:40f0:8", ["const:511798:8", "const:4:8"]]
- 00511798 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005139c8 ["INT_ADD", "register:40f0:8", ["const:5139c8:8", "const:4:8"]]
+ 005139c8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00511798 bytes 921e1d94
+ 005139c8 bytes 4e241d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c0debf37aad33754cea27660c550195"></a>

### [`00511a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511a20.md) → [`00513c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/00513c50.md) _ZN5Botan7X509_CA9make_certEPNS_9PK_SignerERNS_21RandomNumberGeneratorERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS8_9allocatorIhEEEER

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b080.md) · 呼出先 16件 [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5e9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e9a0.md) · 呼出先 16件 [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.40% / 新版 96.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00513d24",
      "incomplete_value": true,
      "site": "00513d24",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "00511af4",
      "incomplete_value": true,
      "site": "00511af4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 5,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00513eec",
      "incomplete_value": true,
      "site": "00513eec",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
      "definition_site": "00511cbc",
      "incomplete_value": true,
      "site": "00511cbc",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "00513f58",
      "incomplete_value": true,
      "site": "00513f58",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
      "definition_site": "00511d28",
      "incomplete_value": true,
      "site": "00511d28",
      "value": [
        "LOAD",
        "8",
        [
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
                "register:40e0:8"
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
      "00513d14",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00513edc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "00513f48",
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
      "00513d14",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00513edc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "00513f48",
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

- 旧版 [`00511af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511a20.md#insn-00511af4) · [`00511cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511a20.md#insn-00511cbc) · [`00511d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/00511a20.md#insn-00511d28)
- 新版 [`00513d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/00513c50.md#insn-00513d24) · [`00513eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/00513c50.md#insn-00513eec) · [`00513f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00513/00513c50.md#insn-00513f58)

~~~diff
- 00511af4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00511af4 ["INT_ADD", "register:40f0:8", ["const:511af4:8", "const:4:8"]]
- 00511af4 ["CALLIND", null, ["register:0:8"]]
+ 00513d24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00513d24 ["INT_ADD", "register:40f0:8", ["const:513d24:8", "const:4:8"]]
+ 00513d24 ["CALLIND", null, ["register:0:8"]]
- 00511af4 bytes 20013fd6
+ 00513d24 bytes 20013fd6
- 00511cbc ["COPY", "register:0:8", ["register:4048:8"]]
- 00511cbc ["INT_ADD", "register:40f0:8", ["const:511cbc:8", "const:4:8"]]
- 00511cbc ["CALLIND", null, ["register:0:8"]]
+ 00513eec ["COPY", "register:0:8", ["register:4048:8"]]
+ 00513eec ["INT_ADD", "register:40f0:8", ["const:513eec:8", "const:4:8"]]
+ 00513eec ["CALLIND", null, ["register:0:8"]]
- 00511cbc bytes 20013fd6
+ 00513eec bytes 20013fd6
- 00511d28 ["COPY", "register:0:8", ["register:4048:8"]]
- 00511d28 ["INT_ADD", "register:40f0:8", ["const:511d28:8", "const:4:8"]]
- 00511d28 ["CALLIND", null, ["register:0:8"]]
+ 00513f58 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00513f58 ["INT_ADD", "register:40f0:8", ["const:513f58:8", "const:4:8"]]
+ 00513f58 ["CALLIND", null, ["register:0:8"]]
- 00511d28 bytes 20013fd6
+ 00513f58 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e82325cd69f32ef88cbb42d475b56fb"></a>

### [`0051244c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051244c.md) → [`0051467c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051467c.md) _ZNK5Botan7X509_CA8make_crlERKNSt6__ndk16vectorINS_9CRL_EntryENS1_9allocatorIS3_EEEEjRNS_21RandomNumberGeneratorENS1_6chrono10time_pointINSB

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0a0.md) · 呼出先 21件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00517600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00517/00517600.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5e9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e9c0.md) · 呼出先 21件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00519830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00519/00519830.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.50% / 新版 94.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 4件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005146d0",
      "incomplete_value": true,
      "site": "005146d0",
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
      "definition_site": "005124a0",
      "incomplete_value": true,
      "site": "005124a0",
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
      "definition_site": "00514720",
      "incomplete_value": true,
      "site": "0051472c",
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
      "definition_site": "005124f0",
      "incomplete_value": true,
      "site": "005124fc",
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
    "ordinal": 27,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00514790",
      "incomplete_value": true,
      "site": "00514794",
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
      "definition_site": "00512560",
      "incomplete_value": true,
      "site": "00512564",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "005146b8",
      "READ",
      [
        "storage",
        "00c9c440",
        null,
        "pointer"
      ]
    ],
    [
      "005146d0",
      "DATA",
      [
        "storage",
        "00c69bf0",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00514710",
      "READ",
      [
        "storage",
        "00c9c4c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "005146b8",
      "READ",
      [
        "storage",
        "00ca0160",
        null,
        "pointer"
      ]
    ],
    [
      "005146d0",
      "DATA",
      [
        "storage",
        "00c6d510",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "00514710",
      "READ",
      [
        "storage",
        "00ca01e0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005125d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051244c.md#insn-005125d8) · [`00512774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051244c.md#insn-00512774) · [`005127e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051244c.md#insn-005127e0)
- 新版 [`00514808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051467c.md#insn-00514808) · [`005149a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051467c.md#insn-005149a4) · [`00514a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/0051467c.md#insn-00514a10)

~~~diff
- 005125d8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005125d8 ["INT_ADD", "register:40f0:8", ["const:5125d8:8", "const:4:8"]]
- 005125d8 ["CALLIND", null, ["register:0:8"]]
+ 00514808 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00514808 ["INT_ADD", "register:40f0:8", ["const:514808:8", "const:4:8"]]
+ 00514808 ["CALLIND", null, ["register:0:8"]]
- 005125d8 bytes 20013fd6
+ 00514808 bytes 20013fd6
- 00512774 ["COPY", "register:0:8", ["register:4048:8"]]
- 00512774 ["INT_ADD", "register:40f0:8", ["const:512774:8", "const:4:8"]]
- 00512774 ["CALLIND", null, ["register:0:8"]]
+ 005149a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005149a4 ["INT_ADD", "register:40f0:8", ["const:5149a4:8", "const:4:8"]]
+ 005149a4 ["CALLIND", null, ["register:0:8"]]
- 00512774 bytes 20013fd6
+ 005149a4 bytes 20013fd6
- 005127e0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005127e0 ["INT_ADD", "register:40f0:8", ["const:5127e0:8", "const:4:8"]]
- 005127e0 ["CALLIND", null, ["register:0:8"]]
+ 00514a10 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00514a10 ["INT_ADD", "register:40f0:8", ["const:514a10:8", "const:4:8"]]
+ 00514a10 ["CALLIND", null, ["register:0:8"]]
- 005127e0 bytes 20013fd6
+ 00514a10 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-96ad670bf5902579fc6b0ec77c34c72c"></a>

### [`00512c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512c80.md) → [`00514eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514eb0.md) _ZN5Botan8X509_CRLC1ERNS_10DataSourceE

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
      "definition_site": "00514ef0",
      "incomplete_value": true,
      "site": "00514ef0",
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
      "definition_site": "00512cc0",
      "incomplete_value": true,
      "site": "00512cc0",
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
      "definition_site": "00514ef0",
      "incomplete_value": true,
      "site": "00514ef0",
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
      "definition_site": "00512cc0",
      "incomplete_value": true,
      "site": "00512cc0",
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
      "definition_site": "00514f30",
      "incomplete_value": true,
      "site": "00514f38",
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
      "definition_site": "00512d00",
      "incomplete_value": true,
      "site": "00512d08",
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
      "00514ed0",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "00514ed8",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00514ef0",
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
      "00514ed0",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "00514ed8",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00514ef0",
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

- 旧版 [`00512c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512c80.md#insn-00512c98) · [`00512c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512c80.md#insn-00512c9c) · [`00512ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512c80.md#insn-00512ca0)
- 新版 [`00514ec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514eb0.md#insn-00514ec8) · [`00514ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514eb0.md#insn-00514ecc) · [`00514ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00514/00514eb0.md#insn-00514ed0)

~~~diff
- 00512c98 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00514ec8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00512c98 bytes 483c00d0
+ 00514ec8 bytes 683c0090
- 00512c9c ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 00514ecc ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 00512c9c bytes 4a3c00d0
+ 00514ecc bytes 4a3c00f0
- 00512ca0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 00512ca0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00514ed0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 00514ed0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00512ca0 bytes 084542f9
+ 00514ed0 bytes 08d540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdf0a6cb9d1bae8da8cc586f9c763be8"></a>

### [`00512dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512dd4.md) → [`00515004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515004.md) _ZN5Botan8X509_CRLC1ERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b0c0.md) · 呼出先 7件 [`00540738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540738.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)
- 新版 呼出元 1件 [`00c5e9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e9e0.md) · 呼出先 7件 [`00542968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542968.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md)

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
      "definition_site": "00515044",
      "incomplete_value": true,
      "site": "00515044",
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
      "definition_site": "00512e14",
      "incomplete_value": true,
      "site": "00512e14",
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
      "definition_site": "00515044",
      "incomplete_value": true,
      "site": "00515044",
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
      "definition_site": "00512e14",
      "incomplete_value": true,
      "site": "00512e14",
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
      "definition_site": "0051508c",
      "incomplete_value": true,
      "site": "00515098",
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
      "definition_site": "00512e5c",
      "incomplete_value": true,
      "site": "00512e68",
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
      "00515024",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "0051502c",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "00515044",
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
      "00515024",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "0051502c",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "00515044",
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

- 旧版 [`00512ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512dd4.md#insn-00512ec0) · [`00512dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512dd4.md#insn-00512dec) · [`00512df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512dd4.md#insn-00512df0)
- 新版 [`005150f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515004.md#insn-005150f0) · [`0051501c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515004.md#insn-0051501c) · [`00515020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515004.md#insn-00515020)

~~~diff
- 00512ec0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00512ec0 ["INT_ADD", "register:40f0:8", ["const:512ec0:8", "const:4:8"]]
- 00512ec0 ["CALLIND", null, ["register:0:8"]]
+ 005150f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005150f0 ["INT_ADD", "register:40f0:8", ["const:5150f0:8", "const:4:8"]]
+ 005150f0 ["CALLIND", null, ["register:0:8"]]
- 00512ec0 bytes 20013fd6
+ 005150f0 bytes 20013fd6
- 00512dec ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 0051501c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00512dec bytes 483c00d0
+ 0051501c bytes 483c00f0
- 00512df0 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 00515020 ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 00512df0 bytes 4a3c00d0
+ 00515020 bytes 4a3c00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2510e8f8666f89f503d0f321b5e3ab8c"></a>

### [`00512f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512f4c.md) → [`0051517c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/0051517c.md) _ZN5Botan8X509_CRLC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2e0.md) [`00c5e2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2b0.md) [`00c5e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2c0.md)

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
      "definition_site": "005151bc",
      "incomplete_value": true,
      "site": "005151bc",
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
      "definition_site": "00512f8c",
      "incomplete_value": true,
      "site": "00512f8c",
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
      "definition_site": "005151bc",
      "incomplete_value": true,
      "site": "005151bc",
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
      "definition_site": "00512f8c",
      "incomplete_value": true,
      "site": "00512f8c",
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
      "definition_site": "005151fc",
      "incomplete_value": true,
      "site": "00515204",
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
      "definition_site": "00512fcc",
      "incomplete_value": true,
      "site": "00512fd4",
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
      "0051519c",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "005151a4",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "005151bc",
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
      "0051519c",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "005151a4",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "005151bc",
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

- 旧版 [`00512f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512f4c.md#insn-00512f64) · [`00512f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512f4c.md#insn-00512f68) · [`00512f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/00512f4c.md#insn-00512f6c)
- 新版 [`00515194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/0051517c.md#insn-00515194) · [`00515198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/0051517c.md#insn-00515198) · [`0051519c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/0051517c.md#insn-0051519c)

~~~diff
- 00512f64 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00515194 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00512f64 bytes 483c00d0
+ 00515194 bytes 483c00f0
- 00512f68 ["COPY", "register:4050:8", ["const:c9c000:8"]]
+ 00515198 ["COPY", "register:4050:8", ["const:c9f000:8"]]
- 00512f68 bytes 4a3c00d0
+ 00515198 bytes 4a3c00d0
- 00512f6c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 00512f6c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0051519c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 0051519c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00512f6c bytes 084542f9
+ 0051519c bytes 08d540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5a99dc29076c4c6b336434ad587ce03e"></a>

### [`00513078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513078.md) → [`005152a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/005152a8.md) _ZN5Botan8X509_CRLC1ERKNS_7X509_DNERKNS_9X509_TimeES6_RKNSt6__ndk16vectorINS_9CRL_EntryENS7_9allocatorIS9_EEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0053c0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c0e8.md) [`005491d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005491d8.md) [`0054aed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054aed4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0053e318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e318.md) [`0054b408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b408.md) [`0054d104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054d/0054d104.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.61% / 新版 85.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051531c",
      "incomplete_value": true,
      "site": "0051531c",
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
      "definition_site": "005130ec",
      "incomplete_value": true,
      "site": "005130ec",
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
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051531c",
      "incomplete_value": true,
      "site": "0051531c",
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
      "definition_site": "005130ec",
      "incomplete_value": true,
      "site": "005130ec",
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
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00515358",
      "incomplete_value": true,
      "site": "00515360",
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
      "definition_site": "00513128",
      "incomplete_value": true,
      "site": "00513130",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00515304",
      "READ",
      [
        "storage",
        "00c9c488",
        null,
        "pointer"
      ]
    ],
    [
      "00515308",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "0051531c",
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
      "00515304",
      "READ",
      [
        "storage",
        "00ca01a8",
        null,
        "pointer"
      ]
    ],
    [
      "00515308",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "0051531c",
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

- 旧版 [`005130a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513078.md#insn-005130a0) · [`005130c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513078.md#insn-005130c0) · [`005130d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513078.md#insn-005130d4)
- 新版 [`005152d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/005152a8.md#insn-005152d0) · [`005152f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/005152a8.md#insn-005152f0) · [`00515304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/005152a8.md#insn-00515304)

~~~diff
- 005130a0 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 005152d0 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 005130a0 bytes 493c00b0
+ 005152d0 bytes 493c00d0
- 005130c0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 005152f0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 005130c0 bytes 483c00b0
+ 005152f0 bytes 483c00f0
- 005130d4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:488:8"]]
- 005130d4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00515304 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a8:8"]]
+ 00515304 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 005130d4 bytes 084542f9
+ 00515304 bytes 08d540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e25bde6162cb79b1a3bfa65d0279422"></a>

### [`00513620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513620.md) → [`00515850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515850.md) _ZN5Botan8X509_CRL12force_decodeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 42件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md)
- 新版 呼出元 0件  · 呼出先 42件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`004a7d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7d1c.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_destination, store_value

命令の説明率　旧版 90.77% / 新版 90.77%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 6件, `store_destination` 1件, `store_value` 11件

アドレスに依存する影響 `call_argument_candidate` 3件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005158b0",
      "incomplete_value": true,
      "site": "005158b0",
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
      "definition_site": "00513680",
      "incomplete_value": true,
      "site": "00513680",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005158d0",
      "incomplete_value": true,
      "site": "005158d0",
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
      "definition_site": "005136a0",
      "incomplete_value": true,
      "site": "005136a0",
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005158d8",
      "incomplete_value": true,
      "site": "005158d8",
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
      "definition_site": "005136a8",
      "incomplete_value": true,
      "site": "005136a8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00515894",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ],
    [
      "005158b0",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "005158bc",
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
      "00515894",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ],
    [
      "005158b0",
      "DATA",
      [
        "storage",
        "00c6c648",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "005158bc",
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

- 旧版 [`005138fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513620.md#insn-005138fc) · [`00513950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513620.md#insn-00513950) · [`005139cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00513/00513620.md#insn-005139cc)
- 新版 [`00515b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515850.md#insn-00515b2c) · [`00515b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515850.md#insn-00515b80) · [`00515bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00515/00515850.md#insn-00515bfc)

~~~diff
- 005138fc ["COPY", "register:0:8", ["register:4048:8"]]
- 005138fc ["INT_ADD", "register:40f0:8", ["const:5138fc:8", "const:4:8"]]
- 005138fc ["CALLIND", null, ["register:0:8"]]
+ 00515b2c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00515b2c ["INT_ADD", "register:40f0:8", ["const:515b2c:8", "const:4:8"]]
+ 00515b2c ["CALLIND", null, ["register:0:8"]]
- 005138fc bytes 20013fd6
+ 00515b2c bytes 20013fd6
- 00513950 ["COPY", "register:0:8", ["register:4048:8"]]
- 00513950 ["INT_ADD", "register:40f0:8", ["const:513950:8", "const:4:8"]]
- 00513950 ["CALLIND", null, ["register:0:8"]]
+ 00515b80 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00515b80 ["INT_ADD", "register:40f0:8", ["const:515b80:8", "const:4:8"]]
+ 00515b80 ["CALLIND", null, ["register:0:8"]]
- 00513950 bytes 20013fd6
+ 00515b80 bytes 20013fd6
- 005139cc ["COPY", "register:0:8", ["register:4048:8"]]
- 005139cc ["INT_ADD", "register:40f0:8", ["const:5139cc:8", "const:4:8"]]
- 005139cc ["CALLIND", null, ["register:0:8"]]
+ 00515bfc ["COPY", "register:0:8", ["register:4048:8"]]
+ 00515bfc ["INT_ADD", "register:40f0:8", ["const:515bfc:8", "const:4:8"]]
+ 00515bfc ["CALLIND", null, ["register:0:8"]]
- 005139cc bytes 20013fd6
+ 00515bfc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-27f0177c7d87539131ca36bba6803e38"></a>

### [`005141c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005141c0.md) → [`005163f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005163f0.md) _ZNK5Botan8X509_CRL4dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad80.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5e6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e6a0.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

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
      "definition_site": "00516450",
      "incomplete_value": false,
      "site": "00516458",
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
            "const:bab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00514220",
      "incomplete_value": false,
      "site": "00514228",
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
            "const:e9d:8"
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
      "definition_site": "0051648c",
      "incomplete_value": true,
      "site": "00516498",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "0051425c",
      "incomplete_value": true,
      "site": "00514268",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00516488",
      "incomplete_value": false,
      "site": "00516498",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "00514258",
      "incomplete_value": false,
      "site": "00514268",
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
      "00516450",
      "PARAM",
      [
        "storage",
        "002bee9d",
        null,
        "string"
      ]
    ],
    [
      "00516488",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "0051648c",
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
      "00516450",
      "PARAM",
      [
        "storage",
        "002bfbab",
        null,
        "string"
      ]
    ],
    [
      "00516488",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "0051648c",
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

- 旧版 [`00514228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005141c0.md#insn-00514228) · [`00514268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005141c0.md#insn-00514268) · [`00514214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005141c0.md#insn-00514214)
- 新版 [`00516458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005163f0.md#insn-00516458) · [`00516498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005163f0.md#insn-00516498) · [`00516444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/005163f0.md#insn-00516444)

~~~diff
- 00514228 ["INT_ADD", "register:40f0:8", ["const:514228:8", "const:4:8"]]
- 00514228 ["CALL", null, ["callee:00440378:8"]]
+ 00516458 ["INT_ADD", "register:40f0:8", ["const:516458:8", "const:4:8"]]
+ 00516458 ["CALL", null, ["callee:00440378:8"]]
- 00514228 bytes c8a7fc97
+ 00516458 bytes c8a7fc97
- 00514268 ["INT_ADD", "register:40f0:8", ["const:514268:8", "const:4:8"]]
- 00514268 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00516498 ["INT_ADD", "register:40f0:8", ["const:516498:8", "const:4:8"]]
+ 00516498 ["CALL", null, ["callee:00c5cb60:8"]]
- 00514268 bytes f6131d94
+ 00516498 bytes b2191d94
- 00514214 ["INT_ADD", "register:40f0:8", ["const:514214:8", "const:4:8"]]
- 00514214 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00516444 ["INT_ADD", "register:40f0:8", ["const:516444:8", "const:4:8"]]
+ 00516444 ["CALL", null, ["callee:00c5cb40:8"]]
- 00514214 bytes 03141d94
+ 00516444 bytes bf191d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca19a46c2e1b4139a6a0d825064ec545"></a>

### [`0051433c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051433c.md) → [`0051656c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051656c.md) _ZN5Botan7X509_DNC2ERKNSt6__ndk18multimapINS_3OIDENS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS1_4lessIS3_EENS7_INS1_4pair

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ae30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e750.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005165b4",
      "incomplete_value": true,
      "site": "005165bc",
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
      "definition_site": "00514384",
      "incomplete_value": true,
      "site": "0051438c",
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
      "005165a8",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ],
    [
      "005165bc",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "005165a8",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ],
    [
      "005165bc",
      "DATA",
      [
        "storage",
        "00c6c648",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00514360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051433c.md#insn-00514360) · [`00514378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051433c.md#insn-00514378) · [`005143b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051433c.md#insn-005143b4)
- 新版 [`00516590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051656c.md#insn-00516590) · [`005165a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051656c.md#insn-005165a8) · [`005165e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051656c.md#insn-005165e4)

~~~diff
- 00514360 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00516590 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00514360 bytes 483c0090
+ 00516590 bytes 483c00d0
- 00514378 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:400:8"]]
- 00514378 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 005165a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:120:8"]]
+ 005165a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00514378 bytes 080142f9
+ 005165a8 bytes 089140f9
- 005143b4 ["INT_ADD", "register:40f0:8", ["const:5143b4:8", "const:4:8"]]
- 005143b4 ["CALL", null, ["callee:00c5e750:8"]]
+ 005165e4 ["INT_ADD", "register:40f0:8", ["const:5165e4:8", "const:4:8"]]
+ 005165e4 ["CALL", null, ["callee:00c5e750:8"]]
- 005143b4 bytes 9f1a1d94
+ 005165e4 bytes 5b201d94
~~~


<a id="compare-feb42842b3e45e675de9ea249ae1de87"></a>

### [`005145dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005145dc.md) → [`0051680c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051680c.md) _ZN5Botan7X509_DNC1ERKNSt6__ndk18multimapINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_NS1_4lessIS8_EENS6_INS1_4pairIKS8_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ae30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ae30.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e750.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.52% / 新版 95.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00516868",
      "incomplete_value": true,
      "site": "00516870",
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
      "definition_site": "00514638",
      "incomplete_value": true,
      "site": "00514640",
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
      "0051685c",
      "READ",
      [
        "storage",
        "00c9c400",
        null,
        "pointer"
      ]
    ],
    [
      "00516870",
      "DATA",
      [
        "storage",
        "00c68d28",
        null,
        "undefined1[48]"
      ]
    ]
  ],
  "added": [
    [
      "0051685c",
      "READ",
      [
        "storage",
        "00ca0120",
        null,
        "pointer"
      ]
    ],
    [
      "00516870",
      "DATA",
      [
        "storage",
        "00c6c648",
        null,
        "undefined1[48]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00514614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005145dc.md#insn-00514614) · [`0051462c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005145dc.md#insn-0051462c) · [`00514664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/005145dc.md#insn-00514664)
- 新版 [`00516844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051680c.md#insn-00516844) · [`0051685c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051680c.md#insn-0051685c) · [`00516894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/0051680c.md#insn-00516894)

~~~diff
- 00514614 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00516844 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00514614 bytes 483c0090
+ 00516844 bytes 483c00d0
- 0051462c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:400:8"]]
- 0051462c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 0051685c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:120:8"]]
+ 0051685c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 0051462c bytes 080142f9
+ 0051685c bytes 089140f9
- 00514664 ["INT_ADD", "register:40f0:8", ["const:514664:8", "const:4:8"]]
- 00514664 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 00516894 ["INT_ADD", "register:40f0:8", ["const:516894:8", "const:4:8"]]
+ 00516894 ["CALL", null, ["callee:00c5d2d0:8"]]
- 00514664 bytes d3141d94
+ 00516894 bytes 8f1a1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25e87920c54fe3077eec0e59294b00d7"></a>

### [`0051497c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051497c.md) → [`00516bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516bac.md) _ZN5Botan7X509_DN16deref_info_fieldERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aea0.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md)
- 新版 呼出元 1件 [`00c5e7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e7c0.md) · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00444434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444434.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.41% / 新版 86.41%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 12件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00516d30",
      "incomplete_value": true,
      "site": "00516d30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00514b00",
      "incomplete_value": true,
      "site": "00514b00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00516d8c",
      "incomplete_value": true,
      "site": "00516d8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00514b5c",
      "incomplete_value": true,
      "site": "00514b5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00516d80",
      "incomplete_value": true,
      "site": "00516d90",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "00514b50",
      "incomplete_value": true,
      "site": "00514b60",
      "value": [
        "LOAD",
        "8",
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
      "00516d00",
      "PARAM",
      [
        "storage",
        "002b616c",
        null,
        null
      ]
    ],
    [
      "00516d1c",
      "READ",
      [
        "storage",
        "002bb311",
        null,
        "string"
      ]
    ],
    [
      "00516d40",
      "PARAM",
      [
        "storage",
        "002c121d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00516d00",
      "PARAM",
      [
        "storage",
        "002b6f4c",
        null,
        null
      ]
    ],
    [
      "00516d1c",
      "READ",
      [
        "storage",
        "002bc024",
        null,
        "string"
      ]
    ],
    [
      "00516d40",
      "PARAM",
      [
        "storage",
        "002c1ee9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00514ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051497c.md#insn-00514ad8) · [`00514b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051497c.md#insn-00514b18) · [`00514b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/0051497c.md#insn-00514b2c)
- 新版 [`00516d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516bac.md#insn-00516d08) · [`00516d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516bac.md#insn-00516d48) · [`00516d5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516bac.md#insn-00516d5c)

~~~diff
- 00514ad8 ["INT_ADD", "register:40f0:8", ["const:514ad8:8", "const:4:8"]]
- 00514ad8 ["CALL", null, ["callee:00444434:8"]]
+ 00516d08 ["INT_ADD", "register:40f0:8", ["const:516d08:8", "const:4:8"]]
+ 00516d08 ["CALL", null, ["callee:00444434:8"]]
- 00514ad8 bytes cbb5fc97
+ 00516d08 bytes cbb5fc97
- 00514b18 ["INT_ADD", "register:40f0:8", ["const:514b18:8", "const:4:8"]]
- 00514b18 ["CALL", null, ["callee:00444434:8"]]
+ 00516d48 ["INT_ADD", "register:40f0:8", ["const:516d48:8", "const:4:8"]]
+ 00516d48 ["CALL", null, ["callee:00444434:8"]]
- 00514b18 bytes bbb5fc97
+ 00516d48 bytes bbb5fc97
- 00514b2c ["INT_ADD", "register:40f0:8", ["const:514b2c:8", "const:4:8"]]
- 00514b2c ["CALL", null, ["callee:00444434:8"]]
+ 00516d5c ["INT_ADD", "register:40f0:8", ["const:516d5c:8", "const:4:8"]]
+ 00516d5c ["CALL", null, ["callee:00444434:8"]]
- 00514b2c bytes b6b5fc97
+ 00516d5c bytes b6b5fc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54680c8e12b677756cedc11c644bb4b6"></a>

### [`00515114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md) → [`00517344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517344.md) _ZNK5Botan7X509_DN11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 2件 [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 11件 [`00515470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515470.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`005499d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/005499d8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0050204c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 11件 [`005176a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/005176a0.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`0054bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054bc08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 84.38% / 新版 84.38%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "005173d4",
      "incomplete_value": true,
      "site": "005173d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "005151a4",
      "incomplete_value": true,
      "site": "005151a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "0051741c",
      "incomplete_value": true,
      "site": "0051741c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:23d:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "005151ec",
      "incomplete_value": true,
      "site": "005151ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:572:8"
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
      "definition_site": "00517464",
      "incomplete_value": true,
      "site": "00517464",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d36:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00515234",
      "incomplete_value": true,
      "site": "00515234",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f56:8"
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
      "005173c0",
      "READ",
      [
        "storage",
        "002bb311",
        null,
        "string"
      ]
    ],
    [
      "0051740c",
      "READ",
      [
        "storage",
        "002a6572",
        null,
        "string"
      ]
    ],
    [
      "00517454",
      "READ",
      [
        "storage",
        "002b5f56",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "005173c0",
      "READ",
      [
        "storage",
        "002bc024",
        null,
        "string"
      ]
    ],
    [
      "0051740c",
      "READ",
      [
        "storage",
        "002a723d",
        null,
        "string"
      ]
    ],
    [
      "00517454",
      "READ",
      [
        "storage",
        "002b6d36",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00515144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md#insn-00515144) · [`00515154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md#insn-00515154) · [`0051517c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515114.md#insn-0051517c)
- 新版 [`00517374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517344.md#insn-00517374) · [`00517384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517344.md#insn-00517384) · [`005173ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517344.md#insn-005173ac)

~~~diff
- 00515144 ["INT_ADD", "register:40f0:8", ["const:515144:8", "const:4:8"]]
- 00515144 ["CALL", null, ["callee:00c5e670:8"]]
+ 00517374 ["INT_ADD", "register:40f0:8", ["const:517374:8", "const:4:8"]]
+ 00517374 ["CALL", null, ["callee:00c5e670:8"]]
- 00515144 bytes 03171d94
+ 00517374 bytes bf1c1d94
- 00515154 ["INT_ADD", "register:40f0:8", ["const:515154:8", "const:4:8"]]
- 00515154 ["CALL", null, ["callee:00c5d300:8"]]
+ 00517384 ["INT_ADD", "register:40f0:8", ["const:517384:8", "const:4:8"]]
+ 00517384 ["CALL", null, ["callee:00c5d300:8"]]
- 00515154 bytes 23121d94
+ 00517384 bytes df171d94
- 0051517c ["INT_ADD", "register:40f0:8", ["const:51517c:8", "const:4:8"]]
- 0051517c ["CALL", null, ["callee:00c5d310:8"]]
+ 005173ac ["INT_ADD", "register:40f0:8", ["const:5173ac:8", "const:4:8"]]
+ 005173ac ["CALL", null, ["callee:00c5d310:8"]]
- 0051517c bytes 1d121d94
+ 005173ac bytes d9171d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dd119f0de673c286f18f2c97ec46480"></a>

### [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) → [`00517c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md) _ZN5Botan10Extensions15create_extn_objERKNS_3OIDEbRKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5b110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b110.md) · 呼出先 27件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00503f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00503/00503f64.md) [`005169d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/005169d0.md) [`00516a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516a78.md) [`00516b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/00516b20.md)
- 新版 呼出元 1件 [`00c5ea30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea30.md) · 呼出先 27件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00506194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506194.md) [`00518c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518c00.md) [`00518ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518ca8.md) [`00518d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518d50.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.00% / 新版 95.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00517cc8",
      "incomplete_value": true,
      "site": "00517cc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:aba:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00515a98",
      "incomplete_value": true,
      "site": "00515a98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:cfb:8"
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
      "definition_site": "00517d98",
      "incomplete_value": true,
      "site": "00517d98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00515b68",
      "incomplete_value": true,
      "site": "00515b68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 26,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00517eb8",
      "incomplete_value": true,
      "site": "00517eb8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:1a:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00515c88",
      "incomplete_value": true,
      "site": "00515c88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:307:8"
              ]
            ]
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
      "00517cb8",
      "READ",
      [
        "storage",
        "002b4cfb",
        null,
        "string"
      ]
    ],
    [
      "00517d60",
      "READ",
      [
        "storage",
        "00c9c4e0",
        null,
        "pointer"
      ]
    ],
    [
      "00517d6c",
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
      "00517cb8",
      "READ",
      [
        "storage",
        "002b5aba",
        null,
        "string"
      ]
    ],
    [
      "00517d60",
      "READ",
      [
        "storage",
        "00ca0200",
        null,
        "pointer"
      ]
    ],
    [
      "00517d6c",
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

- 旧版 [`00515a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md#insn-00515a78) · [`00515a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md#insn-00515a7c) · [`00515a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md#insn-00515a80)
- 新版 [`00517ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md#insn-00517ca8) · [`00517cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md#insn-00517cac) · [`00517cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00517/00517c64.md#insn-00517cb0)

~~~diff
- 00515a78 ["INT_ADD", "register:40f0:8", ["const:515a78:8", "const:4:8"]]
- 00515a78 ["CALL", null, ["callee:00c5d450:8"]]
+ 00517ca8 ["INT_ADD", "register:40f0:8", ["const:517ca8:8", "const:4:8"]]
+ 00517ca8 ["CALL", null, ["callee:00c5d450:8"]]
- 00515a78 bytes 2e101d94
+ 00517ca8 bytes ea151d94
- 00515a7c ["COPY", "register:4048:8", ["const:2b4000:8"]]
+ 00517cac ["COPY", "register:4048:8", ["const:2b5000:8"]]
- 00515a7c bytes e9ecfff0
+ 00517cac bytes e9ecffd0
- 00515a80 ["COPY", "tmp:0:8", ["const:cfb:8"]]
- 00515a80 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00515a80 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00515a80 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00517cb0 ["COPY", "tmp:0:8", ["const:aba:8"]]
+ 00517cb0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00517cb0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00517cb0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00515a80 bytes 29ed3391
+ 00517cb0 bytes 29e92a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e4952b6522ff30f8ad9d7ac1ecdfc8f"></a>

### [`005169d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/005169d0.md) → [`00518c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518c00.md) FUN_00518c00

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
      "definition_site": "00518c38",
      "incomplete_value": true,
      "site": "00518c38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dc1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00516a08",
      "incomplete_value": true,
      "site": "00516a08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f6:8"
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
      "00518c28",
      "READ",
      [
        "storage",
        "002a40f6",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00518c28",
      "READ",
      [
        "storage",
        "002a4dc1",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`005169ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/005169d0.md#insn-005169ec) · [`00516a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/005169d0.md#insn-00516a14) · [`00516a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00516/005169d0.md#insn-00516a24)
- 新版 [`00518c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518c00.md#insn-00518c1c) · [`00518c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518c00.md#insn-00518c44) · [`00518c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00518/00518c00.md#insn-00518c54)

~~~diff
- 005169ec ["COPY", "tmp:0:8", ["const:f6:8"]]
- 005169ec ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 005169ec ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 005169ec ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00518c1c ["COPY", "tmp:0:8", ["const:dc1:8"]]
+ 00518c1c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00518c1c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00518c1c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 005169ec bytes 29d90391
+ 00518c1c bytes 29053791
- 00516a14 ["INT_ADD", "register:40f0:8", ["const:516a14:8", "const:4:8"]]
- 00516a14 ["CALL", null, ["callee:00c5d2e0:8"]]
+ 00518c44 ["INT_ADD", "register:40f0:8", ["const:518c44:8", "const:4:8"]]
+ 00518c44 ["CALL", null, ["callee:00c5d2e0:8"]]
- 00516a14 bytes eb0b1d94
+ 00518c44 bytes a7111d94
- 00516a24 ["INT_ADD", "register:40f0:8", ["const:516a24:8", "const:4:8"]]
- 00516a24 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00518c54 ["INT_ADD", "register:40f0:8", ["const:518c54:8", "const:4:8"]]
+ 00518c54 ["CALL", null, ["callee:00c5cb00:8"]]
- 00516a24 bytes ef091d94
+ 00518c54 bytes ab0f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

