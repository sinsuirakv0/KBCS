# v16.0.4 → v16.1.0 · 最優先の変更候補 (10)

[一覧の目次](README.md)

<a id="compare-5dbfc786bc75e3ab38512a6699fef2de"></a>

### [`004eace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md) → [`004ecf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ecf10.md) _ZNK5Botan10Public_Key22create_verification_opERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.80% / 新版 91.80%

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
      "definition_site": "004ecf98",
      "incomplete_value": true,
      "site": "004ecf98",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ead68",
      "incomplete_value": true,
      "site": "004ead68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ecfd0",
      "incomplete_value": true,
      "site": "004ecfd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eada0",
      "incomplete_value": true,
      "site": "004eada4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ecf5c",
      "incomplete_value": false,
      "site": "004ecf64",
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
            "const:2f4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ead2c",
      "incomplete_value": false,
      "site": "004ead34",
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
            "const:629:8"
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
      "004ecf5c",
      "PARAM",
      [
        "storage",
        "002a6629",
        null,
        "string"
      ]
    ],
    [
      "004ecf84",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004ecf98",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004ecf5c",
      "PARAM",
      [
        "storage",
        "002a72f4",
        null,
        "string"
      ]
    ],
    [
      "004ecf84",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004ecf98",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ead34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md#insn-004ead34) · [`004eadcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md#insn-004eadcc) · [`004ead0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eace0.md#insn-004ead0c)
- 新版 [`004ecf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ecf10.md#insn-004ecf64) · [`004ecffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ecf10.md#insn-004ecffc) · [`004ecf3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ecf10.md#insn-004ecf3c)

~~~diff
- 004ead34 ["INT_ADD", "register:40f0:8", ["const:4ead34:8", "const:4:8"]]
- 004ead34 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004ecf64 ["INT_ADD", "register:40f0:8", ["const:4ecf64:8", "const:4:8"]]
+ 004ecf64 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004ead34 bytes 5bb91d94
+ 004ecf64 bytes 17bf1d94
- 004eadcc ["INT_ADD", "register:40f0:8", ["const:4eadcc:8", "const:4:8"]]
- 004eadcc ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ecffc ["INT_ADD", "register:40f0:8", ["const:4ecffc:8", "const:4:8"]]
+ 004ecffc ["CALL", null, ["callee:00c5cb60:8"]]
- 004eadcc bytes 1db91d94
+ 004ecffc bytes d9be1d94
- 004ead0c ["INT_ADD", "register:40f0:8", ["const:4ead0c:8", "const:4:8"]]
- 004ead0c ["CALL", null, ["callee:00c5cb40:8"]]
+ 004ecf3c ["INT_ADD", "register:40f0:8", ["const:4ecf3c:8", "const:4:8"]]
+ 004ecf3c ["CALL", null, ["callee:00c5cb40:8"]]
- 004ead0c bytes 45b91d94
+ 004ecf3c bytes 01bf1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3f2a28730050d3c97d796a1f943b885"></a>

### [`004eae64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md) → [`004ed094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed094.md) _ZNK5Botan11Private_Key20create_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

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
      "definition_site": "004ed124",
      "incomplete_value": true,
      "site": "004ed124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eaef4",
      "incomplete_value": true,
      "site": "004eaef4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ed15c",
      "incomplete_value": true,
      "site": "004ed160",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eaf2c",
      "incomplete_value": true,
      "site": "004eaf30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ed0e8",
      "incomplete_value": false,
      "site": "004ed0f0",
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
            "const:8ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eaeb8",
      "incomplete_value": false,
      "site": "004eaec0",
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
            "const:b0d:8"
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
      "004ed0e8",
      "PARAM",
      [
        "storage",
        "002b3b0d",
        null,
        "string"
      ]
    ],
    [
      "004ed110",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004ed124",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004ed0e8",
      "PARAM",
      [
        "storage",
        "002b48ab",
        null,
        "string"
      ]
    ],
    [
      "004ed110",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004ed124",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eaec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md#insn-004eaec0) · [`004eaf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md#insn-004eaf58) · [`004eae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eae64.md#insn-004eae90)
- 新版 [`004ed0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed094.md#insn-004ed0f0) · [`004ed188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed094.md#insn-004ed188) · [`004ed0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed094.md#insn-004ed0c0)

~~~diff
- 004eaec0 ["INT_ADD", "register:40f0:8", ["const:4eaec0:8", "const:4:8"]]
- 004eaec0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004ed0f0 ["INT_ADD", "register:40f0:8", ["const:4ed0f0:8", "const:4:8"]]
+ 004ed0f0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004eaec0 bytes f8b81d94
+ 004ed0f0 bytes b4be1d94
- 004eaf58 ["INT_ADD", "register:40f0:8", ["const:4eaf58:8", "const:4:8"]]
- 004eaf58 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ed188 ["INT_ADD", "register:40f0:8", ["const:4ed188:8", "const:4:8"]]
+ 004ed188 ["CALL", null, ["callee:00c5cb60:8"]]
- 004eaf58 bytes bab81d94
+ 004ed188 bytes 76be1d94
- 004eae90 ["INT_ADD", "register:40f0:8", ["const:4eae90:8", "const:4:8"]]
- 004eae90 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004ed0c0 ["INT_ADD", "register:40f0:8", ["const:4ed0c0:8", "const:4:8"]]
+ 004ed0c0 ["CALL", null, ["callee:00c5cb40:8"]]
- 004eae90 bytes e4b81d94
+ 004ed0c0 bytes a0be1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba336557b4dd85cc4e61d1ded92d1287"></a>

### [`004eaff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md) → [`004ed220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed220.md) _ZNK5Botan11Private_Key24create_kem_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocato

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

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
      "definition_site": "004ed2b0",
      "incomplete_value": true,
      "site": "004ed2b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eb080",
      "incomplete_value": true,
      "site": "004eb080",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ed2e8",
      "incomplete_value": true,
      "site": "004ed2ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eb0b8",
      "incomplete_value": true,
      "site": "004eb0bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ed274",
      "incomplete_value": false,
      "site": "004ed27c",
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
            "const:fae:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb044",
      "incomplete_value": false,
      "site": "004eb04c",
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
            "const:27a:8"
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
      "004ed274",
      "PARAM",
      [
        "storage",
        "002ba27a",
        null,
        "string"
      ]
    ],
    [
      "004ed29c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004ed2b0",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004ed274",
      "PARAM",
      [
        "storage",
        "002bafae",
        null,
        "string"
      ]
    ],
    [
      "004ed29c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004ed2b0",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md#insn-004eb04c) · [`004eb0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md#insn-004eb0e4) · [`004eb01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004eaff0.md#insn-004eb01c)
- 新版 [`004ed27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed220.md#insn-004ed27c) · [`004ed314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed220.md#insn-004ed314) · [`004ed24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed220.md#insn-004ed24c)

~~~diff
- 004eb04c ["INT_ADD", "register:40f0:8", ["const:4eb04c:8", "const:4:8"]]
- 004eb04c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004ed27c ["INT_ADD", "register:40f0:8", ["const:4ed27c:8", "const:4:8"]]
+ 004ed27c ["CALL", null, ["callee:00c5cbc0:8"]]
- 004eb04c bytes 95b81d94
+ 004ed27c bytes 51be1d94
- 004eb0e4 ["INT_ADD", "register:40f0:8", ["const:4eb0e4:8", "const:4:8"]]
- 004eb0e4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ed314 ["INT_ADD", "register:40f0:8", ["const:4ed314:8", "const:4:8"]]
+ 004ed314 ["CALL", null, ["callee:00c5cb60:8"]]
- 004eb0e4 bytes 57b81d94
+ 004ed314 bytes 13be1d94
- 004eb01c ["INT_ADD", "register:40f0:8", ["const:4eb01c:8", "const:4:8"]]
- 004eb01c ["CALL", null, ["callee:00c5cb40:8"]]
+ 004ed24c ["INT_ADD", "register:40f0:8", ["const:4ed24c:8", "const:4:8"]]
+ 004ed24c ["CALL", null, ["callee:00c5cb40:8"]]
- 004eb01c bytes 81b81d94
+ 004ed24c bytes 3dbe1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30f368c800a85c2d64d9f021c799a9e0"></a>

### [`004eb17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md) → [`004ed3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed3ac.md) _ZNK5Botan11Private_Key19create_signature_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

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
      "definition_site": "004ed43c",
      "incomplete_value": true,
      "site": "004ed43c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eb20c",
      "incomplete_value": true,
      "site": "004eb20c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ed474",
      "incomplete_value": true,
      "site": "004ed478",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eb244",
      "incomplete_value": true,
      "site": "004eb248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ed400",
      "incomplete_value": false,
      "site": "004ed408",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb1d0",
      "incomplete_value": false,
      "site": "004eb1d8",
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
            "const:283:8"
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
      "004ed400",
      "PARAM",
      [
        "storage",
        "002b8283",
        null,
        "string"
      ]
    ],
    [
      "004ed428",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004ed43c",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004ed400",
      "PARAM",
      [
        "storage",
        "002b8fd8",
        null,
        "string"
      ]
    ],
    [
      "004ed428",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004ed43c",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md#insn-004eb1d8) · [`004eb270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md#insn-004eb270) · [`004eb1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb17c.md#insn-004eb1a8)
- 新版 [`004ed408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed3ac.md#insn-004ed408) · [`004ed4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed3ac.md#insn-004ed4a0) · [`004ed3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed3ac.md#insn-004ed3d8)

~~~diff
- 004eb1d8 ["INT_ADD", "register:40f0:8", ["const:4eb1d8:8", "const:4:8"]]
- 004eb1d8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004ed408 ["INT_ADD", "register:40f0:8", ["const:4ed408:8", "const:4:8"]]
+ 004ed408 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004eb1d8 bytes 32b81d94
+ 004ed408 bytes eebd1d94
- 004eb270 ["INT_ADD", "register:40f0:8", ["const:4eb270:8", "const:4:8"]]
- 004eb270 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ed4a0 ["INT_ADD", "register:40f0:8", ["const:4ed4a0:8", "const:4:8"]]
+ 004ed4a0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004eb270 bytes f4b71d94
+ 004ed4a0 bytes b0bd1d94
- 004eb1a8 ["INT_ADD", "register:40f0:8", ["const:4eb1a8:8", "const:4:8"]]
- 004eb1a8 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004ed3d8 ["INT_ADD", "register:40f0:8", ["const:4ed3d8:8", "const:4:8"]]
+ 004ed3d8 ["CALL", null, ["callee:00c5cb40:8"]]
- 004eb1a8 bytes 1eb81d94
+ 004ed3d8 bytes dabd1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8a1988870b6a71b43b30bcab61a2937"></a>

### [`004eb308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md) → [`004ed538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed538.md) _ZNK5Botan11Private_Key23create_key_agreement_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocator

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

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
      "definition_site": "004ed5c8",
      "incomplete_value": true,
      "site": "004ed5c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eb398",
      "incomplete_value": true,
      "site": "004eb398",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ed600",
      "incomplete_value": true,
      "site": "004ed604",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004eb3d0",
      "incomplete_value": true,
      "site": "004eb3d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ed58c",
      "incomplete_value": false,
      "site": "004ed594",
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
            "const:cec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb35c",
      "incomplete_value": false,
      "site": "004eb364",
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
            "const:6c:8"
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
      "004ed58c",
      "PARAM",
      [
        "storage",
        "002a006c",
        null,
        "string"
      ]
    ],
    [
      "004ed5b4",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004ed5c8",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004ed58c",
      "PARAM",
      [
        "storage",
        "002a0cec",
        null,
        "string"
      ]
    ],
    [
      "004ed5b4",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004ed5c8",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md#insn-004eb364) · [`004eb3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md#insn-004eb3fc) · [`004eb334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb308.md#insn-004eb334)
- 新版 [`004ed594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed538.md#insn-004ed594) · [`004ed62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed538.md#insn-004ed62c) · [`004ed564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed538.md#insn-004ed564)

~~~diff
- 004eb364 ["INT_ADD", "register:40f0:8", ["const:4eb364:8", "const:4:8"]]
- 004eb364 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004ed594 ["INT_ADD", "register:40f0:8", ["const:4ed594:8", "const:4:8"]]
+ 004ed594 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004eb364 bytes cfb71d94
+ 004ed594 bytes 8bbd1d94
- 004eb3fc ["INT_ADD", "register:40f0:8", ["const:4eb3fc:8", "const:4:8"]]
- 004eb3fc ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ed62c ["INT_ADD", "register:40f0:8", ["const:4ed62c:8", "const:4:8"]]
+ 004ed62c ["CALL", null, ["callee:00c5cb60:8"]]
- 004eb3fc bytes 91b71d94
+ 004ed62c bytes 4dbd1d94
- 004eb334 ["INT_ADD", "register:40f0:8", ["const:4eb334:8", "const:4:8"]]
- 004eb334 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004ed564 ["INT_ADD", "register:40f0:8", ["const:4ed564:8", "const:4:8"]]
+ 004ed564 ["CALL", null, ["callee:00c5cb40:8"]]
- 004eb334 bytes bbb71d94
+ 004ed564 bytes 77bd1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d56f7f88a5d2c0d5e2b3e486d5d02ad0"></a>

### [`004eb494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md) → [`004ed6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed6c4.md) FUN_004ed6c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004f5c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md) · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md) [`00c5a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a820.md)
- 新版 呼出元 1件 [`004f7e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7e70.md) · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbf0.md) [`00c5e140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e140.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ed6d8",
      "incomplete_value": false,
      "site": "004ed6e0",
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
            "const:ab8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb4a8",
      "incomplete_value": false,
      "site": "004eb4b0",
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
            "const:198:8"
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
      "definition_site": "004ed73c",
      "incomplete_value": true,
      "site": "004ed744",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb50c",
      "incomplete_value": true,
      "site": "004eb514",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:200:8"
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
      "definition_site": "004ed738",
      "incomplete_value": false,
      "site": "004ed744",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004eb508",
      "incomplete_value": false,
      "site": "004eb514",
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
      "004ed6e0",
      "DATA",
      [
        "storage",
        "00c68198",
        null,
        "undefined *"
      ]
    ],
    [
      "004ed738",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ed73c",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ed6e0",
      "DATA",
      [
        "storage",
        "00c6bab8",
        null,
        "undefined *"
      ]
    ],
    [
      "004ed738",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004ed73c",
      "READ",
      [
        "storage",
        "00c9ff20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md#insn-004eb514) · [`004eb4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md#insn-004eb4a4) · [`004eb4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md#insn-004eb4a8)
- 新版 [`004ed744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed6c4.md#insn-004ed744) · [`004ed6d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed6c4.md#insn-004ed6d4) · [`004ed6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed6c4.md#insn-004ed6d8)

~~~diff
- 004eb514 ["INT_ADD", "register:40f0:8", ["const:4eb514:8", "const:4:8"]]
- 004eb514 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ed744 ["INT_ADD", "register:40f0:8", ["const:4ed744:8", "const:4:8"]]
+ 004ed744 ["CALL", null, ["callee:00c5cb60:8"]]
- 004eb514 bytes 4bb71d94
+ 004ed744 bytes 07bd1d94
- 004eb4a4 ["COPY", "register:4040:8", ["const:c68000:8"]]
+ 004ed6d4 ["COPY", "register:4040:8", ["const:c6b000:8"]]
- 004eb4a4 bytes e83b00b0
+ 004ed6d4 bytes e83b00d0
- 004eb4a8 ["COPY", "tmp:0:8", ["const:198:8"]]
- 004eb4a8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004eb4a8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004eb4a8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004ed6d8 ["COPY", "tmp:0:8", ["const:ab8:8"]]
+ 004ed6d8 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004ed6d8 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004ed6d8 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004eb4a8 bytes 08610691
+ 004ed6d8 bytes 08e12a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31fa247e663e7b55a742f3a35efe5dc1"></a>

### [`004eb67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md) → [`004ed8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed8ac.md) FUN_004ed8ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ed968",
      "incomplete_value": true,
      "site": "004ed968",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb738",
      "incomplete_value": true,
      "site": "004eb738",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ed994",
      "incomplete_value": true,
      "site": "004ed994",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb764",
      "incomplete_value": true,
      "site": "004eb764",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:a68:8"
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
      "004ed958",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ed984",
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
      "004ed958",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004ed984",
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

- 旧版 [`004eb738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md#insn-004eb738) · [`004eb764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md#insn-004eb764) · [`004eb6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb67c.md#insn-004eb6c0)
- 新版 [`004ed968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed8ac.md#insn-004ed968) · [`004ed994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed8ac.md#insn-004ed994) · [`004ed8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed8ac.md#insn-004ed8f0)

~~~diff
- 004eb738 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eb738 ["INT_ADD", "register:40f0:8", ["const:4eb738:8", "const:4:8"]]
- 004eb738 ["CALLIND", null, ["register:0:8"]]
+ 004ed968 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ed968 ["INT_ADD", "register:40f0:8", ["const:4ed968:8", "const:4:8"]]
+ 004ed968 ["CALLIND", null, ["register:0:8"]]
- 004eb738 bytes 20013fd6
+ 004ed968 bytes 20013fd6
- 004eb764 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eb764 ["INT_ADD", "register:40f0:8", ["const:4eb764:8", "const:4:8"]]
- 004eb764 ["CALLIND", null, ["register:0:8"]]
+ 004ed994 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ed994 ["INT_ADD", "register:40f0:8", ["const:4ed994:8", "const:4:8"]]
+ 004ed994 ["CALLIND", null, ["register:0:8"]]
- 004eb764 bytes 20013fd6
+ 004ed994 bytes 20013fd6
- 004eb6c0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eb6c0 ["INT_ADD", "register:40f0:8", ["const:4eb6c0:8", "const:4:8"]]
- 004eb6c0 ["CALLIND", null, ["register:0:8"]]
+ 004ed8f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ed8f0 ["INT_ADD", "register:40f0:8", ["const:4ed8f0:8", "const:4:8"]]
+ 004ed8f0 ["CALLIND", null, ["register:0:8"]]
- 004eb6c0 bytes 20013fd6
+ 004ed8f0 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a095a0113566453e188c46b30e3bdc46"></a>

### [`004eb7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md) → [`004eda08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004eda08.md) FUN_004eda08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004f5770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md) · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md) [`00c5a820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a820.md)
- 新版 呼出元 1件 [`004f79a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f79a0.md) · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbf0.md) [`00c5e140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e140.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004eda1c",
      "incomplete_value": false,
      "site": "004eda24",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb7ec",
      "incomplete_value": false,
      "site": "004eb7f4",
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
            "const:1e8:8"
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
      "definition_site": "004eda80",
      "incomplete_value": true,
      "site": "004eda88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eb850",
      "incomplete_value": true,
      "site": "004eb858",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:200:8"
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
      "definition_site": "004eda7c",
      "incomplete_value": false,
      "site": "004eda88",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004eb84c",
      "incomplete_value": false,
      "site": "004eb858",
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
      "004eda24",
      "DATA",
      [
        "storage",
        "00c681e8",
        null,
        "undefined *"
      ]
    ],
    [
      "004eda7c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004eda80",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004eda24",
      "DATA",
      [
        "storage",
        "00c6bb08",
        null,
        "undefined *"
      ]
    ],
    [
      "004eda7c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004eda80",
      "READ",
      [
        "storage",
        "00c9ff20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eb858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md#insn-004eb858) · [`004eb7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md#insn-004eb7e8) · [`004eb7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md#insn-004eb7ec)
- 新版 [`004eda88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004eda08.md#insn-004eda88) · [`004eda18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004eda08.md#insn-004eda18) · [`004eda1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004eda08.md#insn-004eda1c)

~~~diff
- 004eb858 ["INT_ADD", "register:40f0:8", ["const:4eb858:8", "const:4:8"]]
- 004eb858 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004eda88 ["INT_ADD", "register:40f0:8", ["const:4eda88:8", "const:4:8"]]
+ 004eda88 ["CALL", null, ["callee:00c5cb60:8"]]
- 004eb858 bytes 7ab61d94
+ 004eda88 bytes 36bc1d94
- 004eb7e8 ["COPY", "register:4040:8", ["const:c68000:8"]]
+ 004eda18 ["COPY", "register:4040:8", ["const:c6b000:8"]]
- 004eb7e8 bytes e83b00b0
+ 004eda18 bytes e83b00d0
- 004eb7ec ["COPY", "tmp:0:8", ["const:1e8:8"]]
- 004eb7ec ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004eb7ec ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004eb7ec ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004eda1c ["COPY", "tmp:0:8", ["const:b08:8"]]
+ 004eda1c ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004eda1c ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004eda1c ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004eb7ec bytes 08a10791
+ 004eda1c bytes 08212c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-132584af55a407e868f4fbf1bd6db289"></a>

### [`004ebbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md) → [`004ede04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ede04.md) FUN_004ede04

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004edeec",
      "incomplete_value": true,
      "site": "004edeec",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ebcbc",
      "incomplete_value": true,
      "site": "004ebcbc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004edf30",
      "incomplete_value": true,
      "site": "004edf30",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ebd00",
      "incomplete_value": true,
      "site": "004ebd00",
      "value": [
        "LOAD",
        "8",
        [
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
      "004ededc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004edf20",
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
      "004ededc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004edf20",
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

- 旧版 [`004ebcbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md#insn-004ebcbc) · [`004ebd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md#insn-004ebd00) · [`004ebc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebbd4.md#insn-004ebc28)
- 新版 [`004edeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ede04.md#insn-004edeec) · [`004edf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ede04.md#insn-004edf30) · [`004ede58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ede04.md#insn-004ede58)

~~~diff
- 004ebcbc ["COPY", "register:0:8", ["register:4048:8"]]
- 004ebcbc ["INT_ADD", "register:40f0:8", ["const:4ebcbc:8", "const:4:8"]]
- 004ebcbc ["CALLIND", null, ["register:0:8"]]
+ 004edeec ["COPY", "register:0:8", ["register:4048:8"]]
+ 004edeec ["INT_ADD", "register:40f0:8", ["const:4edeec:8", "const:4:8"]]
+ 004edeec ["CALLIND", null, ["register:0:8"]]
- 004ebcbc bytes 20013fd6
+ 004edeec bytes 20013fd6
- 004ebd00 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ebd00 ["INT_ADD", "register:40f0:8", ["const:4ebd00:8", "const:4:8"]]
- 004ebd00 ["CALLIND", null, ["register:0:8"]]
+ 004edf30 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004edf30 ["INT_ADD", "register:40f0:8", ["const:4edf30:8", "const:4:8"]]
+ 004edf30 ["CALLIND", null, ["register:0:8"]]
- 004ebd00 bytes 20013fd6
+ 004edf30 bytes 20013fd6
- 004ebc28 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ebc28 ["INT_ADD", "register:40f0:8", ["const:4ebc28:8", "const:4:8"]]
- 004ebc28 ["CALLIND", null, ["register:0:8"]]
+ 004ede58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ede58 ["INT_ADD", "register:40f0:8", ["const:4ede58:8", "const:4:8"]]
+ 004ede58 ["CALLIND", null, ["register:0:8"]]
- 004ebc28 bytes 00013fd6
+ 004ede58 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-236d2e37ace502dde397b9dcb4b77bdf"></a>

### [`004ebed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebed0.md) → [`004ee100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee100.md) _ZN5Botan5PKCS810PEM_encodeERKNS_11Private_KeyE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a920.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a910.md)
- 新版 呼出元 1件 [`00c5e240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e240.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5e0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e0e0.md) [`00c5e230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e230.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.34% / 新版 94.34%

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
      "definition_site": "004ee158",
      "incomplete_value": true,
      "site": "004ee158",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:db3:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ebf28",
      "incomplete_value": true,
      "site": "004ebf28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:133:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "004ee1a0",
      "incomplete_value": true,
      "site": "004ee1a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ebf70",
      "incomplete_value": true,
      "site": "004ebf70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004ee144",
      "READ",
      [
        "storage",
        "002a1133",
        null,
        "string"
      ]
    ],
    [
      "004ee190",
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
      "004ee144",
      "READ",
      [
        "storage",
        "002a1db3",
        null,
        "string"
      ]
    ],
    [
      "004ee190",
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

- 旧版 [`004ebf70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebed0.md#insn-004ebf70) · [`004ebef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebed0.md#insn-004ebef8) · [`004ebf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebed0.md#insn-004ebf04)
- 新版 [`004ee1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee100.md#insn-004ee1a0) · [`004ee128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee100.md#insn-004ee128) · [`004ee134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee100.md#insn-004ee134)

~~~diff
- 004ebf70 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ebf70 ["INT_ADD", "register:40f0:8", ["const:4ebf70:8", "const:4:8"]]
- 004ebf70 ["CALLIND", null, ["register:0:8"]]
+ 004ee1a0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ee1a0 ["INT_ADD", "register:40f0:8", ["const:4ee1a0:8", "const:4:8"]]
+ 004ee1a0 ["CALLIND", null, ["register:0:8"]]
- 004ebf70 bytes 20013fd6
+ 004ee1a0 bytes 20013fd6
- 004ebef8 ["INT_ADD", "register:40f0:8", ["const:4ebef8:8", "const:4:8"]]
- 004ebef8 ["CALL", null, ["callee:00c5e230:8"]]
+ 004ee128 ["INT_ADD", "register:40f0:8", ["const:4ee128:8", "const:4:8"]]
+ 004ee128 ["CALL", null, ["callee:00c5e230:8"]]
- 004ebef8 bytes 86ba1d94
+ 004ee128 bytes 42c01d94
- 004ebf04 ["COPY", "tmp:0:8", ["const:133:8"]]
- 004ebf04 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ebf04 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ebf04 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004ee134 ["COPY", "tmp:0:8", ["const:db3:8"]]
+ 004ee134 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee134 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee134 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ebf04 bytes 29cd0491
+ 004ee134 bytes 29cd3691
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee6edadd7b898d401a617d2b94c8eb95"></a>

### [`004ebfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md) → [`004ee20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee20c.md) _ZN5Botan5PKCS810BER_encodeERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a930.md) · 呼出先 20件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md)
- 新版 呼出元 1件 [`00c5e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e250.md) · 呼出先 20件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`004e49f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e49f4.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 95.67% / 新版 95.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 2件, `store_value` 4件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee308",
      "incomplete_value": false,
      "site": "004ee308",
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
            "const:a12:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec0d8",
      "incomplete_value": false,
      "site": "004ec0d8",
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
            "const:d04:8"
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
      "definition_site": "004ee308",
      "incomplete_value": false,
      "site": "004ee308",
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
            "const:7f3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec0d8",
      "incomplete_value": false,
      "site": "004ec0d8",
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
            "const:b94:8"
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
      "definition_site": "004ee4e8",
      "incomplete_value": false,
      "site": "004ee4e8",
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
            "const:33:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec2b8",
      "incomplete_value": false,
      "site": "004ec2b8",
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
            "const:3b3:8"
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
      "004ee308",
      "DATA",
      [
        "storage",
        "002bed04",
        null,
        "string"
      ]
    ],
    [
      "004ee308",
      "DATA",
      [
        "storage",
        "002a9b94",
        null,
        "string"
      ]
    ],
    [
      "004ee4e8",
      "DATA",
      [
        "storage",
        "002ab3b3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004ee308",
      "DATA",
      [
        "storage",
        "002bfa12",
        null,
        "string"
      ]
    ],
    [
      "004ee308",
      "DATA",
      [
        "storage",
        "002aa7f3",
        null,
        "string"
      ]
    ],
    [
      "004ee4e8",
      "DATA",
      [
        "storage",
        "002ac033",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ec334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md#insn-004ec334) · [`004ec3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md#insn-004ec3fc) · [`004ec4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md#insn-004ec4a4)
- 新版 [`004ee564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee20c.md#insn-004ee564) · [`004ee62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee20c.md#insn-004ee62c) · [`004ee6d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee20c.md#insn-004ee6d4)

~~~diff
- 004ec334 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ec334 ["INT_ADD", "register:40f0:8", ["const:4ec334:8", "const:4:8"]]
- 004ec334 ["CALLIND", null, ["register:0:8"]]
+ 004ee564 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ee564 ["INT_ADD", "register:40f0:8", ["const:4ee564:8", "const:4:8"]]
+ 004ee564 ["CALLIND", null, ["register:0:8"]]
- 004ec334 bytes 20013fd6
+ 004ee564 bytes 20013fd6
- 004ec3fc ["COPY", "register:0:8", ["register:4048:8"]]
- 004ec3fc ["INT_ADD", "register:40f0:8", ["const:4ec3fc:8", "const:4:8"]]
- 004ec3fc ["CALLIND", null, ["register:0:8"]]
+ 004ee62c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ee62c ["INT_ADD", "register:40f0:8", ["const:4ee62c:8", "const:4:8"]]
+ 004ee62c ["CALLIND", null, ["register:0:8"]]
- 004ec3fc bytes 20013fd6
+ 004ee62c bytes 20013fd6
- 004ec4a4 ["INT_ADD", "register:40f0:8", ["const:4ec4a4:8", "const:4:8"]]
- 004ec4a4 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004ee6d4 ["INT_ADD", "register:40f0:8", ["const:4ee6d4:8", "const:4:8"]]
+ 004ee6d4 ["CALL", null, ["callee:00c5cd00:8"]]
- 004ec4a4 bytes cfb31d94
+ 004ee6d4 bytes 8bb91d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df643e578ab52211e8c9db6493d43dac"></a>

### [`004ec60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md) → [`004ee83c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee83c.md) _ZN5Botan5PKCS810PEM_encodeERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a920.md) [`00c5a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a930.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e0e0.md) [`00c5e240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e240.md) [`00c5e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e250.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.07% / 新版 91.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee890",
      "incomplete_value": true,
      "site": "004ee8a0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b6f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec660",
      "incomplete_value": true,
      "site": "004ec670",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004ee8a4",
      "incomplete_value": true,
      "site": "004ee8a4",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004ec674",
      "incomplete_value": true,
      "site": "004ec674",
      "value": [
        "LOAD",
        "8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ee890",
      "READ",
      [
        "storage",
        "002b4db0",
        null,
        "string"
      ]
    ],
    [
      "004ee894",
      "READ",
      [
        "storage",
        "002b4dbd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004ee890",
      "READ",
      [
        "storage",
        "002b5b6f",
        null,
        "string"
      ]
    ],
    [
      "004ee894",
      "READ",
      [
        "storage",
        "002b5b7c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ec648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md#insn-004ec648) · [`004ec650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md#insn-004ec650) · [`004ec654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec60c.md#insn-004ec654)
- 新版 [`004ee878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee83c.md#insn-004ee878) · [`004ee880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee83c.md#insn-004ee880) · [`004ee884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee83c.md#insn-004ee884)

~~~diff
- 004ec648 ["INT_ADD", "register:40f0:8", ["const:4ec648:8", "const:4:8"]]
- 004ec648 ["CALL", null, ["callee:00c5e250:8"]]
+ 004ee878 ["INT_ADD", "register:40f0:8", ["const:4ee878:8", "const:4:8"]]
+ 004ee878 ["CALL", null, ["callee:00c5e250:8"]]
- 004ec648 bytes bab81d94
+ 004ee878 bytes 76be1d94
- 004ec650 ["COPY", "register:4048:8", ["const:2b4000:8"]]
+ 004ee880 ["COPY", "register:4048:8", ["const:2b5000:8"]]
- 004ec650 bytes 49eeff90
+ 004ee880 bytes 29eefff0
- 004ec654 ["COPY", "tmp:0:8", ["const:db0:8"]]
- 004ec654 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ec654 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ec654 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004ee884 ["COPY", "tmp:0:8", ["const:b6f:8"]]
+ 004ee884 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee884 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004ee884 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ec654 bytes 29c13691
+ 004ee884 bytes 29bd2d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-daba1496caf63204888fba6e49d8e655"></a>

### [`004ec728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md) → [`004ee958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee958.md) _ZN5Botan5PKCS831BER_encode_encrypted_pbkdf_iterERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a940.md) · 呼出先 12件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5e260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e260.md) · 呼出先 12件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`004e49f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e49f4.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.93% / 新版 95.93%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ee9f0",
      "incomplete_value": true,
      "site": "004ee9f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a12:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ec7c0",
      "incomplete_value": true,
      "site": "004ec7c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d04:8"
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
      "definition_site": "004eead4",
      "incomplete_value": true,
      "site": "004eead4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ec8a4",
      "incomplete_value": true,
      "site": "004ec8a4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004eeb9c",
      "incomplete_value": true,
      "site": "004eeb9c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ec96c",
      "incomplete_value": true,
      "site": "004ec96c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 15,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ee9dc",
      "READ",
      [
        "storage",
        "002bed04",
        null,
        "string"
      ]
    ],
    [
      "004eeac4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004eeb8c",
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
      "004ee9dc",
      "READ",
      [
        "storage",
        "002bfa12",
        null,
        "string"
      ]
    ],
    [
      "004eeac4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004eeb8c",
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

- 旧版 [`004ec8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md#insn-004ec8a4) · [`004ec96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md#insn-004ec96c) · [`004ec76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec728.md#insn-004ec76c)
- 新版 [`004eead4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee958.md#insn-004eead4) · [`004eeb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee958.md#insn-004eeb9c) · [`004ee99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee958.md#insn-004ee99c)

~~~diff
- 004ec8a4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ec8a4 ["INT_ADD", "register:40f0:8", ["const:4ec8a4:8", "const:4:8"]]
- 004ec8a4 ["CALLIND", null, ["register:0:8"]]
+ 004eead4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eead4 ["INT_ADD", "register:40f0:8", ["const:4eead4:8", "const:4:8"]]
+ 004eead4 ["CALLIND", null, ["register:0:8"]]
- 004ec8a4 bytes 20013fd6
+ 004eead4 bytes 20013fd6
- 004ec96c ["COPY", "register:0:8", ["register:4048:8"]]
- 004ec96c ["INT_ADD", "register:40f0:8", ["const:4ec96c:8", "const:4:8"]]
- 004ec96c ["CALLIND", null, ["register:0:8"]]
+ 004eeb9c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eeb9c ["INT_ADD", "register:40f0:8", ["const:4eeb9c:8", "const:4:8"]]
+ 004eeb9c ["CALLIND", null, ["register:0:8"]]
- 004ec96c bytes 20013fd6
+ 004eeb9c bytes 20013fd6
- 004ec76c ["INT_ADD", "register:40f0:8", ["const:4ec76c:8", "const:4:8"]]
- 004ec76c ["CALL", null, ["callee:00c5e230:8"]]
+ 004ee99c ["INT_ADD", "register:40f0:8", ["const:4ee99c:8", "const:4:8"]]
+ 004ee99c ["CALL", null, ["callee:00c5e230:8"]]
- 004ec76c bytes 69b81d94
+ 004ee99c bytes 25be1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a106ba95f47b2a0d7382c12959d0c2e"></a>

### [`004eca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md) → [`004eec7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eec7c.md) _ZN5Botan5PKCS831PEM_encode_encrypted_pbkdf_iterERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a940.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e0e0.md) [`00c5e260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e260.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.10% / 新版 88.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eecb8",
      "incomplete_value": true,
      "site": "004eecc8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b6f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eca88",
      "incomplete_value": true,
      "site": "004eca98",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004eeccc",
      "incomplete_value": true,
      "site": "004eeccc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004eca9c",
      "incomplete_value": true,
      "site": "004eca9c",
      "value": [
        "LOAD",
        "8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004eecb8",
      "READ",
      [
        "storage",
        "002b4db0",
        null,
        "string"
      ]
    ],
    [
      "004eecbc",
      "READ",
      [
        "storage",
        "002b4dbd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004eecb8",
      "READ",
      [
        "storage",
        "002b5b6f",
        null,
        "string"
      ]
    ],
    [
      "004eecbc",
      "READ",
      [
        "storage",
        "002b5b7c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eca70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md#insn-004eca70) · [`004eca78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md#insn-004eca78) · [`004eca7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004eca4c.md#insn-004eca7c)
- 新版 [`004eeca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eec7c.md#insn-004eeca0) · [`004eeca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eec7c.md#insn-004eeca8) · [`004eecac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eec7c.md#insn-004eecac)

~~~diff
- 004eca70 ["INT_ADD", "register:40f0:8", ["const:4eca70:8", "const:4:8"]]
- 004eca70 ["CALL", null, ["callee:00c5e260:8"]]
+ 004eeca0 ["INT_ADD", "register:40f0:8", ["const:4eeca0:8", "const:4:8"]]
+ 004eeca0 ["CALL", null, ["callee:00c5e260:8"]]
- 004eca70 bytes b4b71d94
+ 004eeca0 bytes 70bd1d94
- 004eca78 ["COPY", "register:4048:8", ["const:2b4000:8"]]
+ 004eeca8 ["COPY", "register:4048:8", ["const:2b5000:8"]]
- 004eca78 bytes 49eeff90
+ 004eeca8 bytes 29eefff0
- 004eca7c ["COPY", "tmp:0:8", ["const:db0:8"]]
- 004eca7c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004eca7c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004eca7c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004eecac ["COPY", "tmp:0:8", ["const:b6f:8"]]
+ 004eecac ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004eecac ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004eecac ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004eca7c bytes 29c13691
+ 004eecac bytes 29bd2d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6afe8910499bd9f658de8016274e48ed"></a>

### [`004ecb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md) → [`004eed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eed60.md) _ZN5Botan5PKCS831BER_encode_encrypted_pbkdf_msecERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a950.md) · 呼出先 12件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5e270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e270.md) · 呼出先 12件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`004e49f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e49f4.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.09% / 新版 96.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004eee00",
      "incomplete_value": true,
      "site": "004eee00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a12:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ecbd0",
      "incomplete_value": true,
      "site": "004ecbd0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d04:8"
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
      "definition_site": "004eeef4",
      "incomplete_value": true,
      "site": "004eeef4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004eccc4",
      "incomplete_value": true,
      "site": "004eccc4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004eefbc",
      "incomplete_value": true,
      "site": "004eefbc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004ecd8c",
      "incomplete_value": true,
      "site": "004ecd8c",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 15,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004eedec",
      "READ",
      [
        "storage",
        "002bed04",
        null,
        "string"
      ]
    ],
    [
      "004eeee4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004eefac",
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
      "004eedec",
      "READ",
      [
        "storage",
        "002bfa12",
        null,
        "string"
      ]
    ],
    [
      "004eeee4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004eefac",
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

- 旧版 [`004eccc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md#insn-004eccc4) · [`004ecd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md#insn-004ecd8c) · [`004ecb7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecb30.md#insn-004ecb7c)
- 新版 [`004eeef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eed60.md#insn-004eeef4) · [`004eefbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eed60.md#insn-004eefbc) · [`004eedac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004eed60.md#insn-004eedac)

~~~diff
- 004eccc4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eccc4 ["INT_ADD", "register:40f0:8", ["const:4eccc4:8", "const:4:8"]]
- 004eccc4 ["CALLIND", null, ["register:0:8"]]
+ 004eeef4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eeef4 ["INT_ADD", "register:40f0:8", ["const:4eeef4:8", "const:4:8"]]
+ 004eeef4 ["CALLIND", null, ["register:0:8"]]
- 004eccc4 bytes 20013fd6
+ 004eeef4 bytes 20013fd6
- 004ecd8c ["COPY", "register:0:8", ["register:4048:8"]]
- 004ecd8c ["INT_ADD", "register:40f0:8", ["const:4ecd8c:8", "const:4:8"]]
- 004ecd8c ["CALLIND", null, ["register:0:8"]]
+ 004eefbc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004eefbc ["INT_ADD", "register:40f0:8", ["const:4eefbc:8", "const:4:8"]]
+ 004eefbc ["CALLIND", null, ["register:0:8"]]
- 004ecd8c bytes 20013fd6
+ 004eefbc bytes 20013fd6
- 004ecb7c ["INT_ADD", "register:40f0:8", ["const:4ecb7c:8", "const:4:8"]]
- 004ecb7c ["CALL", null, ["callee:00c5e230:8"]]
+ 004eedac ["INT_ADD", "register:40f0:8", ["const:4eedac:8", "const:4:8"]]
+ 004eedac ["CALL", null, ["callee:00c5e230:8"]]
- 004ecb7c bytes 65b71d94
+ 004eedac bytes 21bd1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-475c01e6a1d8ae1a86b7a9947cc58817"></a>

### [`004ece70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md) → [`004ef0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef0a0.md) _ZN5Botan5PKCS831PEM_encode_encrypted_pbkdf_msecERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_trait

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a950.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e0e0.md) [`00c5e270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e270.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.10% / 新版 88.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ef0dc",
      "incomplete_value": true,
      "site": "004ef0ec",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b6f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eceac",
      "incomplete_value": true,
      "site": "004ecebc",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:db0:8"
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
      "definition_site": "004ef0f0",
      "incomplete_value": true,
      "site": "004ef0f0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004ecec0",
      "incomplete_value": true,
      "site": "004ecec0",
      "value": [
        "LOAD",
        "8",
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ef0dc",
      "READ",
      [
        "storage",
        "002b4db0",
        null,
        "string"
      ]
    ],
    [
      "004ef0e0",
      "READ",
      [
        "storage",
        "002b4dbd",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004ef0dc",
      "READ",
      [
        "storage",
        "002b5b6f",
        null,
        "string"
      ]
    ],
    [
      "004ef0e0",
      "READ",
      [
        "storage",
        "002b5b7c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ece94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md#insn-004ece94) · [`004ece9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md#insn-004ece9c) · [`004ecea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ece70.md#insn-004ecea0)
- 新版 [`004ef0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef0a0.md#insn-004ef0c4) · [`004ef0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef0a0.md#insn-004ef0cc) · [`004ef0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef0a0.md#insn-004ef0d0)

~~~diff
- 004ece94 ["INT_ADD", "register:40f0:8", ["const:4ece94:8", "const:4:8"]]
- 004ece94 ["CALL", null, ["callee:00c5e270:8"]]
+ 004ef0c4 ["INT_ADD", "register:40f0:8", ["const:4ef0c4:8", "const:4:8"]]
+ 004ef0c4 ["CALL", null, ["callee:00c5e270:8"]]
- 004ece94 bytes afb61d94
+ 004ef0c4 bytes 6bbc1d94
- 004ece9c ["COPY", "register:4048:8", ["const:2b4000:8"]]
+ 004ef0cc ["COPY", "register:4048:8", ["const:2b5000:8"]]
- 004ece9c bytes 49eeff90
+ 004ef0cc bytes 29eeffd0
- 004ecea0 ["COPY", "tmp:0:8", ["const:db0:8"]]
- 004ecea0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ecea0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ecea0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004ef0d0 ["COPY", "tmp:0:8", ["const:b6f:8"]]
+ 004ef0d0 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004ef0d0 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004ef0d0 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ecea0 bytes 29c13691
+ 004ef0d0 bytes 29bd2d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab0b1fcc7d38a0158b1ca9d0feb0fdf6"></a>

### [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) → [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) FUN_004ef2b0

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 9件 [`004ecf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md) [`004ee004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md) [`004ee14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md) [`004ee224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md) [`004ee388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md) · 呼出先 34件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a730c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md)
- 新版 呼出元 9件 [`004ef184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef184.md) [`004f0234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0234.md) [`004f037c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f037c.md) [`004f0454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0454.md) [`004f05b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f05b8.md) · 呼出先 34件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`004a7d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7d1c.md) [`004a953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a953c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.79% / 新版 93.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 9件, `call_target` 9件, `store_value` 5件

アドレスに依存する影響 `call_argument_candidate` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ef2f4",
      "incomplete_value": true,
      "site": "004ef2fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ed0c4",
      "incomplete_value": true,
      "site": "004ed0cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ef53c",
      "incomplete_value": true,
      "site": "004ef53c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ed30c",
      "incomplete_value": true,
      "site": "004ed30c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004ef7e4",
      "incomplete_value": true,
      "site": "004ef7f8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:faf:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ed5b4",
      "incomplete_value": true,
      "site": "004ed5c8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:2e4:8"
              ]
            ]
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
      "004ef2e0",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004ef2fc",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004ef374",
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
      "004ef2e0",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "004ef2fc",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004ef374",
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

- 旧版 [`004ed1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md#insn-004ed1f4) · [`004ed350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md#insn-004ed350) · [`004ed38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md#insn-004ed38c)
- 新版 [`004ef424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md#insn-004ef424) · [`004ef580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md#insn-004ef580) · [`004ef5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md#insn-004ef5bc)

~~~diff
- 004ed1f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ed1f4 ["INT_ADD", "register:40f0:8", ["const:4ed1f4:8", "const:4:8"]]
- 004ed1f4 ["CALLIND", null, ["register:0:8"]]
+ 004ef424 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ef424 ["INT_ADD", "register:40f0:8", ["const:4ef424:8", "const:4:8"]]
+ 004ef424 ["CALLIND", null, ["register:0:8"]]
- 004ed1f4 bytes 20013fd6
+ 004ef424 bytes 20013fd6
- 004ed350 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ed350 ["INT_ADD", "register:40f0:8", ["const:4ed350:8", "const:4:8"]]
- 004ed350 ["CALLIND", null, ["register:0:8"]]
+ 004ef580 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ef580 ["INT_ADD", "register:40f0:8", ["const:4ef580:8", "const:4:8"]]
+ 004ef580 ["CALLIND", null, ["register:0:8"]]
- 004ed350 bytes 20013fd6
+ 004ef580 bytes 20013fd6
- 004ed38c ["COPY", "register:0:8", ["register:4048:8"]]
- 004ed38c ["INT_ADD", "register:40f0:8", ["const:4ed38c:8", "const:4:8"]]
- 004ed38c ["CALLIND", null, ["register:0:8"]]
+ 004ef5bc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ef5bc ["INT_ADD", "register:40f0:8", ["const:4ef5bc:8", "const:4:8"]]
+ 004ef5bc ["CALLIND", null, ["register:0:8"]]
- 004ed38c bytes 20013fd6
+ 004ef5bc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-071cb6a038853063c870a3cb9b4dd20e"></a>

### [`004ee004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md) → [`004f0234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0234.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a960.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545c1c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5e280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e280.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00547e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547e4c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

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
      "definition_site": "004f02a4",
      "incomplete_value": false,
      "site": "004f02a4",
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
      "definition_site": "004ee074",
      "incomplete_value": false,
      "site": "004ee074",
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
      "004f02a4",
      "DATA",
      [
        "storage",
        "00c6b850",
        null,
        "undefined *"
      ]
    ],
    [
      "004f02e8",
      "READ",
      [
        "storage",
        "00c6b878",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004f02a4",
      "DATA",
      [
        "storage",
        "00c6f170",
        null,
        "undefined *"
      ]
    ],
    [
      "004f02e8",
      "READ",
      [
        "storage",
        "00c6f198",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md#insn-004ee054) · [`004ee060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md#insn-004ee060) · [`004ee06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee004.md#insn-004ee06c)
- 新版 [`004f0284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0234.md#insn-004f0284) · [`004f0290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0234.md#insn-004f0290) · [`004f029c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0234.md#insn-004f029c)

~~~diff
- 004ee054 ["INT_ADD", "register:40f0:8", ["const:4ee054:8", "const:4:8"]]
- 004ee054 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004f0284 ["INT_ADD", "register:40f0:8", ["const:4f0284:8", "const:4:8"]]
+ 004f0284 ["CALL", null, ["callee:0043e0c0:8"]]
- 004ee054 bytes 8f37fd97
+ 004f0284 bytes 8f37fd97
- 004ee060 ["INT_ADD", "register:40f0:8", ["const:4ee060:8", "const:4:8"]]
- 004ee060 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f0290 ["INT_ADD", "register:40f0:8", ["const:4f0290:8", "const:4:8"]]
+ 004f0290 ["CALL", null, ["callee:00c5cae0:8"]]
- 004ee060 bytes 58ac1d94
+ 004f0290 bytes 14b21d94
- 004ee06c ["COPY", "register:4048:8", ["const:c6b000:8"]]
+ 004f029c ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 004ee06c bytes e93b00b0
+ 004f029c bytes e93b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c10ebfbd7c7fc8a7d86e2fa1ea92ad65"></a>

### [`004ee14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md) → [`004f037c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f037c.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a970.md) · 呼出先 4件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e290.md) · 呼出先 4件 [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00547f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f10.md) [`00547f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f14.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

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
      "definition_site": "004f0394",
      "incomplete_value": false,
      "site": "004f03a4",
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
      "definition_site": "004ee164",
      "incomplete_value": false,
      "site": "004ee174",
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
      "004f03a4",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f03dc",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004f03dc",
      "READ",
      [
        "storage",
        "00c6b908",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004f03a4",
      "DATA",
      [
        "storage",
        "00c6f200",
        null,
        "undefined *"
      ]
    ],
    [
      "004f03dc",
      "READ",
      [
        "storage",
        "00c6f220",
        null,
        "pointer"
      ]
    ],
    [
      "004f03dc",
      "READ",
      [
        "storage",
        "00c6f228",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md#insn-004ee160) · [`004ee164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md#insn-004ee164) · [`004ee184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee14c.md#insn-004ee184)
- 新版 [`004f0390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f037c.md#insn-004f0390) · [`004f0394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f037c.md#insn-004f0394) · [`004f03b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f037c.md#insn-004f03b4)

~~~diff
- 004ee160 ["COPY", "register:4050:8", ["const:c6b000:8"]]
+ 004f0390 ["COPY", "register:4050:8", ["const:c6f000:8"]]
- 004ee160 bytes ea3b00b0
+ 004f0390 bytes ea3b00f0
- 004ee164 ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 004ee164 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004ee164 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004ee164 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004f0394 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 004f0394 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004f0394 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004f0394 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004ee164 bytes 4a812391
+ 004f0394 bytes 4a010891
- 004ee184 ["INT_ADD", "register:40f0:8", ["const:4ee184:8", "const:4:8"]]
- 004ee184 ["CALL", null, ["callee:004ef2b0:8"]]
+ 004f03b4 ["INT_ADD", "register:40f0:8", ["const:4f03b4:8", "const:4:8"]]
+ 004f03b4 ["CALL", null, ["callee:004ef2b0:8"]]
- 004ee184 bytes bffbff97
+ 004f03b4 bytes bffbff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a21ce065eadd9f5d0237ed13281720bb"></a>

### [`004ee224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md) → [`004f0454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0454.md) _ZN5Botan5PKCS88copy_keyERKNS_11Private_KeyE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a980.md) · 呼出先 9件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2a0.md) · 呼出先 9件 [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00547f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f10.md) [`00547f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f14.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.72% / 新版 96.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f04a0",
      "incomplete_value": false,
      "site": "004f04a8",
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
      "definition_site": "004ee270",
      "incomplete_value": false,
      "site": "004ee278",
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f0514",
      "incomplete_value": true,
      "site": "004f0514",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ee2e4",
      "incomplete_value": true,
      "site": "004ee2e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f04a8",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f04e8",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004f04e8",
      "READ",
      [
        "storage",
        "00c6b908",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004f04a8",
      "DATA",
      [
        "storage",
        "00c6f200",
        null,
        "undefined *"
      ]
    ],
    [
      "004f04e8",
      "READ",
      [
        "storage",
        "00c6f220",
        null,
        "pointer"
      ]
    ],
    [
      "004f04e8",
      "READ",
      [
        "storage",
        "00c6f228",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md#insn-004ee2e4) · [`004ee24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md#insn-004ee24c) · [`004ee258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee224.md#insn-004ee258)
- 新版 [`004f0514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0454.md#insn-004f0514) · [`004f047c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0454.md#insn-004f047c) · [`004f0488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0454.md#insn-004f0488)

~~~diff
- 004ee2e4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ee2e4 ["INT_ADD", "register:40f0:8", ["const:4ee2e4:8", "const:4:8"]]
- 004ee2e4 ["CALLIND", null, ["register:0:8"]]
+ 004f0514 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f0514 ["INT_ADD", "register:40f0:8", ["const:4f0514:8", "const:4:8"]]
+ 004f0514 ["CALLIND", null, ["register:0:8"]]
- 004ee2e4 bytes 20013fd6
+ 004f0514 bytes 20013fd6
- 004ee24c ["INT_ADD", "register:40f0:8", ["const:4ee24c:8", "const:4:8"]]
- 004ee24c ["CALL", null, ["callee:00c5e240:8"]]
+ 004f047c ["INT_ADD", "register:40f0:8", ["const:4f047c:8", "const:4:8"]]
+ 004f047c ["CALL", null, ["callee:00c5e240:8"]]
- 004ee24c bytes b5b11d94
+ 004f047c bytes 71b71d94
- 004ee258 ["INT_ADD", "register:40f0:8", ["const:4ee258:8", "const:4:8"]]
- 004ee258 ["CALL", null, ["callee:00c5e110:8"]]
+ 004f0488 ["INT_ADD", "register:40f0:8", ["const:4f0488:8", "const:4:8"]]
+ 004f0488 ["CALL", null, ["callee:00c5e110:8"]]
- 004ee258 bytes 66b11d94
+ 004f0488 bytes 22b71d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b3ce698cdfe8df862d9c71eeaae7a0e"></a>

### [`004ee5c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md) → [`004f07f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f07f4.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00547f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f10.md) [`00547f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f14.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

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
      "definition_site": "004f080c",
      "incomplete_value": false,
      "site": "004f081c",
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
      "definition_site": "004ee5dc",
      "incomplete_value": false,
      "site": "004ee5ec",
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
      "004f081c",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f0858",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004f0858",
      "READ",
      [
        "storage",
        "00c6b908",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004f081c",
      "DATA",
      [
        "storage",
        "00c6f200",
        null,
        "undefined *"
      ]
    ],
    [
      "004f0858",
      "READ",
      [
        "storage",
        "00c6f220",
        null,
        "pointer"
      ]
    ],
    [
      "004f0858",
      "READ",
      [
        "storage",
        "00c6f228",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md#insn-004ee5d8) · [`004ee5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md#insn-004ee5dc) · [`004ee600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee5c4.md#insn-004ee600)
- 新版 [`004f0808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f07f4.md#insn-004f0808) · [`004f080c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f07f4.md#insn-004f080c) · [`004f0830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f07f4.md#insn-004f0830)

~~~diff
- 004ee5d8 ["COPY", "register:4048:8", ["const:c6b000:8"]]
+ 004f0808 ["COPY", "register:4048:8", ["const:c6f000:8"]]
- 004ee5d8 bytes e93b00b0
+ 004f0808 bytes e93b00f0
- 004ee5dc ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 004ee5dc ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004ee5dc ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004ee5dc ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004f080c ["COPY", "tmp:0:8", ["const:200:8"]]
+ 004f080c ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004f080c ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004f080c ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004ee5dc bytes 29812391
+ 004f080c bytes 29010891
- 004ee600 ["INT_ADD", "register:40f0:8", ["const:4ee600:8", "const:4:8"]]
- 004ee600 ["CALL", null, ["callee:004ef2b0:8"]]
+ 004f0830 ["INT_ADD", "register:40f0:8", ["const:4f0830:8", "const:4:8"]]
+ 004f0830 ["CALL", null, ["callee:004ef2b0:8"]]
- 004ee600 bytes a0faff97
+ 004f0830 bytes a0faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5296fcf07df1de5fc5f625c2b8cb9294"></a>

### [`004ee8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md) → [`004f0ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ad4.md) _ZN5Botan5PKCS88load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_21RandomNumberGeneratorES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545e60.md) [`00545f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545f24.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00548090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548090.md) [`00548154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00548/00548154.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "004f0b4c",
      "incomplete_value": false,
      "site": "004f0b4c",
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
      "definition_site": "004ee91c",
      "incomplete_value": false,
      "site": "004ee91c",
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
      "004f0b4c",
      "DATA",
      [
        "storage",
        "00c6b960",
        null,
        "pointer"
      ]
    ],
    [
      "004f0b8c",
      "READ",
      [
        "storage",
        "00c6b970",
        null,
        "undefined *"
      ]
    ],
    [
      "004f0bf0",
      "READ",
      [
        "storage",
        "00c6b988",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004f0b4c",
      "DATA",
      [
        "storage",
        "00c6f280",
        null,
        "pointer"
      ]
    ],
    [
      "004f0b8c",
      "READ",
      [
        "storage",
        "00c6f290",
        null,
        "undefined *"
      ]
    ],
    [
      "004f0bf0",
      "READ",
      [
        "storage",
        "00c6f2a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ee8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md#insn-004ee8d4) · [`004ee8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md#insn-004ee8fc) · [`004ee908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee8a4.md#insn-004ee908)
- 新版 [`004f0b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ad4.md#insn-004f0b04) · [`004f0b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ad4.md#insn-004f0b2c) · [`004f0b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ad4.md#insn-004f0b38)

~~~diff
- 004ee8d4 ["INT_ADD", "register:40f0:8", ["const:4ee8d4:8", "const:4:8"]]
- 004ee8d4 ["CALL", null, ["callee:00c5e2b0:8"]]
+ 004f0b04 ["INT_ADD", "register:40f0:8", ["const:4f0b04:8", "const:4:8"]]
+ 004f0b04 ["CALL", null, ["callee:00c5e2b0:8"]]
- 004ee8d4 bytes 2fb01d94
+ 004f0b04 bytes ebb51d94
- 004ee8fc ["INT_ADD", "register:40f0:8", ["const:4ee8fc:8", "const:4:8"]]
- 004ee8fc ["CALL", null, ["callee:0043e0c0:8"]]
+ 004f0b2c ["INT_ADD", "register:40f0:8", ["const:4f0b2c:8", "const:4:8"]]
+ 004f0b2c ["CALL", null, ["callee:0043e0c0:8"]]
- 004ee8fc bytes 6535fd97
+ 004f0b2c bytes 6535fd97
- 004ee908 ["INT_ADD", "register:40f0:8", ["const:4ee908:8", "const:4:8"]]
- 004ee908 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f0b38 ["INT_ADD", "register:40f0:8", ["const:4f0b38:8", "const:4:8"]]
+ 004f0b38 ["CALL", null, ["callee:00c5cae0:8"]]
- 004ee908 bytes 2eaa1d94
+ 004f0b38 bytes eaaf1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e5f803aa29761166a5c9075fefc026f"></a>

### [`004eeab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md) → [`004f0ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ce0.md) _ZN5Botan5PKCS88load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00545ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce0.md) [`00545ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545ce4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00547f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f10.md) [`00547f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547f14.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2b0.md)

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
      "definition_site": "004f0d10",
      "incomplete_value": false,
      "site": "004f0d18",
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
      "definition_site": "004eeae0",
      "incomplete_value": false,
      "site": "004eeae8",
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
      "004f0d18",
      "DATA",
      [
        "storage",
        "00c6b8e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f0d58",
      "READ",
      [
        "storage",
        "00c6b900",
        null,
        "pointer"
      ]
    ],
    [
      "004f0d58",
      "READ",
      [
        "storage",
        "00c6b908",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004f0d18",
      "DATA",
      [
        "storage",
        "00c6f200",
        null,
        "undefined *"
      ]
    ],
    [
      "004f0d58",
      "READ",
      [
        "storage",
        "00c6f220",
        null,
        "pointer"
      ]
    ],
    [
      "004f0d58",
      "READ",
      [
        "storage",
        "00c6f228",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eead8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md#insn-004eead8) · [`004eeadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md#insn-004eeadc) · [`004eeae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eeab0.md#insn-004eeae0)
- 新版 [`004f0d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ce0.md#insn-004f0d08) · [`004f0d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ce0.md#insn-004f0d0c) · [`004f0d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0ce0.md#insn-004f0d10)

~~~diff
- 004eead8 ["INT_ADD", "register:40f0:8", ["const:4eead8:8", "const:4:8"]]
- 004eead8 ["CALL", null, ["callee:00c5e2b0:8"]]
+ 004f0d08 ["INT_ADD", "register:40f0:8", ["const:4f0d08:8", "const:4:8"]]
+ 004f0d08 ["CALL", null, ["callee:00c5e2b0:8"]]
- 004eead8 bytes aeaf1d94
+ 004f0d08 bytes 6ab51d94
- 004eeadc ["COPY", "register:4040:8", ["const:c6b000:8"]]
+ 004f0d0c ["COPY", "register:4040:8", ["const:c6f000:8"]]
- 004eeadc bytes e83b00b0
+ 004f0d0c bytes e83b00f0
- 004eeae0 ["COPY", "tmp:0:8", ["const:8e0:8"]]
- 004eeae0 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
- 004eeae0 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
- 004eeae0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
+ 004f0d10 ["COPY", "tmp:0:8", ["const:200:8"]]
+ 004f0d10 ["INT_CARRY", "register:105:1", ["register:4040:8", "tmp:0:8"]]
+ 004f0d10 ["INT_SCARRY", "register:106:1", ["register:4040:8", "tmp:0:8"]]
+ 004f0d10 ["INT_ADD", "tmp:1:8", ["register:4040:8", "tmp:0:8"]]
- 004eeae0 bytes 08812391
+ 004f0d10 bytes 08010891
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2bfae341df31a51877a2d50fe3501f6"></a>

### [`004eec04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md) → [`004f0e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0e34.md) _ZNK5Botan12PK_Decryptor7decryptEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a520.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5de40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de40.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.23% / 新版 96.23%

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
      "definition_site": "004f0eb8",
      "incomplete_value": false,
      "site": "004f0ec0",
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
            "const:d0c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eec88",
      "incomplete_value": false,
      "site": "004eec90",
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
            "const:8c:8"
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
      "definition_site": "004f0ef4",
      "incomplete_value": true,
      "site": "004f0f00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eecc4",
      "incomplete_value": true,
      "site": "004eecd0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f0ef0",
      "incomplete_value": false,
      "site": "004f0f00",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004eecc0",
      "incomplete_value": false,
      "site": "004eecd0",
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
      "004f0eb8",
      "PARAM",
      [
        "storage",
        "002a008c",
        null,
        "string"
      ]
    ],
    [
      "004f0ef0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f0ef4",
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
      "004f0eb8",
      "PARAM",
      [
        "storage",
        "002a0d0c",
        null,
        "string"
      ]
    ],
    [
      "004f0ef0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004f0ef4",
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

- 旧版 [`004eec90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md#insn-004eec90) · [`004eecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md#insn-004eecd0) · [`004eec44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eec04.md#insn-004eec44)
- 新版 [`004f0ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0e34.md#insn-004f0ec0) · [`004f0f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0e34.md#insn-004f0f00) · [`004f0e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0e34.md#insn-004f0e74)

~~~diff
- 004eec90 ["INT_ADD", "register:40f0:8", ["const:4eec90:8", "const:4:8"]]
- 004eec90 ["CALL", null, ["callee:00440378:8"]]
+ 004f0ec0 ["INT_ADD", "register:40f0:8", ["const:4f0ec0:8", "const:4:8"]]
+ 004f0ec0 ["CALL", null, ["callee:00440378:8"]]
- 004eec90 bytes 2e3dfd97
+ 004f0ec0 bytes 2e3dfd97
- 004eecd0 ["INT_ADD", "register:40f0:8", ["const:4eecd0:8", "const:4:8"]]
- 004eecd0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f0f00 ["INT_ADD", "register:40f0:8", ["const:4f0f00:8", "const:4:8"]]
+ 004f0f00 ["CALL", null, ["callee:00c5cb60:8"]]
- 004eecd0 bytes 5ca91d94
+ 004f0f00 bytes 18af1d94
- 004eec44 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eec44 ["INT_ADD", "register:40f0:8", ["const:4eec44:8", "const:4:8"]]
- 004eec44 ["CALLIND", null, ["register:0:8"]]
+ 004f0e74 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f0e74 ["INT_ADD", "register:40f0:8", ["const:4f0e74:8", "const:4:8"]]
+ 004f0e74 ["CALLIND", null, ["register:0:8"]]
- 004eec44 bytes 20013fd6
+ 004f0e74 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f55e3f0b6e5313ae35e09a167e1794aa"></a>

### [`004eed2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md) → [`004f0f5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0f5c.md) _ZNK5Botan12PK_Decryptor17decrypt_or_randomEPKhmmRNS_21RandomNumberGeneratorES2_S2_m

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9b0.md) · 呼出先 6件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 1件 [`00c5e2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2d0.md) · 呼出先 6件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.78% / 新版 97.78%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f1118",
      "incomplete_value": true,
      "site": "004f1118",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004eeee8",
      "incomplete_value": true,
      "site": "004eeee8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f1204",
      "incomplete_value": false,
      "site": "004f1224",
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
            "const:557:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eefd4",
      "incomplete_value": false,
      "site": "004eeff4",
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
            "const:8a0:8"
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
      "definition_site": "004f120c",
      "incomplete_value": false,
      "site": "004f1224",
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
            "const:c62:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004eefdc",
      "incomplete_value": false,
      "site": "004eeff4",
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
            "const:f4f:8"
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
      "004f1108",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f1204",
      "PARAM",
      [
        "storage",
        "002ae8a0",
        null,
        "string"
      ]
    ],
    [
      "004f120c",
      "PARAM",
      [
        "storage",
        "002b8f4f",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004f1108",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f1204",
      "PARAM",
      [
        "storage",
        "002af557",
        null,
        "string"
      ]
    ],
    [
      "004f120c",
      "PARAM",
      [
        "storage",
        "002b9c62",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004eeee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md#insn-004eeee8) · [`004eeff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md#insn-004eeff4) · [`004eed84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eed2c.md#insn-004eed84)
- 新版 [`004f1118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0f5c.md#insn-004f1118) · [`004f1224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0f5c.md#insn-004f1224) · [`004f0fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0f5c.md#insn-004f0fb4)

~~~diff
- 004eeee8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004eeee8 ["INT_ADD", "register:40f0:8", ["const:4eeee8:8", "const:4:8"]]
- 004eeee8 ["CALLIND", null, ["register:0:8"]]
+ 004f1118 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f1118 ["INT_ADD", "register:40f0:8", ["const:4f1118:8", "const:4:8"]]
+ 004f1118 ["CALLIND", null, ["register:0:8"]]
- 004eeee8 bytes 20013fd6
+ 004f1118 bytes 20013fd6
- 004eeff4 ["INT_ADD", "register:40f0:8", ["const:4eeff4:8", "const:4:8"]]
- 004eeff4 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004f1224 ["INT_ADD", "register:40f0:8", ["const:4f1224:8", "const:4:8"]]
+ 004f1224 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004eeff4 bytes 63aa1d94
+ 004f1224 bytes 1fb01d94
- 004eed84 ["INT_ADD", "register:40f0:8", ["const:4eed84:8", "const:4:8"]]
- 004eed84 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004f0fb4 ["INT_ADD", "register:40f0:8", ["const:4f0fb4:8", "const:4:8"]]
+ 004f0fb4 ["CALL", null, ["callee:004b5aa8:8"]]
- 004eed84 bytes bd12ff97
+ 004f0fb4 bytes bd12ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e1b3ec4a24fbe6841552c690405362d"></a>

### [`004ef050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md) → [`004f1280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1280.md) _ZN5Botan16PK_Encryptor_EMEC2ERKNS_10Public_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorI

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a500.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 1件 [`00c5de20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de20.md) · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.62% / 新版 93.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f12b8",
      "incomplete_value": true,
      "site": "004f12b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ef088",
      "incomplete_value": true,
      "site": "004ef088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f1368",
      "incomplete_value": false,
      "site": "004f1374",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ef138",
      "incomplete_value": false,
      "site": "004ef144",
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
            "const:e8c:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f1394",
      "incomplete_value": false,
      "site": "004f139c",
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
            "const:b00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ef164",
      "incomplete_value": false,
      "site": "004ef16c",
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
            "const:df2:8"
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
      "004f12a8",
      "READ",
      [
        "storage",
        "00c9c338",
        null,
        "pointer"
      ]
    ],
    [
      "004f12b8",
      "DATA",
      [
        "storage",
        "00c682a8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004f1368",
      "PARAM",
      [
        "storage",
        "002bfe8c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004f12a8",
      "READ",
      [
        "storage",
        "00ca0058",
        null,
        "pointer"
      ]
    ],
    [
      "004f12b8",
      "DATA",
      [
        "storage",
        "00c6bbc8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004f1368",
      "PARAM",
      [
        "storage",
        "002c0b79",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ef144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md#insn-004ef144) · [`004ef16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md#insn-004ef16c) · [`004ef1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef050.md#insn-004ef1c0)
- 新版 [`004f1374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1280.md#insn-004f1374) · [`004f139c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1280.md#insn-004f139c) · [`004f13f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1280.md#insn-004f13f0)

~~~diff
- 004ef144 ["INT_ADD", "register:40f0:8", ["const:4ef144:8", "const:4:8"]]
- 004ef144 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004f1374 ["INT_ADD", "register:40f0:8", ["const:4f1374:8", "const:4:8"]]
+ 004f1374 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004ef144 bytes 53a81d94
+ 004f1374 bytes 0fae1d94
- 004ef16c ["INT_ADD", "register:40f0:8", ["const:4ef16c:8", "const:4:8"]]
- 004ef16c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004f139c ["INT_ADD", "register:40f0:8", ["const:4f139c:8", "const:4:8"]]
+ 004f139c ["CALL", null, ["callee:00c5cbc0:8"]]
- 004ef16c bytes 4da81d94
+ 004f139c bytes 09ae1d94
- 004ef1c0 ["INT_ADD", "register:40f0:8", ["const:4ef1c0:8", "const:4:8"]]
- 004ef1c0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f13f0 ["INT_ADD", "register:40f0:8", ["const:4f13f0:8", "const:4:8"]]
+ 004f13f0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004ef1c0 bytes 20a81d94
+ 004f13f0 bytes dcad1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7770ffff2a4631776f77c34559680205"></a>

### [`004ef40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md) → [`004f163c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f163c.md) _ZN5Botan16PK_Decryptor_EMEC1ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocator

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a510.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 1件 [`00c5de30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de30.md) · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f1674",
      "incomplete_value": true,
      "site": "004f1674",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ef444",
      "incomplete_value": true,
      "site": "004ef444",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f172c",
      "incomplete_value": false,
      "site": "004f1738",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ef4fc",
      "incomplete_value": false,
      "site": "004ef508",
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
            "const:e8c:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f1758",
      "incomplete_value": false,
      "site": "004f1760",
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
            "const:8ab:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ef528",
      "incomplete_value": false,
      "site": "004ef530",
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
            "const:b0d:8"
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
      "004f1664",
      "READ",
      [
        "storage",
        "00c9c340",
        null,
        "pointer"
      ]
    ],
    [
      "004f1674",
      "DATA",
      [
        "storage",
        "00c682d8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004f172c",
      "PARAM",
      [
        "storage",
        "002bfe8c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004f1664",
      "READ",
      [
        "storage",
        "00ca0060",
        null,
        "pointer"
      ]
    ],
    [
      "004f1674",
      "DATA",
      [
        "storage",
        "00c6bbf8",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004f172c",
      "PARAM",
      [
        "storage",
        "002c0b79",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ef508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md#insn-004ef508) · [`004ef530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md#insn-004ef530) · [`004ef584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef40c.md#insn-004ef584)
- 新版 [`004f1738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f163c.md#insn-004f1738) · [`004f1760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f163c.md#insn-004f1760) · [`004f17b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f163c.md#insn-004f17b4)

~~~diff
- 004ef508 ["INT_ADD", "register:40f0:8", ["const:4ef508:8", "const:4:8"]]
- 004ef508 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004f1738 ["INT_ADD", "register:40f0:8", ["const:4f1738:8", "const:4:8"]]
+ 004f1738 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004ef508 bytes 62a71d94
+ 004f1738 bytes 1ead1d94
- 004ef530 ["INT_ADD", "register:40f0:8", ["const:4ef530:8", "const:4:8"]]
- 004ef530 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004f1760 ["INT_ADD", "register:40f0:8", ["const:4f1760:8", "const:4:8"]]
+ 004f1760 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004ef530 bytes 5ca71d94
+ 004f1760 bytes 18ad1d94
- 004ef584 ["INT_ADD", "register:40f0:8", ["const:4ef584:8", "const:4:8"]]
- 004ef584 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f17b4 ["INT_ADD", "register:40f0:8", ["const:4f17b4:8", "const:4:8"]]
+ 004f17b4 ["CALL", null, ["callee:00c5cb60:8"]]
- 004ef584 bytes 2fa71d94
+ 004f17b4 bytes ebac1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf277cc3388ce34c5a0b8a3487761e92"></a>

### [`004ef6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md) → [`004f18d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f18d4.md) _ZN5Botan16PK_KEM_EncryptorC2ERKNS_10Public_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorI

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.70% / 新版 96.70%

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
      "definition_site": "004f19b0",
      "incomplete_value": false,
      "site": "004f19bc",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ef780",
      "incomplete_value": false,
      "site": "004ef78c",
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
            "const:e8c:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f19dc",
      "incomplete_value": false,
      "site": "004f19e4",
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
            "const:88a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ef7ac",
      "incomplete_value": false,
      "site": "004ef7b4",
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
            "const:aec:8"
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
      "definition_site": "004f1a2c",
      "incomplete_value": true,
      "site": "004f1a38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004ef7fc",
      "incomplete_value": true,
      "site": "004ef808",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f19b0",
      "PARAM",
      [
        "storage",
        "002bfe8c",
        null,
        "string"
      ]
    ],
    [
      "004f19dc",
      "PARAM",
      [
        "storage",
        "002b3aec",
        null,
        "string"
      ]
    ],
    [
      "004f1a28",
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
      "004f19b0",
      "PARAM",
      [
        "storage",
        "002c0b79",
        null,
        "string"
      ]
    ],
    [
      "004f19dc",
      "PARAM",
      [
        "storage",
        "002b488a",
        null,
        "string"
      ]
    ],
    [
      "004f1a28",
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

- 旧版 [`004ef78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md#insn-004ef78c) · [`004ef7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md#insn-004ef7b4) · [`004ef808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef6a4.md#insn-004ef808)
- 新版 [`004f19bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f18d4.md#insn-004f19bc) · [`004f19e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f18d4.md#insn-004f19e4) · [`004f1a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f18d4.md#insn-004f1a38)

~~~diff
- 004ef78c ["INT_ADD", "register:40f0:8", ["const:4ef78c:8", "const:4:8"]]
- 004ef78c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004f19bc ["INT_ADD", "register:40f0:8", ["const:4f19bc:8", "const:4:8"]]
+ 004f19bc ["CALL", null, ["callee:00c5cbb0:8"]]
- 004ef78c bytes c1a61d94
+ 004f19bc bytes 7dac1d94
- 004ef7b4 ["INT_ADD", "register:40f0:8", ["const:4ef7b4:8", "const:4:8"]]
- 004ef7b4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004f19e4 ["INT_ADD", "register:40f0:8", ["const:4f19e4:8", "const:4:8"]]
+ 004f19e4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004ef7b4 bytes bba61d94
+ 004f19e4 bytes 77ac1d94
- 004ef808 ["INT_ADD", "register:40f0:8", ["const:4ef808:8", "const:4:8"]]
- 004ef808 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f1a38 ["INT_ADD", "register:40f0:8", ["const:4f1a38:8", "const:4:8"]]
+ 004f1a38 ["CALL", null, ["callee:00c5cb60:8"]]
- 004ef808 bytes 8ea61d94
+ 004f1a38 bytes 4aac1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-695d1ab80b3335bbc4d666f0aed15516"></a>

### [`004ef904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md) → [`004f1b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1b34.md) _ZN5Botan16PK_KEM_DecryptorC1ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocator

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.77% / 新版 96.77%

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
      "definition_site": "004f1c18",
      "incomplete_value": false,
      "site": "004f1c24",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ef9e8",
      "incomplete_value": false,
      "site": "004ef9f4",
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
            "const:e8c:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f1c44",
      "incomplete_value": false,
      "site": "004f1c4c",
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
            "const:fae:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004efa14",
      "incomplete_value": false,
      "site": "004efa1c",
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
            "const:27a:8"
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
      "definition_site": "004f1c94",
      "incomplete_value": true,
      "site": "004f1ca0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004efa64",
      "incomplete_value": true,
      "site": "004efa70",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f1c18",
      "PARAM",
      [
        "storage",
        "002bfe8c",
        null,
        "string"
      ]
    ],
    [
      "004f1c44",
      "PARAM",
      [
        "storage",
        "002ba27a",
        null,
        "string"
      ]
    ],
    [
      "004f1c90",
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
      "004f1c18",
      "PARAM",
      [
        "storage",
        "002c0b79",
        null,
        "string"
      ]
    ],
    [
      "004f1c44",
      "PARAM",
      [
        "storage",
        "002bafae",
        null,
        "string"
      ]
    ],
    [
      "004f1c90",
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

- 旧版 [`004ef9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md#insn-004ef9f4) · [`004efa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md#insn-004efa1c) · [`004efa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef904.md#insn-004efa70)
- 新版 [`004f1c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1b34.md#insn-004f1c24) · [`004f1c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1b34.md#insn-004f1c4c) · [`004f1ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1b34.md#insn-004f1ca0)

~~~diff
- 004ef9f4 ["INT_ADD", "register:40f0:8", ["const:4ef9f4:8", "const:4:8"]]
- 004ef9f4 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004f1c24 ["INT_ADD", "register:40f0:8", ["const:4f1c24:8", "const:4:8"]]
+ 004f1c24 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004ef9f4 bytes 27a61d94
+ 004f1c24 bytes e3ab1d94
- 004efa1c ["INT_ADD", "register:40f0:8", ["const:4efa1c:8", "const:4:8"]]
- 004efa1c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004f1c4c ["INT_ADD", "register:40f0:8", ["const:4f1c4c:8", "const:4:8"]]
+ 004f1c4c ["CALL", null, ["callee:00c5cbc0:8"]]
- 004efa1c bytes 21a61d94
+ 004f1c4c bytes ddab1d94
- 004efa70 ["INT_ADD", "register:40f0:8", ["const:4efa70:8", "const:4:8"]]
- 004efa70 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f1ca0 ["INT_ADD", "register:40f0:8", ["const:4f1ca0:8", "const:4:8"]]
+ 004f1ca0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004efa70 bytes f4a51d94
+ 004f1ca0 bytes b0ab1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a99b2e0f1704e03e4fcd554a7033395a"></a>

### [`004efb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md) → [`004f1d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1d9c.md) _ZN5Botan16PK_Key_AgreementC2ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocator

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.77% / 新版 96.77%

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
      "definition_site": "004f1e80",
      "incomplete_value": false,
      "site": "004f1e8c",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004efc50",
      "incomplete_value": false,
      "site": "004efc5c",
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
            "const:e8c:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f1eac",
      "incomplete_value": false,
      "site": "004f1eb4",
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
            "const:cec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004efc7c",
      "incomplete_value": false,
      "site": "004efc84",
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
            "const:6c:8"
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
      "definition_site": "004f1efc",
      "incomplete_value": true,
      "site": "004f1f08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004efccc",
      "incomplete_value": true,
      "site": "004efcd8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f1e80",
      "PARAM",
      [
        "storage",
        "002bfe8c",
        null,
        "string"
      ]
    ],
    [
      "004f1eac",
      "PARAM",
      [
        "storage",
        "002a006c",
        null,
        "string"
      ]
    ],
    [
      "004f1ef8",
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
      "004f1e80",
      "PARAM",
      [
        "storage",
        "002c0b79",
        null,
        "string"
      ]
    ],
    [
      "004f1eac",
      "PARAM",
      [
        "storage",
        "002a0cec",
        null,
        "string"
      ]
    ],
    [
      "004f1ef8",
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

- 旧版 [`004efc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md#insn-004efc5c) · [`004efc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md#insn-004efc84) · [`004efcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efb6c.md#insn-004efcd8)
- 新版 [`004f1e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1d9c.md#insn-004f1e8c) · [`004f1eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1d9c.md#insn-004f1eb4) · [`004f1f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1d9c.md#insn-004f1f08)

~~~diff
- 004efc5c ["INT_ADD", "register:40f0:8", ["const:4efc5c:8", "const:4:8"]]
- 004efc5c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004f1e8c ["INT_ADD", "register:40f0:8", ["const:4f1e8c:8", "const:4:8"]]
+ 004f1e8c ["CALL", null, ["callee:00c5cbb0:8"]]
- 004efc5c bytes 8da51d94
+ 004f1e8c bytes 49ab1d94
- 004efc84 ["INT_ADD", "register:40f0:8", ["const:4efc84:8", "const:4:8"]]
- 004efc84 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004f1eb4 ["INT_ADD", "register:40f0:8", ["const:4f1eb4:8", "const:4:8"]]
+ 004f1eb4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004efc84 bytes 87a51d94
+ 004f1eb4 bytes 43ab1d94
- 004efcd8 ["INT_ADD", "register:40f0:8", ["const:4efcd8:8", "const:4:8"]]
- 004efcd8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f1f08 ["INT_ADD", "register:40f0:8", ["const:4f1f08:8", "const:4:8"]]
+ 004f1f08 ["CALL", null, ["callee:00c5cb60:8"]]
- 004efcd8 bytes 5aa51d94
+ 004f1f08 bytes 16ab1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1241f109ee80e7f681efba2506859c1b"></a>

### [`004efee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md) → [`004f2118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2118.md) _ZN5Botan9PK_SignerC1ERKNS_11Private_KeyERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS6_11char_traitsIcEENS6_9allocatorIcEEEENS

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a560.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 1件 [`00c5de80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de80.md) · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.25% / 新版 97.25%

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
      "definition_site": "004f223c",
      "incomplete_value": false,
      "site": "004f2248",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f000c",
      "incomplete_value": false,
      "site": "004f0018",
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
            "const:e8c:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f2268",
      "incomplete_value": false,
      "site": "004f2270",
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
            "const:b1d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f0038",
      "incomplete_value": false,
      "site": "004f0040",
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
            "const:e0f:8"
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
      "definition_site": "004f22b8",
      "incomplete_value": true,
      "site": "004f22c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f0088",
      "incomplete_value": true,
      "site": "004f0094",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f223c",
      "PARAM",
      [
        "storage",
        "002bfe8c",
        null,
        "string"
      ]
    ],
    [
      "004f2268",
      "PARAM",
      [
        "storage",
        "002bee0f",
        null,
        "string"
      ]
    ],
    [
      "004f22b4",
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
      "004f223c",
      "PARAM",
      [
        "storage",
        "002c0b79",
        null,
        "string"
      ]
    ],
    [
      "004f2268",
      "PARAM",
      [
        "storage",
        "002bfb1d",
        null,
        "string"
      ]
    ],
    [
      "004f22b4",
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

- 旧版 [`004f0018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md#insn-004f0018) · [`004f0040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md#insn-004f0040) · [`004f0094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efee8.md#insn-004f0094)
- 新版 [`004f2248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2118.md#insn-004f2248) · [`004f2270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2118.md#insn-004f2270) · [`004f22c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2118.md#insn-004f22c4)

~~~diff
- 004f0018 ["INT_ADD", "register:40f0:8", ["const:4f0018:8", "const:4:8"]]
- 004f0018 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004f2248 ["INT_ADD", "register:40f0:8", ["const:4f2248:8", "const:4:8"]]
+ 004f2248 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004f0018 bytes 9ea41d94
+ 004f2248 bytes 5aaa1d94
- 004f0040 ["INT_ADD", "register:40f0:8", ["const:4f0040:8", "const:4:8"]]
- 004f0040 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004f2270 ["INT_ADD", "register:40f0:8", ["const:4f2270:8", "const:4:8"]]
+ 004f2270 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004f0040 bytes 98a41d94
+ 004f2270 bytes 54aa1d94
- 004f0094 ["INT_ADD", "register:40f0:8", ["const:4f0094:8", "const:4:8"]]
- 004f0094 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f22c4 ["INT_ADD", "register:40f0:8", ["const:4f22c4:8", "const:4:8"]]
+ 004f22c4 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f0094 bytes 6ba41d94
+ 004f22c4 bytes 27aa1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d3e96f36e6d715e23eea7e5766946a09"></a>

### [`004f0194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md) → [`004f23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f23c4.md) _ZN5Botan9PK_Signer9signatureERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a580.md) · 呼出先 21件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md)
- 新版 呼出元 1件 [`00c5dea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dea0.md) · 呼出先 21件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.84% / 新版 97.84%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f248c",
      "incomplete_value": true,
      "site": "004f248c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f025c",
      "incomplete_value": true,
      "site": "004f025c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2668",
      "incomplete_value": true,
      "site": "004f2668",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f0438",
      "incomplete_value": true,
      "site": "004f0438",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 16,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f26cc",
      "incomplete_value": true,
      "site": "004f26cc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f049c",
      "incomplete_value": true,
      "site": "004f049c",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f247c",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f2658",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f26bc",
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
      "004f247c",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f2658",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f26bc",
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

- 旧版 [`004f025c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md#insn-004f025c) · [`004f0438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md#insn-004f0438) · [`004f049c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0194.md#insn-004f049c)
- 新版 [`004f248c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f23c4.md#insn-004f248c) · [`004f2668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f23c4.md#insn-004f2668) · [`004f26cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f23c4.md#insn-004f26cc)

~~~diff
- 004f025c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f025c ["INT_ADD", "register:40f0:8", ["const:4f025c:8", "const:4:8"]]
- 004f025c ["CALLIND", null, ["register:0:8"]]
+ 004f248c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f248c ["INT_ADD", "register:40f0:8", ["const:4f248c:8", "const:4:8"]]
+ 004f248c ["CALLIND", null, ["register:0:8"]]
- 004f025c bytes 20013fd6
+ 004f248c bytes 20013fd6
- 004f0438 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f0438 ["INT_ADD", "register:40f0:8", ["const:4f0438:8", "const:4:8"]]
- 004f0438 ["CALLIND", null, ["register:0:8"]]
+ 004f2668 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2668 ["INT_ADD", "register:40f0:8", ["const:4f2668:8", "const:4:8"]]
+ 004f2668 ["CALLIND", null, ["register:0:8"]]
- 004f0438 bytes 20013fd6
+ 004f2668 bytes 20013fd6
- 004f049c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f049c ["INT_ADD", "register:40f0:8", ["const:4f049c:8", "const:4:8"]]
- 004f049c ["CALLIND", null, ["register:0:8"]]
+ 004f26cc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f26cc ["INT_ADD", "register:40f0:8", ["const:4f26cc:8", "const:4:8"]]
+ 004f26cc ["CALLIND", null, ["register:0:8"]]
- 004f049c bytes 20013fd6
+ 004f26cc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71db9a83b4a415dc3309b21d1bea475c"></a>

### [`004f06d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md) → [`004f2904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2904.md) _ZN5Botan11PK_VerifierC2ERKNS_10Public_KeyERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS_16Signature_FormatESC_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a570.md) · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md)
- 新版 呼出元 1件 [`00c5de90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de90.md) · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.06% / 新版 97.06%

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
      "definition_site": "004f2a0c",
      "incomplete_value": false,
      "site": "004f2a18",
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
            "const:b79:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f07dc",
      "incomplete_value": false,
      "site": "004f07e8",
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
            "const:e8c:8"
          ]
        ]
      ]
    },
    "ordinal": 7,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f2a38",
      "incomplete_value": false,
      "site": "004f2a40",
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
            "const:dbf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f0808",
      "incomplete_value": false,
      "site": "004f0810",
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
            "const:13f:8"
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
      "definition_site": "004f2a88",
      "incomplete_value": true,
      "site": "004f2a94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f0858",
      "incomplete_value": true,
      "site": "004f0864",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f2a0c",
      "PARAM",
      [
        "storage",
        "002bfe8c",
        null,
        "string"
      ]
    ],
    [
      "004f2a38",
      "PARAM",
      [
        "storage",
        "002a113f",
        null,
        "string"
      ]
    ],
    [
      "004f2a84",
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
      "004f2a0c",
      "PARAM",
      [
        "storage",
        "002c0b79",
        null,
        "string"
      ]
    ],
    [
      "004f2a38",
      "PARAM",
      [
        "storage",
        "002a1dbf",
        null,
        "string"
      ]
    ],
    [
      "004f2a84",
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

- 旧版 [`004f07e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md#insn-004f07e8) · [`004f0810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md#insn-004f0810) · [`004f0864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f06d4.md#insn-004f0864)
- 新版 [`004f2a18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2904.md#insn-004f2a18) · [`004f2a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2904.md#insn-004f2a40) · [`004f2a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2904.md#insn-004f2a94)

~~~diff
- 004f07e8 ["INT_ADD", "register:40f0:8", ["const:4f07e8:8", "const:4:8"]]
- 004f07e8 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004f2a18 ["INT_ADD", "register:40f0:8", ["const:4f2a18:8", "const:4:8"]]
+ 004f2a18 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004f07e8 bytes aaa21d94
+ 004f2a18 bytes 66a81d94
- 004f0810 ["INT_ADD", "register:40f0:8", ["const:4f0810:8", "const:4:8"]]
- 004f0810 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004f2a40 ["INT_ADD", "register:40f0:8", ["const:4f2a40:8", "const:4:8"]]
+ 004f2a40 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004f0810 bytes a4a21d94
+ 004f2a40 bytes 60a81d94
- 004f0864 ["INT_ADD", "register:40f0:8", ["const:4f0864:8", "const:4:8"]]
- 004f0864 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f2a94 ["INT_ADD", "register:40f0:8", ["const:4f2a94:8", "const:4:8"]]
+ 004f2a94 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f0864 bytes 77a21d94
+ 004f2a94 bytes 33a81d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-deb98f51e16413b2f51517b3ab30b1f5"></a>

### [`004f0954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md) → [`004f2b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2b84.md) _ZN5Botan11PK_Verifier16set_input_formatENS_16Signature_FormatE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.74% / 新版 95.74%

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
      "definition_site": "004f2bf0",
      "incomplete_value": false,
      "site": "004f2bf8",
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
            "const:c91:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f09c0",
      "incomplete_value": false,
      "site": "004f09c8",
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
            "const:11:8"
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
      "definition_site": "004f2c2c",
      "incomplete_value": true,
      "site": "004f2c38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f09fc",
      "incomplete_value": true,
      "site": "004f0a08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f2c28",
      "incomplete_value": false,
      "site": "004f2c38",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f09f8",
      "incomplete_value": false,
      "site": "004f0a08",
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
      "004f2bf0",
      "PARAM",
      [
        "storage",
        "0029f011",
        null,
        "string"
      ]
    ],
    [
      "004f2c28",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f2c2c",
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
      "004f2bf0",
      "PARAM",
      [
        "storage",
        "0029fc91",
        null,
        "string"
      ]
    ],
    [
      "004f2c28",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004f2c2c",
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

- 旧版 [`004f09c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md#insn-004f09c8) · [`004f0a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md#insn-004f0a08) · [`004f09b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0954.md#insn-004f09b4)
- 新版 [`004f2bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2b84.md#insn-004f2bf8) · [`004f2c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2b84.md#insn-004f2c38) · [`004f2be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2b84.md#insn-004f2be4)

~~~diff
- 004f09c8 ["INT_ADD", "register:40f0:8", ["const:4f09c8:8", "const:4:8"]]
- 004f09c8 ["CALL", null, ["callee:00440378:8"]]
+ 004f2bf8 ["INT_ADD", "register:40f0:8", ["const:4f2bf8:8", "const:4:8"]]
+ 004f2bf8 ["CALL", null, ["callee:00440378:8"]]
- 004f09c8 bytes e035fd97
+ 004f2bf8 bytes e035fd97
- 004f0a08 ["INT_ADD", "register:40f0:8", ["const:4f0a08:8", "const:4:8"]]
- 004f0a08 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f2c38 ["INT_ADD", "register:40f0:8", ["const:4f2c38:8", "const:4:8"]]
+ 004f2c38 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f0a08 bytes 0ea21d94
+ 004f2c38 bytes caa71d94
- 004f09b4 ["INT_ADD", "register:40f0:8", ["const:4f09b4:8", "const:4:8"]]
- 004f09b4 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004f2be4 ["INT_ADD", "register:40f0:8", ["const:4f2be4:8", "const:4:8"]]
+ 004f2be4 ["CALL", null, ["callee:00c5cb40:8"]]
- 004f09b4 bytes 1ba21d94
+ 004f2be4 bytes d7a71d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be1a4d8bac4cb1944235cab286f7cb75"></a>

### [`004f0ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md) → [`004f2ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2ce4.md) _ZN5Botan11PK_Verifier15check_signatureEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a590.md) · 呼出先 16件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`004f0ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5deb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5deb0.md) · 呼出先 16件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`004f3120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3120.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.72% / 新版 93.72%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 4件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2e08",
      "incomplete_value": true,
      "site": "004f2e08",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f0bd8",
      "incomplete_value": true,
      "site": "004f0bd8",
      "value": [
        "LOAD",
        "8",
        [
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2e34",
      "incomplete_value": true,
      "site": "004f2e34",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f0c04",
      "incomplete_value": true,
      "site": "004f0c04",
      "value": [
        "LOAD",
        "8",
        [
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f2e9c",
      "incomplete_value": true,
      "site": "004f2e9c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f0c6c",
      "incomplete_value": true,
      "site": "004f0c6c",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f2df8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f2e24",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f2e8c",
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
      "004f2df8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f2e24",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f2e8c",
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

- 旧版 [`004f0bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md#insn-004f0bd8) · [`004f0c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md#insn-004f0c04) · [`004f0c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md#insn-004f0c6c)
- 新版 [`004f2e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2ce4.md#insn-004f2e08) · [`004f2e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2ce4.md#insn-004f2e34) · [`004f2e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2ce4.md#insn-004f2e9c)

~~~diff
- 004f0bd8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f0bd8 ["INT_ADD", "register:40f0:8", ["const:4f0bd8:8", "const:4:8"]]
- 004f0bd8 ["CALLIND", null, ["register:0:8"]]
+ 004f2e08 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2e08 ["INT_ADD", "register:40f0:8", ["const:4f2e08:8", "const:4:8"]]
+ 004f2e08 ["CALLIND", null, ["register:0:8"]]
- 004f0bd8 bytes 20013fd6
+ 004f2e08 bytes 20013fd6
- 004f0c04 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f0c04 ["INT_ADD", "register:40f0:8", ["const:4f0c04:8", "const:4:8"]]
- 004f0c04 ["CALLIND", null, ["register:0:8"]]
+ 004f2e34 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2e34 ["INT_ADD", "register:40f0:8", ["const:4f2e34:8", "const:4:8"]]
+ 004f2e34 ["CALLIND", null, ["register:0:8"]]
- 004f0c04 bytes 20013fd6
+ 004f2e34 bytes 20013fd6
- 004f0c6c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f0c6c ["INT_ADD", "register:40f0:8", ["const:4f0c6c:8", "const:4:8"]]
- 004f0c6c ["CALLIND", null, ["register:0:8"]]
+ 004f2e9c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f2e9c ["INT_ADD", "register:40f0:8", ["const:4f2e9c:8", "const:4:8"]]
+ 004f2e9c ["CALLIND", null, ["register:0:8"]]
- 004f0c6c bytes 20013fd6
+ 004f2e9c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6e571a6fd6545689f835002eadda9b3"></a>

### [`004f1018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1018.md) → [`004f3248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3248.md) _ZN5Botan14if_work_factorEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d090.md) [`00c5e300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e300.md)

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "004f329c",
      "incomplete_value": true,
      "site": "004f32a8",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f106c",
      "incomplete_value": true,
      "site": "004f1078",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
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
      "004f325c",
      "READ",
      [
        "storage",
        "002c43e8",
        null,
        "undefined8"
      ]
    ],
    [
      "004f3288",
      "READ",
      [
        "storage",
        "002c3f70",
        null,
        "undefined8"
      ]
    ],
    [
      "004f3294",
      "READ",
      [
        "storage",
        "002c4418",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004f325c",
      "READ",
      [
        "storage",
        "002c5090",
        null,
        "undefined8"
      ]
    ],
    [
      "004f3288",
      "READ",
      [
        "storage",
        "002c4c18",
        null,
        "undefined8"
      ]
    ],
    [
      "004f3294",
      "READ",
      [
        "storage",
        "002c50c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f1028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1018.md#insn-004f1028) · [`004f102c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1018.md#insn-004f102c) · [`004f1038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1018.md#insn-004f1038)
- 新版 [`004f3258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3248.md#insn-004f3258) · [`004f325c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3248.md#insn-004f325c) · [`004f3268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3248.md#insn-004f3268)

~~~diff
- 004f1028 ["COPY", "register:4040:8", ["const:2c4000:8"]]
+ 004f3258 ["COPY", "register:4040:8", ["const:2c5000:8"]]
- 004f1028 bytes 88eefff0
+ 004f3258 bytes 88eeffd0
- 004f102c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3e8:8"]]
- 004f102c ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
- 004f102c ["COPY", "register:5128:8", ["const:0:8"]]
- 004f102c ["COPY", "register:5130:8", ["const:0:8"]]
+ 004f325c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:90:8"]]
+ 004f325c ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f325c ["COPY", "register:5128:8", ["const:0:8"]]
+ 004f325c ["COPY", "register:5130:8", ["const:0:8"]]
- 004f102c bytes 09f541fd
+ 004f325c bytes 094940fd
- 004f1038 ["INT_ADD", "register:40f0:8", ["const:4f1038:8", "const:4:8"]]
- 004f1038 ["CALL", null, ["callee:00c5e300:8"]]
+ 004f3268 ["INT_ADD", "register:40f0:8", ["const:4f3268:8", "const:4:8"]]
+ 004f3268 ["CALL", null, ["callee:00c5e300:8"]]
- 004f1038 bytes 6aa61d94
+ 004f3268 bytes 26ac1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9ead96d2614f022f895cea69a6ff45b"></a>

### [`004f107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f107c.md) → [`004f32ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f32ac.md) _ZN5Botan14dl_work_factorEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d090.md) [`00c5e300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e300.md)

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 88.00% / 新版 88.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "004f3300",
      "incomplete_value": true,
      "site": "004f330c",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f10d0",
      "incomplete_value": true,
      "site": "004f10dc",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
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
      "004f32c0",
      "READ",
      [
        "storage",
        "002c43e8",
        null,
        "undefined8"
      ]
    ],
    [
      "004f32ec",
      "READ",
      [
        "storage",
        "002c3f70",
        null,
        "undefined8"
      ]
    ],
    [
      "004f32f8",
      "READ",
      [
        "storage",
        "002c4418",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004f32c0",
      "READ",
      [
        "storage",
        "002c5090",
        null,
        "undefined8"
      ]
    ],
    [
      "004f32ec",
      "READ",
      [
        "storage",
        "002c4c18",
        null,
        "undefined8"
      ]
    ],
    [
      "004f32f8",
      "READ",
      [
        "storage",
        "002c50c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f108c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f107c.md#insn-004f108c) · [`004f1090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f107c.md#insn-004f1090) · [`004f109c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f107c.md#insn-004f109c)
- 新版 [`004f32bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f32ac.md#insn-004f32bc) · [`004f32c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f32ac.md#insn-004f32c0) · [`004f32cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f32ac.md#insn-004f32cc)

~~~diff
- 004f108c ["COPY", "register:4040:8", ["const:2c4000:8"]]
+ 004f32bc ["COPY", "register:4040:8", ["const:2c5000:8"]]
- 004f108c bytes 88eefff0
+ 004f32bc bytes 88eeffd0
- 004f1090 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3e8:8"]]
- 004f1090 ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
- 004f1090 ["COPY", "register:5128:8", ["const:0:8"]]
- 004f1090 ["COPY", "register:5130:8", ["const:0:8"]]
+ 004f32c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:90:8"]]
+ 004f32c0 ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f32c0 ["COPY", "register:5128:8", ["const:0:8"]]
+ 004f32c0 ["COPY", "register:5130:8", ["const:0:8"]]
- 004f1090 bytes 09f541fd
+ 004f32c0 bytes 094940fd
- 004f109c ["INT_ADD", "register:40f0:8", ["const:4f109c:8", "const:4:8"]]
- 004f109c ["CALL", null, ["callee:00c5e300:8"]]
+ 004f32cc ["INT_ADD", "register:40f0:8", ["const:4f32cc:8", "const:4:8"]]
+ 004f32cc ["CALL", null, ["callee:00c5e300:8"]]
- 004f109c bytes 51a61d94
+ 004f32cc bytes 0dac1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b1685d1114a1349029832a0fab2a126"></a>

### [`004f1168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md) → [`004f3398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3398.md) _ZN5Botan4X50910PEM_encodeERKNS_10Public_KeyE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7c0.md) [`00c5a900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a900.md)
- 新版 呼出元 1件 [`00c5e310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e310.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e0e0.md) [`00c5e220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e220.md)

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
      "definition_site": "004f33e8",
      "incomplete_value": true,
      "site": "004f33e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b83:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f11b8",
      "incomplete_value": true,
      "site": "004f11b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e96:8"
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
      "004f33d4",
      "READ",
      [
        "storage",
        "002bfe96",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004f33d4",
      "READ",
      [
        "storage",
        "002c0b83",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f118c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md#insn-004f118c) · [`004f1194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md#insn-004f1194) · [`004f1198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1168.md#insn-004f1198)
- 新版 [`004f33bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3398.md#insn-004f33bc) · [`004f33c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3398.md#insn-004f33c4) · [`004f33c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3398.md#insn-004f33c8)

~~~diff
- 004f118c ["INT_ADD", "register:40f0:8", ["const:4f118c:8", "const:4:8"]]
- 004f118c ["CALL", null, ["callee:00c5e220:8"]]
+ 004f33bc ["INT_ADD", "register:40f0:8", ["const:4f33bc:8", "const:4:8"]]
+ 004f33bc ["CALL", null, ["callee:00c5e220:8"]]
- 004f118c bytes dda51d94
+ 004f33bc bytes 99ab1d94
- 004f1194 ["COPY", "register:4048:8", ["const:2bf000:8"]]
+ 004f33c4 ["COPY", "register:4048:8", ["const:2c0000:8"]]
- 004f1194 bytes 69eeffd0
+ 004f33c4 bytes 69eeffb0
- 004f1198 ["COPY", "tmp:0:8", ["const:e96:8"]]
- 004f1198 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004f1198 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004f1198 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004f33c8 ["COPY", "tmp:0:8", ["const:b83:8"]]
+ 004f33c8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004f33c8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004f33c8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004f1198 bytes 29593a91
+ 004f33c8 bytes 290d2e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24df3f0664ced4d09e2ecd84f1915a51"></a>

### [`004f124c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md) → [`004f347c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f347c.md) _ZN5Botan4X5098load_keyERNS_10DataSourceE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa00.md) · 呼出先 20件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a730c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md)
- 新版 呼出元 1件 [`00c5e320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e320.md) · 呼出先 20件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a7d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7d1c.md) [`004a953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a953c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.39% / 新版 93.39%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 4件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f34b0",
      "incomplete_value": true,
      "site": "004f34b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f1280",
      "incomplete_value": true,
      "site": "004f1280",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f353c",
      "incomplete_value": true,
      "site": "004f353c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b83:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f130c",
      "incomplete_value": true,
      "site": "004f130c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e96:8"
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
      "definition_site": "004f3568",
      "incomplete_value": true,
      "site": "004f3568",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f1338",
      "incomplete_value": true,
      "site": "004f1338",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004f34a0",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004f34b0",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004f352c",
      "READ",
      [
        "storage",
        "002bfe96",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004f34a0",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "004f34b0",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004f352c",
      "READ",
      [
        "storage",
        "002c0b83",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f1374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md#insn-004f1374) · [`004f141c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md#insn-004f141c) · [`004f1460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f124c.md#insn-004f1460)
- 新版 [`004f35a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f347c.md#insn-004f35a4) · [`004f364c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f347c.md#insn-004f364c) · [`004f3690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f347c.md#insn-004f3690)

~~~diff
- 004f1374 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f1374 ["INT_ADD", "register:40f0:8", ["const:4f1374:8", "const:4:8"]]
- 004f1374 ["CALLIND", null, ["register:0:8"]]
+ 004f35a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f35a4 ["INT_ADD", "register:40f0:8", ["const:4f35a4:8", "const:4:8"]]
+ 004f35a4 ["CALLIND", null, ["register:0:8"]]
- 004f1374 bytes 20013fd6
+ 004f35a4 bytes 20013fd6
- 004f141c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f141c ["INT_ADD", "register:40f0:8", ["const:4f141c:8", "const:4:8"]]
- 004f141c ["CALLIND", null, ["register:0:8"]]
+ 004f364c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f364c ["INT_ADD", "register:40f0:8", ["const:4f364c:8", "const:4:8"]]
+ 004f364c ["CALLIND", null, ["register:0:8"]]
- 004f141c bytes 20013fd6
+ 004f364c bytes 20013fd6
- 004f1460 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f1460 ["INT_ADD", "register:40f0:8", ["const:4f1460:8", "const:4:8"]]
- 004f1460 ["CALLIND", null, ["register:0:8"]]
+ 004f3690 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f3690 ["INT_ADD", "register:40f0:8", ["const:4f3690:8", "const:4:8"]]
+ 004f3690 ["CALLIND", null, ["register:0:8"]]
- 004f1460 bytes 20013fd6
+ 004f3690 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e34b3f04c5a8e6db1f1207b3d331c329"></a>

### [`004f1944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md) → [`004f3b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3b74.md) _ZN5Botan4X5098load_keyERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa20.md) · 呼出先 5件 [`00537074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537074.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa00.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00c5e340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e340.md) · 呼出先 5件 [`005392a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00539/005392a4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5e320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e320.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.56% / 新版 95.56%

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
      "definition_site": "004f3ba4",
      "incomplete_value": true,
      "site": "004f3ba4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f1974",
      "incomplete_value": true,
      "site": "004f1974",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f3bf0",
      "incomplete_value": true,
      "site": "004f3bf0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f19c0",
      "incomplete_value": true,
      "site": "004f19c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f3b90",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ],
    [
      "004f3ba4",
      "DATA",
      [
        "storage",
        "00c686b8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004f3be0",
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
      "004f3b90",
      "READ",
      [
        "storage",
        "00c9fe30",
        null,
        "pointer"
      ]
    ],
    [
      "004f3ba4",
      "DATA",
      [
        "storage",
        "00c6bfd8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004f3be0",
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

- 旧版 [`004f19c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md#insn-004f19c0) · [`004f195c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md#insn-004f195c) · [`004f1960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1944.md#insn-004f1960)
- 新版 [`004f3bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3b74.md#insn-004f3bf0) · [`004f3b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3b74.md#insn-004f3b8c) · [`004f3b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3b74.md#insn-004f3b90)

~~~diff
- 004f19c0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f19c0 ["INT_ADD", "register:40f0:8", ["const:4f19c0:8", "const:4:8"]]
- 004f19c0 ["CALLIND", null, ["register:0:8"]]
+ 004f3bf0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f3bf0 ["INT_ADD", "register:40f0:8", ["const:4f3bf0:8", "const:4:8"]]
+ 004f3bf0 ["CALLIND", null, ["register:0:8"]]
- 004f19c0 bytes 20013fd6
+ 004f3bf0 bytes 20013fd6
- 004f195c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004f3b8c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004f195c bytes 483d00f0
+ 004f3b8c bytes 683d0090
- 004f1960 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:110:8"]]
- 004f1960 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f3b90 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e30:8"]]
+ 004f3b90 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f1960 bytes 088940f9
+ 004f3b90 bytes 081947f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f98ced0dccd3968c29924c9a06685c14"></a>

### [`004f1a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md) → [`004f3c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3c50.md) _ZN5Botan4X5098copy_keyERKNS_10Public_KeyE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5a7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7f0.md) [`00c5a9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9f0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e110.md) [`00c5e310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e310.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.35% / 新版 95.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f3cc4",
      "incomplete_value": true,
      "site": "004f3cc4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f1a94",
      "incomplete_value": true,
      "site": "004f1a94",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f3cb4",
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
      "004f3cb4",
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

- 旧版 [`004f1a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md#insn-004f1a94) · [`004f1a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md#insn-004f1a44) · [`004f1a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1a20.md#insn-004f1a50)
- 新版 [`004f3cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3c50.md#insn-004f3cc4) · [`004f3c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3c50.md#insn-004f3c74) · [`004f3c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3c50.md#insn-004f3c80)

~~~diff
- 004f1a94 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f1a94 ["INT_ADD", "register:40f0:8", ["const:4f1a94:8", "const:4:8"]]
- 004f1a94 ["CALLIND", null, ["register:0:8"]]
+ 004f3cc4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f3cc4 ["INT_ADD", "register:40f0:8", ["const:4f3cc4:8", "const:4:8"]]
+ 004f3cc4 ["CALLIND", null, ["register:0:8"]]
- 004f1a94 bytes 20013fd6
+ 004f3cc4 bytes 20013fd6
- 004f1a44 ["INT_ADD", "register:40f0:8", ["const:4f1a44:8", "const:4:8"]]
- 004f1a44 ["CALL", null, ["callee:00c5e310:8"]]
+ 004f3c74 ["INT_ADD", "register:40f0:8", ["const:4f3c74:8", "const:4:8"]]
+ 004f3c74 ["CALL", null, ["callee:00c5e310:8"]]
- 004f1a44 bytes eba31d94
+ 004f3c74 bytes a7a91d94
- 004f1a50 ["INT_ADD", "register:40f0:8", ["const:4f1a50:8", "const:4:8"]]
- 004f1a50 ["CALL", null, ["callee:00c5e110:8"]]
+ 004f3c80 ["INT_ADD", "register:40f0:8", ["const:4f3c80:8", "const:4:8"]]
+ 004f3c80 ["CALL", null, ["callee:00c5e110:8"]]
- 004f1a50 bytes 68a31d94
+ 004f3c80 bytes 24a91d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e07bd643f4bfd759594ef4d3df6e40ac"></a>

### [`004f1ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md) → [`004f40d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f40d8.md) _ZN5Botan21RandomNumberGenerator8make_rngEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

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
      "definition_site": "004f411c",
      "incomplete_value": true,
      "site": "004f4128",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:ee0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f1eec",
      "incomplete_value": true,
      "site": "004f1ef8",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:230:8"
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
      "definition_site": "004f4118",
      "incomplete_value": true,
      "site": "004f412c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b44:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f1ee8",
      "incomplete_value": true,
      "site": "004f1efc",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:e36:8"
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
      "definition_site": "004f4118",
      "incomplete_value": true,
      "site": "004f412c",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "004f1ee8",
      "incomplete_value": true,
      "site": "004f1efc",
      "value": [
        "LOAD",
        "16",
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
      "004f4118",
      "READ",
      [
        "storage",
        "002bee36",
        null,
        "string"
      ]
    ],
    [
      "004f4118",
      "READ",
      [
        "storage",
        "002bee46",
        null,
        "string"
      ]
    ],
    [
      "004f411c",
      "READ",
      [
        "storage",
        "002c3230",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004f4118",
      "READ",
      [
        "storage",
        "002bfb44",
        null,
        "string"
      ]
    ],
    [
      "004f4118",
      "READ",
      [
        "storage",
        "002bfb54",
        null,
        "string"
      ]
    ],
    [
      "004f411c",
      "READ",
      [
        "storage",
        "002c3ee0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f1f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md#insn-004f1f40) · [`004f1ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md#insn-004f1ecc) · [`004f1ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ea8.md#insn-004f1ed8)
- 新版 [`004f4170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f40d8.md#insn-004f4170) · [`004f40fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f40d8.md#insn-004f40fc) · [`004f4108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f40d8.md#insn-004f4108)

~~~diff
- 004f1f40 ["INT_ADD", "register:40f0:8", ["const:4f1f40:8", "const:4:8"]]
- 004f1f40 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f4170 ["INT_ADD", "register:40f0:8", ["const:4f4170:8", "const:4:8"]]
+ 004f4170 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f1f40 bytes c09c1d94
+ 004f4170 bytes 7ca21d94
- 004f1ecc ["INT_ADD", "register:40f0:8", ["const:4f1ecc:8", "const:4:8"]]
- 004f1ecc ["CALL", null, ["callee:00c5cb40:8"]]
+ 004f40fc ["INT_ADD", "register:40f0:8", ["const:4f40fc:8", "const:4:8"]]
+ 004f40fc ["CALL", null, ["callee:00c5cb40:8"]]
- 004f1ecc bytes d59c1d94
+ 004f40fc bytes 91a21d94
- 004f1ed8 ["INT_ADD", "register:40f0:8", ["const:4f1ed8:8", "const:4:8"]]
- 004f1ed8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f4108 ["INT_ADD", "register:40f0:8", ["const:4f4108:8", "const:4:8"]]
+ 004f4108 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f1ed8 bytes ba9c1d94
+ 004f4108 bytes 76a21d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-014d33d5fa95982d11bfd51d18287365"></a>

### [`004f1f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md) → [`004f41c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f41c0.md) _ZN5Botan14Serialized_RNGC1Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 73.58% / 新版 73.58%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 7件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f41f4",
      "incomplete_value": true,
      "site": "004f41fc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f1fc4",
      "incomplete_value": true,
      "site": "004f1fcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f4230",
      "incomplete_value": true,
      "site": "004f423c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:ab0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f2000",
      "incomplete_value": true,
      "site": "004f200c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:e00:8"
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
      "definition_site": "004f422c",
      "incomplete_value": true,
      "site": "004f4240",
      "value": [
        "LOAD",
        "16",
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
                "const:20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f1ffc",
      "incomplete_value": true,
      "site": "004f2010",
      "value": [
        "LOAD",
        "16",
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
                "const:20:8"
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
      "004f41e4",
      "READ",
      [
        "storage",
        "00c9c348",
        null,
        "pointer"
      ]
    ],
    [
      "004f41fc",
      "DATA",
      [
        "storage",
        "00c68300",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "004f422c",
      "READ",
      [
        "storage",
        "002bb3c2",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004f41e4",
      "READ",
      [
        "storage",
        "00ca0068",
        null,
        "pointer"
      ]
    ],
    [
      "004f41fc",
      "DATA",
      [
        "storage",
        "00c6bc20",
        null,
        "undefined1[104]"
      ]
    ],
    [
      "004f422c",
      "READ",
      [
        "storage",
        "002bc0d5",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md#insn-004f205c) · [`004f1fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md#insn-004f1fa8) · [`004f1fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1f90.md#insn-004f1fb4)
- 新版 [`004f428c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f41c0.md#insn-004f428c) · [`004f41d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f41c0.md#insn-004f41d8) · [`004f41e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f41c0.md#insn-004f41e4)

~~~diff
- 004f205c ["INT_ADD", "register:40f0:8", ["const:4f205c:8", "const:4:8"]]
- 004f205c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f428c ["INT_ADD", "register:40f0:8", ["const:4f428c:8", "const:4:8"]]
+ 004f428c ["CALL", null, ["callee:00c5cb60:8"]]
- 004f205c bytes 799c1d94
+ 004f428c bytes 35a21d94
- 004f1fa8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004f41d8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 004f1fa8 bytes 483d00f0
+ 004f41d8 bytes 683d0090
- 004f1fb4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:348:8"]]
- 004f1fb4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f41e4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:68:8"]]
+ 004f41e4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f1fb4 bytes 08a541f9
+ 004f41e4 bytes 083540f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa925061d1e9c9693b15c9a3d8eb86bc"></a>

### [`004f21c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md) → [`004f43f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f43f8.md) _ZNK5Botan13RSA_PublicKey18estimated_strengthEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d090.md) [`00c5e300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e300.md)

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 89.29% / 新版 89.29%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "004f4458",
      "incomplete_value": true,
      "site": "004f4464",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f2228",
      "incomplete_value": true,
      "site": "004f2234",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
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
      "004f4418",
      "READ",
      [
        "storage",
        "002c43e8",
        null,
        "undefined8"
      ]
    ],
    [
      "004f4444",
      "READ",
      [
        "storage",
        "002c3f70",
        null,
        "undefined8"
      ]
    ],
    [
      "004f4450",
      "READ",
      [
        "storage",
        "002c4418",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004f4418",
      "READ",
      [
        "storage",
        "002c5090",
        null,
        "undefined8"
      ]
    ],
    [
      "004f4444",
      "READ",
      [
        "storage",
        "002c4c18",
        null,
        "undefined8"
      ]
    ],
    [
      "004f4450",
      "READ",
      [
        "storage",
        "002c50c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f21dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md#insn-004f21dc) · [`004f21e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md#insn-004f21e4) · [`004f21e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f21c8.md#insn-004f21e8)
- 新版 [`004f440c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f43f8.md#insn-004f440c) · [`004f4414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f43f8.md#insn-004f4414) · [`004f4418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f43f8.md#insn-004f4418)

~~~diff
- 004f21dc ["COPY", "register:0:8", ["register:4040:8"]]
- 004f21dc ["INT_ADD", "register:40f0:8", ["const:4f21dc:8", "const:4:8"]]
- 004f21dc ["CALLIND", null, ["register:0:8"]]
+ 004f440c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f440c ["INT_ADD", "register:40f0:8", ["const:4f440c:8", "const:4:8"]]
+ 004f440c ["CALLIND", null, ["register:0:8"]]
- 004f21dc bytes 00013fd6
+ 004f440c bytes 00013fd6
- 004f21e4 ["COPY", "register:4040:8", ["const:2c4000:8"]]
+ 004f4414 ["COPY", "register:4040:8", ["const:2c5000:8"]]
- 004f21e4 bytes 88eeffd0
+ 004f4414 bytes 88eeffb0
- 004f21e8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3e8:8"]]
- 004f21e8 ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
- 004f21e8 ["COPY", "register:5128:8", ["const:0:8"]]
- 004f21e8 ["COPY", "register:5130:8", ["const:0:8"]]
+ 004f4418 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:90:8"]]
+ 004f4418 ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f4418 ["COPY", "register:5128:8", ["const:0:8"]]
+ 004f4418 ["COPY", "register:5130:8", ["const:0:8"]]
- 004f21e8 bytes 09f541fd
+ 004f4418 bytes 094940fd
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8833b7aa00573a8b09497ff4308b4d25"></a>

### [`004f2238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md) → [`004f4468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4468.md) _ZTv0_n40_NK5Botan13RSA_PublicKey18estimated_strengthEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5a9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d090.md) [`00c5e300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e300.md)

変更の種類 constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 90.32% / 新版 90.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "004f44d4",
      "incomplete_value": true,
      "site": "004f44e0",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f22a4",
      "incomplete_value": true,
      "site": "004f22b0",
      "value": [
        "TRUNC",
        "8",
        [
          [
            "FLOAT_ADD",
            "8",
            [
              "LOAD",
              "FLOAT_MULT"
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
      "004f4494",
      "READ",
      [
        "storage",
        "002c43e8",
        null,
        "undefined8"
      ]
    ],
    [
      "004f44c0",
      "READ",
      [
        "storage",
        "002c3f70",
        null,
        "undefined8"
      ]
    ],
    [
      "004f44cc",
      "READ",
      [
        "storage",
        "002c4418",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004f4494",
      "READ",
      [
        "storage",
        "002c5090",
        null,
        "undefined8"
      ]
    ],
    [
      "004f44c0",
      "READ",
      [
        "storage",
        "002c4c18",
        null,
        "undefined8"
      ]
    ],
    [
      "004f44cc",
      "READ",
      [
        "storage",
        "002c50c0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f2258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md#insn-004f2258) · [`004f2260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md#insn-004f2260) · [`004f2264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2238.md#insn-004f2264)
- 新版 [`004f4488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4468.md#insn-004f4488) · [`004f4490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4468.md#insn-004f4490) · [`004f4494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4468.md#insn-004f4494)

~~~diff
- 004f2258 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2258 ["INT_ADD", "register:40f0:8", ["const:4f2258:8", "const:4:8"]]
- 004f2258 ["CALLIND", null, ["register:0:8"]]
+ 004f4488 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4488 ["INT_ADD", "register:40f0:8", ["const:4f4488:8", "const:4:8"]]
+ 004f4488 ["CALLIND", null, ["register:0:8"]]
- 004f2258 bytes 20013fd6
+ 004f4488 bytes 20013fd6
- 004f2260 ["COPY", "register:4040:8", ["const:2c4000:8"]]
+ 004f4490 ["COPY", "register:4040:8", ["const:2c5000:8"]]
- 004f2260 bytes 88eeffd0
+ 004f4490 bytes 88eeffb0
- 004f2264 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:3e8:8"]]
- 004f2264 ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
- 004f2264 ["COPY", "register:5128:8", ["const:0:8"]]
- 004f2264 ["COPY", "register:5130:8", ["const:0:8"]]
+ 004f4494 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:90:8"]]
+ 004f4494 ["LOAD", "register:5120:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f4494 ["COPY", "register:5128:8", ["const:0:8"]]
+ 004f4494 ["COPY", "register:5130:8", ["const:0:8"]]
- 004f2264 bytes 09f541fd
+ 004f4494 bytes 094940fd
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2216d7e0477f9dce5e64d419918690aa"></a>

### [`004f2570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md) → [`004f47a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f47a0.md) _ZN5Botan13RSA_PublicKeyC2ERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a30.md) [`00c59a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a40.md) [`00c59bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d350.md) [`00c5d360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d360.md) [`00c5d4d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d4d0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.40% / 新版 95.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f4884",
      "incomplete_value": true,
      "site": "004f4884",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f2654",
      "incomplete_value": true,
      "site": "004f2654",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f48c8",
      "incomplete_value": true,
      "site": "004f48c8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:388:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f2698",
      "incomplete_value": true,
      "site": "004f2698",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f4874",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f48b8",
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
      "004f4874",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f48b8",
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

- 旧版 [`004f2654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md#insn-004f2654) · [`004f2698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md#insn-004f2698) · [`004f25d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2570.md#insn-004f25d0)
- 新版 [`004f4884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f47a0.md#insn-004f4884) · [`004f48c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f47a0.md#insn-004f48c8) · [`004f4800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f47a0.md#insn-004f4800)

~~~diff
- 004f2654 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2654 ["INT_ADD", "register:40f0:8", ["const:4f2654:8", "const:4:8"]]
- 004f2654 ["CALLIND", null, ["register:0:8"]]
+ 004f4884 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4884 ["INT_ADD", "register:40f0:8", ["const:4f4884:8", "const:4:8"]]
+ 004f4884 ["CALLIND", null, ["register:0:8"]]
- 004f2654 bytes 20013fd6
+ 004f4884 bytes 20013fd6
- 004f2698 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2698 ["INT_ADD", "register:40f0:8", ["const:4f2698:8", "const:4:8"]]
- 004f2698 ["CALLIND", null, ["register:0:8"]]
+ 004f48c8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f48c8 ["INT_ADD", "register:40f0:8", ["const:4f48c8:8", "const:4:8"]]
+ 004f48c8 ["CALLIND", null, ["register:0:8"]]
- 004f2698 bytes 20013fd6
+ 004f48c8 bytes 20013fd6
- 004f25d0 ["INT_ADD", "register:40f0:8", ["const:4f25d0:8", "const:4:8"]]
- 004f25d0 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 004f4800 ["INT_ADD", "register:40f0:8", ["const:4f4800:8", "const:4:8"]]
+ 004f4800 ["CALL", null, ["callee:00c5d4d0:8"]]
- 004f25d0 bytes 789d1d94
+ 004f4800 bytes 34a31d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1db3806b5365cf9e7e5110a65174fe21"></a>

### [`004f287c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md) → [`004f4aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4aac.md) _ZNK5Botan14RSA_PrivateKey16private_key_bitsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.69% / 新版 96.69%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f4b38",
      "incomplete_value": true,
      "site": "004f4b38",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2908",
      "incomplete_value": true,
      "site": "004f2908",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 3,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f4c58",
      "incomplete_value": true,
      "site": "004f4c58",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2a28",
      "incomplete_value": true,
      "site": "004f2a28",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f4b28",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f4c48",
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
      "004f4b28",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f4c48",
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

- 旧版 [`004f2908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md#insn-004f2908) · [`004f2a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md#insn-004f2a28) · [`004f28c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f287c.md#insn-004f28c0)
- 新版 [`004f4b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4aac.md#insn-004f4b38) · [`004f4c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4aac.md#insn-004f4c58) · [`004f4af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4aac.md#insn-004f4af0)

~~~diff
- 004f2908 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2908 ["INT_ADD", "register:40f0:8", ["const:4f2908:8", "const:4:8"]]
- 004f2908 ["CALLIND", null, ["register:0:8"]]
+ 004f4b38 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4b38 ["INT_ADD", "register:40f0:8", ["const:4f4b38:8", "const:4:8"]]
+ 004f4b38 ["CALLIND", null, ["register:0:8"]]
- 004f2908 bytes 20013fd6
+ 004f4b38 bytes 20013fd6
- 004f2a28 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2a28 ["INT_ADD", "register:40f0:8", ["const:4f2a28:8", "const:4:8"]]
- 004f2a28 ["CALLIND", null, ["register:0:8"]]
+ 004f4c58 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4c58 ["INT_ADD", "register:40f0:8", ["const:4f4c58:8", "const:4:8"]]
+ 004f4c58 ["CALLIND", null, ["register:0:8"]]
- 004f2a28 bytes 20013fd6
+ 004f4c58 bytes 20013fd6
- 004f28c0 ["INT_ADD", "register:40f0:8", ["const:4f28c0:8", "const:4:8"]]
- 004f28c0 ["CALL", null, ["callee:00c5d300:8"]]
+ 004f4af0 ["INT_ADD", "register:40f0:8", ["const:4f4af0:8", "const:4:8"]]
+ 004f4af0 ["CALL", null, ["callee:00c5d300:8"]]
- 004f28c0 bytes 489c1d94
+ 004f4af0 bytes 04a21d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c3ad1a389f12b603a753a4e5697b6da"></a>

### [`004f2a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md) → [`004f4ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4ccc.md) _ZN5Botan14RSA_PrivateKeyC2ERKNS_19AlgorithmIdentifierERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 14件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.33% / 新版 94.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `call_target` 2件, `store_value` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f4e08",
      "incomplete_value": true,
      "site": "004f4e1c",
      "value": [
        "LOAD",
        "16",
        [
          [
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
      "definition_site": "004f2bd8",
      "incomplete_value": true,
      "site": "004f2bec",
      "value": [
        "LOAD",
        "16",
        [
          [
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
    "ordinal": 56,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f4e04",
      "incomplete_value": true,
      "site": "004f4e20",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b85:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f2bd4",
      "incomplete_value": true,
      "site": "004f2bf0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:dc6:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 57,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f4e04",
      "incomplete_value": true,
      "site": "004f4e20",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "004f2bd4",
      "incomplete_value": true,
      "site": "004f2bf0",
      "value": [
        "LOAD",
        "16",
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
    "ordinal": 58,
    "slot": 2
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f4e04",
      "READ",
      [
        "storage",
        "002b4dc6",
        null,
        "string"
      ]
    ],
    [
      "004f4e04",
      "READ",
      [
        "storage",
        "002b4dd6",
        null,
        "string"
      ]
    ],
    [
      "004f4e08",
      "READ",
      [
        "storage",
        "002c3330",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004f4e04",
      "READ",
      [
        "storage",
        "002b5b85",
        null,
        "string"
      ]
    ],
    [
      "004f4e04",
      "READ",
      [
        "storage",
        "002b5b95",
        null,
        "string"
      ]
    ],
    [
      "004f4e08",
      "READ",
      [
        "storage",
        "002c3fe0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f2cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md#insn-004f2cdc) · [`004f2d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md#insn-004f2d20) · [`004f2d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2a9c.md#insn-004f2d9c)
- 新版 [`004f4f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4ccc.md#insn-004f4f0c) · [`004f4f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4ccc.md#insn-004f4f50) · [`004f4fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4ccc.md#insn-004f4fcc)

~~~diff
- 004f2cdc ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2cdc ["INT_ADD", "register:40f0:8", ["const:4f2cdc:8", "const:4:8"]]
- 004f2cdc ["CALLIND", null, ["register:0:8"]]
+ 004f4f0c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4f0c ["INT_ADD", "register:40f0:8", ["const:4f4f0c:8", "const:4:8"]]
+ 004f4f0c ["CALLIND", null, ["register:0:8"]]
- 004f2cdc bytes 20013fd6
+ 004f4f0c bytes 20013fd6
- 004f2d20 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2d20 ["INT_ADD", "register:40f0:8", ["const:4f2d20:8", "const:4:8"]]
- 004f2d20 ["CALLIND", null, ["register:0:8"]]
+ 004f4f50 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f4f50 ["INT_ADD", "register:40f0:8", ["const:4f4f50:8", "const:4:8"]]
+ 004f4f50 ["CALLIND", null, ["register:0:8"]]
- 004f2d20 bytes 20013fd6
+ 004f4f50 bytes 20013fd6
- 004f2d9c ["INT_ADD", "register:40f0:8", ["const:4f2d9c:8", "const:4:8"]]
- 004f2d9c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f4fcc ["INT_ADD", "register:40f0:8", ["const:4f4fcc:8", "const:4:8"]]
+ 004f4fcc ["CALL", null, ["callee:00c5cb60:8"]]
- 004f2d9c bytes 29991d94
+ 004f4fcc bytes e59e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dbaf6bc6bbe9fc245516fcea8c05210"></a>

### [`004f2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md) → [`004f5080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5080.md) FUN_004f5080

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f50cc",
      "incomplete_value": true,
      "site": "004f50cc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2e9c",
      "incomplete_value": true,
      "site": "004f2e9c",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f50f8",
      "incomplete_value": true,
      "site": "004f50f8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f2ec8",
      "incomplete_value": true,
      "site": "004f2ec8",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f50bc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f50e8",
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
      "004f50bc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f50e8",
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

- 旧版 [`004f2e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md#insn-004f2e9c) · [`004f2ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md#insn-004f2ec8) · [`004f2e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2e50.md#insn-004f2e6c)
- 新版 [`004f50cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5080.md#insn-004f50cc) · [`004f50f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5080.md#insn-004f50f8) · [`004f509c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5080.md#insn-004f509c)

~~~diff
- 004f2e9c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2e9c ["INT_ADD", "register:40f0:8", ["const:4f2e9c:8", "const:4:8"]]
- 004f2e9c ["CALLIND", null, ["register:0:8"]]
+ 004f50cc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f50cc ["INT_ADD", "register:40f0:8", ["const:4f50cc:8", "const:4:8"]]
+ 004f50cc ["CALLIND", null, ["register:0:8"]]
- 004f2e9c bytes 20013fd6
+ 004f50cc bytes 20013fd6
- 004f2ec8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f2ec8 ["INT_ADD", "register:40f0:8", ["const:4f2ec8:8", "const:4:8"]]
- 004f2ec8 ["CALLIND", null, ["register:0:8"]]
+ 004f50f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f50f8 ["INT_ADD", "register:40f0:8", ["const:4f50f8:8", "const:4:8"]]
+ 004f50f8 ["CALLIND", null, ["register:0:8"]]
- 004f2ec8 bytes 20013fd6
+ 004f50f8 bytes 20013fd6
- 004f2e6c ["COPY", "register:40a8:8", ["const:c68000:8"]]
+ 004f509c ["COPY", "register:40a8:8", ["const:c6c000:8"]]
- 004f2e6c bytes b53b00d0
+ 004f509c bytes b53b00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2863236962a33e6dfee4d14acc708030"></a>

### [`004f2ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md) → [`004f5128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5128.md) _ZN5Botan14RSA_PrivateKeyC2ERKNS_6BigIntES3_S3_S3_S3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00545c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545c7c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d570.md) [`00c5d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d770.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.14% / 新版 93.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f52e0",
      "incomplete_value": true,
      "site": "004f52e0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f30b0",
      "incomplete_value": true,
      "site": "004f30b0",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 7,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f5350",
      "incomplete_value": true,
      "site": "004f5350",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f3120",
      "incomplete_value": true,
      "site": "004f3120",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 12,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f53c8",
      "incomplete_value": true,
      "site": "004f53c8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f3198",
      "incomplete_value": true,
      "site": "004f3198",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f52d0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f5340",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f53b8",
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
      "004f52d0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f5340",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f53b8",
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

- 旧版 [`004f30b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md#insn-004f30b0) · [`004f3120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md#insn-004f3120) · [`004f3198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2ef8.md#insn-004f3198)
- 新版 [`004f52e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5128.md#insn-004f52e0) · [`004f5350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5128.md#insn-004f5350) · [`004f53c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5128.md#insn-004f53c8)

~~~diff
- 004f30b0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f30b0 ["INT_ADD", "register:40f0:8", ["const:4f30b0:8", "const:4:8"]]
- 004f30b0 ["CALLIND", null, ["register:0:8"]]
+ 004f52e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f52e0 ["INT_ADD", "register:40f0:8", ["const:4f52e0:8", "const:4:8"]]
+ 004f52e0 ["CALLIND", null, ["register:0:8"]]
- 004f30b0 bytes 20013fd6
+ 004f52e0 bytes 20013fd6
- 004f3120 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f3120 ["INT_ADD", "register:40f0:8", ["const:4f3120:8", "const:4:8"]]
- 004f3120 ["CALLIND", null, ["register:0:8"]]
+ 004f5350 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f5350 ["INT_ADD", "register:40f0:8", ["const:4f5350:8", "const:4:8"]]
+ 004f5350 ["CALLIND", null, ["register:0:8"]]
- 004f3120 bytes 20013fd6
+ 004f5350 bytes 20013fd6
- 004f3198 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f3198 ["INT_ADD", "register:40f0:8", ["const:4f3198:8", "const:4:8"]]
- 004f3198 ["CALLIND", null, ["register:0:8"]]
+ 004f53c8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f53c8 ["INT_ADD", "register:40f0:8", ["const:4f53c8:8", "const:4:8"]]
+ 004f53c8 ["CALLIND", null, ["register:0:8"]]
- 004f3198 bytes 20013fd6
+ 004f53c8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7a0761a2361960d2ca3d9ec9aafddc3"></a>

### [`004f3708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md) → [`004f5938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5938.md) _ZN5Botan14RSA_PrivateKeyC1ERKNS_6BigIntES3_S3_S3_S3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00545c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545c7c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d570.md) [`00c5d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d770.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.73% / 新版 91.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 14件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f59a4",
      "incomplete_value": true,
      "site": "004f59a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f3774",
      "incomplete_value": true,
      "site": "004f3774",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:1a0:8"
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
      "definition_site": "004f599c",
      "incomplete_value": true,
      "site": "004f59b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004f376c",
      "incomplete_value": true,
      "site": "004f3788",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 22,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f5abc",
      "incomplete_value": true,
      "site": "004f5abc",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f388c",
      "incomplete_value": true,
      "site": "004f388c",
      "value": [
        "LOAD",
        "8",
        [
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
      "004f5968",
      "READ",
      [
        "storage",
        "00c9c310",
        null,
        "pointer"
      ]
    ],
    [
      "004f59a4",
      "DATA",
      [
        "storage",
        "00c685e8",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004f59b8",
      "DATA",
      [
        "storage",
        "00c684c8",
        null,
        "undefined1[528]"
      ]
    ]
  ],
  "added": [
    [
      "004f5968",
      "READ",
      [
        "storage",
        "00ca0030",
        null,
        "pointer"
      ]
    ],
    [
      "004f59a4",
      "DATA",
      [
        "storage",
        "00c6bf08",
        null,
        "undefined1[528]"
      ]
    ],
    [
      "004f59b8",
      "DATA",
      [
        "storage",
        "00c6bde8",
        null,
        "undefined1[528]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f388c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md#insn-004f388c) · [`004f38fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md#insn-004f38fc) · [`004f3974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3708.md#insn-004f3974)
- 新版 [`004f5abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5938.md#insn-004f5abc) · [`004f5b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5938.md#insn-004f5b2c) · [`004f5ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f5/004f5938.md#insn-004f5ba4)

~~~diff
- 004f388c ["COPY", "register:0:8", ["register:4048:8"]]
- 004f388c ["INT_ADD", "register:40f0:8", ["const:4f388c:8", "const:4:8"]]
- 004f388c ["CALLIND", null, ["register:0:8"]]
+ 004f5abc ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f5abc ["INT_ADD", "register:40f0:8", ["const:4f5abc:8", "const:4:8"]]
+ 004f5abc ["CALLIND", null, ["register:0:8"]]
- 004f388c bytes 20013fd6
+ 004f5abc bytes 20013fd6
- 004f38fc ["COPY", "register:0:8", ["register:4048:8"]]
- 004f38fc ["INT_ADD", "register:40f0:8", ["const:4f38fc:8", "const:4:8"]]
- 004f38fc ["CALLIND", null, ["register:0:8"]]
+ 004f5b2c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f5b2c ["INT_ADD", "register:40f0:8", ["const:4f5b2c:8", "const:4:8"]]
+ 004f5b2c ["CALLIND", null, ["register:0:8"]]
- 004f38fc bytes 20013fd6
+ 004f5b2c bytes 20013fd6
- 004f3974 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f3974 ["INT_ADD", "register:40f0:8", ["const:4f3974:8", "const:4:8"]]
- 004f3974 ["CALLIND", null, ["register:0:8"]]
+ 004f5ba4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f5ba4 ["INT_ADD", "register:40f0:8", ["const:4f5ba4:8", "const:4:8"]]
+ 004f5ba4 ["CALLIND", null, ["register:0:8"]]
- 004f3974 bytes 20013fd6
+ 004f5ba4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c9928f8b98f55b9a6b23a7ee94a66a7"></a>

### [`004f3ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md) → [`004f6114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6114.md) _ZN5Botan14RSA_PrivateKeyC2ERNS_21RandomNumberGeneratorEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 17件 [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 17件 [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.22% / 新版 99.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 17件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f62b4",
      "incomplete_value": true,
      "site": "004f62b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f4084",
      "incomplete_value": true,
      "site": "004f4084",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f6358",
      "incomplete_value": true,
      "site": "004f6358",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f4128",
      "incomplete_value": true,
      "site": "004f4128",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f6454",
      "incomplete_value": true,
      "site": "004f6454",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f4224",
      "incomplete_value": true,
      "site": "004f4224",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004f62a4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f6348",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f6444",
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
      "004f62a4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f6348",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f6444",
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

- 旧版 [`004f4084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md#insn-004f4084) · [`004f4128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md#insn-004f4128) · [`004f4224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f3/004f3ee4.md#insn-004f4224)
- 新版 [`004f62b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6114.md#insn-004f62b4) · [`004f6358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6114.md#insn-004f6358) · [`004f6454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6114.md#insn-004f6454)

~~~diff
- 004f4084 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4084 ["INT_ADD", "register:40f0:8", ["const:4f4084:8", "const:4:8"]]
- 004f4084 ["CALLIND", null, ["register:0:8"]]
+ 004f62b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f62b4 ["INT_ADD", "register:40f0:8", ["const:4f62b4:8", "const:4:8"]]
+ 004f62b4 ["CALLIND", null, ["register:0:8"]]
- 004f4084 bytes 20013fd6
+ 004f62b4 bytes 20013fd6
- 004f4128 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4128 ["INT_ADD", "register:40f0:8", ["const:4f4128:8", "const:4:8"]]
- 004f4128 ["CALLIND", null, ["register:0:8"]]
+ 004f6358 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f6358 ["INT_ADD", "register:40f0:8", ["const:4f6358:8", "const:4:8"]]
+ 004f6358 ["CALLIND", null, ["register:0:8"]]
- 004f4128 bytes 20013fd6
+ 004f6358 bytes 20013fd6
- 004f4224 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4224 ["INT_ADD", "register:40f0:8", ["const:4f4224:8", "const:4:8"]]
- 004f4224 ["CALLIND", null, ["register:0:8"]]
+ 004f6454 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f6454 ["INT_ADD", "register:40f0:8", ["const:4f6454:8", "const:4:8"]]
+ 004f6454 ["CALLIND", null, ["register:0:8"]]
- 004f4224 bytes 20013fd6
+ 004f6454 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ed2d3e9f9bbf2fb742dce5c17860482"></a>

### [`004f4b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md) → [`004f6d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6d7c.md) _ZNK5Botan14RSA_PrivateKey9check_keyERNS_21RandomNumberGeneratorEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5aa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa80.md) · 呼出先 13件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md)
- 新版 呼出元 1件 [`00c5e3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e3a0.md) · 呼出先 13件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d570.md) [`00c5d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d770.md)

変更の種類 call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.60% / 新版 95.60%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 5件, `store_value` 2件

アドレスに依存する影響 `call_target` 16件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f7450",
      "incomplete_value": true,
      "site": "004f7450",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:884:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5220",
      "incomplete_value": true,
      "site": "004f5220",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bcd:8"
              ]
            ]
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
      "definition_site": "004f7454",
      "incomplete_value": true,
      "site": "004f7454",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004f5224",
      "incomplete_value": true,
      "site": "004f5224",
      "value": [
        "LOAD",
        "8",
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
    "ordinal": 35,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004f6eb4",
      "incomplete_value": true,
      "site": "004f6eb4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004f4c84",
      "incomplete_value": true,
      "site": "004f4c84",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 12,
    "slot": 0
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004f6ea4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f6ed0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004f6efc",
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
      "004f6ea4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f6ed0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004f6efc",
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

- 旧版 [`004f4c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md#insn-004f4c84) · [`004f4cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md#insn-004f4cb0) · [`004f4cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f4/004f4b4c.md#insn-004f4cdc)
- 新版 [`004f6eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6d7c.md#insn-004f6eb4) · [`004f6ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6d7c.md#insn-004f6ee0) · [`004f6f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f6/004f6d7c.md#insn-004f6f0c)

~~~diff
- 004f4c84 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4c84 ["INT_ADD", "register:40f0:8", ["const:4f4c84:8", "const:4:8"]]
- 004f4c84 ["CALLIND", null, ["register:0:8"]]
+ 004f6eb4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f6eb4 ["INT_ADD", "register:40f0:8", ["const:4f6eb4:8", "const:4:8"]]
+ 004f6eb4 ["CALLIND", null, ["register:0:8"]]
- 004f4c84 bytes 20013fd6
+ 004f6eb4 bytes 20013fd6
- 004f4cb0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4cb0 ["INT_ADD", "register:40f0:8", ["const:4f4cb0:8", "const:4:8"]]
- 004f4cb0 ["CALLIND", null, ["register:0:8"]]
+ 004f6ee0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f6ee0 ["INT_ADD", "register:40f0:8", ["const:4f6ee0:8", "const:4:8"]]
+ 004f6ee0 ["CALLIND", null, ["register:0:8"]]
- 004f4cb0 bytes 20013fd6
+ 004f6ee0 bytes 20013fd6
- 004f4cdc ["COPY", "register:0:8", ["register:4048:8"]]
- 004f4cdc ["INT_ADD", "register:40f0:8", ["const:4f4cdc:8", "const:4:8"]]
- 004f4cdc ["CALLIND", null, ["register:0:8"]]
+ 004f6f0c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f6f0c ["INT_ADD", "register:40f0:8", ["const:4f6f0c:8", "const:4:8"]]
+ 004f6f0c ["CALLIND", null, ["register:0:8"]]
- 004f4cdc bytes 20013fd6
+ 004f6f0c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-01cd24d164c82f53351987e7c3101ed1"></a>

### [`004f5418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md) → [`004f7648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7648.md) _ZNK5Botan13RSA_PublicKey20create_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorI

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa90.md) · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md)
- 新版 呼出元 1件 [`00c5e3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e3b0.md) · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.01% / 新版 97.01%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f76dc",
      "incomplete_value": true,
      "site": "004f76e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f54ac",
      "incomplete_value": true,
      "site": "004f54b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:200:8"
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
      "definition_site": "004f76d8",
      "incomplete_value": false,
      "site": "004f76e4",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f54a8",
      "incomplete_value": false,
      "site": "004f54b4",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f7740",
      "incomplete_value": true,
      "site": "004f774c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5510",
      "incomplete_value": true,
      "site": "004f551c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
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
      "004f76d8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f76dc",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004f76dc",
      "PARAM",
      [
        "storage",
        "00c67d48",
        "_ZTIN5Botan19Algorithm_Not_FoundE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004f76d8",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004f76dc",
      "READ",
      [
        "storage",
        "00c9ff20",
        null,
        "pointer"
      ]
    ],
    [
      "004f76dc",
      "PARAM",
      [
        "storage",
        "00c6b668",
        "_ZTIN5Botan19Algorithm_Not_FoundE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f54b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md#insn-004f54b4) · [`004f551c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md#insn-004f551c) · [`004f5480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5418.md#insn-004f5480)
- 新版 [`004f76e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7648.md#insn-004f76e4) · [`004f774c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7648.md#insn-004f774c) · [`004f76b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7648.md#insn-004f76b0)

~~~diff
- 004f54b4 ["INT_ADD", "register:40f0:8", ["const:4f54b4:8", "const:4:8"]]
- 004f54b4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f76e4 ["INT_ADD", "register:40f0:8", ["const:4f76e4:8", "const:4:8"]]
+ 004f76e4 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f54b4 bytes 638f1d94
+ 004f76e4 bytes 1f951d94
- 004f551c ["INT_ADD", "register:40f0:8", ["const:4f551c:8", "const:4:8"]]
- 004f551c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f774c ["INT_ADD", "register:40f0:8", ["const:4f774c:8", "const:4:8"]]
+ 004f774c ["CALL", null, ["callee:00c5cb60:8"]]
- 004f551c bytes 498f1d94
+ 004f774c bytes 05951d94
- 004f5480 ["INT_ADD", "register:40f0:8", ["const:4f5480:8", "const:4:8"]]
- 004f5480 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004f76b0 ["INT_ADD", "register:40f0:8", ["const:4f76b0:8", "const:4:8"]]
+ 004f76b0 ["CALL", null, ["callee:00c5cb40:8"]]
- 004f5480 bytes 688f1d94
+ 004f76b0 bytes 24951d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29e8319bfc3aceef26de1d9e7274ea62"></a>

### [`004f5590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md) → [`004f77c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f77c0.md) _ZNK5Botan13RSA_PublicKey24create_kem_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9alloca

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5aab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aab0.md) · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5e3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e3d0.md) · 呼出先 8件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.98% / 新版 93.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f7844",
      "incomplete_value": false,
      "site": "004f7844",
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
            "const:b68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5614",
      "incomplete_value": false,
      "site": "004f5614",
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
            "const:248:8"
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
      "definition_site": "004f786c",
      "incomplete_value": false,
      "site": "004f7874",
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
            "const:b38:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f563c",
      "incomplete_value": false,
      "site": "004f5644",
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
            "const:218:8"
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
      "definition_site": "004f78f8",
      "incomplete_value": true,
      "site": "004f7904",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f56c8",
      "incomplete_value": true,
      "site": "004f56d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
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
      "004f7844",
      "DATA",
      [
        "storage",
        "00c68248",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7874",
      "DATA",
      [
        "storage",
        "00c6b218",
        null,
        "undefined *"
      ]
    ],
    [
      "004f78f4",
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
      "004f7844",
      "DATA",
      [
        "storage",
        "00c6bb68",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7874",
      "DATA",
      [
        "storage",
        "00c6eb38",
        null,
        "undefined *"
      ]
    ],
    [
      "004f78f4",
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

- 旧版 [`004f56d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md#insn-004f56d4) · [`004f5604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md#insn-004f5604) · [`004f560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5590.md#insn-004f560c)
- 新版 [`004f7904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f77c0.md#insn-004f7904) · [`004f7834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f77c0.md#insn-004f7834) · [`004f783c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f77c0.md#insn-004f783c)

~~~diff
- 004f56d4 ["INT_ADD", "register:40f0:8", ["const:4f56d4:8", "const:4:8"]]
- 004f56d4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f7904 ["INT_ADD", "register:40f0:8", ["const:4f7904:8", "const:4:8"]]
+ 004f7904 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f56d4 bytes db8e1d94
+ 004f7904 bytes 97941d94
- 004f5604 ["INT_ADD", "register:40f0:8", ["const:4f5604:8", "const:4:8"]]
- 004f5604 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f7834 ["INT_ADD", "register:40f0:8", ["const:4f7834:8", "const:4:8"]]
+ 004f7834 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f5604 bytes ef8e1d94
+ 004f7834 bytes ab941d94
- 004f560c ["COPY", "register:40c0:8", ["const:c68000:8"]]
+ 004f783c ["COPY", "register:40c0:8", ["const:c6b000:8"]]
- 004f560c bytes 983b00f0
+ 004f783c bytes b83b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77663d002fd5b7d609987e129dc4150f"></a>

### [`004f5770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md) → [`004f79a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f79a0.md) _ZNK5Botan13RSA_PublicKey22create_verification_opERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5aac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aac0.md) · 呼出先 8件 [`004eb7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb7d8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5e3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e3e0.md) · 呼出先 8件 [`004eda08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004eda08.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.25% / 新版 96.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f7a40",
      "incomplete_value": false,
      "site": "004f7a48",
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
            "const:ba0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5810",
      "incomplete_value": false,
      "site": "004f5818",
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
            "const:280:8"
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
      "definition_site": "004f7acc",
      "incomplete_value": true,
      "site": "004f7ad8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f589c",
      "incomplete_value": true,
      "site": "004f58a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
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
      "definition_site": "004f7ac8",
      "incomplete_value": false,
      "site": "004f7ad8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f5898",
      "incomplete_value": false,
      "site": "004f58a8",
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
      "004f7a48",
      "DATA",
      [
        "storage",
        "00c6b280",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7ac8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f7acc",
      "READ",
      [
        "storage",
        "00c9c350",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f7a48",
      "DATA",
      [
        "storage",
        "00c6eba0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7ac8",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004f7acc",
      "READ",
      [
        "storage",
        "00ca0070",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f58a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md#insn-004f58a8) · [`004f57e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md#insn-004f57e4) · [`004f57f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5770.md#insn-004f57f0)
- 新版 [`004f7ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f79a0.md#insn-004f7ad8) · [`004f7a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f79a0.md#insn-004f7a14) · [`004f7a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f79a0.md#insn-004f7a20)

~~~diff
- 004f58a8 ["INT_ADD", "register:40f0:8", ["const:4f58a8:8", "const:4:8"]]
- 004f58a8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f7ad8 ["INT_ADD", "register:40f0:8", ["const:4f7ad8:8", "const:4:8"]]
+ 004f7ad8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f58a8 bytes 668e1d94
+ 004f7ad8 bytes 22941d94
- 004f57e4 ["INT_ADD", "register:40f0:8", ["const:4f57e4:8", "const:4:8"]]
- 004f57e4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f7a14 ["INT_ADD", "register:40f0:8", ["const:4f7a14:8", "const:4:8"]]
+ 004f7a14 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f57e4 bytes 778e1d94
+ 004f7a14 bytes 33941d94
- 004f57f0 ["INT_ADD", "register:40f0:8", ["const:4f57f0:8", "const:4:8"]]
- 004f57f0 ["CALL", null, ["callee:004eda08:8"]]
+ 004f7a20 ["INT_ADD", "register:40f0:8", ["const:4f7a20:8", "const:4:8"]]
+ 004f7a20 ["CALL", null, ["callee:004eda08:8"]]
- 004f57f0 bytes fad7ff97
+ 004f7a20 bytes fad7ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1ffe41e981b6702338ff99d44d2defc"></a>

### [`004f5928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md) → [`004f7b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7b58.md) _ZNK5Botan14RSA_PrivateKey20create_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocator

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.92% / 新版 96.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f7bf0",
      "incomplete_value": true,
      "site": "004f7bf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f20:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f59c0",
      "incomplete_value": true,
      "site": "004f59c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:200:8"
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
      "definition_site": "004f7bec",
      "incomplete_value": false,
      "site": "004f7bf8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f59bc",
      "incomplete_value": false,
      "site": "004f59c8",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 2,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004f7c48",
      "incomplete_value": true,
      "site": "004f7c54",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5a18",
      "incomplete_value": true,
      "site": "004f5a24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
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
      "004f7bec",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004f7bf0",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004f7bf0",
      "PARAM",
      [
        "storage",
        "00c67d48",
        "_ZTIN5Botan19Algorithm_Not_FoundE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004f7bec",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004f7bf0",
      "READ",
      [
        "storage",
        "00c9ff20",
        null,
        "pointer"
      ]
    ],
    [
      "004f7bf0",
      "PARAM",
      [
        "storage",
        "00c6b668",
        "_ZTIN5Botan19Algorithm_Not_FoundE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f59c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md#insn-004f59c8) · [`004f5a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md#insn-004f5a24) · [`004f5994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5928.md#insn-004f5994)
- 新版 [`004f7bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7b58.md#insn-004f7bf8) · [`004f7c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7b58.md#insn-004f7c54) · [`004f7bc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7b58.md#insn-004f7bc4)

~~~diff
- 004f59c8 ["INT_ADD", "register:40f0:8", ["const:4f59c8:8", "const:4:8"]]
- 004f59c8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f7bf8 ["INT_ADD", "register:40f0:8", ["const:4f7bf8:8", "const:4:8"]]
+ 004f7bf8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f59c8 bytes 1e8e1d94
+ 004f7bf8 bytes da931d94
- 004f5a24 ["INT_ADD", "register:40f0:8", ["const:4f5a24:8", "const:4:8"]]
- 004f5a24 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f7c54 ["INT_ADD", "register:40f0:8", ["const:4f7c54:8", "const:4:8"]]
+ 004f7c54 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f5a24 bytes 078e1d94
+ 004f7c54 bytes c3931d94
- 004f5994 ["INT_ADD", "register:40f0:8", ["const:4f5994:8", "const:4:8"]]
- 004f5994 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004f7bc4 ["INT_ADD", "register:40f0:8", ["const:4f7bc4:8", "const:4:8"]]
+ 004f7bc4 ["CALL", null, ["callee:00c5cb40:8"]]
- 004f5994 bytes 238e1d94
+ 004f7bc4 bytes df931d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99cda9c51ee9dced1771a85c5e466258"></a>

### [`004f5a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md) → [`004f7ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7ca8.md) _ZNK5Botan14RSA_PrivateKey24create_kem_decryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9alloc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00537a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537a84.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00539cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00539/00539cb4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.98% / 新版 93.98%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f7d34",
      "incomplete_value": false,
      "site": "004f7d34",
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
            "const:b98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5b04",
      "incomplete_value": false,
      "site": "004f5b04",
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
            "const:278:8"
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
      "definition_site": "004f7d58",
      "incomplete_value": false,
      "site": "004f7d60",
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
            "const:e00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5b28",
      "incomplete_value": false,
      "site": "004f5b30",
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
            "const:4e0:8"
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
      "definition_site": "004f7de0",
      "incomplete_value": true,
      "site": "004f7dec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5bb0",
      "incomplete_value": true,
      "site": "004f5bbc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
              ]
            ]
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
      "004f7d34",
      "DATA",
      [
        "storage",
        "00c68278",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7d60",
      "DATA",
      [
        "storage",
        "00c6b4e0",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7db4",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "dword"
      ]
    ]
  ],
  "added": [
    [
      "004f7d34",
      "DATA",
      [
        "storage",
        "00c6bb98",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7d60",
      "DATA",
      [
        "storage",
        "00c6ee00",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7db4",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "byte[75]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f5bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md#insn-004f5bbc) · [`004f5af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md#insn-004f5af4) · [`004f5afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5a78.md#insn-004f5afc)
- 新版 [`004f7dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7ca8.md#insn-004f7dec) · [`004f7d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7ca8.md#insn-004f7d24) · [`004f7d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7ca8.md#insn-004f7d2c)

~~~diff
- 004f5bbc ["INT_ADD", "register:40f0:8", ["const:4f5bbc:8", "const:4:8"]]
- 004f5bbc ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f7dec ["INT_ADD", "register:40f0:8", ["const:4f7dec:8", "const:4:8"]]
+ 004f7dec ["CALL", null, ["callee:00c5cb60:8"]]
- 004f5bbc bytes a18d1d94
+ 004f7dec bytes 5d931d94
- 004f5af4 ["INT_ADD", "register:40f0:8", ["const:4f5af4:8", "const:4:8"]]
- 004f5af4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f7d24 ["INT_ADD", "register:40f0:8", ["const:4f7d24:8", "const:4:8"]]
+ 004f7d24 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f5af4 bytes b38d1d94
+ 004f7d24 bytes 6f931d94
- 004f5afc ["COPY", "register:40c8:8", ["const:c68000:8"]]
+ 004f7d2c ["COPY", "register:40c8:8", ["const:c6b000:8"]]
- 004f5afc bytes 993b00f0
+ 004f7d2c bytes b93b0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2354f1faee5f25cb697827b509232075"></a>

### [`004f5c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md) → [`004f7e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7e70.md) _ZNK5Botan14RSA_PrivateKey19create_signature_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorI

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`004eb494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004eb494.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00537a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537a84.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004ed6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ed/004ed6c4.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00539cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00539/00539cb4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.10% / 新版 96.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004f7f0c",
      "incomplete_value": false,
      "site": "004f7f14",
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
            "const:e68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5cdc",
      "incomplete_value": false,
      "site": "004f5ce4",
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
            "const:548:8"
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
      "definition_site": "004f7f90",
      "incomplete_value": true,
      "site": "004f7f9c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:70:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f5d60",
      "incomplete_value": true,
      "site": "004f5d6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:350:8"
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
      "definition_site": "004f7f8c",
      "incomplete_value": false,
      "site": "004f7f9c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f5d5c",
      "incomplete_value": false,
      "site": "004f5d6c",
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
      "004f7f14",
      "DATA",
      [
        "storage",
        "00c6b548",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7f64",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "dword"
      ]
    ],
    [
      "004f7f8c",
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
      "004f7f14",
      "DATA",
      [
        "storage",
        "00c6ee68",
        null,
        "undefined *"
      ]
    ],
    [
      "004f7f64",
      "DATA",
      [
        "storage",
        "00415352",
        null,
        "byte[75]"
      ]
    ],
    [
      "004f7f8c",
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

- 旧版 [`004f5d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md#insn-004f5d6c) · [`004f5cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md#insn-004f5cb8) · [`004f5cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5c40.md#insn-004f5cc4)
- 新版 [`004f7f9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7e70.md#insn-004f7f9c) · [`004f7ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7e70.md#insn-004f7ee8) · [`004f7ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f7e70.md#insn-004f7ef4)

~~~diff
- 004f5d6c ["INT_ADD", "register:40f0:8", ["const:4f5d6c:8", "const:4:8"]]
- 004f5d6c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004f7f9c ["INT_ADD", "register:40f0:8", ["const:4f7f9c:8", "const:4:8"]]
+ 004f7f9c ["CALL", null, ["callee:00c5cb60:8"]]
- 004f5d6c bytes 358d1d94
+ 004f7f9c bytes f1921d94
- 004f5cb8 ["INT_ADD", "register:40f0:8", ["const:4f5cb8:8", "const:4:8"]]
- 004f5cb8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f7ee8 ["INT_ADD", "register:40f0:8", ["const:4f7ee8:8", "const:4:8"]]
+ 004f7ee8 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f5cb8 bytes 428d1d94
+ 004f7ee8 bytes fe921d94
- 004f5cc4 ["INT_ADD", "register:40f0:8", ["const:4f5cc4:8", "const:4:8"]]
- 004f5cc4 ["CALL", null, ["callee:004ed6c4:8"]]
+ 004f7ef4 ["INT_ADD", "register:40f0:8", ["const:4f7ef4:8", "const:4:8"]]
+ 004f7ef4 ["CALL", null, ["callee:004ed6c4:8"]]
- 004f5cc4 bytes f4d5ff97
+ 004f7ef4 bytes f4d5ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34b1b6e207849fab0d762bd71ef8e42e"></a>

### [`004f5dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md) → [`004f8004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8004.md) _ZNK5Botan7SHA_16010copy_stateEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f8038",
      "incomplete_value": true,
      "site": "004f803c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f5e08",
      "incomplete_value": true,
      "site": "004f5e0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f8064",
      "incomplete_value": true,
      "site": "004f806c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f5e34",
      "incomplete_value": true,
      "site": "004f5e3c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004f802c",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004f803c",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f8054",
      "READ",
      [
        "storage",
        "00c9c270",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f802c",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ],
    [
      "004f803c",
      "DATA",
      [
        "storage",
        "00c6b928",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f8054",
      "READ",
      [
        "storage",
        "00c9ff90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f5df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md#insn-004f5df0) · [`004f5df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md#insn-004f5df4) · [`004f5dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5dd4.md#insn-004f5dfc)
- 新版 [`004f8020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8004.md#insn-004f8020) · [`004f8024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8004.md#insn-004f8024) · [`004f802c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8004.md#insn-004f802c)

~~~diff
- 004f5df0 ["INT_ADD", "register:40f0:8", ["const:4f5df0:8", "const:4:8"]]
- 004f5df0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f8020 ["INT_ADD", "register:40f0:8", ["const:4f8020:8", "const:4:8"]]
+ 004f8020 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f5df0 bytes f48c1d94
+ 004f8020 bytes b0921d94
- 004f5df4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004f8024 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004f5df4 bytes 283d00f0
+ 004f8024 bytes 283d00f0
- 004f5dfc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
- 004f5dfc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f802c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f88:8"]]
+ 004f802c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f5dfc bytes 083541f9
+ 004f802c bytes 08c547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4e5f92d5834be8ce6089bc630864bdb"></a>

### [`004f6ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6ccc.md) → [`004f8efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8efc.md) _ZN5Botan7SHA_1605clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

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
      "definition_site": "004f8f44",
      "incomplete_value": true,
      "site": "004f8f50",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:b0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f6d14",
      "incomplete_value": true,
      "site": "004f6d20",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:400:8"
              ]
            ]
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
      "004f8f44",
      "READ",
      [
        "storage",
        "002c2400",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004f8f44",
      "READ",
      [
        "storage",
        "002c30b0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f6cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6ccc.md#insn-004f6cf0) · [`004f6d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6ccc.md#insn-004f6d08) · [`004f6d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6ccc.md#insn-004f6d0c)
- 新版 [`004f8f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8efc.md#insn-004f8f20) · [`004f8f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8efc.md#insn-004f8f38) · [`004f8f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8efc.md#insn-004f8f3c)

~~~diff
- 004f6cf0 ["INT_ADD", "register:40f0:8", ["const:4f6cf0:8", "const:4:8"]]
- 004f6cf0 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004f8f20 ["INT_ADD", "register:40f0:8", ["const:4f8f20:8", "const:4:8"]]
+ 004f8f20 ["CALL", null, ["callee:00c5cce0:8"]]
- 004f6cf0 bytes b4891d94
+ 004f8f20 bytes 708f1d94
- 004f6d08 ["INT_ADD", "register:40f0:8", ["const:4f6d08:8", "const:4:8"]]
- 004f6d08 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004f8f38 ["INT_ADD", "register:40f0:8", ["const:4f8f38:8", "const:4:8"]]
+ 004f8f38 ["CALL", null, ["callee:00c5cce0:8"]]
- 004f6d08 bytes ae891d94
+ 004f8f38 bytes 6a8f1d94
- 004f6d0c ["COPY", "register:4040:8", ["const:2c2000:8"]]
+ 004f8f3c ["COPY", "register:4040:8", ["const:2c3000:8"]]
- 004f6d0c bytes 68eeff90
+ 004f8f3c bytes 48eefff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dffdf827e78075fc93fad0319b9dd7d"></a>

### [`004f6d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md) → [`004f8f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8f64.md) _ZNK5Botan7SHA_22410copy_stateEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f8f98",
      "incomplete_value": true,
      "site": "004f8f9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f6d68",
      "incomplete_value": true,
      "site": "004f6d6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f8fc4",
      "incomplete_value": true,
      "site": "004f8fcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f6d94",
      "incomplete_value": true,
      "site": "004f6d9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004f8f8c",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004f8f9c",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f8fb4",
      "READ",
      [
        "storage",
        "00c9c278",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f8f8c",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ],
    [
      "004f8f9c",
      "DATA",
      [
        "storage",
        "00c6b928",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f8fb4",
      "READ",
      [
        "storage",
        "00c9ff98",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f6d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md#insn-004f6d50) · [`004f6d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md#insn-004f6d54) · [`004f6d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6d34.md#insn-004f6d5c)
- 新版 [`004f8f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8f64.md#insn-004f8f80) · [`004f8f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8f64.md#insn-004f8f84) · [`004f8f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f8f64.md#insn-004f8f8c)

~~~diff
- 004f6d50 ["INT_ADD", "register:40f0:8", ["const:4f6d50:8", "const:4:8"]]
- 004f6d50 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f8f80 ["INT_ADD", "register:40f0:8", ["const:4f8f80:8", "const:4:8"]]
+ 004f8f80 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f6d50 bytes 1c891d94
+ 004f8f80 bytes d88e1d94
- 004f6d54 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004f8f84 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004f6d54 bytes 283d00d0
+ 004f8f84 bytes 283d00f0
- 004f6d5c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
- 004f6d5c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f8f8c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f88:8"]]
+ 004f8f8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f6d5c bytes 083541f9
+ 004f8f8c bytes 08c547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cb2acd42fc58a97d20678d60e9d0a7c"></a>

### [`004f6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md) → [`004f9018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f9/004f9018.md) _ZNK5Botan7SHA_25610copy_stateEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/0053651c.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053874c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053874c.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 83.33% / 新版 83.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004f904c",
      "incomplete_value": true,
      "site": "004f9050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f6e1c",
      "incomplete_value": true,
      "site": "004f6e20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f9078",
      "incomplete_value": true,
      "site": "004f9080",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f6e48",
      "incomplete_value": true,
      "site": "004f6e50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004f9040",
      "READ",
      [
        "storage",
        "00c9c268",
        null,
        "pointer"
      ]
    ],
    [
      "004f9050",
      "DATA",
      [
        "storage",
        "00c68008",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f9068",
      "READ",
      [
        "storage",
        "00c9c280",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004f9040",
      "READ",
      [
        "storage",
        "00c9ff88",
        null,
        "pointer"
      ]
    ],
    [
      "004f9050",
      "DATA",
      [
        "storage",
        "00c6b928",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "004f9068",
      "READ",
      [
        "storage",
        "00c9ffa0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f6e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md#insn-004f6e04) · [`004f6e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md#insn-004f6e08) · [`004f6e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f6/004f6de8.md#insn-004f6e10)
- 新版 [`004f9034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f9/004f9018.md#insn-004f9034) · [`004f9038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f9/004f9018.md#insn-004f9038) · [`004f9040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f9/004f9018.md#insn-004f9040)

~~~diff
- 004f6e04 ["INT_ADD", "register:40f0:8", ["const:4f6e04:8", "const:4:8"]]
- 004f6e04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f9034 ["INT_ADD", "register:40f0:8", ["const:4f9034:8", "const:4:8"]]
+ 004f9034 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f6e04 bytes ef881d94
+ 004f9034 bytes ab8e1d94
- 004f6e08 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004f9038 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004f6e08 bytes 283d00d0
+ 004f9038 bytes 283d00d0
- 004f6e10 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:268:8"]]
- 004f6e10 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004f9040 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f88:8"]]
+ 004f9040 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f6e10 bytes 083541f9
+ 004f9040 bytes 08c547f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3276419f8cf9deb89ed535a4230aa7f"></a>

### [`004f8d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8d60.md) → [`004faf90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fa/004faf90.md) _ZN5Botan7SHA_2245clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fafc4",
      "incomplete_value": true,
      "site": "004fafd0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:f50:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f8d94",
      "incomplete_value": true,
      "site": "004f8da0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:2a0:8"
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
      "definition_site": "004fafc8",
      "incomplete_value": true,
      "site": "004fafd0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:950:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f8d98",
      "incomplete_value": true,
      "site": "004f8da0",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:ca0:8"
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
      "004fafc4",
      "READ",
      [
        "storage",
        "002c32a0",
        null,
        null
      ]
    ],
    [
      "004fafc8",
      "READ",
      [
        "storage",
        "002c2ca0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004fafc4",
      "READ",
      [
        "storage",
        "002c3f50",
        null,
        null
      ]
    ],
    [
      "004fafc8",
      "READ",
      [
        "storage",
        "002c3950",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f8d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8d60.md#insn-004f8d84) · [`004f8d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8d60.md#insn-004f8d8c) · [`004f8d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8d60.md#insn-004f8d94)
- 新版 [`004fafb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fa/004faf90.md#insn-004fafb4) · [`004fafbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fa/004faf90.md#insn-004fafbc) · [`004fafc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fa/004faf90.md#insn-004fafc4)

~~~diff
- 004f8d84 ["INT_ADD", "register:40f0:8", ["const:4f8d84:8", "const:4:8"]]
- 004f8d84 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004fafb4 ["INT_ADD", "register:40f0:8", ["const:4fafb4:8", "const:4:8"]]
+ 004fafb4 ["CALL", null, ["callee:00c5cce0:8"]]
- 004f8d84 bytes 8f811d94
+ 004fafb4 bytes 4b871d94
- 004f8d8c ["COPY", "register:4050:8", ["const:2c2000:8"]]
+ 004fafbc ["COPY", "register:4050:8", ["const:2c3000:8"]]
- 004f8d8c bytes 4aeeffd0
+ 004fafbc bytes 4aeeffb0
- 004f8d94 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:2a0:8"]]
- 004f8d94 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
- 004f8d94 ["COPY", "register:5010:8", ["const:0:8"]]
- 004f8d94 ["COPY", "register:5018:8", ["const:0:8"]]
+ 004fafc4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:f50:8"]]
+ 004fafc4 ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
+ 004fafc4 ["COPY", "register:5010:8", ["const:0:8"]]
+ 004fafc4 ["COPY", "register:5018:8", ["const:0:8"]]
- 004f8d94 bytes 20a9c03d
+ 004fafc4 bytes 20d5c33d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f207d2659c6bc4c341739add84440af3"></a>

### [`004f8e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e28.md) → [`004fb058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb058.md) _ZN5Botan7SHA_2565clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 85.00% / 新版 85.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb08c",
      "incomplete_value": true,
      "site": "004fb098",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:ea0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f8e5c",
      "incomplete_value": true,
      "site": "004f8e68",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:1f0:8"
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
      "definition_site": "004fb090",
      "incomplete_value": true,
      "site": "004fb098",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:a30:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f8e60",
      "incomplete_value": true,
      "site": "004f8e68",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:d80:8"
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
      "004fb08c",
      "READ",
      [
        "storage",
        "002c31f0",
        null,
        null
      ]
    ],
    [
      "004fb090",
      "READ",
      [
        "storage",
        "002c2d80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004fb08c",
      "READ",
      [
        "storage",
        "002c3ea0",
        null,
        null
      ]
    ],
    [
      "004fb090",
      "READ",
      [
        "storage",
        "002c3a30",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f8e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e28.md#insn-004f8e4c) · [`004f8e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e28.md#insn-004f8e54) · [`004f8e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e28.md#insn-004f8e5c)
- 新版 [`004fb07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb058.md#insn-004fb07c) · [`004fb084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb058.md#insn-004fb084) · [`004fb08c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb058.md#insn-004fb08c)

~~~diff
- 004f8e4c ["INT_ADD", "register:40f0:8", ["const:4f8e4c:8", "const:4:8"]]
- 004f8e4c ["CALL", null, ["callee:00c5cce0:8"]]
+ 004fb07c ["INT_ADD", "register:40f0:8", ["const:4fb07c:8", "const:4:8"]]
+ 004fb07c ["CALL", null, ["callee:00c5cce0:8"]]
- 004f8e4c bytes 5d811d94
+ 004fb07c bytes 19871d94
- 004f8e54 ["COPY", "register:4050:8", ["const:2c2000:8"]]
+ 004fb084 ["COPY", "register:4050:8", ["const:2c3000:8"]]
- 004f8e54 bytes 4aeeffd0
+ 004fb084 bytes 4aeeff90
- 004f8e5c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1f0:8"]]
- 004f8e5c ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
- 004f8e5c ["COPY", "register:5010:8", ["const:0:8"]]
- 004f8e5c ["COPY", "register:5018:8", ["const:0:8"]]
+ 004fb08c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ea0:8"]]
+ 004fb08c ["LOAD", "register:5000:16", ["const:1b1:8", "tmp:0:8"]]
+ 004fb08c ["COPY", "register:5010:8", ["const:0:8"]]
+ 004fb08c ["COPY", "register:5018:8", ["const:0:8"]]
- 004f8e5c bytes 207dc03d
+ 004fb08c bytes 20a9c33d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb66161430d5d568fd07eae04f2a7650"></a>

### [`004f9118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md) → [`004fb348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb348.md) _ZN5Botan10system_rngEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aae0.md) · 呼出先 5件 [`004f91a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md) [`004f92dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f92dc.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c5e400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e400.md) · 呼出先 5件 [`004fb3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb3d0.md) [`004fb50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb50c.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fb37c",
      "incomplete_value": false,
      "site": "004fb380",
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
            "const:310:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f914c",
      "incomplete_value": false,
      "site": "004f9150",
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
            "const:5d0:8"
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
      "definition_site": "004fb390",
      "incomplete_value": false,
      "site": "004fb3a4",
      "value": [
        "leaf",
        "const:4fb50c:8"
      ]
    },
    "old": {
      "definition_site": "004f9160",
      "incomplete_value": false,
      "site": "004f9174",
      "value": [
        "leaf",
        "const:4f92dc:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fb398",
      "incomplete_value": false,
      "site": "004fb3a4",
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
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9168",
      "incomplete_value": false,
      "site": "004f9174",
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
            "const:5c0:8"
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
      "004fb35c",
      "READ",
      [
        "storage",
        "00ca65d0",
        null,
        "undefined1"
      ]
    ],
    [
      "004fb368",
      "DATA",
      [
        "storage",
        "00ca65c0",
        null,
        "undefined8"
      ]
    ],
    [
      "004fb37c",
      "PARAM",
      [
        "storage",
        "00ca65d0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004fb35c",
      "READ",
      [
        "storage",
        "00caa310",
        null,
        "undefined1"
      ]
    ],
    [
      "004fb368",
      "DATA",
      [
        "storage",
        "00caa300",
        null,
        "undefined8"
      ]
    ],
    [
      "004fb37c",
      "PARAM",
      [
        "storage",
        "00caa310",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md#insn-004f9150) · [`004f9174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md#insn-004f9174) · [`004f9180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md#insn-004f9180)
- 新版 [`004fb380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb348.md#insn-004fb380) · [`004fb3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb348.md#insn-004fb3a4) · [`004fb3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb348.md#insn-004fb3b0)

~~~diff
- 004f9150 ["INT_ADD", "register:40f0:8", ["const:4f9150:8", "const:4:8"]]
- 004f9150 ["CALL", null, ["callee:00c5caa0:8"]]
+ 004fb380 ["INT_ADD", "register:40f0:8", ["const:4fb380:8", "const:4:8"]]
+ 004fb380 ["CALL", null, ["callee:00c5caa0:8"]]
- 004f9150 bytes 0c801d94
+ 004fb380 bytes c8851d94
- 004f9174 ["INT_ADD", "register:40f0:8", ["const:4f9174:8", "const:4:8"]]
- 004f9174 ["CALL", null, ["callee:00c5ca80:8"]]
+ 004fb3a4 ["INT_ADD", "register:40f0:8", ["const:4fb3a4:8", "const:4:8"]]
+ 004fb3a4 ["CALL", null, ["callee:00c5ca80:8"]]
- 004f9174 bytes fb7f1d94
+ 004fb3a4 bytes b7851d94
- 004f9180 ["INT_ADD", "register:40f0:8", ["const:4f9180:8", "const:4:8"]]
- 004f9180 ["CALL", null, ["callee:00c5cac0:8"]]
+ 004fb3b0 ["INT_ADD", "register:40f0:8", ["const:4fb3b0:8", "const:4:8"]]
+ 004fb3b0 ["CALL", null, ["callee:00c5cac0:8"]]
- 004f9180 bytes 08801d94
+ 004fb3b0 bytes c4851d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cc1c0f09fa951e64ec4ddd68f131b79"></a>

### [`004f91a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md) → [`004fb3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb3d0.md) FUN_004fb3d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004f9118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md) [`005362d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 2件 [`004fb348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb348.md) [`00538504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538504.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 88.33% / 新版 88.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004fb40c",
      "incomplete_value": false,
      "site": "004fb40c",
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
            "const:300:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f91dc",
      "incomplete_value": false,
      "site": "004f91dc",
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
            "const:5c0:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb408",
      "incomplete_value": false,
      "site": "004fb40c",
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
            "const:ef0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f91d8",
      "incomplete_value": false,
      "site": "004f91dc",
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
            "const:5d0:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "bounded",
    "kind": "store_destination",
    "new": {
      "definition_site": "004fb430",
      "incomplete_value": false,
      "site": "004fb430",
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
            "const:308:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9200",
      "incomplete_value": false,
      "site": "004f9200",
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
            "const:5c8:8"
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
      "004fb3f8",
      "PARAM",
      [
        "storage",
        "002b8e04",
        null,
        "string"
      ]
    ],
    [
      "004fb40c",
      "WRITE",
      [
        "storage",
        "00ca65c0",
        null,
        "undefined8"
      ]
    ],
    [
      "004fb40c",
      "DATA",
      [
        "storage",
        "00c6b5d0",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004fb3f8",
      "PARAM",
      [
        "storage",
        "002b9b17",
        null,
        "string"
      ]
    ],
    [
      "004fb40c",
      "WRITE",
      [
        "storage",
        "00caa300",
        null,
        "undefined8"
      ]
    ],
    [
      "004fb40c",
      "DATA",
      [
        "storage",
        "00c6eef0",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f91e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md#insn-004f91e0) · [`004f91f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md#insn-004f91f8) · [`004f9200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f91a0.md#insn-004f9200)
- 新版 [`004fb410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb3d0.md#insn-004fb410) · [`004fb428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb3d0.md#insn-004fb428) · [`004fb430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb3d0.md#insn-004fb430)

~~~diff
- 004f91e0 ["INT_ADD", "register:40f0:8", ["const:4f91e0:8", "const:4:8"]]
- 004f91e0 ["CALL", null, ["callee:00c5e410:8"]]
+ 004fb410 ["INT_ADD", "register:40f0:8", ["const:4fb410:8", "const:4:8"]]
+ 004fb410 ["CALL", null, ["callee:00c5e410:8"]]
- 004f91e0 bytes 44861d94
+ 004fb410 bytes 008c1d94
- 004f91f8 ["INT_ADD", "register:40f0:8", ["const:4f91f8:8", "const:4:8"]]
- 004f91f8 ["CALL", null, ["callee:00c5e410:8"]]
+ 004fb428 ["INT_ADD", "register:40f0:8", ["const:4fb428:8", "const:4:8"]]
+ 004fb428 ["CALL", null, ["callee:00c5e410:8"]]
- 004f91f8 bytes 3e861d94
+ 004fb428 bytes fa8b1d94
- 004f9200 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5c8:8"]]
- 004f9200 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
+ 004fb430 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:308:8"]]
+ 004fb430 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:4"]]
- 004f9200 bytes 00c905b9
+ 004fb430 bytes 000903b9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d75041347b1d93d06c64ba49d0bda9a4"></a>

### [`004f930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md) → [`004fb53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb53c.md) _ZNK5Botan14calendar_point9to_stringEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`00451c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451c20.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00453e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453e50.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbf0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 95.62% / 新版 95.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `store_destination` 1件, `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb6e0",
      "incomplete_value": true,
      "site": "004fb6e8",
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
      "definition_site": "004f94b0",
      "incomplete_value": true,
      "site": "004f94b8",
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
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004fb6f0",
      "incomplete_value": true,
      "site": "004fb6f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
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
      "definition_site": "004f94c0",
      "incomplete_value": true,
      "site": "004f94c0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a0:8"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fb6f0",
      "incomplete_value": true,
      "site": "004fb6f0",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004f94c0",
      "incomplete_value": true,
      "site": "004f94c0",
      "value": [
        "LOAD",
        "8",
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
      "004fb5a4",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "004fb5a4",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004fb5f0",
      "PARAM",
      [
        "storage",
        "002b8f46",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004fb5a4",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "004fb5a4",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004fb5f0",
      "PARAM",
      [
        "storage",
        "002b9c59",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md#insn-004f9378) · [`004f93c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md#insn-004f93c8) · [`004f93f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f930c.md#insn-004f93f4)
- 新版 [`004fb5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb53c.md#insn-004fb5a8) · [`004fb5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb53c.md#insn-004fb5f8) · [`004fb624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb53c.md#insn-004fb624)

~~~diff
- 004f9378 ["INT_ADD", "register:40f0:8", ["const:4f9378:8", "const:4:8"]]
- 004f9378 ["CALL", null, ["callee:00c5ced0:8"]]
+ 004fb5a8 ["INT_ADD", "register:40f0:8", ["const:4fb5a8:8", "const:4:8"]]
+ 004fb5a8 ["CALL", null, ["callee:00c5ced0:8"]]
- 004f9378 bytes 8e801d94
+ 004fb5a8 bytes 4a861d94
- 004f93c8 ["INT_ADD", "register:40f0:8", ["const:4f93c8:8", "const:4:8"]]
- 004f93c8 ["CALL", null, ["callee:0045ba70:8"]]
+ 004fb5f8 ["INT_ADD", "register:40f0:8", ["const:4fb5f8:8", "const:4:8"]]
+ 004fb5f8 ["CALL", null, ["callee:0045ba70:8"]]
- 004f93c8 bytes 1e81fd97
+ 004fb5f8 bytes 1e81fd97
- 004f93f4 ["INT_ADD", "register:40f0:8", ["const:4f93f4:8", "const:4:8"]]
- 004f93f4 ["CALL", null, ["callee:0045ba70:8"]]
+ 004fb624 ["INT_ADD", "register:40f0:8", ["const:4fb624:8", "const:4:8"]]
+ 004fb624 ["CALL", null, ["callee:0045ba70:8"]]
- 004f93f4 bytes 1381fd97
+ 004fb624 bytes 1381fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1410a84140598b0db37ecc4fe2388798"></a>

### [`004f9580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md) → [`004fb7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb7b0.md) FUN_004fb7b0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`004add1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004add1c.md) [`004ade54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ade54.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 2件 [`004aff4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004aff4c.md) [`004b0084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b0/004b0084.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.52% / 新版 96.52%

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
      "definition_site": "004fb8d8",
      "incomplete_value": false,
      "site": "004fb8e0",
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
            "const:f65:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f96a8",
      "incomplete_value": false,
      "site": "004f96b0",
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
            "const:185:8"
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
      "definition_site": "004fb910",
      "incomplete_value": true,
      "site": "004fb91c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f96e0",
      "incomplete_value": true,
      "site": "004f96ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fb90c",
      "incomplete_value": false,
      "site": "004fb91c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f96dc",
      "incomplete_value": false,
      "site": "004f96ec",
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
      "004fb8d8",
      "PARAM",
      [
        "storage",
        "002b6185",
        null,
        "string"
      ]
    ],
    [
      "004fb90c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004fb910",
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
      "004fb8d8",
      "PARAM",
      [
        "storage",
        "002b6f65",
        null,
        "string"
      ]
    ],
    [
      "004fb90c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004fb910",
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

- 旧版 [`004f96b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md#insn-004f96b0) · [`004f96ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md#insn-004f96ec) · [`004f970c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9580.md#insn-004f970c)
- 新版 [`004fb8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb7b0.md#insn-004fb8e0) · [`004fb91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb7b0.md#insn-004fb91c) · [`004fb93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb7b0.md#insn-004fb93c)

~~~diff
- 004f96b0 ["INT_ADD", "register:40f0:8", ["const:4f96b0:8", "const:4:8"]]
- 004f96b0 ["CALL", null, ["callee:00440378:8"]]
+ 004fb8e0 ["INT_ADD", "register:40f0:8", ["const:4fb8e0:8", "const:4:8"]]
+ 004fb8e0 ["CALL", null, ["callee:00440378:8"]]
- 004f96b0 bytes a612fd97
+ 004fb8e0 bytes a612fd97
- 004f96ec ["INT_ADD", "register:40f0:8", ["const:4f96ec:8", "const:4:8"]]
- 004f96ec ["CALL", null, ["callee:00c5cb60:8"]]
+ 004fb91c ["INT_ADD", "register:40f0:8", ["const:4fb91c:8", "const:4:8"]]
+ 004fb91c ["CALL", null, ["callee:00c5cb60:8"]]
- 004f96ec bytes d57e1d94
+ 004fb91c bytes 91841d94
- 004f970c ["INT_ADD", "register:40f0:8", ["const:4f970c:8", "const:4:8"]]
- 004f970c ["CALL", null, ["callee:00440378:8"]]
+ 004fb93c ["INT_ADD", "register:40f0:8", ["const:4fb93c:8", "const:4:8"]]
+ 004fb93c ["CALL", null, ["callee:00440378:8"]]
- 004f970c bytes 8f12fd97
+ 004fb93c bytes 8f12fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-298cf9cf78998df43b1ac3d79fb7a23b"></a>

### [`004f9798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md) → [`004fb9c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb9c8.md) _ZN5Botan7Charset9transcodeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS_13Character_SetESA_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.03% / 新版 97.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件

アドレスに依存する影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fbc0c",
      "incomplete_value": false,
      "site": "004fbc14",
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
            "const:68e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f99dc",
      "incomplete_value": false,
      "site": "004f99e4",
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
            "const:9d7:8"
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
      "definition_site": "004fbc44",
      "incomplete_value": true,
      "site": "004fbc50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004f9a14",
      "incomplete_value": true,
      "site": "004f9a20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fbc40",
      "incomplete_value": false,
      "site": "004fbc50",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f9a10",
      "incomplete_value": false,
      "site": "004f9a20",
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
      "004fbc0c",
      "PARAM",
      [
        "storage",
        "002ae9d7",
        null,
        "string"
      ]
    ],
    [
      "004fbc40",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004fbc44",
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
      "004fbc0c",
      "PARAM",
      [
        "storage",
        "002af68e",
        null,
        "string"
      ]
    ],
    [
      "004fbc40",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004fbc44",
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

- 旧版 [`004f99e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md#insn-004f99e4) · [`004f9a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md#insn-004f9a20) · [`004f9a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9798.md#insn-004f9a54)
- 新版 [`004fbc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb9c8.md#insn-004fbc14) · [`004fbc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb9c8.md#insn-004fbc50) · [`004fbc84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb9c8.md#insn-004fbc84)

~~~diff
- 004f99e4 ["INT_ADD", "register:40f0:8", ["const:4f99e4:8", "const:4:8"]]
- 004f99e4 ["CALL", null, ["callee:00440378:8"]]
+ 004fbc14 ["INT_ADD", "register:40f0:8", ["const:4fbc14:8", "const:4:8"]]
+ 004fbc14 ["CALL", null, ["callee:00440378:8"]]
- 004f99e4 bytes d911fd97
+ 004fbc14 bytes d911fd97
- 004f9a20 ["INT_ADD", "register:40f0:8", ["const:4f9a20:8", "const:4:8"]]
- 004f9a20 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004fbc50 ["INT_ADD", "register:40f0:8", ["const:4fbc50:8", "const:4:8"]]
+ 004fbc50 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f9a20 bytes 087e1d94
+ 004fbc50 bytes c4831d94
- 004f9a54 ["INT_ADD", "register:40f0:8", ["const:4f9a54:8", "const:4:8"]]
- 004f9a54 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004fbc84 ["INT_ADD", "register:40f0:8", ["const:4fbc84:8", "const:4:8"]]
+ 004fbc84 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004f9a54 bytes 0f7e1d94
+ 004fbc84 bytes cb831d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74d6c914e9d9591e2e7da02e8364a57c"></a>

### [`004f9e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md) → [`004fc0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc0a8.md) _ZN5Botan17DataSource_MemoryC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a7f0.md) · 呼出先 1件 [`00540738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540738.md)
- 新版 呼出元 1件 [`00c5e110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e110.md) · 呼出先 1件 [`00542968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542968.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc0c0",
      "incomplete_value": true,
      "site": "004fc0c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004f9e90",
      "incomplete_value": true,
      "site": "004f9e94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fc0bc",
      "READ",
      [
        "storage",
        "00c9c110",
        null,
        "pointer"
      ]
    ],
    [
      "004fc0c4",
      "DATA",
      [
        "storage",
        "00c686b8",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004fc0bc",
      "READ",
      [
        "storage",
        "00c9fe30",
        null,
        "pointer"
      ]
    ],
    [
      "004fc0c4",
      "DATA",
      [
        "storage",
        "00c6bfd8",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md#insn-004f9e84) · [`004f9e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md#insn-004f9e8c) · [`004f9ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e78.md#insn-004f9ec0)
- 新版 [`004fc0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc0a8.md#insn-004fc0b4) · [`004fc0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc0a8.md#insn-004fc0bc) · [`004fc0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc0a8.md#insn-004fc0f0)

~~~diff
- 004f9e84 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004fc0b4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004f9e84 bytes 083d00f0
+ 004fc0b4 bytes 083d00f0
- 004f9e8c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:110:8"]]
- 004f9e8c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fc0bc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e30:8"]]
+ 004fc0bc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004f9e8c bytes 088940f9
+ 004fc0bc bytes 081947f9
- 004f9ec0 ["INT_ADD", "register:40f0:8", ["const:4f9ec0:8", "const:4:8"]]
- 004f9ec0 ["CALL", null, ["callee:00542968:8"]]
+ 004fc0f0 ["INT_ADD", "register:40f0:8", ["const:4fc0f0:8", "const:4:8"]]
+ 004fc0f0 ["CALL", null, ["callee:00542968:8"]]
- 004f9ec0 bytes 1e1a0194
+ 004fc0f0 bytes 1e1a0194
~~~


<a id="compare-9f46d8c1ed8209556f4e2516ce5b7e81"></a>

### [`004f9ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md) → [`004fc104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc104.md) _ZN5Botan17DataSource_Stream4readEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.36% / 新版 96.36%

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
      "definition_site": "004fc190",
      "incomplete_value": false,
      "site": "004fc198",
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
            "const:465:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9f60",
      "incomplete_value": false,
      "site": "004f9f68",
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
            "const:7c4:8"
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
      "definition_site": "004fc1cc",
      "incomplete_value": true,
      "site": "004fc1d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004f9f9c",
      "incomplete_value": true,
      "site": "004f9fa8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b0:8"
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
      "definition_site": "004fc1c8",
      "incomplete_value": false,
      "site": "004fc1d8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004f9f98",
      "incomplete_value": false,
      "site": "004f9fa8",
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
      "004fc190",
      "PARAM",
      [
        "storage",
        "002ad7c4",
        null,
        "string"
      ]
    ],
    [
      "004fc1c8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004fc1cc",
      "READ",
      [
        "storage",
        "00c9c0b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fc190",
      "PARAM",
      [
        "storage",
        "002ae465",
        null,
        "string"
      ]
    ],
    [
      "004fc1c8",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004fc1cc",
      "READ",
      [
        "storage",
        "00c9fdd0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004f9f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md#insn-004f9f68) · [`004f9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md#insn-004f9fa8) · [`004f9efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ed4.md#insn-004f9efc)
- 新版 [`004fc198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc104.md#insn-004fc198) · [`004fc1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc104.md#insn-004fc1d8) · [`004fc12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc104.md#insn-004fc12c)

~~~diff
- 004f9f68 ["INT_ADD", "register:40f0:8", ["const:4f9f68:8", "const:4:8"]]
- 004f9f68 ["CALL", null, ["callee:00440378:8"]]
+ 004fc198 ["INT_ADD", "register:40f0:8", ["const:4fc198:8", "const:4:8"]]
+ 004fc198 ["CALL", null, ["callee:00440378:8"]]
- 004f9f68 bytes 7810fd97
+ 004fc198 bytes 7810fd97
- 004f9fa8 ["INT_ADD", "register:40f0:8", ["const:4f9fa8:8", "const:4:8"]]
- 004f9fa8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004fc1d8 ["INT_ADD", "register:40f0:8", ["const:4fc1d8:8", "const:4:8"]]
+ 004fc1d8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004f9fa8 bytes a67c1d94
+ 004fc1d8 bytes 62821d94
- 004f9efc ["INT_ADD", "register:40f0:8", ["const:4f9efc:8", "const:4:8"]]
- 004f9efc ["CALL", null, ["callee:00c5dd20:8"]]
+ 004fc12c ["INT_ADD", "register:40f0:8", ["const:4fc12c:8", "const:4:8"]]
+ 004fc12c ["CALL", null, ["callee:00c5dd20:8"]]
- 004f9efc bytes 41811d94
+ 004fc12c bytes fd861d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b406d2507f4b8c3a570d52086ef96608"></a>

### [`004fa068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md) → [`004fc298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc298.md) _ZNK5Botan17DataSource_Stream4peekEPhmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 13件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `call_argument_candidate` 3件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004fc348",
      "incomplete_value": true,
      "site": "004fc348",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fa118",
      "incomplete_value": true,
      "site": "004fa118",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fc40c",
      "incomplete_value": false,
      "site": "004fc414",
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
            "const:56f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa1dc",
      "incomplete_value": false,
      "site": "004fa1e4",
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
            "const:8b8:8"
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
      "definition_site": "004fc444",
      "incomplete_value": true,
      "site": "004fc450",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004fa214",
      "incomplete_value": true,
      "site": "004fa220",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004fc338",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004fc40c",
      "PARAM",
      [
        "storage",
        "002ae8b8",
        null,
        "string"
      ]
    ],
    [
      "004fc440",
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
      "004fc338",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004fc40c",
      "PARAM",
      [
        "storage",
        "002af56f",
        null,
        "string"
      ]
    ],
    [
      "004fc440",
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

- 旧版 [`004fa118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md#insn-004fa118) · [`004fa1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md#insn-004fa1e4) · [`004fa220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa068.md#insn-004fa220)
- 新版 [`004fc348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc298.md#insn-004fc348) · [`004fc414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc298.md#insn-004fc414) · [`004fc450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc298.md#insn-004fc450)

~~~diff
- 004fa118 ["COPY", "register:0:8", ["register:4048:8"]]
- 004fa118 ["INT_ADD", "register:40f0:8", ["const:4fa118:8", "const:4:8"]]
- 004fa118 ["CALLIND", null, ["register:0:8"]]
+ 004fc348 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004fc348 ["INT_ADD", "register:40f0:8", ["const:4fc348:8", "const:4:8"]]
+ 004fc348 ["CALLIND", null, ["register:0:8"]]
- 004fa118 bytes 20013fd6
+ 004fc348 bytes 20013fd6
- 004fa1e4 ["INT_ADD", "register:40f0:8", ["const:4fa1e4:8", "const:4:8"]]
- 004fa1e4 ["CALL", null, ["callee:00440378:8"]]
+ 004fc414 ["INT_ADD", "register:40f0:8", ["const:4fc414:8", "const:4:8"]]
+ 004fc414 ["CALL", null, ["callee:00440378:8"]]
- 004fa1e4 bytes d90ffd97
+ 004fc414 bytes d90ffd97
- 004fa220 ["INT_ADD", "register:40f0:8", ["const:4fa220:8", "const:4:8"]]
- 004fa220 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004fc450 ["INT_ADD", "register:40f0:8", ["const:4fc450:8", "const:4:8"]]
+ 004fc450 ["CALL", null, ["callee:00c5cb60:8"]]
- 004fa220 bytes 087c1d94
+ 004fc450 bytes c4811d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ce1a393ce1b195f19c749ad4cc5a47c"></a>

### [`004fa3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md) → [`004fc5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc5f4.md) _ZN5Botan17DataSource_StreamC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) · 呼出先 9件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004fa580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2b0.md) · 呼出先 9件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004fc7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc7b0.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.51% / 新版 93.51%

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
      "definition_site": "004fc634",
      "incomplete_value": true,
      "site": "004fc634",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fa404",
      "incomplete_value": true,
      "site": "004fa404",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fc6d8",
      "incomplete_value": false,
      "site": "004fc6e4",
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
            "const:59f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa4a8",
      "incomplete_value": false,
      "site": "004fa4b4",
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
            "const:8e8:8"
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
      "definition_site": "004fc714",
      "incomplete_value": true,
      "site": "004fc720",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:dd0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa4e4",
      "incomplete_value": true,
      "site": "004fa4f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b0:8"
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
      "004fc618",
      "READ",
      [
        "storage",
        "00c9c358",
        null,
        "pointer"
      ]
    ],
    [
      "004fc634",
      "DATA",
      [
        "storage",
        "00c68708",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004fc6d8",
      "PARAM",
      [
        "storage",
        "002ae8e8",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fc618",
      "READ",
      [
        "storage",
        "00ca0078",
        null,
        "pointer"
      ]
    ],
    [
      "004fc634",
      "DATA",
      [
        "storage",
        "00c6c028",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004fc6d8",
      "PARAM",
      [
        "storage",
        "002af59f",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md#insn-004fa4b4) · [`004fa4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md#insn-004fa4f0) · [`004fa3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md#insn-004fa3dc)
- 新版 [`004fc6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc5f4.md#insn-004fc6e4) · [`004fc720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc5f4.md#insn-004fc720) · [`004fc60c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc5f4.md#insn-004fc60c)

~~~diff
- 004fa4b4 ["INT_ADD", "register:40f0:8", ["const:4fa4b4:8", "const:4:8"]]
- 004fa4b4 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fc6e4 ["INT_ADD", "register:40f0:8", ["const:4fc6e4:8", "const:4:8"]]
+ 004fc6e4 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fa4b4 bytes cb7b1d94
+ 004fc6e4 bytes 87811d94
- 004fa4f0 ["INT_ADD", "register:40f0:8", ["const:4fa4f0:8", "const:4:8"]]
- 004fa4f0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004fc720 ["INT_ADD", "register:40f0:8", ["const:4fc720:8", "const:4:8"]]
+ 004fc720 ["CALL", null, ["callee:00c5cb60:8"]]
- 004fa4f0 bytes 547b1d94
+ 004fc720 bytes 10811d94
- 004fa3dc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004fc60c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 004fa3dc bytes 083d00d0
+ 004fc60c bytes 283d0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5abea56a541668a11ea89bfa5a246611"></a>

### [`004fa580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md) → [`004fc7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc7b0.md) FUN_004fc7b0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004fa3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa3c4.md) · 呼出先 4件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a230.md) [`00c5a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a240.md)
- 新版 呼出元 1件 [`004fc5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc5f4.md) · 呼出先 4件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5db50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db50.md) [`00c5db60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db60.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc7f4",
      "incomplete_value": true,
      "site": "004fc7f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fa5c4",
      "incomplete_value": true,
      "site": "004fa5c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004fc7ec",
      "incomplete_value": true,
      "site": "004fc7f8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004fa5bc",
      "incomplete_value": true,
      "site": "004fa5c8",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004fc804",
      "incomplete_value": true,
      "site": "004fc804",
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
      "definition_site": "004fa5d4",
      "incomplete_value": true,
      "site": "004fa5d4",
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
      "004fc7d4",
      "READ",
      [
        "storage",
        "00c9c360",
        null,
        "pointer"
      ]
    ],
    [
      "004fc7d8",
      "READ",
      [
        "storage",
        "00c9c368",
        null,
        "pointer"
      ]
    ],
    [
      "004fc7ec",
      "READ",
      [
        "storage",
        "00c943e0",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "004fc7d4",
      "READ",
      [
        "storage",
        "00ca0080",
        null,
        "pointer"
      ]
    ],
    [
      "004fc7d8",
      "READ",
      [
        "storage",
        "00ca0088",
        null,
        "pointer"
      ]
    ],
    [
      "004fc7ec",
      "READ",
      [
        "storage",
        "00c98100",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md#insn-004fa598) · [`004fa59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md#insn-004fa59c) · [`004fa5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa580.md#insn-004fa5a4)
- 新版 [`004fc7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc7b0.md#insn-004fc7c8) · [`004fc7cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc7b0.md#insn-004fc7cc) · [`004fc7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc7b0.md#insn-004fc7d4)

~~~diff
- 004fa598 ["COPY", "register:40c8:8", ["const:c9c000:8"]]
+ 004fc7c8 ["COPY", "register:40c8:8", ["const:ca0000:8"]]
- 004fa598 bytes 193d00d0
+ 004fc7c8 bytes 393d0090
- 004fa59c ["COPY", "register:40c0:8", ["const:c9c000:8"]]
+ 004fc7cc ["COPY", "register:40c0:8", ["const:ca0000:8"]]
- 004fa59c bytes 183d00d0
+ 004fc7cc bytes 383d0090
- 004fa5a4 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:360:8"]]
- 004fa5a4 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fc7d4 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:80:8"]]
+ 004fc7d4 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa5a4 bytes 39b341f9
+ 004fc7d4 bytes 394340f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0bf4656e8ff27e5de2a7536a049c48a3"></a>

### [`004fa698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa698.md) → [`004fc8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc8c8.md) _ZN5Botan17DataSource_StreamC2ERNSt6__ndk113basic_istreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.96% / 新版 86.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fc8e8",
      "incomplete_value": true,
      "site": "004fc8e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fa6b8",
      "incomplete_value": true,
      "site": "004fa6b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fc8e0",
      "READ",
      [
        "storage",
        "00c9c358",
        null,
        "pointer"
      ]
    ],
    [
      "004fc8e8",
      "DATA",
      [
        "storage",
        "00c68708",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004fc8e0",
      "READ",
      [
        "storage",
        "00ca0078",
        null,
        "pointer"
      ]
    ],
    [
      "004fc8e8",
      "DATA",
      [
        "storage",
        "00c6c028",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa698.md#insn-004fa6a4) · [`004fa6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa698.md#insn-004fa6b0) · [`004fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa698.md#insn-004fa6dc)
- 新版 [`004fc8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc8c8.md#insn-004fc8d4) · [`004fc8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc8c8.md#insn-004fc8e0) · [`004fc90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc8c8.md#insn-004fc90c)

~~~diff
- 004fa6a4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004fc8d4 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 004fa6a4 bytes 083d00d0
+ 004fc8d4 bytes 283d0090
- 004fa6b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:358:8"]]
- 004fa6b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fc8e0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:78:8"]]
+ 004fc8e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa6b0 bytes 08ad41f9
+ 004fc8e0 bytes 083d40f9
- 004fa6dc ["INT_ADD", "register:40f0:8", ["const:4fa6dc:8", "const:4:8"]]
- 004fa6dc ["CALL", null, ["callee:0043e0c0:8"]]
+ 004fc90c ["INT_ADD", "register:40f0:8", ["const:4fc90c:8", "const:4:8"]]
+ 004fc90c ["CALL", null, ["callee:0043e0c0:8"]]
- 004fa6dc bytes ed05fd97
+ 004fc90c bytes ed05fd97
~~~


<a id="compare-9d45a493f655946379aac71210f3cd5e"></a>

### [`004fa764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md) → [`004fc994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc994.md) _ZN5Botan9ExceptionC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59af0.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`00c5d410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d410.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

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
      "definition_site": "004fc9b0",
      "incomplete_value": true,
      "site": "004fc9b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fa780",
      "incomplete_value": true,
      "site": "004fa780",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fc9a8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fc9b0",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fc9a8",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fc9b0",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md#insn-004fa770) · [`004fa778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md#insn-004fa778) · [`004fa7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa764.md#insn-004fa7a8)
- 新版 [`004fc9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc994.md#insn-004fc9a0) · [`004fc9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc994.md#insn-004fc9a8) · [`004fc9d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc994.md#insn-004fc9d8)

~~~diff
- 004fa770 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004fc9a0 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004fa770 bytes 083d00d0
+ 004fc9a0 bytes 083d00f0
- 004fa778 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:100:8"]]
- 004fa778 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fc9a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e20:8"]]
+ 004fc9a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa778 bytes 088140f9
+ 004fc9a8 bytes 081147f9
- 004fa7a8 ["INT_ADD", "register:40f0:8", ["const:4fa7a8:8", "const:4:8"]]
- 004fa7a8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004fc9d8 ["INT_ADD", "register:40f0:8", ["const:4fc9d8:8", "const:4:8"]]
+ 004fc9d8 ["CALL", null, ["callee:0043e0c0:8"]]
- 004fa7a8 bytes ba05fd97
+ 004fc9d8 bytes ba05fd97
~~~


<a id="compare-ac989c767d4a69e145eec539eeca6da4"></a>

### [`004fa7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md) → [`004fc9fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc9fc.md) _ZN5Botan9ExceptionC1EPKcRKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md) · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`00c5d3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3d0.md) · 呼出先 8件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.92% / 新版 95.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fca44",
      "incomplete_value": true,
      "site": "004fca44",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fa814",
      "incomplete_value": true,
      "site": "004fa814",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fcac0",
      "incomplete_value": false,
      "site": "004fcac8",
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
            "const:c3a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa890",
      "incomplete_value": false,
      "site": "004fa898",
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
            "const:fba:8"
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
      "004fca28",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fca44",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004fcac0",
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
      "004fca28",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fca44",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004fcac0",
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

- 旧版 [`004fa898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md#insn-004fa898) · [`004fa7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md#insn-004fa7ec) · [`004fa7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa7cc.md#insn-004fa7f8)
- 新版 [`004fcac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc9fc.md#insn-004fcac8) · [`004fca1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc9fc.md#insn-004fca1c) · [`004fca28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc9fc.md#insn-004fca28)

~~~diff
- 004fa898 ["INT_ADD", "register:40f0:8", ["const:4fa898:8", "const:4:8"]]
- 004fa898 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004fcac8 ["INT_ADD", "register:40f0:8", ["const:4fcac8:8", "const:4:8"]]
+ 004fcac8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fa898 bytes 827a1d94
+ 004fcac8 bytes 3e801d94
- 004fa7ec ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004fca1c ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004fa7ec bytes 093d00d0
+ 004fca1c bytes 093d00f0
- 004fa7f8 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:100:8"]]
- 004fa7f8 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004fca28 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:e20:8"]]
+ 004fca28 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004fa7f8 bytes 298140f9
+ 004fca28 bytes 291147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e20176f31a3e554dc1b5517cc3048ad6"></a>

### [`004fa9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md) → [`004fcbd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcbd8.md) _ZN5Botan16Invalid_ArgumentC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c599a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599a0.md) · 呼出先 1件 [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)
- 新版 呼出元 1件 [`00c5d2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2c0.md) · 呼出先 1件 [`00c5d3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fcc00",
      "incomplete_value": true,
      "site": "004fcc04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fa9d0",
      "incomplete_value": true,
      "site": "004fa9d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fcbec",
      "incomplete_value": false,
      "site": "004fcbf4",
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
            "const:fd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fa9bc",
      "incomplete_value": false,
      "site": "004fa9c4",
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
            "const:432:8"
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
      "004fcbec",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fcbfc",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ],
    [
      "004fcc04",
      "DATA",
      [
        "storage",
        "00c68780",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fcbec",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ],
    [
      "004fcbfc",
      "READ",
      [
        "storage",
        "00c9fdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004fcc04",
      "DATA",
      [
        "storage",
        "00c6c0a0",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fa9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md#insn-004fa9c4) · [`004fa9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md#insn-004fa9b8) · [`004fa9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9a8.md#insn-004fa9bc)
- 新版 [`004fcbf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcbd8.md#insn-004fcbf4) · [`004fcbe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcbd8.md#insn-004fcbe8) · [`004fcbec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcbd8.md#insn-004fcbec)

~~~diff
- 004fa9c4 ["INT_ADD", "register:40f0:8", ["const:4fa9c4:8", "const:4:8"]]
- 004fa9c4 ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fcbf4 ["INT_ADD", "register:40f0:8", ["const:4fcbf4:8", "const:4:8"]]
+ 004fcbf4 ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fa9c4 bytes 3b7c1d94
+ 004fcbf4 bytes f7811d94
- 004fa9b8 ["COPY", "register:4008:8", ["const:2a6000:8"]]
+ 004fcbe8 ["COPY", "register:4008:8", ["const:2a7000:8"]]
- 004fa9b8 bytes 61edff90
+ 004fcbe8 bytes 41edfff0
- 004fa9bc ["COPY", "tmp:0:8", ["const:432:8"]]
- 004fa9bc ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004fa9bc ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004fa9bc ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004fcbec ["COPY", "tmp:0:8", ["const:fd:8"]]
+ 004fcbec ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004fcbec ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004fcbec ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004fa9bc bytes 21c81091
+ 004fcbec bytes 21f40391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db75d6f7ba8a449c3c32a30d83b3fef2"></a>

### [`004fa9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md) → [`004fcc14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcc14.md) _ZN5Botan16Invalid_ArgumentC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.05% / 新版 99.05%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fcd64",
      "incomplete_value": true,
      "site": "004fcd68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fab34",
      "incomplete_value": true,
      "site": "004fab38",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fcd2c",
      "incomplete_value": false,
      "site": "004fcd38",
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
            "const:fd:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004faafc",
      "incomplete_value": false,
      "site": "004fab08",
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
            "const:432:8"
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
      "004fcd2c",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fcd60",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ],
    [
      "004fcd68",
      "DATA",
      [
        "storage",
        "00c68780",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fcd2c",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ],
    [
      "004fcd60",
      "READ",
      [
        "storage",
        "00c9fdb0",
        null,
        "pointer"
      ]
    ],
    [
      "004fcd68",
      "DATA",
      [
        "storage",
        "00c6c0a0",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fab08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md#insn-004fab08) · [`004faa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md#insn-004faa80) · [`004faaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa9e4.md#insn-004faaa8)
- 新版 [`004fcd38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcc14.md#insn-004fcd38) · [`004fccb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcc14.md#insn-004fccb0) · [`004fccd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcc14.md#insn-004fccd8)

~~~diff
- 004fab08 ["INT_ADD", "register:40f0:8", ["const:4fab08:8", "const:4:8"]]
- 004fab08 ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fcd38 ["INT_ADD", "register:40f0:8", ["const:4fcd38:8", "const:4:8"]]
+ 004fcd38 ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fab08 bytes ea7b1d94
+ 004fcd38 bytes a6811d94
- 004faa80 ["INT_ADD", "register:40f0:8", ["const:4faa80:8", "const:4:8"]]
- 004faa80 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004fccb0 ["INT_ADD", "register:40f0:8", ["const:4fccb0:8", "const:4:8"]]
+ 004fccb0 ["CALL", null, ["callee:00c5cae0:8"]]
- 004faa80 bytes d0791d94
+ 004fccb0 bytes 8c7f1d94
- 004faaa8 ["INT_ADD", "register:40f0:8", ["const:4faaa8:8", "const:4:8"]]
- 004faaa8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004fccd8 ["INT_ADD", "register:40f0:8", ["const:4fccd8:8", "const:4:8"]]
+ 004fccd8 ["CALL", null, ["callee:00c5cb90:8"]]
- 004faaa8 bytes f2791d94
+ 004fccd8 bytes ae7f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a511043dea466b6c7c173279ac02cc86"></a>

### [`004fabcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md) → [`004fcdfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcdfc.md) _ZN5Botan12Lookup_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a080.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00c5d9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9a0.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.16% / 新版 95.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fcf20",
      "incomplete_value": true,
      "site": "004fcf20",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004facf0",
      "incomplete_value": true,
      "site": "004facf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fcf78",
      "incomplete_value": true,
      "site": "004fcf7c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fad48",
      "incomplete_value": true,
      "site": "004fad4c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:10:8"
          ]
        ]
      ]
    },
    "ordinal": 29,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fce1c",
      "incomplete_value": false,
      "site": "004fce34",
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
            "const:b8e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fabec",
      "incomplete_value": false,
      "site": "004fac04",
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
            "const:ea1:8"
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
      "004fce1c",
      "PARAM",
      [
        "storage",
        "002bfea1",
        null,
        "string"
      ]
    ],
    [
      "004fce3c",
      "PARAM",
      [
        "storage",
        "002a0fba",
        null,
        null
      ]
    ],
    [
      "004fceb4",
      "PARAM",
      [
        "storage",
        "002ac826",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fce1c",
      "PARAM",
      [
        "storage",
        "002c0b8e",
        null,
        "string"
      ]
    ],
    [
      "004fce3c",
      "PARAM",
      [
        "storage",
        "002a1c3a",
        null,
        null
      ]
    ],
    [
      "004fceb4",
      "PARAM",
      [
        "storage",
        "002ad4a6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fac04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md#insn-004fac04) · [`004fac14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md#insn-004fac14) · [`004fac90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fabcc.md#insn-004fac90)
- 新版 [`004fce34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcdfc.md#insn-004fce34) · [`004fce44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcdfc.md#insn-004fce44) · [`004fcec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fcdfc.md#insn-004fcec0)

~~~diff
- 004fac04 ["INT_ADD", "register:40f0:8", ["const:4fac04:8", "const:4:8"]]
- 004fac04 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fce34 ["INT_ADD", "register:40f0:8", ["const:4fce34:8", "const:4:8"]]
+ 004fce34 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fac04 bytes f7791d94
+ 004fce34 bytes b37f1d94
- 004fac14 ["INT_ADD", "register:40f0:8", ["const:4fac14:8", "const:4:8"]]
- 004fac14 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004fce44 ["INT_ADD", "register:40f0:8", ["const:4fce44:8", "const:4:8"]]
+ 004fce44 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fac14 bytes a3791d94
+ 004fce44 bytes 5f7f1d94
- 004fac90 ["INT_ADD", "register:40f0:8", ["const:4fac90:8", "const:4:8"]]
- 004fac90 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fcec0 ["INT_ADD", "register:40f0:8", ["const:4fcec0:8", "const:4:8"]]
+ 004fcec0 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fac90 bytes d4791d94
+ 004fcec0 bytes 907f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e50f2afe01360d29ef778825a4f8e354"></a>

### [`004fae7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md) → [`004fd0ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd0ac.md) _ZN5Botan14Internal_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 2件 [`00c59e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e30.md) [`00c5ab50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab50.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 2件 [`00c5d750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d750.md) [`00c5e470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e470.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd0f4",
      "incomplete_value": true,
      "site": "004fd0f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004faec4",
      "incomplete_value": true,
      "site": "004faec4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd130",
      "incomplete_value": true,
      "site": "004fd134",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004faf00",
      "incomplete_value": true,
      "site": "004faf04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fd0cc",
      "incomplete_value": false,
      "site": "004fd0dc",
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
            "const:8d9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fae9c",
      "incomplete_value": false,
      "site": "004faeac",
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
            "const:c22:8"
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
      "004fd0cc",
      "PARAM",
      [
        "storage",
        "002b0c22",
        null,
        "string"
      ]
    ],
    [
      "004fd0e8",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fd0f4",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fd0cc",
      "PARAM",
      [
        "storage",
        "002b18d9",
        null,
        "string"
      ]
    ],
    [
      "004fd0e8",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fd0f4",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004faeac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md#insn-004faeac) · [`004fae98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md#insn-004fae98) · [`004fae9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fae7c.md#insn-004fae9c)
- 新版 [`004fd0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd0ac.md#insn-004fd0dc) · [`004fd0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd0ac.md#insn-004fd0c8) · [`004fd0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd0ac.md#insn-004fd0cc)

~~~diff
- 004faeac ["INT_ADD", "register:40f0:8", ["const:4faeac:8", "const:4:8"]]
- 004faeac ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fd0dc ["INT_ADD", "register:40f0:8", ["const:4fd0dc:8", "const:4:8"]]
+ 004fd0dc ["CALL", null, ["callee:00c5cd00:8"]]
- 004faeac bytes 4d791d94
+ 004fd0dc bytes 097f1d94
- 004fae98 ["COPY", "register:4000:8", ["const:2b0000:8"]]
+ 004fd0c8 ["COPY", "register:4000:8", ["const:2b1000:8"]]
- 004fae98 bytes a0edffd0
+ 004fd0c8 bytes a0edff90
- 004fae9c ["COPY", "tmp:0:8", ["const:c22:8"]]
- 004fae9c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fae9c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fae9c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fd0cc ["COPY", "tmp:0:8", ["const:8d9:8"]]
+ 004fd0cc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd0cc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd0cc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fae9c bytes 00883091
+ 004fd0cc bytes 00642391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69148871de679d3201e45625c9351101"></a>

### [`004faf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md) → [`004fd194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd194.md) _ZN5Botan18Invalid_Key_LengthC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0b0.md) · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5d9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9d0.md) · 呼出先 8件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.20% / 新版 95.20%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd268",
      "incomplete_value": true,
      "site": "004fd274",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:eb1:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fb038",
      "incomplete_value": true,
      "site": "004fb044",
      "value": [
        "LOAD",
        "16",
        [
          [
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
                "const:1e6:8"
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
      "definition_site": "004fd26c",
      "incomplete_value": true,
      "site": "004fd278",
      "value": [
        "LOAD",
        "16",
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
      "definition_site": "004fb03c",
      "incomplete_value": true,
      "site": "004fb048",
      "value": [
        "LOAD",
        "16",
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
    "ordinal": 21,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd2e4",
      "incomplete_value": true,
      "site": "004fd2e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb0b4",
      "incomplete_value": true,
      "site": "004fb0b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fd268",
      "READ",
      [
        "storage",
        "002a41e6",
        null,
        "string"
      ]
    ],
    [
      "004fd26c",
      "READ",
      [
        "storage",
        "002a41f5",
        null,
        "string"
      ]
    ],
    [
      "004fd2c8",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fd268",
      "READ",
      [
        "storage",
        "002a4eb1",
        null,
        "string"
      ]
    ],
    [
      "004fd26c",
      "READ",
      [
        "storage",
        "002a4ec0",
        null,
        "string"
      ]
    ],
    [
      "004fd2c8",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md#insn-004fb0a4) · [`004faffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md#insn-004faffc) · [`004fb028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004faf64.md#insn-004fb028)
- 新版 [`004fd2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd194.md#insn-004fd2d4) · [`004fd22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd194.md#insn-004fd22c) · [`004fd258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd194.md#insn-004fd258)

~~~diff
- 004fb0a4 ["INT_ADD", "register:40f0:8", ["const:4fb0a4:8", "const:4:8"]]
- 004fb0a4 ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fd2d4 ["INT_ADD", "register:40f0:8", ["const:4fd2d4:8", "const:4:8"]]
+ 004fd2d4 ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fb0a4 bytes 837a1d94
+ 004fd2d4 bytes 3f801d94
- 004faffc ["INT_ADD", "register:40f0:8", ["const:4faffc:8", "const:4:8"]]
- 004faffc ["CALL", null, ["callee:00c5cae0:8"]]
+ 004fd22c ["INT_ADD", "register:40f0:8", ["const:4fd22c:8", "const:4:8"]]
+ 004fd22c ["CALL", null, ["callee:00c5cae0:8"]]
- 004faffc bytes 71781d94
+ 004fd22c bytes 2d7e1d94
- 004fb028 ["INT_ADD", "register:40f0:8", ["const:4fb028:8", "const:4:8"]]
- 004fb028 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004fd258 ["INT_ADD", "register:40f0:8", ["const:4fd258:8", "const:4:8"]]
+ 004fd258 ["CALL", null, ["callee:00c5cb90:8"]]
- 004fb028 bytes 92781d94
+ 004fd258 bytes 4e7e1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa5fb38d3e9bd3c36991190833f324de"></a>

### [`004fb1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md) → [`004fd408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd408.md) _ZN5Botan17Invalid_IV_LengthC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0c0.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00c5d9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9e0.md) · 呼出先 7件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.81% / 新版 96.81%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd4e8",
      "incomplete_value": true,
      "site": "004fd4ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb2b8",
      "incomplete_value": true,
      "site": "004fb2bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fd51c",
      "incomplete_value": true,
      "site": "004fd520",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb2ec",
      "incomplete_value": true,
      "site": "004fb2f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fd440",
      "incomplete_value": false,
      "site": "004fd44c",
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
            "const:bac:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fb210",
      "incomplete_value": false,
      "site": "004fb21c",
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
            "const:ded:8"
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
      "004fd440",
      "PARAM",
      [
        "storage",
        "002b4ded",
        null,
        "string"
      ]
    ],
    [
      "004fd46c",
      "PARAM",
      [
        "storage",
        "002ae90a",
        null,
        "string"
      ]
    ],
    [
      "004fd4cc",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fd440",
      "PARAM",
      [
        "storage",
        "002b5bac",
        null,
        "string"
      ]
    ],
    [
      "004fd46c",
      "PARAM",
      [
        "storage",
        "002af5c1",
        null,
        "string"
      ]
    ],
    [
      "004fd4cc",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md#insn-004fb21c) · [`004fb244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md#insn-004fb244) · [`004fb2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb1d8.md#insn-004fb2a8)
- 新版 [`004fd44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd408.md#insn-004fd44c) · [`004fd474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd408.md#insn-004fd474) · [`004fd4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd408.md#insn-004fd4d8)

~~~diff
- 004fb21c ["INT_ADD", "register:40f0:8", ["const:4fb21c:8", "const:4:8"]]
- 004fb21c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004fd44c ["INT_ADD", "register:40f0:8", ["const:4fd44c:8", "const:4:8"]]
+ 004fd44c ["CALL", null, ["callee:00c5cbb0:8"]]
- 004fb21c bytes 1d781d94
+ 004fd44c bytes d97d1d94
- 004fb244 ["INT_ADD", "register:40f0:8", ["const:4fb244:8", "const:4:8"]]
- 004fb244 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004fd474 ["INT_ADD", "register:40f0:8", ["const:4fd474:8", "const:4:8"]]
+ 004fd474 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fb244 bytes 17781d94
+ 004fd474 bytes d37d1d94
- 004fb2a8 ["INT_ADD", "register:40f0:8", ["const:4fb2a8:8", "const:4:8"]]
- 004fb2a8 ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fd4d8 ["INT_ADD", "register:40f0:8", ["const:4fd4d8:8", "const:4:8"]]
+ 004fd4d8 ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fb2a8 bytes 027a1d94
+ 004fd4d8 bytes be7f1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-300907546e1790f1272f06bd57aeeee5"></a>

### [`004fb3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md) → [`004fd628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd628.md) _ZN5Botan11Key_Not_SetC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59970.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 1件 [`00c5d290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d290.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd670",
      "incomplete_value": true,
      "site": "004fd670",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb440",
      "incomplete_value": true,
      "site": "004fb440",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd68c",
      "incomplete_value": true,
      "site": "004fd694",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb45c",
      "incomplete_value": true,
      "site": "004fb464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fd6b0",
      "incomplete_value": true,
      "site": "004fd6b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb480",
      "incomplete_value": true,
      "site": "004fb484",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fd648",
      "PARAM",
      [
        "storage",
        "002a9c82",
        null,
        "string"
      ]
    ],
    [
      "004fd664",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fd670",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fd648",
      "PARAM",
      [
        "storage",
        "002aa8e1",
        null,
        "string"
      ]
    ],
    [
      "004fd664",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fd670",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md#insn-004fb428) · [`004fb414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md#insn-004fb414) · [`004fb418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb3f8.md#insn-004fb418)
- 新版 [`004fd658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd628.md#insn-004fd658) · [`004fd644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd628.md#insn-004fd644) · [`004fd648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd628.md#insn-004fd648)

~~~diff
- 004fb428 ["INT_ADD", "register:40f0:8", ["const:4fb428:8", "const:4:8"]]
- 004fb428 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fd658 ["INT_ADD", "register:40f0:8", ["const:4fd658:8", "const:4:8"]]
+ 004fd658 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fb428 bytes ee771d94
+ 004fd658 bytes aa7d1d94
- 004fb414 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 004fd644 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 004fb414 bytes 60edffd0
+ 004fd644 bytes 60edffb0
- 004fb418 ["COPY", "tmp:0:8", ["const:c82:8"]]
- 004fb418 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb418 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb418 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fd648 ["COPY", "tmp:0:8", ["const:8e1:8"]]
+ 004fd648 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd648 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd648 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb418 bytes 00083291
+ 004fd648 bytes 00842391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9b59e4f93cc5ad6b667d83b2948c48a"></a>

### [`004fb500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md) → [`004fd730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd730.md) _ZN5Botan16Policy_ViolationC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd778",
      "incomplete_value": true,
      "site": "004fd778",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb548",
      "incomplete_value": true,
      "site": "004fb548",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd794",
      "incomplete_value": true,
      "site": "004fd79c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb564",
      "incomplete_value": true,
      "site": "004fb56c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fd7b8",
      "incomplete_value": true,
      "site": "004fd7bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb588",
      "incomplete_value": true,
      "site": "004fb58c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fd750",
      "PARAM",
      [
        "storage",
        "002ba2c9",
        null,
        "string"
      ]
    ],
    [
      "004fd76c",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fd778",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fd750",
      "PARAM",
      [
        "storage",
        "002baffd",
        null,
        "string"
      ]
    ],
    [
      "004fd76c",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fd778",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md#insn-004fb530) · [`004fb520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md#insn-004fb520) · [`004fb534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb500.md#insn-004fb534)
- 新版 [`004fd760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd730.md#insn-004fd760) · [`004fd750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd730.md#insn-004fd750) · [`004fd764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd730.md#insn-004fd764)

~~~diff
- 004fb530 ["INT_ADD", "register:40f0:8", ["const:4fb530:8", "const:4:8"]]
- 004fb530 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fd760 ["INT_ADD", "register:40f0:8", ["const:4fd760:8", "const:4:8"]]
+ 004fd760 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fb530 bytes ac771d94
+ 004fd760 bytes 687d1d94
- 004fb520 ["COPY", "tmp:0:8", ["const:2c9:8"]]
- 004fb520 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb520 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb520 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fd750 ["COPY", "tmp:0:8", ["const:ffd:8"]]
+ 004fd750 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd750 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd750 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb520 bytes 00240b91
+ 004fd750 bytes 00f43f91
- 004fb534 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004fd764 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004fb534 bytes 083d00b0
+ 004fd764 bytes 083d00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e2873f0760cb05c1c4cf364b9854b04"></a>

### [`004fb608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md) → [`004fd838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd838.md) _ZN5Botan13PRNG_UnseededC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b2b0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 1件 [`00c5ebd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ebd0.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.79% / 新版 86.79%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd880",
      "incomplete_value": true,
      "site": "004fd880",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb650",
      "incomplete_value": true,
      "site": "004fb650",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd89c",
      "incomplete_value": true,
      "site": "004fd8a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb66c",
      "incomplete_value": true,
      "site": "004fb674",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fd8c0",
      "incomplete_value": true,
      "site": "004fd8c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb690",
      "incomplete_value": true,
      "site": "004fb694",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fd858",
      "PARAM",
      [
        "storage",
        "002c11dd",
        null,
        "string"
      ]
    ],
    [
      "004fd874",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fd880",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fd858",
      "PARAM",
      [
        "storage",
        "002c1ea9",
        null,
        "string"
      ]
    ],
    [
      "004fd874",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fd880",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md#insn-004fb638) · [`004fb628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md#insn-004fb628) · [`004fb63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb608.md#insn-004fb63c)
- 新版 [`004fd868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd838.md#insn-004fd868) · [`004fd858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd838.md#insn-004fd858) · [`004fd86c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd838.md#insn-004fd86c)

~~~diff
- 004fb638 ["INT_ADD", "register:40f0:8", ["const:4fb638:8", "const:4:8"]]
- 004fb638 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fd868 ["INT_ADD", "register:40f0:8", ["const:4fd868:8", "const:4:8"]]
+ 004fd868 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fb638 bytes 6a771d94
+ 004fd868 bytes 267d1d94
- 004fb628 ["COPY", "tmp:0:8", ["const:1dd:8"]]
- 004fb628 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb628 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb628 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fd858 ["COPY", "tmp:0:8", ["const:ea9:8"]]
+ 004fd858 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd858 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fd858 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb628 bytes 00740791
+ 004fd858 bytes 00a43a91
- 004fb63c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004fd86c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004fb63c bytes 083d00b0
+ 004fd86c bytes 083d00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94eebdfd237adc3f8948f0e4a91cb392"></a>

### [`004fb710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md) → [`004fd940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd940.md) _ZN5Botan19Algorithm_Not_FoundC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2d0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 1件 [`00c5dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbf0.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.73% / 新版 88.73%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fd9b4",
      "incomplete_value": true,
      "site": "004fd9b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb784",
      "incomplete_value": true,
      "site": "004fb784",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fd9dc",
      "incomplete_value": true,
      "site": "004fd9e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb7ac",
      "incomplete_value": true,
      "site": "004fb7b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fd9fc",
      "incomplete_value": true,
      "site": "004fda00",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb7cc",
      "incomplete_value": true,
      "site": "004fb7d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fd960",
      "PARAM",
      [
        "storage",
        "002b1c93",
        null,
        "string"
      ]
    ],
    [
      "004fd978",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "004fd9a0",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fd960",
      "PARAM",
      [
        "storage",
        "002b2955",
        null,
        "string"
      ]
    ],
    [
      "004fd978",
      "PARAM",
      [
        "storage",
        "002b6c5d",
        null,
        null
      ]
    ],
    [
      "004fd9a0",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md#insn-004fb740) · [`004fb750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md#insn-004fb750) · [`004fb72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb710.md#insn-004fb72c)
- 新版 [`004fd970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd940.md#insn-004fd970) · [`004fd980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd940.md#insn-004fd980) · [`004fd95c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fd940.md#insn-004fd95c)

~~~diff
- 004fb740 ["INT_ADD", "register:40f0:8", ["const:4fb740:8", "const:4:8"]]
- 004fb740 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fd970 ["INT_ADD", "register:40f0:8", ["const:4fd970:8", "const:4:8"]]
+ 004fd970 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fb740 bytes 28771d94
+ 004fd970 bytes e47c1d94
- 004fb750 ["INT_ADD", "register:40f0:8", ["const:4fb750:8", "const:4:8"]]
- 004fb750 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004fd980 ["INT_ADD", "register:40f0:8", ["const:4fd980:8", "const:4:8"]]
+ 004fd980 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fb750 bytes d4761d94
+ 004fd980 bytes 907c1d94
- 004fb72c ["COPY", "register:4000:8", ["const:2b1000:8"]]
+ 004fd95c ["COPY", "register:4000:8", ["const:2b2000:8"]]
- 004fb72c bytes a0edffd0
+ 004fd95c bytes a0edffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59b02dd20aeac4d5b406b6f2a75f8c0d"></a>

### [`004fb870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md) → [`004fdaa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdaa0.md) _ZN5Botan17No_Provider_FoundC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.06% / 新版 92.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fdb14",
      "incomplete_value": true,
      "site": "004fdb14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb8e4",
      "incomplete_value": true,
      "site": "004fb8e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fdb4c",
      "incomplete_value": true,
      "site": "004fdb50",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fb91c",
      "incomplete_value": true,
      "site": "004fb920",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fdac0",
      "incomplete_value": false,
      "site": "004fdad0",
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
            "const:20d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fb890",
      "incomplete_value": false,
      "site": "004fb8a0",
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
            "const:563:8"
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
      "004fdac0",
      "PARAM",
      [
        "storage",
        "002a5563",
        null,
        "string"
      ]
    ],
    [
      "004fdad8",
      "PARAM",
      [
        "storage",
        "002b5e7d",
        null,
        null
      ]
    ],
    [
      "004fdb00",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fdac0",
      "PARAM",
      [
        "storage",
        "002a620d",
        null,
        "string"
      ]
    ],
    [
      "004fdad8",
      "PARAM",
      [
        "storage",
        "002b6c5d",
        null,
        null
      ]
    ],
    [
      "004fdb00",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md#insn-004fb8a0) · [`004fb8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md#insn-004fb8b0) · [`004fb88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb870.md#insn-004fb88c)
- 新版 [`004fdad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdaa0.md#insn-004fdad0) · [`004fdae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdaa0.md#insn-004fdae0) · [`004fdabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdaa0.md#insn-004fdabc)

~~~diff
- 004fb8a0 ["INT_ADD", "register:40f0:8", ["const:4fb8a0:8", "const:4:8"]]
- 004fb8a0 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fdad0 ["INT_ADD", "register:40f0:8", ["const:4fdad0:8", "const:4:8"]]
+ 004fdad0 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fb8a0 bytes d0761d94
+ 004fdad0 bytes 8c7c1d94
- 004fb8b0 ["INT_ADD", "register:40f0:8", ["const:4fb8b0:8", "const:4:8"]]
- 004fb8b0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004fdae0 ["INT_ADD", "register:40f0:8", ["const:4fdae0:8", "const:4:8"]]
+ 004fdae0 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fb8b0 bytes 7c761d94
+ 004fdae0 bytes 387c1d94
- 004fb88c ["COPY", "register:4000:8", ["const:2a5000:8"]]
+ 004fdabc ["COPY", "register:4000:8", ["const:2a6000:8"]]
- 004fb88c bytes 40edffd0
+ 004fdabc bytes 40edffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88b8fd844e9173dce02fb6ec7986d5ab"></a>

### [`004fb9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md) → [`004fdbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdbe0.md) _ZN5Botan18Provider_Not_FoundC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aaa0.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00c5e3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e3c0.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.21% / 新版 91.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fdc94",
      "incomplete_value": true,
      "site": "004fdc94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fba64",
      "incomplete_value": true,
      "site": "004fba64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fdcbc",
      "incomplete_value": true,
      "site": "004fdcc0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fba8c",
      "incomplete_value": true,
      "site": "004fba90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fdcec",
      "incomplete_value": true,
      "site": "004fdcf0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbabc",
      "incomplete_value": true,
      "site": "004fbac0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004fdc08",
      "PARAM",
      [
        "storage",
        "002a201e",
        null,
        "string"
      ]
    ],
    [
      "004fdc20",
      "PARAM",
      [
        "storage",
        "002ac835",
        null,
        "string"
      ]
    ],
    [
      "004fdc80",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fdc08",
      "PARAM",
      [
        "storage",
        "002a2c9e",
        null,
        "string"
      ]
    ],
    [
      "004fdc20",
      "PARAM",
      [
        "storage",
        "002ad4b5",
        null,
        "string"
      ]
    ],
    [
      "004fdc80",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fb9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md#insn-004fb9e8) · [`004fb9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md#insn-004fb9f8) · [`004fb9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fb9b0.md#insn-004fb9d8)
- 新版 [`004fdc18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdbe0.md#insn-004fdc18) · [`004fdc28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdbe0.md#insn-004fdc28) · [`004fdc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdbe0.md#insn-004fdc08)

~~~diff
- 004fb9e8 ["INT_ADD", "register:40f0:8", ["const:4fb9e8:8", "const:4:8"]]
- 004fb9e8 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fdc18 ["INT_ADD", "register:40f0:8", ["const:4fdc18:8", "const:4:8"]]
+ 004fdc18 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fb9e8 bytes 7e761d94
+ 004fdc18 bytes 3a7c1d94
- 004fb9f8 ["INT_ADD", "register:40f0:8", ["const:4fb9f8:8", "const:4:8"]]
- 004fb9f8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004fdc28 ["INT_ADD", "register:40f0:8", ["const:4fdc28:8", "const:4:8"]]
+ 004fdc28 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fb9f8 bytes 2a761d94
+ 004fdc28 bytes e67b1d94
- 004fb9d8 ["COPY", "tmp:0:8", ["const:1e:8"]]
- 004fb9d8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fb9d8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fb9d8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fdc08 ["COPY", "tmp:0:8", ["const:c9e:8"]]
+ 004fdc08 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fdc08 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fdc08 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fb9d8 bytes 00780091
+ 004fdc08 bytes 00783291
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63352d4d981b5a829b8c3371b4879109"></a>

### [`004fbb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md) → [`004fdda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdda8.md) _ZN5Botan22Invalid_Algorithm_NameC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a5d0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)
- 新版 呼出元 1件 [`00c5def0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5def0.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5d3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fddf8",
      "incomplete_value": true,
      "site": "004fddfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbbc8",
      "incomplete_value": true,
      "site": "004fbbcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fde14",
      "incomplete_value": true,
      "site": "004fde18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbbe4",
      "incomplete_value": true,
      "site": "004fbbe8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fddc4",
      "incomplete_value": false,
      "site": "004fddd4",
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
            "const:66f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbb94",
      "incomplete_value": false,
      "site": "004fbba4",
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
            "const:9b8:8"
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
      "004fddc4",
      "PARAM",
      [
        "storage",
        "002af9b8",
        null,
        "string"
      ]
    ],
    [
      "004fdddc",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fddf0",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fddc4",
      "PARAM",
      [
        "storage",
        "002b066f",
        null,
        "string"
      ]
    ],
    [
      "004fdddc",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ],
    [
      "004fddf0",
      "READ",
      [
        "storage",
        "00c9fdb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md#insn-004fbba4) · [`004fbbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md#insn-004fbbb8) · [`004fbb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbb78.md#insn-004fbb90)
- 新版 [`004fddd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdda8.md#insn-004fddd4) · [`004fdde8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdda8.md#insn-004fdde8) · [`004fddc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdda8.md#insn-004fddc0)

~~~diff
- 004fbba4 ["INT_ADD", "register:40f0:8", ["const:4fbba4:8", "const:4:8"]]
- 004fbba4 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fddd4 ["INT_ADD", "register:40f0:8", ["const:4fddd4:8", "const:4:8"]]
+ 004fddd4 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fbba4 bytes 0f761d94
+ 004fddd4 bytes cb7b1d94
- 004fbbb8 ["INT_ADD", "register:40f0:8", ["const:4fbbb8:8", "const:4:8"]]
- 004fbbb8 ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fdde8 ["INT_ADD", "register:40f0:8", ["const:4fdde8:8", "const:4:8"]]
+ 004fdde8 ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fbbb8 bytes be771d94
+ 004fdde8 bytes 7a7d1d94
- 004fbb90 ["COPY", "register:4000:8", ["const:2af000:8"]]
+ 004fddc0 ["COPY", "register:4000:8", ["const:2b0000:8"]]
- 004fbb90 bytes a0edff90
+ 004fddc0 bytes 80edfff0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa1181ca1533827c8ddfc78e60490c95"></a>

### [`004fbc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md) → [`004fde6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fde6c.md) _ZN5Botan14Encoding_ErrorC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b60.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)
- 新版 呼出元 1件 [`00c5d480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d480.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5d3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.74% / 新版 94.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fdebc",
      "incomplete_value": true,
      "site": "004fdec0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbc8c",
      "incomplete_value": true,
      "site": "004fbc90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fded8",
      "incomplete_value": true,
      "site": "004fdedc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbca8",
      "incomplete_value": true,
      "site": "004fbcac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fde88",
      "incomplete_value": false,
      "site": "004fde98",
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
            "const:96c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbc58",
      "incomplete_value": false,
      "site": "004fbc68",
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
            "const:d0d:8"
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
      "004fde88",
      "PARAM",
      [
        "storage",
        "002a8d0d",
        null,
        "string"
      ]
    ],
    [
      "004fdea0",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ],
    [
      "004fdeb4",
      "READ",
      [
        "storage",
        "00c9c090",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fde88",
      "PARAM",
      [
        "storage",
        "002a996c",
        null,
        "string"
      ]
    ],
    [
      "004fdea0",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ],
    [
      "004fdeb4",
      "READ",
      [
        "storage",
        "00c9fdb0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md#insn-004fbc68) · [`004fbc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md#insn-004fbc7c) · [`004fbc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbc3c.md#insn-004fbc54)
- 新版 [`004fde98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fde6c.md#insn-004fde98) · [`004fdeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fde6c.md#insn-004fdeac) · [`004fde84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fde6c.md#insn-004fde84)

~~~diff
- 004fbc68 ["INT_ADD", "register:40f0:8", ["const:4fbc68:8", "const:4:8"]]
- 004fbc68 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fde98 ["INT_ADD", "register:40f0:8", ["const:4fde98:8", "const:4:8"]]
+ 004fde98 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fbc68 bytes de751d94
+ 004fde98 bytes 9a7b1d94
- 004fbc7c ["INT_ADD", "register:40f0:8", ["const:4fbc7c:8", "const:4:8"]]
- 004fbc7c ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fdeac ["INT_ADD", "register:40f0:8", ["const:4fdeac:8", "const:4:8"]]
+ 004fdeac ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fbc7c bytes 8d771d94
+ 004fdeac bytes 497d1d94
- 004fbc54 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 004fde84 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 004fbc54 bytes 60edffb0
+ 004fde84 bytes 60edff90
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9069898c8b9ea63d0807576f49de9235"></a>

### [`004fbd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md) → [`004fdf30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdf30.md) _ZN5Botan14Decoding_ErrorC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5b120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b120.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)
- 新版 呼出元 1件 [`00c5ea40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ea40.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5d3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.89% / 新版 95.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fdfd4",
      "incomplete_value": true,
      "site": "004fdfd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbda4",
      "incomplete_value": true,
      "site": "004fbda8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fe000",
      "incomplete_value": true,
      "site": "004fe004",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbdd0",
      "incomplete_value": true,
      "site": "004fbdd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fdf50",
      "incomplete_value": false,
      "site": "004fdf64",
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
            "const:b9b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbd20",
      "incomplete_value": false,
      "site": "004fbd34",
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
            "const:eae:8"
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
      "004fdf50",
      "PARAM",
      [
        "storage",
        "002bfeae",
        null,
        "string"
      ]
    ],
    [
      "004fdf6c",
      "PARAM",
      [
        "storage",
        "002a2038",
        null,
        "string"
      ]
    ],
    [
      "004fdfb8",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fdf50",
      "PARAM",
      [
        "storage",
        "002c0b9b",
        null,
        "string"
      ]
    ],
    [
      "004fdf6c",
      "PARAM",
      [
        "storage",
        "002a2cb8",
        null,
        "string"
      ]
    ],
    [
      "004fdfb8",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md#insn-004fbd34) · [`004fbd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md#insn-004fbd44) · [`004fbd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbd00.md#insn-004fbd94)
- 新版 [`004fdf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdf30.md#insn-004fdf64) · [`004fdf74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdf30.md#insn-004fdf74) · [`004fdfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fd/004fdf30.md#insn-004fdfc4)

~~~diff
- 004fbd34 ["INT_ADD", "register:40f0:8", ["const:4fbd34:8", "const:4:8"]]
- 004fbd34 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fdf64 ["INT_ADD", "register:40f0:8", ["const:4fdf64:8", "const:4:8"]]
+ 004fdf64 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fbd34 bytes ab751d94
+ 004fdf64 bytes 677b1d94
- 004fbd44 ["INT_ADD", "register:40f0:8", ["const:4fbd44:8", "const:4:8"]]
- 004fbd44 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004fdf74 ["INT_ADD", "register:40f0:8", ["const:4fdf74:8", "const:4:8"]]
+ 004fdf74 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004fbd44 bytes 57751d94
+ 004fdf74 bytes 137b1d94
- 004fbd94 ["INT_ADD", "register:40f0:8", ["const:4fbd94:8", "const:4:8"]]
- 004fbd94 ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fdfc4 ["INT_ADD", "register:40f0:8", ["const:4fdfc4:8", "const:4:8"]]
+ 004fdfc4 ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fbd94 bytes 47771d94
+ 004fdfc4 bytes 037d1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9252bf000a7a4abe3d8a615e4fd1042"></a>

### [`004fbea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md) → [`004fe0d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe0d4.md) _ZN5Botan17Integrity_FailureC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe11c",
      "incomplete_value": true,
      "site": "004fe11c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbeec",
      "incomplete_value": true,
      "site": "004fbeec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe158",
      "incomplete_value": true,
      "site": "004fe15c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbf28",
      "incomplete_value": true,
      "site": "004fbf2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fe0f4",
      "incomplete_value": false,
      "site": "004fe104",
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
            "const:33b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fbec4",
      "incomplete_value": false,
      "site": "004fbed4",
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
            "const:670:8"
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
      "004fe0f4",
      "PARAM",
      [
        "storage",
        "002a6670",
        null,
        "string"
      ]
    ],
    [
      "004fe110",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fe11c",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fe0f4",
      "PARAM",
      [
        "storage",
        "002a733b",
        null,
        "string"
      ]
    ],
    [
      "004fe110",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fe11c",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md#insn-004fbed4) · [`004fbec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md#insn-004fbec0) · [`004fbec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbea4.md#insn-004fbec4)
- 新版 [`004fe104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe0d4.md#insn-004fe104) · [`004fe0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe0d4.md#insn-004fe0f0) · [`004fe0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe0d4.md#insn-004fe0f4)

~~~diff
- 004fbed4 ["INT_ADD", "register:40f0:8", ["const:4fbed4:8", "const:4:8"]]
- 004fbed4 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fe104 ["INT_ADD", "register:40f0:8", ["const:4fe104:8", "const:4:8"]]
+ 004fe104 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fbed4 bytes 43751d94
+ 004fe104 bytes ff7a1d94
- 004fbec0 ["COPY", "register:4000:8", ["const:2a6000:8"]]
+ 004fe0f0 ["COPY", "register:4000:8", ["const:2a7000:8"]]
- 004fbec0 bytes 40edfff0
+ 004fe0f0 bytes 40edffb0
- 004fbec4 ["COPY", "tmp:0:8", ["const:670:8"]]
- 004fbec4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fbec4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fbec4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fe0f4 ["COPY", "tmp:0:8", ["const:33b:8"]]
+ 004fe0f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fe0f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fe0f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fbec4 bytes 00c01991
+ 004fe0f4 bytes 00ec0c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31dceb5b0cf8e7e8a0781a0411e31d91"></a>

### [`004fbf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md) → [`004fe1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe1bc.md) _ZN5Botan11Invalid_OIDC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b10.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)
- 新版 呼出元 1件 [`00c5d430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d430.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5d3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe220",
      "incomplete_value": true,
      "site": "004fe224",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fbff0",
      "incomplete_value": true,
      "site": "004fbff4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fe240",
      "incomplete_value": true,
      "site": "004fe244",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fc010",
      "incomplete_value": true,
      "site": "004fc014",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe25c",
      "incomplete_value": true,
      "site": "004fe260",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fc02c",
      "incomplete_value": true,
      "site": "004fc030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004fe1d8",
      "PARAM",
      [
        "storage",
        "002ba2dc",
        null,
        "string"
      ]
    ],
    [
      "004fe1f0",
      "PARAM",
      [
        "storage",
        "002bfeae",
        null,
        "string"
      ]
    ],
    [
      "004fe204",
      "PARAM",
      [
        "storage",
        "002a6432",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004fe1d8",
      "PARAM",
      [
        "storage",
        "002bb010",
        null,
        "string"
      ]
    ],
    [
      "004fe1f0",
      "PARAM",
      [
        "storage",
        "002c0b9b",
        null,
        "string"
      ]
    ],
    [
      "004fe204",
      "PARAM",
      [
        "storage",
        "002a70fd",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fbfb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md#insn-004fbfb8) · [`004fbfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md#insn-004fbfcc) · [`004fbfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fb/004fbf8c.md#insn-004fbfe0)
- 新版 [`004fe1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe1bc.md#insn-004fe1e8) · [`004fe1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe1bc.md#insn-004fe1fc) · [`004fe210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe1bc.md#insn-004fe210)

~~~diff
- 004fbfb8 ["INT_ADD", "register:40f0:8", ["const:4fbfb8:8", "const:4:8"]]
- 004fbfb8 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fe1e8 ["INT_ADD", "register:40f0:8", ["const:4fe1e8:8", "const:4:8"]]
+ 004fe1e8 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fbfb8 bytes 0a751d94
+ 004fe1e8 bytes c67a1d94
- 004fbfcc ["INT_ADD", "register:40f0:8", ["const:4fbfcc:8", "const:4:8"]]
- 004fbfcc ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fe1fc ["INT_ADD", "register:40f0:8", ["const:4fe1fc:8", "const:4:8"]]
+ 004fe1fc ["CALL", null, ["callee:00c5cd00:8"]]
- 004fbfcc bytes 05751d94
+ 004fe1fc bytes c17a1d94
- 004fbfe0 ["INT_ADD", "register:40f0:8", ["const:4fbfe0:8", "const:4:8"]]
- 004fbfe0 ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fe210 ["INT_ADD", "register:40f0:8", ["const:4fe210:8", "const:4:8"]]
+ 004fe210 ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fbfe0 bytes b4761d94
+ 004fe210 bytes 707c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed1a7ce1c1f7fe77e0d504ab5b35cd40"></a>

### [`004fc09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md) → [`004fe2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe2cc.md) _ZN5Botan15Stream_IO_ErrorC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ae0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 1件 [`00c5d400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d400.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.11% / 新版 91.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe314",
      "incomplete_value": true,
      "site": "004fe314",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fc0e4",
      "incomplete_value": true,
      "site": "004fc0e4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe350",
      "incomplete_value": true,
      "site": "004fe354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fc120",
      "incomplete_value": true,
      "site": "004fc124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fe2ec",
      "incomplete_value": false,
      "site": "004fe2fc",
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
            "const:bb7:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc0bc",
      "incomplete_value": false,
      "site": "004fc0cc",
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
            "const:df8:8"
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
      "004fe2ec",
      "PARAM",
      [
        "storage",
        "002b4df8",
        null,
        "string"
      ]
    ],
    [
      "004fe308",
      "READ",
      [
        "storage",
        "00c9c100",
        null,
        "pointer"
      ]
    ],
    [
      "004fe314",
      "DATA",
      [
        "storage",
        "00c68758",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fe2ec",
      "PARAM",
      [
        "storage",
        "002b5bb7",
        null,
        "string"
      ]
    ],
    [
      "004fe308",
      "READ",
      [
        "storage",
        "00c9fe20",
        null,
        "pointer"
      ]
    ],
    [
      "004fe314",
      "DATA",
      [
        "storage",
        "00c6c078",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fc0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md#insn-004fc0cc) · [`004fc0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md#insn-004fc0b8) · [`004fc0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc09c.md#insn-004fc0bc)
- 新版 [`004fe2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe2cc.md#insn-004fe2fc) · [`004fe2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe2cc.md#insn-004fe2e8) · [`004fe2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe2cc.md#insn-004fe2ec)

~~~diff
- 004fc0cc ["INT_ADD", "register:40f0:8", ["const:4fc0cc:8", "const:4:8"]]
- 004fc0cc ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fe2fc ["INT_ADD", "register:40f0:8", ["const:4fe2fc:8", "const:4:8"]]
+ 004fe2fc ["CALL", null, ["callee:00c5cd00:8"]]
- 004fc0cc bytes c5741d94
+ 004fe2fc bytes 817a1d94
- 004fc0b8 ["COPY", "register:4000:8", ["const:2b4000:8"]]
+ 004fe2e8 ["COPY", "register:4000:8", ["const:2b5000:8"]]
- 004fc0b8 bytes c0edff90
+ 004fe2e8 bytes a0edfff0
- 004fc0bc ["COPY", "tmp:0:8", ["const:df8:8"]]
- 004fc0bc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fc0bc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fc0bc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fe2ec ["COPY", "tmp:0:8", ["const:bb7:8"]]
+ 004fe2ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fe2ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fe2ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fc0bc bytes 00e03791
+ 004fe2ec bytes 00dc2e91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a5c8ea11b98ce10f11a08c278bf9ab3"></a>

### [`004fc184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md) → [`004fe3b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe3b4.md) _ZN5Botan17Self_Test_FailureC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5ab50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab50.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) [`00c5e470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e470.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe408",
      "incomplete_value": true,
      "site": "004fe40c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fc1d8",
      "incomplete_value": true,
      "site": "004fc1dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fe3d0",
      "incomplete_value": false,
      "site": "004fe3e0",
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
            "const:97a:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc1a0",
      "incomplete_value": false,
      "site": "004fc1b0",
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
            "const:cb8:8"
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
      "004fe3d0",
      "PARAM",
      [
        "storage",
        "002b1cb8",
        null,
        "string"
      ]
    ],
    [
      "004fe404",
      "READ",
      [
        "storage",
        "00c9c3e0",
        null,
        "pointer"
      ]
    ],
    [
      "004fe40c",
      "DATA",
      [
        "storage",
        "00c68a28",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fe3d0",
      "PARAM",
      [
        "storage",
        "002b297a",
        null,
        "string"
      ]
    ],
    [
      "004fe404",
      "READ",
      [
        "storage",
        "00ca0100",
        null,
        "pointer"
      ]
    ],
    [
      "004fe40c",
      "DATA",
      [
        "storage",
        "00c6c348",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fc1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md#insn-004fc1b0) · [`004fc19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md#insn-004fc19c) · [`004fc1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc184.md#insn-004fc1a0)
- 新版 [`004fe3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe3b4.md#insn-004fe3e0) · [`004fe3cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe3b4.md#insn-004fe3cc) · [`004fe3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe3b4.md#insn-004fe3d0)

~~~diff
- 004fc1b0 ["INT_ADD", "register:40f0:8", ["const:4fc1b0:8", "const:4:8"]]
- 004fc1b0 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004fe3e0 ["INT_ADD", "register:40f0:8", ["const:4fe3e0:8", "const:4:8"]]
+ 004fe3e0 ["CALL", null, ["callee:00c5cd00:8"]]
- 004fc1b0 bytes 8c741d94
+ 004fe3e0 bytes 487a1d94
- 004fc19c ["COPY", "register:4000:8", ["const:2b1000:8"]]
+ 004fe3cc ["COPY", "register:4000:8", ["const:2b2000:8"]]
- 004fc19c bytes a0edffb0
+ 004fe3cc bytes a0edff90
- 004fc1a0 ["COPY", "tmp:0:8", ["const:cb8:8"]]
- 004fc1a0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004fc1a0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004fc1a0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004fe3d0 ["COPY", "tmp:0:8", ["const:97a:8"]]
+ 004fe3d0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004fe3d0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004fe3d0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004fc1a0 bytes 00e03291
+ 004fe3d0 bytes 00e82591
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6949db7d7a0b8848a8be6db757935bd8"></a>

### [`004fc230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md) → [`004fe460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe460.md) _ZN5Botan15Not_ImplementedC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a810.md) · 呼出先 1件 [`00c59ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ab0.md)
- 新版 呼出元 1件 [`00c5e130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e130.md) · 呼出先 1件 [`00c5d3d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d3d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.33% / 新版 93.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe488",
      "incomplete_value": true,
      "site": "004fe48c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004fc258",
      "incomplete_value": true,
      "site": "004fc25c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fe474",
      "incomplete_value": false,
      "site": "004fe47c",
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
            "const:688:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc244",
      "incomplete_value": false,
      "site": "004fc24c",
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
            "const:9d1:8"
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
      "004fe474",
      "PARAM",
      [
        "storage",
        "002af9d1",
        null,
        "string"
      ]
    ],
    [
      "004fe484",
      "READ",
      [
        "storage",
        "00c9c3e8",
        null,
        "pointer"
      ]
    ],
    [
      "004fe48c",
      "DATA",
      [
        "storage",
        "00c68a50",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004fe474",
      "PARAM",
      [
        "storage",
        "002b0688",
        null,
        "string"
      ]
    ],
    [
      "004fe484",
      "READ",
      [
        "storage",
        "00ca0108",
        null,
        "pointer"
      ]
    ],
    [
      "004fe48c",
      "DATA",
      [
        "storage",
        "00c6c370",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fc24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md#insn-004fc24c) · [`004fc240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md#insn-004fc240) · [`004fc244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc230.md#insn-004fc244)
- 新版 [`004fe47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe460.md#insn-004fe47c) · [`004fe470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe460.md#insn-004fe470) · [`004fe474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe460.md#insn-004fe474)

~~~diff
- 004fc24c ["INT_ADD", "register:40f0:8", ["const:4fc24c:8", "const:4:8"]]
- 004fc24c ["CALL", null, ["callee:00c5d3d0:8"]]
+ 004fe47c ["INT_ADD", "register:40f0:8", ["const:4fe47c:8", "const:4:8"]]
+ 004fe47c ["CALL", null, ["callee:00c5d3d0:8"]]
- 004fc24c bytes 19761d94
+ 004fe47c bytes d57b1d94
- 004fc240 ["COPY", "register:4008:8", ["const:2af000:8"]]
+ 004fe470 ["COPY", "register:4008:8", ["const:2b0000:8"]]
- 004fc240 bytes 81edfff0
+ 004fe470 bytes 81edffd0
- 004fc244 ["COPY", "tmp:0:8", ["const:9d1:8"]]
- 004fc244 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
- 004fc244 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
- 004fc244 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
+ 004fe474 ["COPY", "tmp:0:8", ["const:688:8"]]
+ 004fe474 ["INT_CARRY", "register:105:1", ["register:4008:8", "tmp:0:8"]]
+ 004fe474 ["INT_SCARRY", "register:106:1", ["register:4008:8", "tmp:0:8"]]
+ 004fe474 ["INT_ADD", "tmp:1:8", ["register:4008:8", "tmp:0:8"]]
- 004fc244 bytes 21442791
+ 004fe474 bytes 21201a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-637af531d802c5c8ab3dfcc9636595f4"></a>

### [`004fc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md) → [`004fe49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md) _ZN5Botan19get_files_recursiveERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5ab60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab60.md) · 呼出先 20件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`0053a28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md) [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md)
- 新版 呼出元 1件 [`00c5e480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e480.md) · 呼出先 20件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`0053c4bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c4bc.md) [`0053c654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053c/0053c654.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 99.11% / 新版 99.11%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004fe6c0",
      "incomplete_value": false,
      "site": "004fe6c0",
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
            "const:f98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc490",
      "incomplete_value": false,
      "site": "004fc490",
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
            "const:678:8"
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
      "definition_site": "004fe6d4",
      "incomplete_value": true,
      "site": "004fe6d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:110:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fc4a4",
      "incomplete_value": true,
      "site": "004fc4a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:3f0:8"
              ]
            ]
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
      "004fe6c0",
      "DATA",
      [
        "storage",
        "00c6b678",
        null,
        "undefined *"
      ]
    ],
    [
      "004fe6d0",
      "READ",
      [
        "storage",
        "00c9c3f0",
        null,
        "pointer"
      ]
    ],
    [
      "004fe6d4",
      "DATA",
      [
        "storage",
        "0112b148",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004fe6c0",
      "DATA",
      [
        "storage",
        "00c6ef98",
        null,
        "undefined *"
      ]
    ],
    [
      "004fe6d0",
      "READ",
      [
        "storage",
        "00ca0110",
        null,
        "pointer"
      ]
    ],
    [
      "004fe6d4",
      "DATA",
      [
        "storage",
        "0115a148",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fc2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md#insn-004fc2c8) · [`004fc334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md#insn-004fc334) · [`004fc34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md#insn-004fc34c)
- 新版 [`004fe4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md#insn-004fe4f8) · [`004fe564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md#insn-004fe564) · [`004fe57c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fe49c.md#insn-004fe57c)

~~~diff
- 004fc2c8 ["INT_ADD", "register:40f0:8", ["const:4fc2c8:8", "const:4:8"]]
- 004fc2c8 ["CALL", null, ["callee:0053c654:8"]]
+ 004fe4f8 ["INT_ADD", "register:40f0:8", ["const:4fe4f8:8", "const:4:8"]]
+ 004fe4f8 ["CALL", null, ["callee:0053c654:8"]]
- 004fc2c8 bytes 57f80094
+ 004fe4f8 bytes 57f80094
- 004fc334 ["INT_ADD", "register:40f0:8", ["const:4fc334:8", "const:4:8"]]
- 004fc334 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004fe564 ["INT_ADD", "register:40f0:8", ["const:4fe564:8", "const:4:8"]]
+ 004fe564 ["CALL", null, ["callee:0043e0c0:8"]]
- 004fc334 bytes d7fefc97
+ 004fe564 bytes d7fefc97
- 004fc34c ["INT_ADD", "register:40f0:8", ["const:4fc34c:8", "const:4:8"]]
- 004fc34c ["CALL", null, ["callee:0053c4bc:8"]]
+ 004fe57c ["INT_ADD", "register:40f0:8", ["const:4fe57c:8", "const:4:8"]]
+ 004fe57c ["CALL", null, ["callee:0053c4bc:8"]]
- 004fc34c bytes d0f70094
+ 004fe57c bytes d0f70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1092c8b07e5210b04817daae5af91601"></a>

### [`004fcae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md) → [`004fed14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed14.md) _ZN5Botan15allocate_memoryEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5aba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aba0.md) · 呼出先 5件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d60.md) [`00c59d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d70.md)
- 新版 呼出元 1件 [`00c5e4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e4c0.md) · 呼出先 5件 [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d680.md) [`00c5d690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d690.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004fed50",
      "incomplete_value": true,
      "site": "004fed58",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e38:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fcb20",
      "incomplete_value": true,
      "site": "004fcb28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:118:8"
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
      "definition_site": "004fed54",
      "incomplete_value": true,
      "site": "004fed58",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004fcb24",
      "incomplete_value": true,
      "site": "004fcb28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:120:8"
              ]
            ]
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
      "004fed50",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004fed50",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004fed54",
      "READ",
      [
        "storage",
        "00c9c120",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004fed50",
      "READ",
      [
        "storage",
        "00c9fe38",
        null,
        "pointer"
      ]
    ],
    [
      "004fed50",
      "PARAM",
      [
        "storage",
        "00c9b6e8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004fed54",
      "READ",
      [
        "storage",
        "00c9fe40",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004fcb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md#insn-004fcb28) · [`004fcaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md#insn-004fcaf0) · [`004fcb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fcae4.md#insn-004fcb08)
- 新版 [`004fed58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed14.md#insn-004fed58) · [`004fed20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed14.md#insn-004fed20) · [`004fed38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fed14.md#insn-004fed38)

~~~diff
- 004fcb28 ["INT_ADD", "register:40f0:8", ["const:4fcb28:8", "const:4:8"]]
- 004fcb28 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004fed58 ["INT_ADD", "register:40f0:8", ["const:4fed58:8", "const:4:8"]]
+ 004fed58 ["CALL", null, ["callee:00c5cb60:8"]]
- 004fcb28 bytes c6711d94
+ 004fed58 bytes 82771d94
- 004fcaf0 ["INT_ADD", "register:40f0:8", ["const:4fcaf0:8", "const:4:8"]]
- 004fcaf0 ["CALL", null, ["callee:00c5d680:8"]]
+ 004fed20 ["INT_ADD", "register:40f0:8", ["const:4fed20:8", "const:4:8"]]
+ 004fed20 ["CALL", null, ["callee:00c5d680:8"]]
- 004fcaf0 bytes 9c741d94
+ 004fed20 bytes 587a1d94
- 004fcb08 ["INT_ADD", "register:40f0:8", ["const:4fcb08:8", "const:4:8"]]
- 004fcb08 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004fed38 ["INT_ADD", "register:40f0:8", ["const:4fed38:8", "const:4:8"]]
+ 004fed38 ["CALL", null, ["callee:00c5cb40:8"]]
- 004fcb08 bytes c6711d94
+ 004fed38 bytes 82771d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

