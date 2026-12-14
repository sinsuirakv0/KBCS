# v16.0.4 → v16.1.0 · 最優先の変更候補 (65)

[一覧の目次](README.md)

<a id="compare-e0549ea0599d55c2b32e04fe5855ce48"></a>

### [`00b4bab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md) → [`00b4f3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ec.md) _ZN8firebase4util4file10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f41c",
      "incomplete_value": true,
      "site": "00b4f41c",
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
            "const:c40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bae0",
      "incomplete_value": true,
      "site": "00b4bae0",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f400",
      "incomplete_value": true,
      "site": "00b4f400",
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
      "definition_site": "00b4bac4",
      "incomplete_value": true,
      "site": "00b4bac4",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f40c",
      "incomplete_value": false,
      "site": "00b4f414",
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
            "const:a46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bad0",
      "incomplete_value": false,
      "site": "00b4bad8",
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
            "const:c66:8"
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
      "00b4f3fc",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f40c",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4f41c",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f3fc",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f40c",
      "PARAM",
      [
        "storage",
        "002b7a46",
        null,
        "string"
      ]
    ],
    [
      "00b4f41c",
      "WRITE",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md#insn-00b4bad8) · [`00b4bae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md#insn-00b4bae0) · [`00b4babc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bab0.md#insn-00b4babc)
- 新版 [`00b4f414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ec.md#insn-00b4f414) · [`00b4f41c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ec.md#insn-00b4f41c) · [`00b4f3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f3ec.md#insn-00b4f3f8)

~~~diff
- 00b4bad8 ["INT_ADD", "register:40f0:8", ["const:b4bad8:8", "const:4:8"]]
- 00b4bad8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f414 ["INT_ADD", "register:40f0:8", ["const:b4f414:8", "const:4:8"]]
+ 00b4f414 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4bad8 bytes da410494
+ 00b4f414 bytes d3410494
- 00b4bae0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
- 00b4bae0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f41c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c40:8"]]
+ 00b4f41c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bae0 bytes 60ea06f9
+ 00b4f41c bytes 602206f9
- 00b4babc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f3f8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4babc bytes d32e00f0
+ 00b4f3f8 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2103470be6c536116457fa2a5a6d00d"></a>

### [`00b4baf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md) → [`00b4f430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f430.md) _ZN8firebase4util4file10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f460",
      "incomplete_value": true,
      "site": "00b4f460",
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
            "const:c40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bb24",
      "incomplete_value": true,
      "site": "00b4bb24",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f444",
      "incomplete_value": true,
      "site": "00b4f444",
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
      "definition_site": "00b4bb08",
      "incomplete_value": true,
      "site": "00b4bb08",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f44c",
      "incomplete_value": false,
      "site": "00b4f458",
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
            "const:a46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bb10",
      "incomplete_value": false,
      "site": "00b4bb1c",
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
            "const:c66:8"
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
      "00b4f440",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f44c",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4f460",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f440",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f44c",
      "PARAM",
      [
        "storage",
        "002b7a46",
        null,
        "string"
      ]
    ],
    [
      "00b4f460",
      "WRITE",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md#insn-00b4bb1c) · [`00b4bb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md#insn-00b4bb24) · [`00b4bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4baf4.md#insn-00b4bb00)
- 新版 [`00b4f458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f430.md#insn-00b4f458) · [`00b4f460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f430.md#insn-00b4f460) · [`00b4f43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f430.md#insn-00b4f43c)

~~~diff
- 00b4bb1c ["INT_ADD", "register:40f0:8", ["const:b4bb1c:8", "const:4:8"]]
- 00b4bb1c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f458 ["INT_ADD", "register:40f0:8", ["const:b4f458:8", "const:4:8"]]
+ 00b4f458 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4bb1c bytes c9410494
+ 00b4f458 bytes c2410494
- 00b4bb24 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dd0:8"]]
- 00b4bb24 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f460 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c40:8"]]
+ 00b4f460 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bb24 bytes 60ea06f9
+ 00b4f460 bytes 602206f9
- 00b4bb00 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f43c ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4bb00 bytes d32e00f0
+ 00b4f43c bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b13c7b3e0b69b64411699a0635961aa0"></a>

### [`00b4bb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md) → [`00b4f480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f480.md) _ZN8firebase4util4file15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f508",
      "incomplete_value": true,
      "site": "00b4f508",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bbcc",
      "incomplete_value": true,
      "site": "00b4bbcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:dd8:8"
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
      "definition_site": "00b4f4b4",
      "incomplete_value": true,
      "site": "00b4f4c0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:c40:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bb78",
      "incomplete_value": true,
      "site": "00b4bb84",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
      "00b4f494",
      "READ",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f4b4",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f508",
      "WRITE",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f494",
      "READ",
      [
        "storage",
        "01155c48",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f4b4",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f508",
      "WRITE",
      [
        "storage",
        "01155c48",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md#insn-00b4bb84) · [`00b4bbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md#insn-00b4bbcc) · [`00b4bb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bb44.md#insn-00b4bb54)
- 新版 [`00b4f4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f480.md#insn-00b4f4c0) · [`00b4f508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f480.md#insn-00b4f508) · [`00b4f490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f480.md#insn-00b4f490)

~~~diff
- 00b4bb84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4bb84 ["INT_ADD", "register:40f0:8", ["const:b4bb84:8", "const:4:8"]]
- 00b4bb84 ["CALLIND", null, ["register:0:8"]]
+ 00b4f4c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f4c0 ["INT_ADD", "register:40f0:8", ["const:b4f4c0:8", "const:4:8"]]
+ 00b4f4c0 ["CALLIND", null, ["register:0:8"]]
- 00b4bb84 bytes 00013fd6
+ 00b4f4c0 bytes 00013fd6
- 00b4bbcc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4bbcc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:dd8:8"]]
- 00b4bbcc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4f508 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4f508 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:c48:8"]]
+ 00b4f508 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4bbcc bytes a0623739
+ 00b4f508 bytes a0223139
- 00b4bb54 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4f490 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4bb54 bytes d52e00f0
+ 00b4f490 bytes 353000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b558a225420536e608f5073f98769baa"></a>

### [`00b4bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md) → [`00b4f51c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f51c.md) _ZN8firebase4util4file12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f558",
      "incomplete_value": true,
      "site": "00b4f558",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:c48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bc1c",
      "incomplete_value": true,
      "site": "00b4bc1c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:dd8:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f5a8",
      "incomplete_value": true,
      "site": "00b4f5a8",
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
            "const:c40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bc6c",
      "incomplete_value": true,
      "site": "00b4bc6c",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f534",
      "incomplete_value": true,
      "site": "00b4f534",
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
      "definition_site": "00b4bbf8",
      "incomplete_value": true,
      "site": "00b4bbf8",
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
      "00b4f530",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f53c",
      "READ",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f558",
      "WRITE",
      [
        "storage",
        "01126dd8",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f530",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f53c",
      "READ",
      [
        "storage",
        "01155c48",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f558",
      "WRITE",
      [
        "storage",
        "01155c48",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md#insn-00b4bc1c) · [`00b4bc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md#insn-00b4bc68) · [`00b4bc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bbe0.md#insn-00b4bc6c)
- 新版 [`00b4f558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f51c.md#insn-00b4f558) · [`00b4f5a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f51c.md#insn-00b4f5a4) · [`00b4f5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f51c.md#insn-00b4f5a8)

~~~diff
- 00b4bc1c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4bc1c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4bc1c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:dd8:8"]]
- 00b4bc1c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4f558 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4f558 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4f558 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:c48:8"]]
+ 00b4f558 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4bc1c bytes bf623739
+ 00b4f558 bytes bf223139
- 00b4bc68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4bc68 ["INT_ADD", "register:40f0:8", ["const:b4bc68:8", "const:4:8"]]
- 00b4bc68 ["CALLIND", null, ["register:0:8"]]
+ 00b4f5a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f5a4 ["INT_ADD", "register:40f0:8", ["const:b4f5a4:8", "const:4:8"]]
+ 00b4f5a4 ["CALLIND", null, ["register:0:8"]]
- 00b4bc68 bytes 00013fd6
+ 00b4f5a4 bytes 00013fd6
- 00b4bc6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
- 00b4bc6c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4bc6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4f5a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c40:8"]]
+ 00b4f5a8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4f5a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4bc6c bytes 9fea06f9
+ 00b4f5a8 bytes 9f2206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b00aab32c039eca9a0522cbd407373a"></a>

### [`00b4bc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md) → [`00b4f5bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f5bc.md) _ZN8firebase4util4file14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f5fc",
      "incomplete_value": true,
      "site": "00b4f5fc",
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
            "const:c40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bcc0",
      "incomplete_value": true,
      "site": "00b4bcc0",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f5d8",
      "incomplete_value": true,
      "site": "00b4f5d8",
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
      "definition_site": "00b4bc9c",
      "incomplete_value": true,
      "site": "00b4bc9c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f5e0",
      "incomplete_value": false,
      "site": "00b4f5f4",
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
            "const:a46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bca4",
      "incomplete_value": false,
      "site": "00b4bcb8",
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
            "const:c66:8"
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
      "00b4f5d0",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f5e0",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4f5fc",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f5d0",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f5e0",
      "PARAM",
      [
        "storage",
        "002b7a46",
        null,
        "string"
      ]
    ],
    [
      "00b4f5fc",
      "WRITE",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bcb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md#insn-00b4bcb8) · [`00b4bcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md#insn-00b4bcc0) · [`00b4bc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bc80.md#insn-00b4bc8c)
- 新版 [`00b4f5f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f5bc.md#insn-00b4f5f4) · [`00b4f5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f5bc.md#insn-00b4f5fc) · [`00b4f5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f5bc.md#insn-00b4f5c8)

~~~diff
- 00b4bcb8 ["INT_ADD", "register:40f0:8", ["const:b4bcb8:8", "const:4:8"]]
- 00b4bcb8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f5f4 ["INT_ADD", "register:40f0:8", ["const:b4f5f4:8", "const:4:8"]]
+ 00b4f5f4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4bcb8 bytes 62410494
+ 00b4f5f4 bytes 5b410494
- 00b4bcc0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
- 00b4bcc0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f5fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c40:8"]]
+ 00b4f5fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bcc0 bytes 80ea06f9
+ 00b4f5fc bytes 802206f9
- 00b4bc8c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4f5c8 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4bc8c bytes d42e00f0
+ 00b4f5c8 bytes 343000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b51c759a57bd9ddd9f1bf047f3fc060f"></a>

### [`00b4bcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md) → [`00b4f62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f62c.md) _ZN8firebase4util4file11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c840.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c60160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60160.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f648",
      "incomplete_value": false,
      "site": "00b4f64c",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bd0c",
      "incomplete_value": false,
      "site": "00b4bd10",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b4f658",
      "incomplete_value": true,
      "site": "00b4f664",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bd1c",
      "incomplete_value": true,
      "site": "00b4bd28",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b4f648",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4f658",
      "DATA",
      [
        "storage",
        "01126de0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f648",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4f658",
      "DATA",
      [
        "storage",
        "01155c50",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md#insn-00b4bd10) · [`00b4bd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md#insn-00b4bd08) · [`00b4bd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bcf0.md#insn-00b4bd0c)
- 新版 [`00b4f64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f62c.md#insn-00b4f64c) · [`00b4f644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f62c.md#insn-00b4f644) · [`00b4f648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f62c.md#insn-00b4f648)

~~~diff
- 00b4bd10 ["INT_ADD", "register:40f0:8", ["const:b4bd10:8", "const:4:8"]]
- 00b4bd10 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4f64c ["INT_ADD", "register:40f0:8", ["const:b4f64c:8", "const:4:8"]]
+ 00b4f64c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4bd10 bytes 88410494
+ 00b4f64c bytes 81410494
- 00b4bd08 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4f644 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4bd08 bytes e0baffb0
+ 00b4f644 bytes c0baffd0
- 00b4bd0c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4bd0c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4bd0c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4bd0c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f648 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4f648 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f648 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f648 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4bd0c bytes 00600f91
+ 00b4f648 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d79b364876746518cb4b337486f9c804"></a>

### [`00b4bd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md) → [`00b4f668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f668.md) _ZN8firebase4util4file13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f6a8",
      "incomplete_value": true,
      "site": "00b4f6a8",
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
            "const:c40:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bd6c",
      "incomplete_value": true,
      "site": "00b4bd6c",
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
            "const:dd0:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f684",
      "incomplete_value": true,
      "site": "00b4f684",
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
      "definition_site": "00b4bd48",
      "incomplete_value": true,
      "site": "00b4bd48",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f68c",
      "incomplete_value": false,
      "site": "00b4f6a0",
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
            "const:a46:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bd50",
      "incomplete_value": false,
      "site": "00b4bd64",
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
            "const:c66:8"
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
      "00b4f67c",
      "READ",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f68c",
      "PARAM",
      [
        "storage",
        "002b6c66",
        null,
        "string"
      ]
    ],
    [
      "00b4f6a8",
      "WRITE",
      [
        "storage",
        "01126dd0",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f67c",
      "READ",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f68c",
      "PARAM",
      [
        "storage",
        "002b7a46",
        null,
        "string"
      ]
    ],
    [
      "00b4f6a8",
      "WRITE",
      [
        "storage",
        "01155c40",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md#insn-00b4bd64) · [`00b4bd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md#insn-00b4bd6c) · [`00b4bd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd2c.md#insn-00b4bd38)
- 新版 [`00b4f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f668.md#insn-00b4f6a0) · [`00b4f6a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f668.md#insn-00b4f6a8) · [`00b4f674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f668.md#insn-00b4f674)

~~~diff
- 00b4bd64 ["INT_ADD", "register:40f0:8", ["const:b4bd64:8", "const:4:8"]]
- 00b4bd64 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f6a0 ["INT_ADD", "register:40f0:8", ["const:b4f6a0:8", "const:4:8"]]
+ 00b4f6a0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4bd64 bytes 37410494
+ 00b4f6a0 bytes 30410494
- 00b4bd6c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dd0:8"]]
- 00b4bd6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f6a8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c40:8"]]
+ 00b4f6a8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4bd6c bytes 80ea06f9
+ 00b4f6a8 bytes 802206f9
- 00b4bd38 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4f674 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4bd38 bytes d42e00f0
+ 00b4f674 bytes 343000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a430efab660d1c85ab5d6f4d89c7abf"></a>

### [`00b4bd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md) → [`00b4f6d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f6d8.md) _ZN8firebase4util4file10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f6f4",
      "incomplete_value": false,
      "site": "00b4f6f8",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bdb8",
      "incomplete_value": false,
      "site": "00b4bdbc",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b4f704",
      "incomplete_value": true,
      "site": "00b4f710",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bdc8",
      "incomplete_value": true,
      "site": "00b4bdd4",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b4f6f4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4f704",
      "DATA",
      [
        "storage",
        "01126e20",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4f6f4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4f704",
      "DATA",
      [
        "storage",
        "01155c90",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md#insn-00b4bdbc) · [`00b4bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md#insn-00b4bdb4) · [`00b4bdb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bd9c.md#insn-00b4bdb8)
- 新版 [`00b4f6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f6d8.md#insn-00b4f6f8) · [`00b4f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f6d8.md#insn-00b4f6f0) · [`00b4f6f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f6d8.md#insn-00b4f6f4)

~~~diff
- 00b4bdbc ["INT_ADD", "register:40f0:8", ["const:b4bdbc:8", "const:4:8"]]
- 00b4bdbc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4f6f8 ["INT_ADD", "register:40f0:8", ["const:b4f6f8:8", "const:4:8"]]
+ 00b4f6f8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4bdbc bytes 5d410494
+ 00b4f6f8 bytes 56410494
- 00b4bdb4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4f6f0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4bdb4 bytes e0baffd0
+ 00b4f6f0 bytes c0bafff0
- 00b4bdb8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4bdb8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4bdb8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4bdb8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f6f4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4f6f4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f6f4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f6f4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4bdb8 bytes 003c1691
+ 00b4f6f4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a8deb7444449a365f76f7f9577ef8d6"></a>

### [`00b4bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md) → [`00b4f714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f714.md) _ZN8firebase4util11float_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f740",
      "incomplete_value": true,
      "site": "00b4f740",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4be04",
      "incomplete_value": true,
      "site": "00b4be04",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f728",
      "incomplete_value": true,
      "site": "00b4f728",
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
      "definition_site": "00b4bdec",
      "incomplete_value": true,
      "site": "00b4bdec",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f734",
      "incomplete_value": false,
      "site": "00b4f738",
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
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bdf8",
      "incomplete_value": false,
      "site": "00b4bdfc",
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
            "const:5f1:8"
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
      "00b4f724",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f734",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4f740",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f724",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f734",
      "PARAM",
      [
        "storage",
        "002aa250",
        null,
        "string"
      ]
    ],
    [
      "00b4f740",
      "WRITE",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md#insn-00b4bdfc) · [`00b4be04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md#insn-00b4be04) · [`00b4bde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bdd8.md#insn-00b4bde4)
- 新版 [`00b4f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f714.md#insn-00b4f738) · [`00b4f740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f714.md#insn-00b4f740) · [`00b4f720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f714.md#insn-00b4f720)

~~~diff
- 00b4bdfc ["INT_ADD", "register:40f0:8", ["const:b4bdfc:8", "const:4:8"]]
- 00b4bdfc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f738 ["INT_ADD", "register:40f0:8", ["const:b4f738:8", "const:4:8"]]
+ 00b4f738 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4bdfc bytes 11410494
+ 00b4f738 bytes 0a410494
- 00b4be04 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
- 00b4be04 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f740 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
+ 00b4f740 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4be04 bytes 601607f9
+ 00b4f740 bytes 604e06f9
- 00b4bde4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f720 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4bde4 bytes d32e00f0
+ 00b4f720 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b92325b40bdae8c3b0a761edb4552180"></a>

### [`00b4be18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md) → [`00b4f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f754.md) _ZN8firebase4util11float_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f780",
      "incomplete_value": true,
      "site": "00b4f780",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4be44",
      "incomplete_value": true,
      "site": "00b4be44",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f768",
      "incomplete_value": true,
      "site": "00b4f768",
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
      "definition_site": "00b4be2c",
      "incomplete_value": true,
      "site": "00b4be2c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f770",
      "incomplete_value": false,
      "site": "00b4f778",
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
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4be34",
      "incomplete_value": false,
      "site": "00b4be3c",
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
            "const:5f1:8"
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
      "00b4f764",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f770",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4f780",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f764",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f770",
      "PARAM",
      [
        "storage",
        "002aa250",
        null,
        "string"
      ]
    ],
    [
      "00b4f780",
      "WRITE",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4be3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md#insn-00b4be3c) · [`00b4be44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md#insn-00b4be44) · [`00b4be24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be18.md#insn-00b4be24)
- 新版 [`00b4f778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f754.md#insn-00b4f778) · [`00b4f780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f754.md#insn-00b4f780) · [`00b4f760`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f754.md#insn-00b4f760)

~~~diff
- 00b4be3c ["INT_ADD", "register:40f0:8", ["const:b4be3c:8", "const:4:8"]]
- 00b4be3c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f778 ["INT_ADD", "register:40f0:8", ["const:b4f778:8", "const:4:8"]]
+ 00b4f778 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4be3c bytes 01410494
+ 00b4f778 bytes fa400494
- 00b4be44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
- 00b4be44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f780 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
+ 00b4f780 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4be44 bytes 601607f9
+ 00b4f780 bytes 604e06f9
- 00b4be24 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f760 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4be24 bytes d32e00f0
+ 00b4f760 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-548fe8f09f32ffeb83e82ddceaefdc9b"></a>

### [`00b4be58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md) → [`00b4f794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f794.md) _ZN8firebase4util11float_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f7c4",
      "incomplete_value": true,
      "site": "00b4f7c4",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4be88",
      "incomplete_value": true,
      "site": "00b4be88",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f7a8",
      "incomplete_value": true,
      "site": "00b4f7a8",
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
      "definition_site": "00b4be6c",
      "incomplete_value": true,
      "site": "00b4be6c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f7b4",
      "incomplete_value": false,
      "site": "00b4f7bc",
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
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4be78",
      "incomplete_value": false,
      "site": "00b4be80",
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
            "const:5f1:8"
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
      "00b4f7a4",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f7b4",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4f7c4",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f7a4",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f7b4",
      "PARAM",
      [
        "storage",
        "002aa250",
        null,
        "string"
      ]
    ],
    [
      "00b4f7c4",
      "WRITE",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4be80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md#insn-00b4be80) · [`00b4be88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md#insn-00b4be88) · [`00b4be64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be58.md#insn-00b4be64)
- 新版 [`00b4f7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f794.md#insn-00b4f7bc) · [`00b4f7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f794.md#insn-00b4f7c4) · [`00b4f7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f794.md#insn-00b4f7a0)

~~~diff
- 00b4be80 ["INT_ADD", "register:40f0:8", ["const:b4be80:8", "const:4:8"]]
- 00b4be80 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f7bc ["INT_ADD", "register:40f0:8", ["const:b4f7bc:8", "const:4:8"]]
+ 00b4f7bc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4be80 bytes f0400494
+ 00b4f7bc bytes e9400494
- 00b4be88 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
- 00b4be88 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f7c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:c98:8"]]
+ 00b4f7c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4be88 bytes 601607f9
+ 00b4f7c4 bytes 604e06f9
- 00b4be64 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4f7a0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4be64 bytes d32e00f0
+ 00b4f7a0 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab0c71e69dbd51c24e5e251d897c53cc"></a>

### [`00b4be9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md) → [`00b4f7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f7d8.md) _ZN8firebase4util11float_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 33.33% / 新版 25.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4becc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4f808"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f7ec",
      "incomplete_value": true,
      "site": "00b4f7ec",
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
      "definition_site": "00b4beb0",
      "incomplete_value": true,
      "site": "00b4beb0",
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
      "00b4f7e8",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4beb8",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4becc",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f7e8",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f7f4",
      "PARAM",
      [
        "storage",
        "002aa250",
        null,
        "string"
      ]
    ],
    [
      "00b4f808",
      "WRITE",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4beb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md#insn-00b4beb0) · [`00b4bec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md#insn-00b4bec4) · [`00b4becc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4be9c.md#insn-00b4becc)
- 新版 [`00b4f7ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f7d8.md#insn-00b4f7ec) · [`00b4f800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f7d8.md#insn-00b4f800)

~~~diff
- 00b4beb0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4beb0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b4f7ec ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b4f7ec ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4beb0 bytes 080100b5
+ 00b4f7ec bytes 080100b5
- 00b4bec4 ["INT_ADD", "register:40f0:8", ["const:b4bec4:8", "const:4:8"]]
- 00b4bec4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f800 ["INT_ADD", "register:40f0:8", ["const:b4f800:8", "const:4:8"]]
+ 00b4f800 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4bec4 bytes df400494
+ 00b4f800 bytes d8400494
- 00b4becc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e28:8"]]
- 00b4becc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4becc bytes 601607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-92acc8f3dc16e75ceff844955dc8fe4b"></a>

### [`00b4beec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md) → [`00b4f828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f828.md) _ZN8firebase4util11float_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f8b0",
      "incomplete_value": true,
      "site": "00b4f8b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ca0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bf74",
      "incomplete_value": true,
      "site": "00b4bf74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e30:8"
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
      "definition_site": "00b4f85c",
      "incomplete_value": true,
      "site": "00b4f868",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:c98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bf20",
      "incomplete_value": true,
      "site": "00b4bf2c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e28:8"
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
      "00b4f83c",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f85c",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f8b0",
      "WRITE",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f83c",
      "READ",
      [
        "storage",
        "01155ca0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f85c",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f8b0",
      "WRITE",
      [
        "storage",
        "01155ca0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md#insn-00b4bf2c) · [`00b4bf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md#insn-00b4bf74) · [`00b4befc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4beec.md#insn-00b4befc)
- 新版 [`00b4f868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f828.md#insn-00b4f868) · [`00b4f8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f828.md#insn-00b4f8b0) · [`00b4f838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f828.md#insn-00b4f838)

~~~diff
- 00b4bf2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4bf2c ["INT_ADD", "register:40f0:8", ["const:b4bf2c:8", "const:4:8"]]
- 00b4bf2c ["CALLIND", null, ["register:0:8"]]
+ 00b4f868 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f868 ["INT_ADD", "register:40f0:8", ["const:b4f868:8", "const:4:8"]]
+ 00b4f868 ["CALLIND", null, ["register:0:8"]]
- 00b4bf2c bytes 00013fd6
+ 00b4f868 bytes 00013fd6
- 00b4bf74 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4bf74 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e30:8"]]
- 00b4bf74 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4f8b0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4f8b0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ca0:8"]]
+ 00b4f8b0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4bf74 bytes a0c23839
+ 00b4f8b0 bytes a0823239
- 00b4befc ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4f838 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4befc bytes d52e00f0
+ 00b4f838 bytes 353000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86fa3a9c54f329a75fd74899be72b091"></a>

### [`00b4bf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md) → [`00b4f8c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f8c4.md) _ZN8firebase4util11float_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f900",
      "incomplete_value": true,
      "site": "00b4f900",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ca0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4bfc4",
      "incomplete_value": true,
      "site": "00b4bfc4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e30:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f950",
      "incomplete_value": true,
      "site": "00b4f950",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c014",
      "incomplete_value": true,
      "site": "00b4c014",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f8dc",
      "incomplete_value": true,
      "site": "00b4f8dc",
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
      "definition_site": "00b4bfa0",
      "incomplete_value": true,
      "site": "00b4bfa0",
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
      "00b4f8d8",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f8e4",
      "READ",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f900",
      "WRITE",
      [
        "storage",
        "01126e30",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4f8d8",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f8e4",
      "READ",
      [
        "storage",
        "01155ca0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4f900",
      "WRITE",
      [
        "storage",
        "01155ca0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4bfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md#insn-00b4bfc4) · [`00b4c010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md#insn-00b4c010) · [`00b4c014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4b/00b4bf88.md#insn-00b4c014)
- 新版 [`00b4f900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f8c4.md#insn-00b4f900) · [`00b4f94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f8c4.md#insn-00b4f94c) · [`00b4f950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f8c4.md#insn-00b4f950)

~~~diff
- 00b4bfc4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4bfc4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4bfc4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e30:8"]]
- 00b4bfc4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4f900 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4f900 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4f900 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ca0:8"]]
+ 00b4f900 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4bfc4 bytes bfc23839
+ 00b4f900 bytes bf823239
- 00b4c010 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c010 ["INT_ADD", "register:40f0:8", ["const:b4c010:8", "const:4:8"]]
- 00b4c010 ["CALLIND", null, ["register:0:8"]]
+ 00b4f94c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4f94c ["INT_ADD", "register:40f0:8", ["const:b4f94c:8", "const:4:8"]]
+ 00b4f94c ["CALLIND", null, ["register:0:8"]]
- 00b4c010 bytes 00013fd6
+ 00b4f94c bytes 00013fd6
- 00b4c014 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
- 00b4c014 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4c014 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4f950 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c98:8"]]
+ 00b4f950 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4f950 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4c014 bytes 9f1607f9
+ 00b4f950 bytes 9f4e06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0cd6ca9806a5a9046e9f80499d54c23d"></a>

### [`00b4c028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md) → [`00b4f964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f964.md) _ZN8firebase4util11float_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4f9a4",
      "incomplete_value": true,
      "site": "00b4f9a4",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c068",
      "incomplete_value": true,
      "site": "00b4c068",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4f980",
      "incomplete_value": true,
      "site": "00b4f980",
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
      "definition_site": "00b4c044",
      "incomplete_value": true,
      "site": "00b4c044",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f988",
      "incomplete_value": false,
      "site": "00b4f99c",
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
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c04c",
      "incomplete_value": false,
      "site": "00b4c060",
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
            "const:5f1:8"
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
      "00b4f978",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f988",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4f9a4",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4f978",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4f988",
      "PARAM",
      [
        "storage",
        "002aa250",
        null,
        "string"
      ]
    ],
    [
      "00b4f9a4",
      "WRITE",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md#insn-00b4c060) · [`00b4c068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md#insn-00b4c068) · [`00b4c034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c028.md#insn-00b4c034)
- 新版 [`00b4f99c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f964.md#insn-00b4f99c) · [`00b4f9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f964.md#insn-00b4f9a4) · [`00b4f970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f964.md#insn-00b4f970)

~~~diff
- 00b4c060 ["INT_ADD", "register:40f0:8", ["const:b4c060:8", "const:4:8"]]
- 00b4c060 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4f99c ["INT_ADD", "register:40f0:8", ["const:b4f99c:8", "const:4:8"]]
+ 00b4f99c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c060 bytes 78400494
+ 00b4f99c bytes 71400494
- 00b4c068 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
- 00b4c068 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4f9a4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c98:8"]]
+ 00b4f9a4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c068 bytes 801607f9
+ 00b4f9a4 bytes 804e06f9
- 00b4c034 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4f970 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4c034 bytes d42e00d0
+ 00b4f970 bytes 343000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17ffb0124cf0077717974848f016f1aa"></a>

### [`00b4c098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md) → [`00b4f9d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f9d4.md) _ZN8firebase4util11float_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4f9f0",
      "incomplete_value": false,
      "site": "00b4f9f4",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c0b4",
      "incomplete_value": false,
      "site": "00b4c0b8",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b4fa00",
      "incomplete_value": true,
      "site": "00b4fa0c",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c0c4",
      "incomplete_value": true,
      "site": "00b4c0d0",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b4f9f0",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4fa00",
      "DATA",
      [
        "storage",
        "01126e38",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4f9f0",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4fa00",
      "DATA",
      [
        "storage",
        "01155ca8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md#insn-00b4c0b8) · [`00b4c0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md#insn-00b4c0b0) · [`00b4c0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c098.md#insn-00b4c0b4)
- 新版 [`00b4f9f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f9d4.md#insn-00b4f9f4) · [`00b4f9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f9d4.md#insn-00b4f9ec) · [`00b4f9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4f9d4.md#insn-00b4f9f0)

~~~diff
- 00b4c0b8 ["INT_ADD", "register:40f0:8", ["const:b4c0b8:8", "const:4:8"]]
- 00b4c0b8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4f9f4 ["INT_ADD", "register:40f0:8", ["const:b4f9f4:8", "const:4:8"]]
+ 00b4f9f4 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4c0b8 bytes 9e400494
+ 00b4f9f4 bytes 97400494
- 00b4c0b0 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4f9ec ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4c0b0 bytes e0baff90
+ 00b4f9ec bytes c0baffd0
- 00b4c0b4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4c0b4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c0b4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c0b4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4f9f0 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4f9f0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f9f0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4f9f0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c0b4 bytes 00600f91
+ 00b4f9f0 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd63e3e2d5a68e98d36146dc7b3b0aa8"></a>

### [`00b4c0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md) → [`00b4fa10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fa10.md) _ZN8firebase4util11float_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fa50",
      "incomplete_value": true,
      "site": "00b4fa50",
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
            "const:c98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c114",
      "incomplete_value": true,
      "site": "00b4c114",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fa2c",
      "incomplete_value": true,
      "site": "00b4fa2c",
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
      "definition_site": "00b4c0f0",
      "incomplete_value": true,
      "site": "00b4c0f0",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fa34",
      "incomplete_value": false,
      "site": "00b4fa48",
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
            "const:250:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c0f8",
      "incomplete_value": false,
      "site": "00b4c10c",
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
            "const:5f1:8"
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
      "00b4fa24",
      "READ",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fa34",
      "PARAM",
      [
        "storage",
        "002a95f1",
        null,
        "string"
      ]
    ],
    [
      "00b4fa50",
      "WRITE",
      [
        "storage",
        "01126e28",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fa24",
      "READ",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fa34",
      "PARAM",
      [
        "storage",
        "002aa250",
        null,
        "string"
      ]
    ],
    [
      "00b4fa50",
      "WRITE",
      [
        "storage",
        "01155c98",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md#insn-00b4c10c) · [`00b4c114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md#insn-00b4c114) · [`00b4c0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c0d4.md#insn-00b4c0e0)
- 新版 [`00b4fa48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fa10.md#insn-00b4fa48) · [`00b4fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fa10.md#insn-00b4fa50) · [`00b4fa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fa10.md#insn-00b4fa1c)

~~~diff
- 00b4c10c ["INT_ADD", "register:40f0:8", ["const:b4c10c:8", "const:4:8"]]
- 00b4c10c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fa48 ["INT_ADD", "register:40f0:8", ["const:b4fa48:8", "const:4:8"]]
+ 00b4fa48 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c10c bytes 4d400494
+ 00b4fa48 bytes 46400494
- 00b4c114 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e28:8"]]
- 00b4c114 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fa50 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:c98:8"]]
+ 00b4fa50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c114 bytes 801607f9
+ 00b4fa50 bytes 804e06f9
- 00b4c0e0 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4fa1c ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4c0e0 bytes d42e00d0
+ 00b4fa1c bytes 343000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-837d41a728e5b64ab275283456ec4e06"></a>

### [`00b4c1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md) → [`00b4fafc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fafc.md) _ZN8firebase4util8hash_map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fb28",
      "incomplete_value": true,
      "site": "00b4fb28",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c1ec",
      "incomplete_value": true,
      "site": "00b4c1ec",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fb10",
      "incomplete_value": true,
      "site": "00b4fb10",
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
      "definition_site": "00b4c1d4",
      "incomplete_value": true,
      "site": "00b4c1d4",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fb18",
      "incomplete_value": false,
      "site": "00b4fb20",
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
      "definition_site": "00b4c1dc",
      "incomplete_value": false,
      "site": "00b4c1e4",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4fb0c",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fb18",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4fb28",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fb0c",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fb18",
      "PARAM",
      [
        "storage",
        "002a7495",
        null,
        "string"
      ]
    ],
    [
      "00b4fb28",
      "WRITE",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md#insn-00b4c1e4) · [`00b4c1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md#insn-00b4c1ec) · [`00b4c1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c1c0.md#insn-00b4c1cc)
- 新版 [`00b4fb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fafc.md#insn-00b4fb20) · [`00b4fb28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fafc.md#insn-00b4fb28) · [`00b4fb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fafc.md#insn-00b4fb08)

~~~diff
- 00b4c1e4 ["INT_ADD", "register:40f0:8", ["const:b4c1e4:8", "const:4:8"]]
- 00b4c1e4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fb20 ["INT_ADD", "register:40f0:8", ["const:b4fb20:8", "const:4:8"]]
+ 00b4fb20 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c1e4 bytes 17400494
+ 00b4fb20 bytes 10400494
- 00b4c1ec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
- 00b4c1ec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fb28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4fb28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c1ec bytes 602a07f9
+ 00b4fb28 bytes 606206f9
- 00b4c1cc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4fb08 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c1cc bytes d32e00d0
+ 00b4fb08 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a3ffe64644568aa33942efdb1c9c941"></a>

### [`00b4c200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md) → [`00b4fb3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb3c.md) _ZN8firebase4util8hash_map10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fb6c",
      "incomplete_value": true,
      "site": "00b4fb6c",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c230",
      "incomplete_value": true,
      "site": "00b4c230",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fb50",
      "incomplete_value": true,
      "site": "00b4fb50",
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
      "definition_site": "00b4c214",
      "incomplete_value": true,
      "site": "00b4c214",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fb5c",
      "incomplete_value": false,
      "site": "00b4fb64",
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
      "definition_site": "00b4c220",
      "incomplete_value": false,
      "site": "00b4c228",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4fb4c",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fb5c",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4fb6c",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fb4c",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fb5c",
      "PARAM",
      [
        "storage",
        "002a7495",
        null,
        "string"
      ]
    ],
    [
      "00b4fb6c",
      "WRITE",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md#insn-00b4c228) · [`00b4c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md#insn-00b4c230) · [`00b4c20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c200.md#insn-00b4c20c)
- 新版 [`00b4fb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb3c.md#insn-00b4fb64) · [`00b4fb6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb3c.md#insn-00b4fb6c) · [`00b4fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb3c.md#insn-00b4fb48)

~~~diff
- 00b4c228 ["INT_ADD", "register:40f0:8", ["const:b4c228:8", "const:4:8"]]
- 00b4c228 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fb64 ["INT_ADD", "register:40f0:8", ["const:b4fb64:8", "const:4:8"]]
+ 00b4fb64 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c228 bytes 06400494
+ 00b4fb64 bytes ff3f0494
- 00b4c230 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
- 00b4c230 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fb6c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4fb6c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c230 bytes 602a07f9
+ 00b4fb6c bytes 606206f9
- 00b4c20c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4fb48 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c20c bytes d32e00d0
+ 00b4fb48 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e24bfd9468659d3b24699183f23050d"></a>

### [`00b4c244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md) → [`00b4fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb80.md) _ZN8firebase4util8hash_map10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fbb0",
      "incomplete_value": true,
      "site": "00b4fbb0",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c274",
      "incomplete_value": true,
      "site": "00b4c274",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fb94",
      "incomplete_value": true,
      "site": "00b4fb94",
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
      "definition_site": "00b4c258",
      "incomplete_value": true,
      "site": "00b4c258",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fb9c",
      "incomplete_value": false,
      "site": "00b4fba8",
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
      "definition_site": "00b4c260",
      "incomplete_value": false,
      "site": "00b4c26c",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4fb90",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fb9c",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4fbb0",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fb90",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fb9c",
      "PARAM",
      [
        "storage",
        "002a7495",
        null,
        "string"
      ]
    ],
    [
      "00b4fbb0",
      "WRITE",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md#insn-00b4c26c) · [`00b4c274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md#insn-00b4c274) · [`00b4c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c244.md#insn-00b4c250)
- 新版 [`00b4fba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb80.md#insn-00b4fba8) · [`00b4fbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb80.md#insn-00b4fbb0) · [`00b4fb8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fb80.md#insn-00b4fb8c)

~~~diff
- 00b4c26c ["INT_ADD", "register:40f0:8", ["const:b4c26c:8", "const:4:8"]]
- 00b4c26c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fba8 ["INT_ADD", "register:40f0:8", ["const:b4fba8:8", "const:4:8"]]
+ 00b4fba8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c26c bytes f53f0494
+ 00b4fba8 bytes ee3f0494
- 00b4c274 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e50:8"]]
- 00b4c274 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fbb0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:cc0:8"]]
+ 00b4fbb0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c274 bytes 602a07f9
+ 00b4fbb0 bytes 606206f9
- 00b4c250 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4fb8c ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c250 bytes d32e00d0
+ 00b4fb8c bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e1d72514deebd7a9a35dd937fea5f77"></a>

### [`00b4c294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md) → [`00b4fbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fbd0.md) _ZN8firebase4util8hash_map15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fc58",
      "incomplete_value": true,
      "site": "00b4fc58",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c31c",
      "incomplete_value": true,
      "site": "00b4c31c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e58:8"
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
      "definition_site": "00b4fc04",
      "incomplete_value": true,
      "site": "00b4fc10",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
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
      "definition_site": "00b4c2c8",
      "incomplete_value": true,
      "site": "00b4c2d4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e50:8"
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
      "00b4fbe4",
      "READ",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4fc04",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fc58",
      "WRITE",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4fbe4",
      "READ",
      [
        "storage",
        "01155cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4fc04",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fc58",
      "WRITE",
      [
        "storage",
        "01155cc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md#insn-00b4c2d4) · [`00b4c31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md#insn-00b4c31c) · [`00b4c2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c294.md#insn-00b4c2a4)
- 新版 [`00b4fc10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fbd0.md#insn-00b4fc10) · [`00b4fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fbd0.md#insn-00b4fc58) · [`00b4fbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fbd0.md#insn-00b4fbe0)

~~~diff
- 00b4c2d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c2d4 ["INT_ADD", "register:40f0:8", ["const:b4c2d4:8", "const:4:8"]]
- 00b4c2d4 ["CALLIND", null, ["register:0:8"]]
+ 00b4fc10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4fc10 ["INT_ADD", "register:40f0:8", ["const:b4fc10:8", "const:4:8"]]
+ 00b4fc10 ["CALLIND", null, ["register:0:8"]]
- 00b4c2d4 bytes 00013fd6
+ 00b4fc10 bytes 00013fd6
- 00b4c31c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4c31c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e58:8"]]
- 00b4c31c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b4fc58 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b4fc58 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:cc8:8"]]
+ 00b4fc58 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4c31c bytes a0623939
+ 00b4fc58 bytes a0223339
- 00b4c2a4 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4fbe0 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4c2a4 bytes d52e00d0
+ 00b4fbe0 bytes 353000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26921e37ae5d0b2f044f8113bc36a456"></a>

### [`00b4c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md) → [`00b4fc6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fc6c.md) _ZN8firebase4util8hash_map12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fca8",
      "incomplete_value": true,
      "site": "00b4fca8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:cc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c36c",
      "incomplete_value": true,
      "site": "00b4c36c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e58:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fcf8",
      "incomplete_value": true,
      "site": "00b4fcf8",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c3bc",
      "incomplete_value": true,
      "site": "00b4c3bc",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fc84",
      "incomplete_value": true,
      "site": "00b4fc84",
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
      "definition_site": "00b4c348",
      "incomplete_value": true,
      "site": "00b4c348",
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
      "00b4fc80",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fc8c",
      "READ",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4fca8",
      "WRITE",
      [
        "storage",
        "01126e58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4fc80",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fc8c",
      "READ",
      [
        "storage",
        "01155cc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4fca8",
      "WRITE",
      [
        "storage",
        "01155cc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c36c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md#insn-00b4c36c) · [`00b4c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md#insn-00b4c3b8) · [`00b4c3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c330.md#insn-00b4c3bc)
- 新版 [`00b4fca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fc6c.md#insn-00b4fca8) · [`00b4fcf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fc6c.md#insn-00b4fcf4) · [`00b4fcf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fc6c.md#insn-00b4fcf8)

~~~diff
- 00b4c36c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4c36c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4c36c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e58:8"]]
- 00b4c36c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b4fca8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b4fca8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b4fca8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:cc8:8"]]
+ 00b4fca8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4c36c bytes bf623939
+ 00b4fca8 bytes bf223339
- 00b4c3b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c3b8 ["INT_ADD", "register:40f0:8", ["const:b4c3b8:8", "const:4:8"]]
- 00b4c3b8 ["CALLIND", null, ["register:0:8"]]
+ 00b4fcf4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4fcf4 ["INT_ADD", "register:40f0:8", ["const:b4fcf4:8", "const:4:8"]]
+ 00b4fcf4 ["CALLIND", null, ["register:0:8"]]
- 00b4c3b8 bytes 00013fd6
+ 00b4fcf4 bytes 00013fd6
- 00b4c3bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
- 00b4c3bc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4c3bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b4fcf8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
+ 00b4fcf8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b4fcf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4c3bc bytes 9f2a07f9
+ 00b4fcf8 bytes 9f6206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5782e4513bbd510b7377bae868c99861"></a>

### [`00b4c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md) → [`00b4fd0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd0c.md) _ZN8firebase4util8hash_map14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fd4c",
      "incomplete_value": true,
      "site": "00b4fd4c",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c410",
      "incomplete_value": true,
      "site": "00b4c410",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fd28",
      "incomplete_value": true,
      "site": "00b4fd28",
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
      "definition_site": "00b4c3ec",
      "incomplete_value": true,
      "site": "00b4c3ec",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fd30",
      "incomplete_value": false,
      "site": "00b4fd44",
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
      "definition_site": "00b4c3f4",
      "incomplete_value": false,
      "site": "00b4c408",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4fd20",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fd30",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4fd4c",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fd20",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fd30",
      "PARAM",
      [
        "storage",
        "002a7495",
        null,
        "string"
      ]
    ],
    [
      "00b4fd4c",
      "WRITE",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md#insn-00b4c408) · [`00b4c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md#insn-00b4c410) · [`00b4c3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c3d0.md#insn-00b4c3dc)
- 新版 [`00b4fd44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd0c.md#insn-00b4fd44) · [`00b4fd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd0c.md#insn-00b4fd4c) · [`00b4fd18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd0c.md#insn-00b4fd18)

~~~diff
- 00b4c408 ["INT_ADD", "register:40f0:8", ["const:b4c408:8", "const:4:8"]]
- 00b4c408 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fd44 ["INT_ADD", "register:40f0:8", ["const:b4fd44:8", "const:4:8"]]
+ 00b4fd44 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c408 bytes 8e3f0494
+ 00b4fd44 bytes 873f0494
- 00b4c410 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
- 00b4c410 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fd4c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
+ 00b4fd4c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c410 bytes 802a07f9
+ 00b4fd4c bytes 806206f9
- 00b4c3dc ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4fd18 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4c3dc bytes d42e00d0
+ 00b4fd18 bytes 343000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8942be363730017d63a48e87c8a6560e"></a>

### [`00b4c440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md) → [`00b4fd7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd7c.md) _ZN8firebase4util8hash_map11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2e0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fc00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc00.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fd98",
      "incomplete_value": false,
      "site": "00b4fd9c",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c45c",
      "incomplete_value": false,
      "site": "00b4c460",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b4fda8",
      "incomplete_value": true,
      "site": "00b4fdb4",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c46c",
      "incomplete_value": true,
      "site": "00b4c478",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b4fd98",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b4fda8",
      "DATA",
      [
        "storage",
        "01126e60",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fd98",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b4fda8",
      "DATA",
      [
        "storage",
        "01155cd0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md#insn-00b4c460) · [`00b4c458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md#insn-00b4c458) · [`00b4c45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c440.md#insn-00b4c45c)
- 新版 [`00b4fd9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd7c.md#insn-00b4fd9c) · [`00b4fd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd7c.md#insn-00b4fd94) · [`00b4fd98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fd7c.md#insn-00b4fd98)

~~~diff
- 00b4c460 ["INT_ADD", "register:40f0:8", ["const:b4c460:8", "const:4:8"]]
- 00b4c460 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4fd9c ["INT_ADD", "register:40f0:8", ["const:b4fd9c:8", "const:4:8"]]
+ 00b4fd9c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4c460 bytes b43f0494
+ 00b4fd9c bytes ad3f0494
- 00b4c458 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b4fd94 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4c458 bytes e0baff90
+ 00b4fd94 bytes c0baffd0
- 00b4c45c ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4c45c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c45c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c45c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4fd98 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b4fd98 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4fd98 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4fd98 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c45c bytes 00600f91
+ 00b4fd98 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-48059309e6a8133ce57434e5a5d5bf09"></a>

### [`00b4c47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md) → [`00b4fdb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fdb8.md) _ZN8firebase4util8hash_map13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fdf8",
      "incomplete_value": true,
      "site": "00b4fdf8",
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
            "const:cc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c4bc",
      "incomplete_value": true,
      "site": "00b4c4bc",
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
            "const:e50:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fdd4",
      "incomplete_value": true,
      "site": "00b4fdd4",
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
      "definition_site": "00b4c498",
      "incomplete_value": true,
      "site": "00b4c498",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fddc",
      "incomplete_value": false,
      "site": "00b4fdf0",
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
      "definition_site": "00b4c4a0",
      "incomplete_value": false,
      "site": "00b4c4b4",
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
    "slot": 4
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00b4fdcc",
      "READ",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fddc",
      "PARAM",
      [
        "storage",
        "002a67ca",
        null,
        "string"
      ]
    ],
    [
      "00b4fdf8",
      "WRITE",
      [
        "storage",
        "01126e50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fdcc",
      "READ",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fddc",
      "PARAM",
      [
        "storage",
        "002a7495",
        null,
        "string"
      ]
    ],
    [
      "00b4fdf8",
      "WRITE",
      [
        "storage",
        "01155cc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md#insn-00b4c4b4) · [`00b4c4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md#insn-00b4c4bc) · [`00b4c488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c47c.md#insn-00b4c488)
- 新版 [`00b4fdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fdb8.md#insn-00b4fdf0) · [`00b4fdf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fdb8.md#insn-00b4fdf8) · [`00b4fdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fdb8.md#insn-00b4fdc4)

~~~diff
- 00b4c4b4 ["INT_ADD", "register:40f0:8", ["const:b4c4b4:8", "const:4:8"]]
- 00b4c4b4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fdf0 ["INT_ADD", "register:40f0:8", ["const:b4fdf0:8", "const:4:8"]]
+ 00b4fdf0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c4b4 bytes 633f0494
+ 00b4fdf0 bytes 5c3f0494
- 00b4c4bc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e50:8"]]
- 00b4c4bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fdf8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:cc0:8"]]
+ 00b4fdf8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c4bc bytes 802a07f9
+ 00b4fdf8 bytes 806206f9
- 00b4c488 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b4fdc4 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4c488 bytes d42e00d0
+ 00b4fdc4 bytes 343000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-824cc0724d380913ebe5bdf37964cfbf"></a>

### [`00b4c4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md) → [`00b4fe28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe28.md) _ZN8firebase4util8hash_map10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fe44",
      "incomplete_value": false,
      "site": "00b4fe48",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c508",
      "incomplete_value": false,
      "site": "00b4c50c",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b4fe54",
      "incomplete_value": true,
      "site": "00b4fe60",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c518",
      "incomplete_value": true,
      "site": "00b4c524",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b4fe44",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b4fe54",
      "DATA",
      [
        "storage",
        "01126e68",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b4fe44",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b4fe54",
      "DATA",
      [
        "storage",
        "01155cd8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md#insn-00b4c50c) · [`00b4c504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md#insn-00b4c504) · [`00b4c508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c4ec.md#insn-00b4c508)
- 新版 [`00b4fe48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe28.md#insn-00b4fe48) · [`00b4fe40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe28.md#insn-00b4fe40) · [`00b4fe44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe28.md#insn-00b4fe44)

~~~diff
- 00b4c50c ["INT_ADD", "register:40f0:8", ["const:b4c50c:8", "const:4:8"]]
- 00b4c50c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b4fe48 ["INT_ADD", "register:40f0:8", ["const:b4fe48:8", "const:4:8"]]
+ 00b4fe48 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4c50c bytes 893f0494
+ 00b4fe48 bytes 823f0494
- 00b4c504 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b4fe40 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4c504 bytes e0baffb0
+ 00b4fe40 bytes c0bafff0
- 00b4c508 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4c508 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c508 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c508 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b4fe44 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b4fe44 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4fe44 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b4fe44 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c508 bytes 003c1691
+ 00b4fe44 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c5846dd53fa39f609a435c2f1305af4"></a>

### [`00b4c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md) → [`00b4fe64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe64.md) _ZN8firebase4util13integer_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fe90",
      "incomplete_value": true,
      "site": "00b4fe90",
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
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c554",
      "incomplete_value": true,
      "site": "00b4c554",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fe78",
      "incomplete_value": true,
      "site": "00b4fe78",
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
      "definition_site": "00b4c53c",
      "incomplete_value": true,
      "site": "00b4c53c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fe84",
      "incomplete_value": false,
      "site": "00b4fe88",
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
            "const:102:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c548",
      "incomplete_value": false,
      "site": "00b4c54c",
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
            "const:4a3:8"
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
      "00b4fe74",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fe84",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b4fe90",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fe74",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fe84",
      "PARAM",
      [
        "storage",
        "002a9102",
        null,
        "string"
      ]
    ],
    [
      "00b4fe90",
      "WRITE",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md#insn-00b4c54c) · [`00b4c554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md#insn-00b4c554) · [`00b4c534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c528.md#insn-00b4c534)
- 新版 [`00b4fe88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe64.md#insn-00b4fe88) · [`00b4fe90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe64.md#insn-00b4fe90) · [`00b4fe70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fe64.md#insn-00b4fe70)

~~~diff
- 00b4c54c ["INT_ADD", "register:40f0:8", ["const:b4c54c:8", "const:4:8"]]
- 00b4c54c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fe88 ["INT_ADD", "register:40f0:8", ["const:b4fe88:8", "const:4:8"]]
+ 00b4fe88 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c54c bytes 3d3f0494
+ 00b4fe88 bytes 363f0494
- 00b4c554 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00b4c554 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fe90 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce0:8"]]
+ 00b4fe90 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c554 bytes 603a07f9
+ 00b4fe90 bytes 607206f9
- 00b4c534 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4fe70 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c534 bytes d32e00d0
+ 00b4fe70 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0cba2a567cb7a8ac36c09639a42c1b95"></a>

### [`00b4c568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md) → [`00b4fea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fea4.md) _ZN8firebase4util13integer_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4fed0",
      "incomplete_value": true,
      "site": "00b4fed0",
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
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c594",
      "incomplete_value": true,
      "site": "00b4c594",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4feb8",
      "incomplete_value": true,
      "site": "00b4feb8",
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
      "definition_site": "00b4c57c",
      "incomplete_value": true,
      "site": "00b4c57c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4fec0",
      "incomplete_value": false,
      "site": "00b4fec8",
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
            "const:102:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c584",
      "incomplete_value": false,
      "site": "00b4c58c",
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
            "const:4a3:8"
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
      "00b4feb4",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fec0",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b4fed0",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4feb4",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4fec0",
      "PARAM",
      [
        "storage",
        "002a9102",
        null,
        "string"
      ]
    ],
    [
      "00b4fed0",
      "WRITE",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md#insn-00b4c58c) · [`00b4c594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md#insn-00b4c594) · [`00b4c574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c568.md#insn-00b4c574)
- 新版 [`00b4fec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fea4.md#insn-00b4fec8) · [`00b4fed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fea4.md#insn-00b4fed0) · [`00b4feb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fea4.md#insn-00b4feb0)

~~~diff
- 00b4c58c ["INT_ADD", "register:40f0:8", ["const:b4c58c:8", "const:4:8"]]
- 00b4c58c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4fec8 ["INT_ADD", "register:40f0:8", ["const:b4fec8:8", "const:4:8"]]
+ 00b4fec8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c58c bytes 2d3f0494
+ 00b4fec8 bytes 263f0494
- 00b4c594 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00b4c594 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4fed0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce0:8"]]
+ 00b4fed0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c594 bytes 603a07f9
+ 00b4fed0 bytes 607206f9
- 00b4c574 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4feb0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c574 bytes d32e00d0
+ 00b4feb0 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c4289da06ea6a59c1bc54cb2097f85a"></a>

### [`00b4c5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5a8.md) → [`00b4fee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fee4.md) _ZN8firebase4util13integer_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b4ff14",
      "incomplete_value": true,
      "site": "00b4ff14",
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
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c5d8",
      "incomplete_value": true,
      "site": "00b4c5d8",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b4fef8",
      "incomplete_value": true,
      "site": "00b4fef8",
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
      "definition_site": "00b4c5bc",
      "incomplete_value": true,
      "site": "00b4c5bc",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b4ff04",
      "incomplete_value": false,
      "site": "00b4ff0c",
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
            "const:102:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c5c8",
      "incomplete_value": false,
      "site": "00b4c5d0",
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
            "const:4a3:8"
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
      "00b4fef4",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ff04",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b4ff14",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b4fef4",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ff04",
      "PARAM",
      [
        "storage",
        "002a9102",
        null,
        "string"
      ]
    ],
    [
      "00b4ff14",
      "WRITE",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5a8.md#insn-00b4c5d0) · [`00b4c5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5a8.md#insn-00b4c5d8) · [`00b4c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5a8.md#insn-00b4c5b4)
- 新版 [`00b4ff0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fee4.md#insn-00b4ff0c) · [`00b4ff14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fee4.md#insn-00b4ff14) · [`00b4fef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4fee4.md#insn-00b4fef0)

~~~diff
- 00b4c5d0 ["INT_ADD", "register:40f0:8", ["const:b4c5d0:8", "const:4:8"]]
- 00b4c5d0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ff0c ["INT_ADD", "register:40f0:8", ["const:b4ff0c:8", "const:4:8"]]
+ 00b4ff0c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c5d0 bytes 1c3f0494
+ 00b4ff0c bytes 153f0494
- 00b4c5d8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00b4c5d8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b4ff14 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ce0:8"]]
+ 00b4ff14 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c5d8 bytes 603a07f9
+ 00b4ff14 bytes 607206f9
- 00b4c5b4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b4fef0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c5b4 bytes d32e00d0
+ 00b4fef0 bytes 333000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-326fc20a51f3326488f81a3b194589e7"></a>

### [`00b4c5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5ec.md) → [`00b4ff28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4ff28.md) _ZN8firebase4util13integer_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c61c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b4ff58"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4c600"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4c5fc",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4c600",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ff5c"
      ]
    ],
    [
      "unmatched:00b4c608",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b4ff38",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b4ff3c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b4ff5c"
      ]
    ],
    [
      "00b4ff44",
      "PARAM",
      [
        "storage",
        "002a9102",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5ec.md#insn-00b4c600) · [`00b4c614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5ec.md#insn-00b4c614) · [`00b4c61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c5ec.md#insn-00b4c61c)
- 新版 [`00b4ff50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4ff28.md#insn-00b4ff50)

~~~diff
- 00b4c600 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4c600 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4c600 bytes 080100b5
- 00b4c614 ["INT_ADD", "register:40f0:8", ["const:b4c614:8", "const:4:8"]]
- 00b4c614 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b4ff50 ["INT_ADD", "register:40f0:8", ["const:b4ff50:8", "const:4:8"]]
+ 00b4ff50 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c614 bytes 0b3f0494
+ 00b4ff50 bytes 043f0494
- 00b4c61c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e70:8"]]
- 00b4c61c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c61c bytes 603a07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40c737a54ef7af92c3b004b1a92da5cd"></a>

### [`00b4c63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c63c.md) → [`00b4ff78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4ff78.md) _ZN8firebase4util13integer_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 62.50% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50000",
      "incomplete_value": true,
      "site": "00b50000",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c6c4",
      "incomplete_value": true,
      "site": "00b4c6c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e78:8"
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
      "definition_site": "00b4ffac",
      "incomplete_value": true,
      "site": "00b4ffb8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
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
      "definition_site": "00b4c670",
      "incomplete_value": true,
      "site": "00b4c67c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e70:8"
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
      "00b4ff8c",
      "READ",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ffac",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50000",
      "WRITE",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b4ff8c",
      "READ",
      [
        "storage",
        "01155ce8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b4ffac",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50000",
      "WRITE",
      [
        "storage",
        "01155ce8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c63c.md#insn-00b4c67c) · [`00b4c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c63c.md#insn-00b4c6c4) · [`00b4c64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c63c.md#insn-00b4c64c)
- 新版 [`00b4ffb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4ff78.md#insn-00b4ffb8) · [`00b50000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4ff78.md#insn-00b50000) · [`00b4ff88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b4f/00b4ff78.md#insn-00b4ff88)

~~~diff
- 00b4c67c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c67c ["INT_ADD", "register:40f0:8", ["const:b4c67c:8", "const:4:8"]]
- 00b4c67c ["CALLIND", null, ["register:0:8"]]
+ 00b4ffb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b4ffb8 ["INT_ADD", "register:40f0:8", ["const:b4ffb8:8", "const:4:8"]]
+ 00b4ffb8 ["CALLIND", null, ["register:0:8"]]
- 00b4c67c bytes 00013fd6
+ 00b4ffb8 bytes 00013fd6
- 00b4c6c4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4c6c4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e78:8"]]
- 00b4c6c4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b50000 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b50000 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ce8:8"]]
+ 00b50000 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4c6c4 bytes a0e23939
+ 00b50000 bytes a0a23339
- 00b4c64c ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b4ff88 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4c64c bytes d52e00d0
+ 00b4ff88 bytes 353000d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcfd237a2729af5e9759e7536ed68d65"></a>

### [`00b4c6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md) → [`00b50014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50014.md) _ZN8firebase4util13integer_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50050",
      "incomplete_value": true,
      "site": "00b50050",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ce8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c714",
      "incomplete_value": true,
      "site": "00b4c714",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e78:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b500a0",
      "incomplete_value": true,
      "site": "00b500a0",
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
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c764",
      "incomplete_value": true,
      "site": "00b4c764",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5002c",
      "incomplete_value": true,
      "site": "00b5002c",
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
      "definition_site": "00b4c6f0",
      "incomplete_value": true,
      "site": "00b4c6f0",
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
      "00b50028",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50034",
      "READ",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50050",
      "WRITE",
      [
        "storage",
        "01126e78",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b50028",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50034",
      "READ",
      [
        "storage",
        "01155ce8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50050",
      "WRITE",
      [
        "storage",
        "01155ce8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md#insn-00b4c714) · [`00b4c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md#insn-00b4c760) · [`00b4c764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c6d8.md#insn-00b4c764)
- 新版 [`00b50050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50014.md#insn-00b50050) · [`00b5009c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50014.md#insn-00b5009c) · [`00b500a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50014.md#insn-00b500a0)

~~~diff
- 00b4c714 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4c714 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4c714 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e78:8"]]
- 00b4c714 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b50050 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b50050 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b50050 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ce8:8"]]
+ 00b50050 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4c714 bytes bfe23939
+ 00b50050 bytes bfa23339
- 00b4c760 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4c760 ["INT_ADD", "register:40f0:8", ["const:b4c760:8", "const:4:8"]]
- 00b4c760 ["CALLIND", null, ["register:0:8"]]
+ 00b5009c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5009c ["INT_ADD", "register:40f0:8", ["const:b5009c:8", "const:4:8"]]
+ 00b5009c ["CALLIND", null, ["register:0:8"]]
- 00b4c760 bytes 00013fd6
+ 00b5009c bytes 00013fd6
- 00b4c764 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00b4c764 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4c764 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b500a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce0:8"]]
+ 00b500a0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b500a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4c764 bytes 9f3a07f9
+ 00b500a0 bytes 9f7206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3fe3a1fc7c85eec7f1a7d5005d0bf283"></a>

### [`00b4c778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md) → [`00b500b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b500b4.md) _ZN8firebase4util13integer_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b500f4",
      "incomplete_value": true,
      "site": "00b500f4",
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
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c7b8",
      "incomplete_value": true,
      "site": "00b4c7b8",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b500d0",
      "incomplete_value": true,
      "site": "00b500d0",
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
      "definition_site": "00b4c794",
      "incomplete_value": true,
      "site": "00b4c794",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b500d8",
      "incomplete_value": false,
      "site": "00b500ec",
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
            "const:102:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c79c",
      "incomplete_value": false,
      "site": "00b4c7b0",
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
            "const:4a3:8"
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
      "00b500c8",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b500d8",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b500f4",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b500c8",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b500d8",
      "PARAM",
      [
        "storage",
        "002a9102",
        null,
        "string"
      ]
    ],
    [
      "00b500f4",
      "WRITE",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md#insn-00b4c7b0) · [`00b4c7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md#insn-00b4c7b8) · [`00b4c784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c778.md#insn-00b4c784)
- 新版 [`00b500ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b500b4.md#insn-00b500ec) · [`00b500f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b500b4.md#insn-00b500f4) · [`00b500c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b500b4.md#insn-00b500c0)

~~~diff
- 00b4c7b0 ["INT_ADD", "register:40f0:8", ["const:b4c7b0:8", "const:4:8"]]
- 00b4c7b0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b500ec ["INT_ADD", "register:40f0:8", ["const:b500ec:8", "const:4:8"]]
+ 00b500ec ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c7b0 bytes a43e0494
+ 00b500ec bytes 9d3e0494
- 00b4c7b8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00b4c7b8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b500f4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce0:8"]]
+ 00b500f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c7b8 bytes 803a07f9
+ 00b500f4 bytes 807206f9
- 00b4c784 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b500c0 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4c784 bytes d42e00d0
+ 00b500c0 bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe859215877ec3932aea3b14cc24c856"></a>

### [`00b4c7e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md) → [`00b50124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50124.md) _ZN8firebase4util13integer_class11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50140",
      "incomplete_value": false,
      "site": "00b50144",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c804",
      "incomplete_value": false,
      "site": "00b4c808",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b50150",
      "incomplete_value": true,
      "site": "00b5015c",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c814",
      "incomplete_value": true,
      "site": "00b4c820",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b50140",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b50150",
      "DATA",
      [
        "storage",
        "01126e80",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b50140",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b50150",
      "DATA",
      [
        "storage",
        "01155cf0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md#insn-00b4c808) · [`00b4c800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md#insn-00b4c800) · [`00b4c804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c7e8.md#insn-00b4c804)
- 新版 [`00b50144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50124.md#insn-00b50144) · [`00b5013c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50124.md#insn-00b5013c) · [`00b50140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50124.md#insn-00b50140)

~~~diff
- 00b4c808 ["INT_ADD", "register:40f0:8", ["const:b4c808:8", "const:4:8"]]
- 00b4c808 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b50144 ["INT_ADD", "register:40f0:8", ["const:b50144:8", "const:4:8"]]
+ 00b50144 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4c808 bytes ca3e0494
+ 00b50144 bytes c33e0494
- 00b4c800 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b5013c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4c800 bytes e0baff90
+ 00b5013c bytes c0baffb0
- 00b4c804 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4c804 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c804 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c804 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b50140 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b50140 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50140 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50140 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c804 bytes 00600f91
+ 00b50140 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8d61446a23186cce1dcd2fa47562a13"></a>

### [`00b4c824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md) → [`00b50160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50160.md) _ZN8firebase4util13integer_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b501a0",
      "incomplete_value": true,
      "site": "00b501a0",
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
            "const:ce0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c864",
      "incomplete_value": true,
      "site": "00b4c864",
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
            "const:e70:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5017c",
      "incomplete_value": true,
      "site": "00b5017c",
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
      "definition_site": "00b4c840",
      "incomplete_value": true,
      "site": "00b4c840",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50184",
      "incomplete_value": false,
      "site": "00b50198",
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
            "const:102:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c848",
      "incomplete_value": false,
      "site": "00b4c85c",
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
            "const:4a3:8"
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
      "00b50174",
      "READ",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50184",
      "PARAM",
      [
        "storage",
        "002a84a3",
        null,
        "string"
      ]
    ],
    [
      "00b501a0",
      "WRITE",
      [
        "storage",
        "01126e70",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50174",
      "READ",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50184",
      "PARAM",
      [
        "storage",
        "002a9102",
        null,
        "string"
      ]
    ],
    [
      "00b501a0",
      "WRITE",
      [
        "storage",
        "01155ce0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md#insn-00b4c85c) · [`00b4c864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md#insn-00b4c864) · [`00b4c830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c824.md#insn-00b4c830)
- 新版 [`00b50198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50160.md#insn-00b50198) · [`00b501a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50160.md#insn-00b501a0) · [`00b5016c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50160.md#insn-00b5016c)

~~~diff
- 00b4c85c ["INT_ADD", "register:40f0:8", ["const:b4c85c:8", "const:4:8"]]
- 00b4c85c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50198 ["INT_ADD", "register:40f0:8", ["const:b50198:8", "const:4:8"]]
+ 00b50198 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c85c bytes 793e0494
+ 00b50198 bytes 723e0494
- 00b4c864 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e70:8"]]
- 00b4c864 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b501a0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ce0:8"]]
+ 00b501a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c864 bytes 803a07f9
+ 00b501a0 bytes 807206f9
- 00b4c830 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b5016c ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4c830 bytes d42e00d0
+ 00b5016c bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-050126a1be2ac166781e96617e4fc110"></a>

### [`00b4c894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md) → [`00b501d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b501d0.md) _ZN8firebase4util13integer_class10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b501ec",
      "incomplete_value": false,
      "site": "00b501f0",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c8b0",
      "incomplete_value": false,
      "site": "00b4c8b4",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b501fc",
      "incomplete_value": true,
      "site": "00b50208",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c8c0",
      "incomplete_value": true,
      "site": "00b4c8cc",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b501ec",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b501fc",
      "DATA",
      [
        "storage",
        "01126e90",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b501ec",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b501fc",
      "DATA",
      [
        "storage",
        "01155d00",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md#insn-00b4c8b4) · [`00b4c8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md#insn-00b4c8ac) · [`00b4c8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c894.md#insn-00b4c8b0)
- 新版 [`00b501f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b501d0.md#insn-00b501f0) · [`00b501e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b501d0.md#insn-00b501e8) · [`00b501ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b501d0.md#insn-00b501ec)

~~~diff
- 00b4c8b4 ["INT_ADD", "register:40f0:8", ["const:b4c8b4:8", "const:4:8"]]
- 00b4c8b4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b501f0 ["INT_ADD", "register:40f0:8", ["const:b501f0:8", "const:4:8"]]
+ 00b501f0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4c8b4 bytes 9f3e0494
+ 00b501f0 bytes 983e0494
- 00b4c8ac ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b501e8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4c8ac bytes e0baffb0
+ 00b501e8 bytes c0baffd0
- 00b4c8b0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4c8b0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c8b0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4c8b0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b501ec ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b501ec ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b501ec ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b501ec ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4c8b0 bytes 003c1691
+ 00b501ec bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1597280e14405312efb236ca71ec5b4a"></a>

### [`00b4c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md) → [`00b5020c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5020c.md) _ZN8firebase4util6intent19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50238",
      "incomplete_value": true,
      "site": "00b50238",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c8fc",
      "incomplete_value": true,
      "site": "00b4c8fc",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50220",
      "incomplete_value": true,
      "site": "00b50220",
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
      "definition_site": "00b4c8e4",
      "incomplete_value": true,
      "site": "00b4c8e4",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5022c",
      "incomplete_value": false,
      "site": "00b50230",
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
            "const:683:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c8f0",
      "incomplete_value": false,
      "site": "00b4c8f4",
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
            "const:a24:8"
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
      "00b5021c",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5022c",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b50238",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5021c",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5022c",
      "PARAM",
      [
        "storage",
        "002a3683",
        null,
        "string"
      ]
    ],
    [
      "00b50238",
      "WRITE",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md#insn-00b4c8f4) · [`00b4c8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md#insn-00b4c8fc) · [`00b4c8dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c8d0.md#insn-00b4c8dc)
- 新版 [`00b50230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5020c.md#insn-00b50230) · [`00b50238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5020c.md#insn-00b50238) · [`00b50218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5020c.md#insn-00b50218)

~~~diff
- 00b4c8f4 ["INT_ADD", "register:40f0:8", ["const:b4c8f4:8", "const:4:8"]]
- 00b4c8f4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50230 ["INT_ADD", "register:40f0:8", ["const:b50230:8", "const:4:8"]]
+ 00b50230 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c8f4 bytes 533e0494
+ 00b50230 bytes 4c3e0494
- 00b4c8fc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
- 00b4c8fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50238 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00b50238 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c8fc bytes 604e07f9
+ 00b50238 bytes 608606f9
- 00b4c8dc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50218 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c8dc bytes d32e00d0
+ 00b50218 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa0ef14f4e30cb0fc25f94291a58ac03"></a>

### [`00b4c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md) → [`00b5024c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5024c.md) _ZN8firebase4util6intent19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50278",
      "incomplete_value": true,
      "site": "00b50278",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c93c",
      "incomplete_value": true,
      "site": "00b4c93c",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50260",
      "incomplete_value": true,
      "site": "00b50260",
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
      "definition_site": "00b4c924",
      "incomplete_value": true,
      "site": "00b4c924",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50268",
      "incomplete_value": false,
      "site": "00b50270",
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
            "const:683:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c92c",
      "incomplete_value": false,
      "site": "00b4c934",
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
            "const:a24:8"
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
      "00b5025c",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50268",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b50278",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5025c",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50268",
      "PARAM",
      [
        "storage",
        "002a3683",
        null,
        "string"
      ]
    ],
    [
      "00b50278",
      "WRITE",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md#insn-00b4c934) · [`00b4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md#insn-00b4c93c) · [`00b4c91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c910.md#insn-00b4c91c)
- 新版 [`00b50270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5024c.md#insn-00b50270) · [`00b50278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5024c.md#insn-00b50278) · [`00b50258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5024c.md#insn-00b50258)

~~~diff
- 00b4c934 ["INT_ADD", "register:40f0:8", ["const:b4c934:8", "const:4:8"]]
- 00b4c934 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50270 ["INT_ADD", "register:40f0:8", ["const:b50270:8", "const:4:8"]]
+ 00b50270 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c934 bytes 433e0494
+ 00b50270 bytes 3c3e0494
- 00b4c93c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
- 00b4c93c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50278 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00b50278 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c93c bytes 604e07f9
+ 00b50278 bytes 608606f9
- 00b4c91c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50258 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c91c bytes d32e00d0
+ 00b50258 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1171fcd36fd783b78cc69183b09c778a"></a>

### [`00b4c950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md) → [`00b5028c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5028c.md) _ZN8firebase4util6intent10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b502bc",
      "incomplete_value": true,
      "site": "00b502bc",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c980",
      "incomplete_value": true,
      "site": "00b4c980",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b502a0",
      "incomplete_value": true,
      "site": "00b502a0",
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
      "definition_site": "00b4c964",
      "incomplete_value": true,
      "site": "00b4c964",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b502ac",
      "incomplete_value": false,
      "site": "00b502b4",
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
            "const:683:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c970",
      "incomplete_value": false,
      "site": "00b4c978",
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
            "const:a24:8"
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
      "00b5029c",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b502ac",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b502bc",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5029c",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b502ac",
      "PARAM",
      [
        "storage",
        "002a3683",
        null,
        "string"
      ]
    ],
    [
      "00b502bc",
      "WRITE",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md#insn-00b4c978) · [`00b4c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md#insn-00b4c980) · [`00b4c95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c950.md#insn-00b4c95c)
- 新版 [`00b502b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5028c.md#insn-00b502b4) · [`00b502bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5028c.md#insn-00b502bc) · [`00b50298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5028c.md#insn-00b50298)

~~~diff
- 00b4c978 ["INT_ADD", "register:40f0:8", ["const:b4c978:8", "const:4:8"]]
- 00b4c978 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b502b4 ["INT_ADD", "register:40f0:8", ["const:b502b4:8", "const:4:8"]]
+ 00b502b4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c978 bytes 323e0494
+ 00b502b4 bytes 2b3e0494
- 00b4c980 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
- 00b4c980 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b502bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00b502bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c980 bytes 604e07f9
+ 00b502bc bytes 608606f9
- 00b4c95c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50298 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c95c bytes d32e00d0
+ 00b50298 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfe205e0c52c95284703bbf507dbf3ca"></a>

### [`00b4c994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md) → [`00b502d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b502d0.md) _ZN8firebase4util6intent10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50300",
      "incomplete_value": true,
      "site": "00b50300",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c9c4",
      "incomplete_value": true,
      "site": "00b4c9c4",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b502e4",
      "incomplete_value": true,
      "site": "00b502e4",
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
      "definition_site": "00b4c9a8",
      "incomplete_value": true,
      "site": "00b4c9a8",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b502ec",
      "incomplete_value": false,
      "site": "00b502f8",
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
            "const:683:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4c9b0",
      "incomplete_value": false,
      "site": "00b4c9bc",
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
            "const:a24:8"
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
      "00b502e0",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b502ec",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b50300",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b502e0",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b502ec",
      "PARAM",
      [
        "storage",
        "002a3683",
        null,
        "string"
      ]
    ],
    [
      "00b50300",
      "WRITE",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4c9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md#insn-00b4c9bc) · [`00b4c9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md#insn-00b4c9c4) · [`00b4c9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c994.md#insn-00b4c9a0)
- 新版 [`00b502f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b502d0.md#insn-00b502f8) · [`00b50300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b502d0.md#insn-00b50300) · [`00b502dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b502d0.md#insn-00b502dc)

~~~diff
- 00b4c9bc ["INT_ADD", "register:40f0:8", ["const:b4c9bc:8", "const:4:8"]]
- 00b4c9bc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b502f8 ["INT_ADD", "register:40f0:8", ["const:b502f8:8", "const:4:8"]]
+ 00b502f8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4c9bc bytes 213e0494
+ 00b502f8 bytes 1a3e0494
- 00b4c9c4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e98:8"]]
- 00b4c9c4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50300 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d08:8"]]
+ 00b50300 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4c9c4 bytes 604e07f9
+ 00b50300 bytes 608606f9
- 00b4c9a0 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b502dc ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4c9a0 bytes d32e00d0
+ 00b502dc bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2674eb8274f2b75adf692f553e3f036"></a>

### [`00b4c9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md) → [`00b50320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50320.md) _ZN8firebase4util6intent15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b503a8",
      "incomplete_value": true,
      "site": "00b503a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ca6c",
      "incomplete_value": true,
      "site": "00b4ca6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ea0:8"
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
      "definition_site": "00b50354",
      "incomplete_value": true,
      "site": "00b50360",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:d08:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ca18",
      "incomplete_value": true,
      "site": "00b4ca24",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:e98:8"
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
      "00b50334",
      "READ",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50354",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b503a8",
      "WRITE",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b50334",
      "READ",
      [
        "storage",
        "01155d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50354",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b503a8",
      "WRITE",
      [
        "storage",
        "01155d10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ca24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md#insn-00b4ca24) · [`00b4ca6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md#insn-00b4ca6c) · [`00b4c9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4c9e4.md#insn-00b4c9f4)
- 新版 [`00b50360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50320.md#insn-00b50360) · [`00b503a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50320.md#insn-00b503a8) · [`00b50330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50320.md#insn-00b50330)

~~~diff
- 00b4ca24 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ca24 ["INT_ADD", "register:40f0:8", ["const:b4ca24:8", "const:4:8"]]
- 00b4ca24 ["CALLIND", null, ["register:0:8"]]
+ 00b50360 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b50360 ["INT_ADD", "register:40f0:8", ["const:b50360:8", "const:4:8"]]
+ 00b50360 ["CALLIND", null, ["register:0:8"]]
- 00b4ca24 bytes 00013fd6
+ 00b50360 bytes 00013fd6
- 00b4ca6c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4ca6c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ea0:8"]]
- 00b4ca6c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b503a8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b503a8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d10:8"]]
+ 00b503a8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4ca6c bytes a0823a39
+ 00b503a8 bytes a0423439
- 00b4c9f4 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b50330 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4c9f4 bytes d52e00d0
+ 00b50330 bytes 353000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-962204d891dda9c13fa201367798a184"></a>

### [`00b4ca80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md) → [`00b503bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b503bc.md) _ZN8firebase4util6intent12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b503f8",
      "incomplete_value": true,
      "site": "00b503f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:d10:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cabc",
      "incomplete_value": true,
      "site": "00b4cabc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ea0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50448",
      "incomplete_value": true,
      "site": "00b50448",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cb0c",
      "incomplete_value": true,
      "site": "00b4cb0c",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b503d4",
      "incomplete_value": true,
      "site": "00b503d4",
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
      "definition_site": "00b4ca98",
      "incomplete_value": true,
      "site": "00b4ca98",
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
      "00b503d0",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b503dc",
      "READ",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b503f8",
      "WRITE",
      [
        "storage",
        "01126ea0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b503d0",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b503dc",
      "READ",
      [
        "storage",
        "01155d10",
        null,
        "undefined1"
      ]
    ],
    [
      "00b503f8",
      "WRITE",
      [
        "storage",
        "01155d10",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md#insn-00b4cabc) · [`00b4cb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md#insn-00b4cb08) · [`00b4cb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ca80.md#insn-00b4cb0c)
- 新版 [`00b503f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b503bc.md#insn-00b503f8) · [`00b50444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b503bc.md#insn-00b50444) · [`00b50448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b503bc.md#insn-00b50448)

~~~diff
- 00b4cabc ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4cabc ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4cabc ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ea0:8"]]
- 00b4cabc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b503f8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b503f8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b503f8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d10:8"]]
+ 00b503f8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4cabc bytes bf823a39
+ 00b503f8 bytes bf423439
- 00b4cb08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4cb08 ["INT_ADD", "register:40f0:8", ["const:b4cb08:8", "const:4:8"]]
- 00b4cb08 ["CALLIND", null, ["register:0:8"]]
+ 00b50444 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b50444 ["INT_ADD", "register:40f0:8", ["const:b50444:8", "const:4:8"]]
+ 00b50444 ["CALLIND", null, ["register:0:8"]]
- 00b4cb08 bytes 00013fd6
+ 00b50444 bytes 00013fd6
- 00b4cb0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
- 00b4cb0c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4cb0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b50448 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00b50448 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b50448 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4cb0c bytes 9f4e07f9
+ 00b50448 bytes 9f8606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-433cfc1fc6b705db73bdf1d6ed1ad037"></a>

### [`00b4cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md) → [`00b5045c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5045c.md) _ZN8firebase4util6intent14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5049c",
      "incomplete_value": true,
      "site": "00b5049c",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cb60",
      "incomplete_value": true,
      "site": "00b4cb60",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50478",
      "incomplete_value": true,
      "site": "00b50478",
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
      "definition_site": "00b4cb3c",
      "incomplete_value": true,
      "site": "00b4cb3c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50480",
      "incomplete_value": false,
      "site": "00b50494",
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
            "const:683:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cb44",
      "incomplete_value": false,
      "site": "00b4cb58",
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
            "const:a24:8"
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
      "00b50470",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50480",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b5049c",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50470",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50480",
      "PARAM",
      [
        "storage",
        "002a3683",
        null,
        "string"
      ]
    ],
    [
      "00b5049c",
      "WRITE",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md#insn-00b4cb58) · [`00b4cb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md#insn-00b4cb60) · [`00b4cb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb20.md#insn-00b4cb2c)
- 新版 [`00b50494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5045c.md#insn-00b50494) · [`00b5049c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5045c.md#insn-00b5049c) · [`00b50468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5045c.md#insn-00b50468)

~~~diff
- 00b4cb58 ["INT_ADD", "register:40f0:8", ["const:b4cb58:8", "const:4:8"]]
- 00b4cb58 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50494 ["INT_ADD", "register:40f0:8", ["const:b50494:8", "const:4:8"]]
+ 00b50494 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4cb58 bytes ba3d0494
+ 00b50494 bytes b33d0494
- 00b4cb60 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
- 00b4cb60 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b5049c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00b5049c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cb60 bytes 804e07f9
+ 00b5049c bytes 808606f9
- 00b4cb2c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b50468 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4cb2c bytes d42e00d0
+ 00b50468 bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b50ddf97ee06829256185058e632950"></a>

### [`00b4cb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md) → [`00b504cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b504cc.md) _ZN8firebase4util6intent11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c860.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c60180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60180.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b504e8",
      "incomplete_value": false,
      "site": "00b504ec",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cbac",
      "incomplete_value": false,
      "site": "00b4cbb0",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b504f8",
      "incomplete_value": true,
      "site": "00b50504",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cbbc",
      "incomplete_value": true,
      "site": "00b4cbc8",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b504e8",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b504f8",
      "DATA",
      [
        "storage",
        "01126ea8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b504e8",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b504f8",
      "DATA",
      [
        "storage",
        "01155d18",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md#insn-00b4cbb0) · [`00b4cba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md#insn-00b4cba8) · [`00b4cbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cb90.md#insn-00b4cbac)
- 新版 [`00b504ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b504cc.md#insn-00b504ec) · [`00b504e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b504cc.md#insn-00b504e4) · [`00b504e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b504cc.md#insn-00b504e8)

~~~diff
- 00b4cbb0 ["INT_ADD", "register:40f0:8", ["const:b4cbb0:8", "const:4:8"]]
- 00b4cbb0 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b504ec ["INT_ADD", "register:40f0:8", ["const:b504ec:8", "const:4:8"]]
+ 00b504ec ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4cbb0 bytes e03d0494
+ 00b504ec bytes d93d0494
- 00b4cba8 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b504e4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4cba8 bytes e0baff90
+ 00b504e4 bytes c0baffb0
- 00b4cbac ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4cbac ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cbac ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cbac ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b504e8 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b504e8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b504e8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b504e8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4cbac bytes 00600f91
+ 00b504e8 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da0466c48938fb3336c316971b6b2301"></a>

### [`00b4cbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md) → [`00b50508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50508.md) _ZN8firebase4util6intent13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50548",
      "incomplete_value": true,
      "site": "00b50548",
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
            "const:d08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cc0c",
      "incomplete_value": true,
      "site": "00b4cc0c",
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
            "const:e98:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50524",
      "incomplete_value": true,
      "site": "00b50524",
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
      "definition_site": "00b4cbe8",
      "incomplete_value": true,
      "site": "00b4cbe8",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5052c",
      "incomplete_value": false,
      "site": "00b50540",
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
            "const:683:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cbf0",
      "incomplete_value": false,
      "site": "00b4cc04",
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
            "const:a24:8"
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
      "00b5051c",
      "READ",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5052c",
      "PARAM",
      [
        "storage",
        "002a2a24",
        null,
        "string"
      ]
    ],
    [
      "00b50548",
      "WRITE",
      [
        "storage",
        "01126e98",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5051c",
      "READ",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5052c",
      "PARAM",
      [
        "storage",
        "002a3683",
        null,
        "string"
      ]
    ],
    [
      "00b50548",
      "WRITE",
      [
        "storage",
        "01155d08",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md#insn-00b4cc04) · [`00b4cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md#insn-00b4cc0c) · [`00b4cbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cbcc.md#insn-00b4cbd8)
- 新版 [`00b50540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50508.md#insn-00b50540) · [`00b50548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50508.md#insn-00b50548) · [`00b50514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50508.md#insn-00b50514)

~~~diff
- 00b4cc04 ["INT_ADD", "register:40f0:8", ["const:b4cc04:8", "const:4:8"]]
- 00b4cc04 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50540 ["INT_ADD", "register:40f0:8", ["const:b50540:8", "const:4:8"]]
+ 00b50540 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4cc04 bytes 8f3d0494
+ 00b50540 bytes 883d0494
- 00b4cc0c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e98:8"]]
- 00b4cc0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50548 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d08:8"]]
+ 00b50548 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cc0c bytes 804e07f9
+ 00b50548 bytes 808606f9
- 00b4cbd8 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b50514 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4cbd8 bytes d42e00d0
+ 00b50514 bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4864ea5147d943dc582d684fb7fcbc90"></a>

### [`00b4cc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md) → [`00b50578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50578.md) _ZN8firebase4util6intent10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50594",
      "incomplete_value": false,
      "site": "00b50598",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cc58",
      "incomplete_value": false,
      "site": "00b4cc5c",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b505a4",
      "incomplete_value": true,
      "site": "00b505b0",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cc68",
      "incomplete_value": true,
      "site": "00b4cc74",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b50594",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b505a4",
      "DATA",
      [
        "storage",
        "01126ed0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b50594",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b505a4",
      "DATA",
      [
        "storage",
        "01155d40",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md#insn-00b4cc5c) · [`00b4cc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md#insn-00b4cc54) · [`00b4cc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc3c.md#insn-00b4cc58)
- 新版 [`00b50598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50578.md#insn-00b50598) · [`00b50590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50578.md#insn-00b50590) · [`00b50594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50578.md#insn-00b50594)

~~~diff
- 00b4cc5c ["INT_ADD", "register:40f0:8", ["const:b4cc5c:8", "const:4:8"]]
- 00b4cc5c ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b50598 ["INT_ADD", "register:40f0:8", ["const:b50598:8", "const:4:8"]]
+ 00b50598 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4cc5c bytes b53d0494
+ 00b50598 bytes ae3d0494
- 00b4cc54 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b50590 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4cc54 bytes e0baffb0
+ 00b50590 bytes c0baffd0
- 00b4cc58 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4cc58 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cc58 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cc58 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b50594 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b50594 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50594 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50594 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4cc58 bytes 003c1691
+ 00b50594 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d15b37d60ba773973d3d5c6d876b4d1"></a>

### [`00b4cc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md) → [`00b505b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505b4.md) _ZN8firebase4util8iterable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b505e0",
      "incomplete_value": true,
      "site": "00b505e0",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cca4",
      "incomplete_value": true,
      "site": "00b4cca4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b505c8",
      "incomplete_value": true,
      "site": "00b505c8",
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
      "definition_site": "00b4cc8c",
      "incomplete_value": true,
      "site": "00b4cc8c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b505d4",
      "incomplete_value": false,
      "site": "00b505d8",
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
            "const:5e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cc98",
      "incomplete_value": false,
      "site": "00b4cc9c",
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
            "const:969:8"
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
      "00b505c4",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b505d4",
      "PARAM",
      [
        "storage",
        "0029f969",
        null,
        "string"
      ]
    ],
    [
      "00b505e0",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b505c4",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b505d4",
      "PARAM",
      [
        "storage",
        "002a05e9",
        null,
        "string"
      ]
    ],
    [
      "00b505e0",
      "WRITE",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md#insn-00b4cc9c) · [`00b4cca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md#insn-00b4cca4) · [`00b4cc84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cc78.md#insn-00b4cc84)
- 新版 [`00b505d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505b4.md#insn-00b505d8) · [`00b505e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505b4.md#insn-00b505e0) · [`00b505c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505b4.md#insn-00b505c0)

~~~diff
- 00b4cc9c ["INT_ADD", "register:40f0:8", ["const:b4cc9c:8", "const:4:8"]]
- 00b4cc9c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b505d8 ["INT_ADD", "register:40f0:8", ["const:b505d8:8", "const:4:8"]]
+ 00b505d8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4cc9c bytes 693d0494
+ 00b505d8 bytes 623d0494
- 00b4cca4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
- 00b4cca4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b505e0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00b505e0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cca4 bytes 606e07f9
+ 00b505e0 bytes 60a606f9
- 00b4cc84 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b505c0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4cc84 bytes d32e00d0
+ 00b505c0 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1afeebd97c1754cb30d7f7e0e6b961be"></a>

### [`00b4ccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md) → [`00b505f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505f4.md) _ZN8firebase4util8iterable19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50620",
      "incomplete_value": true,
      "site": "00b50620",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cce4",
      "incomplete_value": true,
      "site": "00b4cce4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50608",
      "incomplete_value": true,
      "site": "00b50608",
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
      "definition_site": "00b4cccc",
      "incomplete_value": true,
      "site": "00b4cccc",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50610",
      "incomplete_value": false,
      "site": "00b50618",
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
            "const:5e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ccd4",
      "incomplete_value": false,
      "site": "00b4ccdc",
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
            "const:969:8"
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
      "00b50604",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50610",
      "PARAM",
      [
        "storage",
        "0029f969",
        null,
        "string"
      ]
    ],
    [
      "00b50620",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50604",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50610",
      "PARAM",
      [
        "storage",
        "002a05e9",
        null,
        "string"
      ]
    ],
    [
      "00b50620",
      "WRITE",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ccdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md#insn-00b4ccdc) · [`00b4cce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md#insn-00b4cce4) · [`00b4ccc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccb8.md#insn-00b4ccc4)
- 新版 [`00b50618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505f4.md#insn-00b50618) · [`00b50620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505f4.md#insn-00b50620) · [`00b50600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b505f4.md#insn-00b50600)

~~~diff
- 00b4ccdc ["INT_ADD", "register:40f0:8", ["const:b4ccdc:8", "const:4:8"]]
- 00b4ccdc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50618 ["INT_ADD", "register:40f0:8", ["const:b50618:8", "const:4:8"]]
+ 00b50618 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4ccdc bytes 593d0494
+ 00b50618 bytes 523d0494
- 00b4cce4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
- 00b4cce4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50620 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d48:8"]]
+ 00b50620 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cce4 bytes 606e07f9
+ 00b50620 bytes 60a606f9
- 00b4ccc4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50600 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4ccc4 bytes d32e00d0
+ 00b50600 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d84e0d5f77a9a25820d1e4fe99fab91"></a>

### [`00b4ccf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md) → [`00b50634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50634.md) _ZN8firebase4util8iterable10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 47.06% / 新版 47.06%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4cd28"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b50664"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50648",
      "incomplete_value": true,
      "site": "00b50648",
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
      "definition_site": "00b4cd0c",
      "incomplete_value": true,
      "site": "00b4cd0c",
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
      "00b50644",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50648",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00b4cd2c"
      ]
    ],
    [
      "unmatched:00b4cd18",
      "PARAM",
      [
        "storage",
        "0029f969",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b50644",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50648",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b50668"
      ]
    ],
    [
      "00b50654",
      "PARAM",
      [
        "storage",
        "002a05e9",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md#insn-00b4cd20) · [`00b4cd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md#insn-00b4cd28) · [`00b4cd38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ccf8.md#insn-00b4cd38)

~~~diff
- 00b4cd20 ["INT_ADD", "register:40f0:8", ["const:b4cd20:8", "const:4:8"]]
- 00b4cd20 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4cd20 bytes 483d0494
- 00b4cd28 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ed8:8"]]
- 00b4cd28 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cd28 bytes 606e07f9
- 00b4cd38 ["COPY", "register:0:8", ["register:40f0:8"]]
- 00b4cd38 ["RETURN", null, ["register:0:8"]]
- 00b4cd38 bytes c0035fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f41089d92fc2f1599c9edbef7c783fcf"></a>

### [`00b4cd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md) → [`00b50678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50678.md) _ZN8firebase4util8iterable10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4cd3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4cd40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4cd40"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4cd3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4cd40",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b50688",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50678",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b5067c",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b50688",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md#insn-00b4cd3c) · [`00b4cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md#insn-00b4cd40) · [`00b4cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd3c.md#insn-00b4cd50)
- 新版 [`00b5068c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50678.md#insn-00b5068c)

~~~diff
- 00b4cd3c ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b4cd3c ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4cd3c ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4cd3c bytes f30f1ef8
- 00b4cd40 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4cd40 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4cd40 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4cd40 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4cd40 bytes fd7b01a9
- 00b4cd50 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4cd50 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b5068c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b5068c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4cd50 bytes 080100b5
+ 00b5068c bytes 080100b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa5d07570ae4a7196494c6d4af39c1a2"></a>

### [`00b4cd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md) → [`00b506c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b506c8.md) _ZN8firebase4util8iterable15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50750",
      "incomplete_value": true,
      "site": "00b50750",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ce14",
      "incomplete_value": true,
      "site": "00b4ce14",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ee0:8"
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
      "definition_site": "00b506fc",
      "incomplete_value": true,
      "site": "00b50708",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:d48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cdc0",
      "incomplete_value": true,
      "site": "00b4cdcc",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:ed8:8"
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
      "00b506dc",
      "READ",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b506fc",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50750",
      "WRITE",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b506dc",
      "READ",
      [
        "storage",
        "01155d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b506fc",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50750",
      "WRITE",
      [
        "storage",
        "01155d50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md#insn-00b4cdcc) · [`00b4ce14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md#insn-00b4ce14) · [`00b4cd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cd8c.md#insn-00b4cd9c)
- 新版 [`00b50708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b506c8.md#insn-00b50708) · [`00b50750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b506c8.md#insn-00b50750) · [`00b506d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b506c8.md#insn-00b506d8)

~~~diff
- 00b4cdcc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4cdcc ["INT_ADD", "register:40f0:8", ["const:b4cdcc:8", "const:4:8"]]
- 00b4cdcc ["CALLIND", null, ["register:0:8"]]
+ 00b50708 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b50708 ["INT_ADD", "register:40f0:8", ["const:b50708:8", "const:4:8"]]
+ 00b50708 ["CALLIND", null, ["register:0:8"]]
- 00b4cdcc bytes 00013fd6
+ 00b50708 bytes 00013fd6
- 00b4ce14 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4ce14 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:ee0:8"]]
- 00b4ce14 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b50750 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b50750 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d50:8"]]
+ 00b50750 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4ce14 bytes a0823b39
+ 00b50750 bytes a0423539
- 00b4cd9c ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b506d8 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4cd9c bytes d52e00d0
+ 00b506d8 bytes 353000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aea0217a583b9c0e011506e44505a520"></a>

### [`00b4ce28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md) → [`00b50764`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50764.md) _ZN8firebase4util8iterable12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b507a0",
      "incomplete_value": true,
      "site": "00b507a0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:d50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ce64",
      "incomplete_value": true,
      "site": "00b4ce64",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:ee0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b507f0",
      "incomplete_value": true,
      "site": "00b507f0",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ceb4",
      "incomplete_value": true,
      "site": "00b4ceb4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5077c",
      "incomplete_value": true,
      "site": "00b5077c",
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
      "definition_site": "00b4ce40",
      "incomplete_value": true,
      "site": "00b4ce40",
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
      "00b50778",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50784",
      "READ",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b507a0",
      "WRITE",
      [
        "storage",
        "01126ee0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b50778",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50784",
      "READ",
      [
        "storage",
        "01155d50",
        null,
        "undefined1"
      ]
    ],
    [
      "00b507a0",
      "WRITE",
      [
        "storage",
        "01155d50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ce64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md#insn-00b4ce64) · [`00b4ceb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md#insn-00b4ceb0) · [`00b4ceb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4ce28.md#insn-00b4ceb4)
- 新版 [`00b507a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50764.md#insn-00b507a0) · [`00b507ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50764.md#insn-00b507ec) · [`00b507f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50764.md#insn-00b507f0)

~~~diff
- 00b4ce64 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4ce64 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4ce64 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:ee0:8"]]
- 00b4ce64 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b507a0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b507a0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b507a0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d50:8"]]
+ 00b507a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4ce64 bytes bf823b39
+ 00b507a0 bytes bf423539
- 00b4ceb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4ceb0 ["INT_ADD", "register:40f0:8", ["const:b4ceb0:8", "const:4:8"]]
- 00b4ceb0 ["CALLIND", null, ["register:0:8"]]
+ 00b507ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b507ec ["INT_ADD", "register:40f0:8", ["const:b507ec:8", "const:4:8"]]
+ 00b507ec ["CALLIND", null, ["register:0:8"]]
- 00b4ceb0 bytes 00013fd6
+ 00b507ec bytes 00013fd6
- 00b4ceb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
- 00b4ceb4 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4ceb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b507f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00b507f0 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b507f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4ceb4 bytes 9f6e07f9
+ 00b507f0 bytes 9fa606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b91016d755adf4aefe388bfac27410f"></a>

### [`00b4cec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md) → [`00b50804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50804.md) _ZN8firebase4util8iterable14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50844",
      "incomplete_value": true,
      "site": "00b50844",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cf08",
      "incomplete_value": true,
      "site": "00b4cf08",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50820",
      "incomplete_value": true,
      "site": "00b50820",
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
      "definition_site": "00b4cee4",
      "incomplete_value": true,
      "site": "00b4cee4",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50828",
      "incomplete_value": false,
      "site": "00b5083c",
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
            "const:5e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ceec",
      "incomplete_value": false,
      "site": "00b4cf00",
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
            "const:969:8"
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
      "00b50818",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50828",
      "PARAM",
      [
        "storage",
        "0029f969",
        null,
        "string"
      ]
    ],
    [
      "00b50844",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50818",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50828",
      "PARAM",
      [
        "storage",
        "002a05e9",
        null,
        "string"
      ]
    ],
    [
      "00b50844",
      "WRITE",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md#insn-00b4cf00) · [`00b4cf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md#insn-00b4cf08) · [`00b4ced4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cec8.md#insn-00b4ced4)
- 新版 [`00b5083c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50804.md#insn-00b5083c) · [`00b50844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50804.md#insn-00b50844) · [`00b50810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50804.md#insn-00b50810)

~~~diff
- 00b4cf00 ["INT_ADD", "register:40f0:8", ["const:b4cf00:8", "const:4:8"]]
- 00b4cf00 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b5083c ["INT_ADD", "register:40f0:8", ["const:b5083c:8", "const:4:8"]]
+ 00b5083c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4cf00 bytes d03c0494
+ 00b5083c bytes c93c0494
- 00b4cf08 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
- 00b4cf08 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50844 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00b50844 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cf08 bytes 806e07f9
+ 00b50844 bytes 80a606f9
- 00b4ced4 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b50810 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4ced4 bytes d42e00d0
+ 00b50810 bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1227f90187126d604a4e4043cba7840"></a>

### [`00b4cf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md) → [`00b50874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50874.md) _ZN8firebase4util8iterable11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50890",
      "incomplete_value": false,
      "site": "00b50894",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cf54",
      "incomplete_value": false,
      "site": "00b4cf58",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b508a0",
      "incomplete_value": true,
      "site": "00b508ac",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cf64",
      "incomplete_value": true,
      "site": "00b4cf70",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b50890",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b508a0",
      "DATA",
      [
        "storage",
        "01126ee8",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b50890",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b508a0",
      "DATA",
      [
        "storage",
        "01155d58",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md#insn-00b4cf58) · [`00b4cf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md#insn-00b4cf50) · [`00b4cf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf38.md#insn-00b4cf54)
- 新版 [`00b50894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50874.md#insn-00b50894) · [`00b5088c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50874.md#insn-00b5088c) · [`00b50890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50874.md#insn-00b50890)

~~~diff
- 00b4cf58 ["INT_ADD", "register:40f0:8", ["const:b4cf58:8", "const:4:8"]]
- 00b4cf58 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b50894 ["INT_ADD", "register:40f0:8", ["const:b50894:8", "const:4:8"]]
+ 00b50894 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4cf58 bytes f63c0494
+ 00b50894 bytes ef3c0494
- 00b4cf50 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b5088c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4cf50 bytes e0baff90
+ 00b5088c bytes c0baffb0
- 00b4cf54 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4cf54 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cf54 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4cf54 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b50890 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b50890 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50890 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50890 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4cf54 bytes 00600f91
+ 00b50890 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f2f9fe415410eda27d556d8069a7d8f"></a>

### [`00b4cf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md) → [`00b508b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b508b0.md) _ZN8firebase4util8iterable13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b508f0",
      "incomplete_value": true,
      "site": "00b508f0",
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
            "const:d48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cfb4",
      "incomplete_value": true,
      "site": "00b4cfb4",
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
            "const:ed8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b508cc",
      "incomplete_value": true,
      "site": "00b508cc",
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
      "definition_site": "00b4cf90",
      "incomplete_value": true,
      "site": "00b4cf90",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b508d4",
      "incomplete_value": false,
      "site": "00b508e8",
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
            "const:5e9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4cf98",
      "incomplete_value": false,
      "site": "00b4cfac",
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
            "const:969:8"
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
      "00b508c4",
      "READ",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b508d4",
      "PARAM",
      [
        "storage",
        "0029f969",
        null,
        "string"
      ]
    ],
    [
      "00b508f0",
      "WRITE",
      [
        "storage",
        "01126ed8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b508c4",
      "READ",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ],
    [
      "00b508d4",
      "PARAM",
      [
        "storage",
        "002a05e9",
        null,
        "string"
      ]
    ],
    [
      "00b508f0",
      "WRITE",
      [
        "storage",
        "01155d48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4cfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md#insn-00b4cfac) · [`00b4cfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md#insn-00b4cfb4) · [`00b4cf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cf74.md#insn-00b4cf80)
- 新版 [`00b508e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b508b0.md#insn-00b508e8) · [`00b508f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b508b0.md#insn-00b508f0) · [`00b508bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b508b0.md#insn-00b508bc)

~~~diff
- 00b4cfac ["INT_ADD", "register:40f0:8", ["const:b4cfac:8", "const:4:8"]]
- 00b4cfac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b508e8 ["INT_ADD", "register:40f0:8", ["const:b508e8:8", "const:4:8"]]
+ 00b508e8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4cfac bytes a53c0494
+ 00b508e8 bytes 9e3c0494
- 00b4cfb4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ed8:8"]]
- 00b4cfb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b508f0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d48:8"]]
+ 00b508f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4cfb4 bytes 806e07f9
+ 00b508f0 bytes 80a606f9
- 00b4cf80 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b508bc ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4cf80 bytes d42e00d0
+ 00b508bc bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c0503f6ae2a135d80b0312089b0a102"></a>

### [`00b4cfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md) → [`00b50920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50920.md) _ZN8firebase4util8iterable10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5093c",
      "incomplete_value": false,
      "site": "00b50940",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d000",
      "incomplete_value": false,
      "site": "00b4d004",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b5094c",
      "incomplete_value": true,
      "site": "00b50958",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d010",
      "incomplete_value": true,
      "site": "00b4d01c",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b5093c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b5094c",
      "DATA",
      [
        "storage",
        "01126ef0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5093c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b5094c",
      "DATA",
      [
        "storage",
        "01155d60",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md#insn-00b4d004) · [`00b4cffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md#insn-00b4cffc) · [`00b4d000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4c/00b4cfe4.md#insn-00b4d000)
- 新版 [`00b50940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50920.md#insn-00b50940) · [`00b50938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50920.md#insn-00b50938) · [`00b5093c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50920.md#insn-00b5093c)

~~~diff
- 00b4d004 ["INT_ADD", "register:40f0:8", ["const:b4d004:8", "const:4:8"]]
- 00b4d004 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b50940 ["INT_ADD", "register:40f0:8", ["const:b50940:8", "const:4:8"]]
+ 00b50940 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4d004 bytes cb3c0494
+ 00b50940 bytes c43c0494
- 00b4cffc ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b50938 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4cffc bytes e0baffb0
+ 00b50938 bytes c0baffd0
- 00b4d000 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4d000 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d000 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d000 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b5093c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b5093c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5093c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5093c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d000 bytes 003c1691
+ 00b5093c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99b14a8fcc4c3f5e249fbc1db1d1db84"></a>

### [`00b4d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md) → [`00b5095c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5095c.md) _ZN8firebase4util8iterator19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 56.25% / 新版 56.25%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 4件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d020"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d024"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d024"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d020",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4d024",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5096c",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5095c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b50960",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00b5096c",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md#insn-00b4d020) · [`00b4d024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md#insn-00b4d024) · [`00b4d034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d020.md#insn-00b4d034)
- 新版 [`00b50970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5095c.md#insn-00b50970)

~~~diff
- 00b4d020 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00b4d020 ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffe0:8"]]
- 00b4d020 ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4d020 bytes f30f1ef8
- 00b4d024 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4d024 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4d024 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4d024 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4d024 bytes fd7b01a9
- 00b4d034 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4d034 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b50970 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b50970 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4d034 bytes e80000b5
+ 00b50970 bytes e80000b5
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-05c6e212584c7e4227326384ed3c50b4"></a>

### [`00b4d060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md) → [`00b5099c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5099c.md) _ZN8firebase4util8iterator19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b509c8",
      "incomplete_value": true,
      "site": "00b509c8",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d08c",
      "incomplete_value": true,
      "site": "00b4d08c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b509b0",
      "incomplete_value": true,
      "site": "00b509b0",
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
      "definition_site": "00b4d074",
      "incomplete_value": true,
      "site": "00b4d074",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b509b8",
      "incomplete_value": false,
      "site": "00b509c0",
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
            "const:e06:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d07c",
      "incomplete_value": false,
      "site": "00b4d084",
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
            "const:13b:8"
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
      "00b509ac",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b509b8",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b509c8",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b509ac",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b509b8",
      "PARAM",
      [
        "storage",
        "002a7e06",
        null,
        "string"
      ]
    ],
    [
      "00b509c8",
      "WRITE",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md#insn-00b4d084) · [`00b4d08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md#insn-00b4d08c) · [`00b4d06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d060.md#insn-00b4d06c)
- 新版 [`00b509c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5099c.md#insn-00b509c0) · [`00b509c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5099c.md#insn-00b509c8) · [`00b509a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b5099c.md#insn-00b509a8)

~~~diff
- 00b4d084 ["INT_ADD", "register:40f0:8", ["const:b4d084:8", "const:4:8"]]
- 00b4d084 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b509c0 ["INT_ADD", "register:40f0:8", ["const:b509c0:8", "const:4:8"]]
+ 00b509c0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d084 bytes 6f3c0494
+ 00b509c0 bytes 683c0494
- 00b4d08c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
- 00b4d08c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b509c8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00b509c8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d08c bytes 607e07f9
+ 00b509c8 bytes 60b606f9
- 00b4d06c ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b509a8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d06c bytes d32e00b0
+ 00b509a8 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-522fcec5263d041bf6d23bf6bb8fef5c"></a>

### [`00b4d0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md) → [`00b509dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b509dc.md) _ZN8firebase4util8iterator10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50a0c",
      "incomplete_value": true,
      "site": "00b50a0c",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d0d0",
      "incomplete_value": true,
      "site": "00b4d0d0",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b509f0",
      "incomplete_value": true,
      "site": "00b509f0",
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
      "definition_site": "00b4d0b4",
      "incomplete_value": true,
      "site": "00b4d0b4",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b509fc",
      "incomplete_value": false,
      "site": "00b50a04",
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
            "const:e06:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d0c0",
      "incomplete_value": false,
      "site": "00b4d0c8",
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
            "const:13b:8"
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
      "00b509ec",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b509fc",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b50a0c",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b509ec",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b509fc",
      "PARAM",
      [
        "storage",
        "002a7e06",
        null,
        "string"
      ]
    ],
    [
      "00b50a0c",
      "WRITE",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md#insn-00b4d0c8) · [`00b4d0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md#insn-00b4d0d0) · [`00b4d0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0a0.md#insn-00b4d0ac)
- 新版 [`00b50a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b509dc.md#insn-00b50a04) · [`00b50a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b509dc.md#insn-00b50a0c) · [`00b509e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b509dc.md#insn-00b509e8)

~~~diff
- 00b4d0c8 ["INT_ADD", "register:40f0:8", ["const:b4d0c8:8", "const:4:8"]]
- 00b4d0c8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50a04 ["INT_ADD", "register:40f0:8", ["const:b50a04:8", "const:4:8"]]
+ 00b50a04 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d0c8 bytes 5e3c0494
+ 00b50a04 bytes 573c0494
- 00b4d0d0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
- 00b4d0d0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50a0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00b50a0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d0d0 bytes 607e07f9
+ 00b50a0c bytes 60b606f9
- 00b4d0ac ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b509e8 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d0ac bytes d32e00b0
+ 00b509e8 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3d50a77c4ce0125020705cba0dca048"></a>

### [`00b4d0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md) → [`00b50a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a20.md) _ZN8firebase4util8iterator10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50a50",
      "incomplete_value": true,
      "site": "00b50a50",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d114",
      "incomplete_value": true,
      "site": "00b4d114",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50a34",
      "incomplete_value": true,
      "site": "00b50a34",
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
      "definition_site": "00b4d0f8",
      "incomplete_value": true,
      "site": "00b4d0f8",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50a3c",
      "incomplete_value": false,
      "site": "00b50a48",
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
            "const:e06:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d100",
      "incomplete_value": false,
      "site": "00b4d10c",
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
            "const:13b:8"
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
      "00b50a30",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50a3c",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b50a50",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50a30",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50a3c",
      "PARAM",
      [
        "storage",
        "002a7e06",
        null,
        "string"
      ]
    ],
    [
      "00b50a50",
      "WRITE",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md#insn-00b4d10c) · [`00b4d114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md#insn-00b4d114) · [`00b4d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d0e4.md#insn-00b4d0f0)
- 新版 [`00b50a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a20.md#insn-00b50a48) · [`00b50a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a20.md#insn-00b50a50) · [`00b50a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a20.md#insn-00b50a2c)

~~~diff
- 00b4d10c ["INT_ADD", "register:40f0:8", ["const:b4d10c:8", "const:4:8"]]
- 00b4d10c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50a48 ["INT_ADD", "register:40f0:8", ["const:b50a48:8", "const:4:8"]]
+ 00b50a48 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d10c bytes 4d3c0494
+ 00b50a48 bytes 463c0494
- 00b4d114 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:ef8:8"]]
- 00b4d114 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50a50 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d68:8"]]
+ 00b50a50 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d114 bytes 607e07f9
+ 00b50a50 bytes 60b606f9
- 00b4d0f0 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50a2c ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d0f0 bytes d32e00b0
+ 00b50a2c bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6364344a01390a413f16bba8cb4c87f0"></a>

### [`00b4d134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md) → [`00b50a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a70.md) _ZN8firebase4util8iterator15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50af8",
      "incomplete_value": true,
      "site": "00b50af8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d1bc",
      "incomplete_value": true,
      "site": "00b4d1bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:f00:8"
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
      "definition_site": "00b50aa4",
      "incomplete_value": true,
      "site": "00b50ab0",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:d68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d168",
      "incomplete_value": true,
      "site": "00b4d174",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:ef8:8"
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
      "00b50a84",
      "READ",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50aa4",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50af8",
      "WRITE",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b50a84",
      "READ",
      [
        "storage",
        "01155d70",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50aa4",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50af8",
      "WRITE",
      [
        "storage",
        "01155d70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md#insn-00b4d174) · [`00b4d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md#insn-00b4d1bc) · [`00b4d144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d134.md#insn-00b4d144)
- 新版 [`00b50ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a70.md#insn-00b50ab0) · [`00b50af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a70.md#insn-00b50af8) · [`00b50a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50a70.md#insn-00b50a80)

~~~diff
- 00b4d174 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d174 ["INT_ADD", "register:40f0:8", ["const:b4d174:8", "const:4:8"]]
- 00b4d174 ["CALLIND", null, ["register:0:8"]]
+ 00b50ab0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b50ab0 ["INT_ADD", "register:40f0:8", ["const:b50ab0:8", "const:4:8"]]
+ 00b50ab0 ["CALLIND", null, ["register:0:8"]]
- 00b4d174 bytes 00013fd6
+ 00b50ab0 bytes 00013fd6
- 00b4d1bc ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4d1bc ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f00:8"]]
- 00b4d1bc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b50af8 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b50af8 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:d70:8"]]
+ 00b50af8 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4d1bc bytes a0023c39
+ 00b50af8 bytes a0c23539
- 00b4d144 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b50a80 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4d144 bytes d52e00b0
+ 00b50a80 bytes 353000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21140304a9cf9c3231534208eda58bcb"></a>

### [`00b4d1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md) → [`00b50b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50b0c.md) _ZN8firebase4util8iterator12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50b48",
      "incomplete_value": true,
      "site": "00b50b48",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:d70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d20c",
      "incomplete_value": true,
      "site": "00b4d20c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:f00:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50b98",
      "incomplete_value": true,
      "site": "00b50b98",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d25c",
      "incomplete_value": true,
      "site": "00b4d25c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50b24",
      "incomplete_value": true,
      "site": "00b50b24",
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
      "definition_site": "00b4d1e8",
      "incomplete_value": true,
      "site": "00b4d1e8",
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
      "00b50b20",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50b2c",
      "READ",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50b48",
      "WRITE",
      [
        "storage",
        "01126f00",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b50b20",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50b2c",
      "READ",
      [
        "storage",
        "01155d70",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50b48",
      "WRITE",
      [
        "storage",
        "01155d70",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md#insn-00b4d20c) · [`00b4d258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md#insn-00b4d258) · [`00b4d25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d1d0.md#insn-00b4d25c)
- 新版 [`00b50b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50b0c.md#insn-00b50b48) · [`00b50b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50b0c.md#insn-00b50b94) · [`00b50b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50b0c.md#insn-00b50b98)

~~~diff
- 00b4d20c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4d20c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4d20c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f00:8"]]
- 00b4d20c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b50b48 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b50b48 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b50b48 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d70:8"]]
+ 00b50b48 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4d20c bytes bf023c39
+ 00b50b48 bytes bfc23539
- 00b4d258 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d258 ["INT_ADD", "register:40f0:8", ["const:b4d258:8", "const:4:8"]]
- 00b4d258 ["CALLIND", null, ["register:0:8"]]
+ 00b50b94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b50b94 ["INT_ADD", "register:40f0:8", ["const:b50b94:8", "const:4:8"]]
+ 00b50b94 ["CALLIND", null, ["register:0:8"]]
- 00b4d258 bytes 00013fd6
+ 00b50b94 bytes 00013fd6
- 00b4d25c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
- 00b4d25c ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4d25c ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b50b98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00b50b98 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b50b98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4d25c bytes 9f7e07f9
+ 00b50b98 bytes 9fb606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de702e15879f3816f2df29ab89db7e4c"></a>

### [`00b4d270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md) → [`00b50bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50bac.md) _ZN8firebase4util8iterator14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d2b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b50bec"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d28c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d284",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d28c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b50bf0"
      ]
    ],
    [
      "unmatched:00b4d294",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b50bc0",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50bc8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b50bf0"
      ]
    ],
    [
      "00b50bd0",
      "PARAM",
      [
        "storage",
        "002a7e06",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md#insn-00b4d28c) · [`00b4d2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md#insn-00b4d2a8) · [`00b4d2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d270.md#insn-00b4d2b0)
- 新版 [`00b50be4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50bac.md#insn-00b50be4)

~~~diff
- 00b4d28c ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4d28c ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4d28c bytes 410100b5
- 00b4d2a8 ["INT_ADD", "register:40f0:8", ["const:b4d2a8:8", "const:4:8"]]
- 00b4d2a8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50be4 ["INT_ADD", "register:40f0:8", ["const:b50be4:8", "const:4:8"]]
+ 00b50be4 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d2a8 bytes e63b0494
+ 00b50be4 bytes df3b0494
- 00b4d2b0 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
- 00b4d2b0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d2b0 bytes 807e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6b0fe78a490e076641b32302b73e421"></a>

### [`00b4d2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md) → [`00b50c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c1c.md) _ZN8firebase4util8iterator11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c890.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c601b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c601b0.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50c38",
      "incomplete_value": false,
      "site": "00b50c3c",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d2fc",
      "incomplete_value": false,
      "site": "00b4d300",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b50c48",
      "incomplete_value": true,
      "site": "00b50c54",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d30c",
      "incomplete_value": true,
      "site": "00b4d318",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b50c38",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b50c48",
      "DATA",
      [
        "storage",
        "01126f08",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50c38",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b50c48",
      "DATA",
      [
        "storage",
        "01155d78",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md#insn-00b4d300) · [`00b4d2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md#insn-00b4d2f8) · [`00b4d2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d2e0.md#insn-00b4d2fc)
- 新版 [`00b50c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c1c.md#insn-00b50c3c) · [`00b50c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c1c.md#insn-00b50c34) · [`00b50c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c1c.md#insn-00b50c38)

~~~diff
- 00b4d300 ["INT_ADD", "register:40f0:8", ["const:b4d300:8", "const:4:8"]]
- 00b4d300 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b50c3c ["INT_ADD", "register:40f0:8", ["const:b50c3c:8", "const:4:8"]]
+ 00b50c3c ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4d300 bytes 0c3c0494
+ 00b50c3c bytes 053c0494
- 00b4d2f8 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b50c34 ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4d2f8 bytes c0bafff0
+ 00b50c34 bytes c0baffb0
- 00b4d2fc ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4d2fc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d2fc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d2fc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b50c38 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b50c38 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50c38 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50c38 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d2fc bytes 00600f91
+ 00b50c38 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6de3d1c2e320323d3190fff7b1b7d58f"></a>

### [`00b4d31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md) → [`00b50c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c58.md) _ZN8firebase4util8iterator13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50c98",
      "incomplete_value": true,
      "site": "00b50c98",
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
            "const:d68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d35c",
      "incomplete_value": true,
      "site": "00b4d35c",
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
            "const:ef8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50c74",
      "incomplete_value": true,
      "site": "00b50c74",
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
      "definition_site": "00b4d338",
      "incomplete_value": true,
      "site": "00b4d338",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50c7c",
      "incomplete_value": false,
      "site": "00b50c90",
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
            "const:e06:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d340",
      "incomplete_value": false,
      "site": "00b4d354",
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
            "const:13b:8"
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
      "00b50c6c",
      "READ",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50c7c",
      "PARAM",
      [
        "storage",
        "002a713b",
        null,
        "string"
      ]
    ],
    [
      "00b50c98",
      "WRITE",
      [
        "storage",
        "01126ef8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50c6c",
      "READ",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50c7c",
      "PARAM",
      [
        "storage",
        "002a7e06",
        null,
        "string"
      ]
    ],
    [
      "00b50c98",
      "WRITE",
      [
        "storage",
        "01155d68",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md#insn-00b4d354) · [`00b4d35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md#insn-00b4d35c) · [`00b4d328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d31c.md#insn-00b4d328)
- 新版 [`00b50c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c58.md#insn-00b50c90) · [`00b50c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c58.md#insn-00b50c98) · [`00b50c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50c58.md#insn-00b50c64)

~~~diff
- 00b4d354 ["INT_ADD", "register:40f0:8", ["const:b4d354:8", "const:4:8"]]
- 00b4d354 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50c90 ["INT_ADD", "register:40f0:8", ["const:b50c90:8", "const:4:8"]]
+ 00b50c90 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d354 bytes bb3b0494
+ 00b50c90 bytes b43b0494
- 00b4d35c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:ef8:8"]]
- 00b4d35c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50c98 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d68:8"]]
+ 00b50c98 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d35c bytes 807e07f9
+ 00b50c98 bytes 80b606f9
- 00b4d328 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b50c64 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4d328 bytes d42e00b0
+ 00b50c64 bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c87dd42fdea3f4257e66986e278956f"></a>

### [`00b4d38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md) → [`00b50cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50cc8.md) _ZN8firebase4util8iterator10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50ce4",
      "incomplete_value": false,
      "site": "00b50ce8",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d3a8",
      "incomplete_value": false,
      "site": "00b4d3ac",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b50cf4",
      "incomplete_value": true,
      "site": "00b50d00",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d3b8",
      "incomplete_value": true,
      "site": "00b4d3c4",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b50ce4",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b50cf4",
      "DATA",
      [
        "storage",
        "01126f18",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b50ce4",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b50cf4",
      "DATA",
      [
        "storage",
        "01155d88",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md#insn-00b4d3ac) · [`00b4d3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md#insn-00b4d3a4) · [`00b4d3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d38c.md#insn-00b4d3a8)
- 新版 [`00b50ce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50cc8.md#insn-00b50ce8) · [`00b50ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50cc8.md#insn-00b50ce0) · [`00b50ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50cc8.md#insn-00b50ce4)

~~~diff
- 00b4d3ac ["INT_ADD", "register:40f0:8", ["const:b4d3ac:8", "const:4:8"]]
- 00b4d3ac ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b50ce8 ["INT_ADD", "register:40f0:8", ["const:b50ce8:8", "const:4:8"]]
+ 00b50ce8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4d3ac bytes e13b0494
+ 00b50ce8 bytes da3b0494
- 00b4d3a4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b50ce0 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4d3a4 bytes e0baff90
+ 00b50ce0 bytes c0baffd0
- 00b4d3a8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4d3a8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d3a8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d3a8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b50ce4 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b50ce4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50ce4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b50ce4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d3a8 bytes 003c1691
+ 00b50ce4 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91c9dc981bed68124e7fff7272cc670c"></a>

### [`00b4d3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md) → [`00b50d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d04.md) _ZN8firebase4util4list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d3f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b50d30"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50d18",
      "incomplete_value": true,
      "site": "00b50d18",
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
      "definition_site": "00b4d3dc",
      "incomplete_value": true,
      "site": "00b4d3dc",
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
      "00b50d14",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d3e8",
      "PARAM",
      [
        "storage",
        "0029f97c",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4d3ec",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b50d14",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50d24",
      "PARAM",
      [
        "storage",
        "002a05fc",
        null,
        "string"
      ]
    ],
    [
      "00b50d28",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md#insn-00b4d3dc) · [`00b4d3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md#insn-00b4d3ec) · [`00b4d3f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d3c8.md#insn-00b4d3f4)
- 新版 [`00b50d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d04.md#insn-00b50d18)

~~~diff
- 00b4d3dc ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4d3dc ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
+ 00b50d18 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b50d18 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4d3dc bytes e80000b5
+ 00b50d18 bytes e80000b5
- 00b4d3ec ["INT_ADD", "register:40f0:8", ["const:b4d3ec:8", "const:4:8"]]
- 00b4d3ec ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d3ec bytes 953b0494
- 00b4d3f4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
- 00b4d3f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d3f4 bytes 609207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e35126a3faed2ba136677bdb3d36e3b1"></a>

### [`00b4d408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md) → [`00b50d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d44.md) _ZN8firebase4util4list19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50d70",
      "incomplete_value": true,
      "site": "00b50d70",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d434",
      "incomplete_value": true,
      "site": "00b4d434",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50d58",
      "incomplete_value": true,
      "site": "00b50d58",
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
      "definition_site": "00b4d41c",
      "incomplete_value": true,
      "site": "00b4d41c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50d60",
      "incomplete_value": false,
      "site": "00b50d68",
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
            "const:5fc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d424",
      "incomplete_value": false,
      "site": "00b4d42c",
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
            "const:97c:8"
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
      "00b50d54",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50d60",
      "PARAM",
      [
        "storage",
        "0029f97c",
        null,
        "string"
      ]
    ],
    [
      "00b50d70",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50d54",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50d60",
      "PARAM",
      [
        "storage",
        "002a05fc",
        null,
        "string"
      ]
    ],
    [
      "00b50d70",
      "WRITE",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md#insn-00b4d42c) · [`00b4d434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md#insn-00b4d434) · [`00b4d414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d408.md#insn-00b4d414)
- 新版 [`00b50d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d44.md#insn-00b50d68) · [`00b50d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d44.md#insn-00b50d70) · [`00b50d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d44.md#insn-00b50d50)

~~~diff
- 00b4d42c ["INT_ADD", "register:40f0:8", ["const:b4d42c:8", "const:4:8"]]
- 00b4d42c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50d68 ["INT_ADD", "register:40f0:8", ["const:b50d68:8", "const:4:8"]]
+ 00b50d68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d42c bytes 853b0494
+ 00b50d68 bytes 7e3b0494
- 00b4d434 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
- 00b4d434 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50d70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d90:8"]]
+ 00b50d70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d434 bytes 609207f9
+ 00b50d70 bytes 60ca06f9
- 00b4d414 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50d50 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d414 bytes d32e00b0
+ 00b50d50 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-342ef1894352ea28a1e3f48c475c41f9"></a>

### [`00b4d448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md) → [`00b50d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d84.md) _ZN8firebase4util4list10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50db4",
      "incomplete_value": true,
      "site": "00b50db4",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d478",
      "incomplete_value": true,
      "site": "00b4d478",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50d98",
      "incomplete_value": true,
      "site": "00b50d98",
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
      "definition_site": "00b4d45c",
      "incomplete_value": true,
      "site": "00b4d45c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50da4",
      "incomplete_value": false,
      "site": "00b50dac",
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
            "const:5fc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d468",
      "incomplete_value": false,
      "site": "00b4d470",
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
            "const:97c:8"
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
      "00b50d94",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50da4",
      "PARAM",
      [
        "storage",
        "0029f97c",
        null,
        "string"
      ]
    ],
    [
      "00b50db4",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50d94",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50da4",
      "PARAM",
      [
        "storage",
        "002a05fc",
        null,
        "string"
      ]
    ],
    [
      "00b50db4",
      "WRITE",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md#insn-00b4d470) · [`00b4d478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md#insn-00b4d478) · [`00b4d454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d448.md#insn-00b4d454)
- 新版 [`00b50dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d84.md#insn-00b50dac) · [`00b50db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d84.md#insn-00b50db4) · [`00b50d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50d84.md#insn-00b50d90)

~~~diff
- 00b4d470 ["INT_ADD", "register:40f0:8", ["const:b4d470:8", "const:4:8"]]
- 00b4d470 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50dac ["INT_ADD", "register:40f0:8", ["const:b50dac:8", "const:4:8"]]
+ 00b50dac ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d470 bytes 743b0494
+ 00b50dac bytes 6d3b0494
- 00b4d478 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
- 00b4d478 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50db4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d90:8"]]
+ 00b50db4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d478 bytes 609207f9
+ 00b50db4 bytes 60ca06f9
- 00b4d454 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50d90 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d454 bytes d32e00b0
+ 00b50d90 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e7697adf69ee9a8511dfa0e77789cbb"></a>

### [`00b4d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md) → [`00b50dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50dc8.md) _ZN8firebase4util4list10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50df8",
      "incomplete_value": true,
      "site": "00b50df8",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d4bc",
      "incomplete_value": true,
      "site": "00b4d4bc",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50ddc",
      "incomplete_value": true,
      "site": "00b50ddc",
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
      "definition_site": "00b4d4a0",
      "incomplete_value": true,
      "site": "00b4d4a0",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50de4",
      "incomplete_value": false,
      "site": "00b50df0",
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
            "const:5fc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d4a8",
      "incomplete_value": false,
      "site": "00b4d4b4",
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
            "const:97c:8"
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
      "00b50dd8",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50de4",
      "PARAM",
      [
        "storage",
        "0029f97c",
        null,
        "string"
      ]
    ],
    [
      "00b50df8",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50dd8",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50de4",
      "PARAM",
      [
        "storage",
        "002a05fc",
        null,
        "string"
      ]
    ],
    [
      "00b50df8",
      "WRITE",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md#insn-00b4d4b4) · [`00b4d4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md#insn-00b4d4bc) · [`00b4d498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d48c.md#insn-00b4d498)
- 新版 [`00b50df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50dc8.md#insn-00b50df0) · [`00b50df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50dc8.md#insn-00b50df8) · [`00b50dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50dc8.md#insn-00b50dd4)

~~~diff
- 00b4d4b4 ["INT_ADD", "register:40f0:8", ["const:b4d4b4:8", "const:4:8"]]
- 00b4d4b4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50df0 ["INT_ADD", "register:40f0:8", ["const:b50df0:8", "const:4:8"]]
+ 00b50df0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d4b4 bytes 633b0494
+ 00b50df0 bytes 5c3b0494
- 00b4d4bc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f20:8"]]
- 00b4d4bc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50df8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:d90:8"]]
+ 00b50df8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d4bc bytes 609207f9
+ 00b50df8 bytes 60ca06f9
- 00b4d498 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b50dd4 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d498 bytes d32e00b0
+ 00b50dd4 bytes 333000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6922036ea63f7a198bd93420838c2849"></a>

### [`00b4d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4dc.md) → [`00b50e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50e18.md) _ZN8firebase4util4list15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_store_alignment

命令の説明率　旧版 84.62% / 新版 84.62%

CFGの説明率　旧版 62.50% / 新版 71.43%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件, `unresolved_store_alignment` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d4dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d4e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d4e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d4dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4d4e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00b4d4e4",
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
      "00b50e18",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00b50e1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00b50e20",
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

- 旧版 [`00b4d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4dc.md#insn-00b4d4dc) · [`00b4d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4dc.md#insn-00b4d4e0) · [`00b4d4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d4dc.md#insn-00b4d4e4)

~~~diff
- 00b4d4dc ["COPY", "tmp:0:8", ["register:40a8:8"]]
- 00b4d4dc ["INT_ADD", "register:8:8", ["register:8:8", "const:ffffffffffffffd0:8"]]
- 00b4d4dc ["STORE", null, ["const:1b1:8", "register:8:8", "tmp:0:8"]]
- 00b4d4dc bytes f50f1df8
- 00b4d4e0 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00b4d4e0 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00b4d4e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:10:8"]]
- 00b4d4e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4d4e0 bytes f44f01a9
- 00b4d4e4 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00b4d4e4 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00b4d4e4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00b4d4e4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00b4d4e4 bytes fd7b02a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c10f28160f7613117f497c9619e0f7fb"></a>

### [`00b4d578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md) → [`00b50eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50eb4.md) _ZN8firebase4util4list12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50ef0",
      "incomplete_value": true,
      "site": "00b50ef0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:d98:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d5b4",
      "incomplete_value": true,
      "site": "00b4d5b4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:f28:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50f40",
      "incomplete_value": true,
      "site": "00b50f40",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d604",
      "incomplete_value": true,
      "site": "00b4d604",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50ecc",
      "incomplete_value": true,
      "site": "00b50ecc",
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
      "definition_site": "00b4d590",
      "incomplete_value": true,
      "site": "00b4d590",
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
      "00b50ec8",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50ed4",
      "READ",
      [
        "storage",
        "01126f28",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50ef0",
      "WRITE",
      [
        "storage",
        "01126f28",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b50ec8",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50ed4",
      "READ",
      [
        "storage",
        "01155d98",
        null,
        "undefined1"
      ]
    ],
    [
      "00b50ef0",
      "WRITE",
      [
        "storage",
        "01155d98",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md#insn-00b4d5b4) · [`00b4d600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md#insn-00b4d600) · [`00b4d604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d578.md#insn-00b4d604)
- 新版 [`00b50ef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50eb4.md#insn-00b50ef0) · [`00b50f3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50eb4.md#insn-00b50f3c) · [`00b50f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50eb4.md#insn-00b50f40)

~~~diff
- 00b4d5b4 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4d5b4 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4d5b4 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f28:8"]]
- 00b4d5b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b50ef0 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b50ef0 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b50ef0 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:d98:8"]]
+ 00b50ef0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4d5b4 bytes bfa23c39
+ 00b50ef0 bytes bf623639
- 00b4d600 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d600 ["INT_ADD", "register:40f0:8", ["const:b4d600:8", "const:4:8"]]
- 00b4d600 ["CALLIND", null, ["register:0:8"]]
+ 00b50f3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b50f3c ["INT_ADD", "register:40f0:8", ["const:b50f3c:8", "const:4:8"]]
+ 00b50f3c ["CALLIND", null, ["register:0:8"]]
- 00b4d600 bytes 00013fd6
+ 00b50f3c bytes 00013fd6
- 00b4d604 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
- 00b4d604 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4d604 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b50f40 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d90:8"]]
+ 00b50f40 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b50f40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4d604 bytes 9f9207f9
+ 00b50f40 bytes 9fca06f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-628e2c8c6a1814b2953e7ed7d48e4224"></a>

### [`00b4d618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md) → [`00b50f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50f54.md) _ZN8firebase4util4list14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b50f94",
      "incomplete_value": true,
      "site": "00b50f94",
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
            "const:d90:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d658",
      "incomplete_value": true,
      "site": "00b4d658",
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
            "const:f20:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b50f70",
      "incomplete_value": true,
      "site": "00b50f70",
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
      "definition_site": "00b4d634",
      "incomplete_value": true,
      "site": "00b4d634",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b50f78",
      "incomplete_value": false,
      "site": "00b50f8c",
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
            "const:5fc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d63c",
      "incomplete_value": false,
      "site": "00b4d650",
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
            "const:97c:8"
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
      "00b50f68",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50f78",
      "PARAM",
      [
        "storage",
        "0029f97c",
        null,
        "string"
      ]
    ],
    [
      "00b50f94",
      "WRITE",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b50f68",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b50f78",
      "PARAM",
      [
        "storage",
        "002a05fc",
        null,
        "string"
      ]
    ],
    [
      "00b50f94",
      "WRITE",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md#insn-00b4d650) · [`00b4d658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md#insn-00b4d658) · [`00b4d624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d618.md#insn-00b4d624)
- 新版 [`00b50f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50f54.md#insn-00b50f8c) · [`00b50f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50f54.md#insn-00b50f94) · [`00b50f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b50/00b50f54.md#insn-00b50f60)

~~~diff
- 00b4d650 ["INT_ADD", "register:40f0:8", ["const:b4d650:8", "const:4:8"]]
- 00b4d650 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b50f8c ["INT_ADD", "register:40f0:8", ["const:b50f8c:8", "const:4:8"]]
+ 00b50f8c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d650 bytes fc3a0494
+ 00b50f8c bytes f53a0494
- 00b4d658 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
- 00b4d658 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b50f94 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:d90:8"]]
+ 00b50f94 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d658 bytes 809207f9
+ 00b50f94 bytes 80ca06f9
- 00b4d624 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b50f60 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4d624 bytes d42e00b0
+ 00b50f60 bytes 343000b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad71406b6da66221beedc7b91af52b66"></a>

### [`00b4d6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md) → [`00b51000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51000.md) _ZN8firebase4util4list13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d704"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b51040"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d6e0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d6d8",
      "READ",
      [
        "storage",
        "01126f20",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d6e0",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b51044"
      ]
    ],
    [
      "unmatched:00b4d6e8",
      "PARAM",
      [
        "storage",
        "0029f97c",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b51014",
      "READ",
      [
        "storage",
        "01155d90",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5101c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b51044"
      ]
    ],
    [
      "00b51024",
      "PARAM",
      [
        "storage",
        "002a05fc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md#insn-00b4d6e0) · [`00b4d6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md#insn-00b4d6fc) · [`00b4d704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d6c4.md#insn-00b4d704)
- 新版 [`00b51038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51000.md#insn-00b51038)

~~~diff
- 00b4d6e0 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4d6e0 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4d6e0 bytes 410100b5
- 00b4d6fc ["INT_ADD", "register:40f0:8", ["const:b4d6fc:8", "const:4:8"]]
- 00b4d6fc ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51038 ["INT_ADD", "register:40f0:8", ["const:b51038:8", "const:4:8"]]
+ 00b51038 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d6fc bytes d13a0494
+ 00b51038 bytes ca3a0494
- 00b4d704 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f20:8"]]
- 00b4d704 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d704 bytes 809207f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3eaea4f9a2cc945c3e996fb6f2073bde"></a>

### [`00b4d734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md) → [`00b51070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51070.md) _ZN8firebase4util4list10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5108c",
      "incomplete_value": false,
      "site": "00b51090",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d750",
      "incomplete_value": false,
      "site": "00b4d754",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b5109c",
      "incomplete_value": true,
      "site": "00b510a8",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d760",
      "incomplete_value": true,
      "site": "00b4d76c",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b5108c",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b5109c",
      "DATA",
      [
        "storage",
        "01126f48",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b5108c",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b5109c",
      "DATA",
      [
        "storage",
        "01155db8",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md#insn-00b4d754) · [`00b4d74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md#insn-00b4d74c) · [`00b4d750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d734.md#insn-00b4d750)
- 新版 [`00b51090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51070.md#insn-00b51090) · [`00b51088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51070.md#insn-00b51088) · [`00b5108c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51070.md#insn-00b5108c)

~~~diff
- 00b4d754 ["INT_ADD", "register:40f0:8", ["const:b4d754:8", "const:4:8"]]
- 00b4d754 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b51090 ["INT_ADD", "register:40f0:8", ["const:b51090:8", "const:4:8"]]
+ 00b51090 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4d754 bytes f73a0494
+ 00b51090 bytes f03a0494
- 00b4d74c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b51088 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4d74c bytes e0baff90
+ 00b51088 bytes c0baffb0
- 00b4d750 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4d750 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d750 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4d750 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b5108c ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b5108c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5108c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b5108c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4d750 bytes 003c1691
+ 00b5108c bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd4cbe765453347208cbd69bddfced6e"></a>

### [`00b4d7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7b0.md) → [`00b510ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b510ec.md) _ZN8firebase4util10long_class19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, store_destination, unresolved_branch_alignment

命令の説明率　旧版 62.50% / 新版 62.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51118",
      "incomplete_value": true,
      "site": "00b51118",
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
            "const:dc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d7dc",
      "incomplete_value": true,
      "site": "00b4d7dc",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d7c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00b51100"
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
      "unmatched:00b4d7c0",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d7c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5111c"
      ]
    ],
    [
      "00b51108",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b510fc",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51100",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b5111c"
      ]
    ],
    [
      "00b51108",
      "PARAM",
      [
        "storage",
        "002b97a6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7b0.md#insn-00b4d7c4) · [`00b4d7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7b0.md#insn-00b4d7d4) · [`00b4d7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7b0.md#insn-00b4d7dc)
- 新版 [`00b51110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b510ec.md#insn-00b51110) · [`00b51118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b510ec.md#insn-00b51118)

~~~diff
- 00b4d7c4 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4d7c4 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4d7c4 bytes e80000b5
- 00b4d7d4 ["INT_ADD", "register:40f0:8", ["const:b4d7d4:8", "const:4:8"]]
- 00b4d7d4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51110 ["INT_ADD", "register:40f0:8", ["const:b51110:8", "const:4:8"]]
+ 00b51110 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d7d4 bytes 9b3a0494
+ 00b51110 bytes 943a0494
- 00b4d7dc ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
- 00b4d7dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51118 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc0:8"]]
+ 00b51118 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d7dc bytes 60aa07f9
+ 00b51118 bytes 60e206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-81c8b93a7630a61bb6011b1ec16a9303"></a>

### [`00b4d7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md) → [`00b5112c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5112c.md) _ZN8firebase4util10long_class10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b5115c",
      "incomplete_value": true,
      "site": "00b5115c",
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
            "const:dc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d820",
      "incomplete_value": true,
      "site": "00b4d820",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51140",
      "incomplete_value": true,
      "site": "00b51140",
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
      "definition_site": "00b4d804",
      "incomplete_value": true,
      "site": "00b4d804",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5114c",
      "incomplete_value": false,
      "site": "00b51154",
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
            "const:7a6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d810",
      "incomplete_value": false,
      "site": "00b4d818",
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
            "const:a93:8"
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
      "00b5113c",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5114c",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "00b5115c",
      "WRITE",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5113c",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5114c",
      "PARAM",
      [
        "storage",
        "002b97a6",
        null,
        "string"
      ]
    ],
    [
      "00b5115c",
      "WRITE",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md#insn-00b4d818) · [`00b4d820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md#insn-00b4d820) · [`00b4d7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d7f0.md#insn-00b4d7fc)
- 新版 [`00b51154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5112c.md#insn-00b51154) · [`00b5115c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5112c.md#insn-00b5115c) · [`00b51138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5112c.md#insn-00b51138)

~~~diff
- 00b4d818 ["INT_ADD", "register:40f0:8", ["const:b4d818:8", "const:4:8"]]
- 00b4d818 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51154 ["INT_ADD", "register:40f0:8", ["const:b51154:8", "const:4:8"]]
+ 00b51154 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d818 bytes 8a3a0494
+ 00b51154 bytes 833a0494
- 00b4d820 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
- 00b4d820 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b5115c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc0:8"]]
+ 00b5115c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d820 bytes 60aa07f9
+ 00b5115c bytes 60e206f9
- 00b4d7fc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51138 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d7fc bytes d32e00b0
+ 00b51138 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d84b6a2ad9b0ebece13fa97b3858092"></a>

### [`00b4d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md) → [`00b51170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51170.md) _ZN8firebase4util10long_class10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b511a0",
      "incomplete_value": true,
      "site": "00b511a0",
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
            "const:dc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d864",
      "incomplete_value": true,
      "site": "00b4d864",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51184",
      "incomplete_value": true,
      "site": "00b51184",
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
      "definition_site": "00b4d848",
      "incomplete_value": true,
      "site": "00b4d848",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5118c",
      "incomplete_value": false,
      "site": "00b51198",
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
            "const:7a6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d850",
      "incomplete_value": false,
      "site": "00b4d85c",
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
            "const:a93:8"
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
      "00b51180",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5118c",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "00b511a0",
      "WRITE",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51180",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5118c",
      "PARAM",
      [
        "storage",
        "002b97a6",
        null,
        "string"
      ]
    ],
    [
      "00b511a0",
      "WRITE",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md#insn-00b4d85c) · [`00b4d864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md#insn-00b4d864) · [`00b4d840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d834.md#insn-00b4d840)
- 新版 [`00b51198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51170.md#insn-00b51198) · [`00b511a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51170.md#insn-00b511a0) · [`00b5117c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51170.md#insn-00b5117c)

~~~diff
- 00b4d85c ["INT_ADD", "register:40f0:8", ["const:b4d85c:8", "const:4:8"]]
- 00b4d85c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51198 ["INT_ADD", "register:40f0:8", ["const:b51198:8", "const:4:8"]]
+ 00b51198 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d85c bytes 793a0494
+ 00b51198 bytes 723a0494
- 00b4d864 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f50:8"]]
- 00b4d864 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b511a0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:dc0:8"]]
+ 00b511a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4d864 bytes 60aa07f9
+ 00b511a0 bytes 60e206f9
- 00b4d840 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b5117c ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4d840 bytes d32e00b0
+ 00b5117c bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ef35d1ceefa91917667fb1b5a541745"></a>

### [`00b4d884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md) → [`00b511c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b511c0.md) _ZN8firebase4util10long_class15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51248",
      "incomplete_value": true,
      "site": "00b51248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d90c",
      "incomplete_value": true,
      "site": "00b4d90c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:f58:8"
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
      "definition_site": "00b511f4",
      "incomplete_value": true,
      "site": "00b51200",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:dc0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d8b8",
      "incomplete_value": true,
      "site": "00b4d8c4",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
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
      "00b511d4",
      "READ",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b511f4",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51248",
      "WRITE",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b511d4",
      "READ",
      [
        "storage",
        "01155dc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b511f4",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51248",
      "WRITE",
      [
        "storage",
        "01155dc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md#insn-00b4d8c4) · [`00b4d90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md#insn-00b4d90c) · [`00b4d894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d884.md#insn-00b4d894)
- 新版 [`00b51200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b511c0.md#insn-00b51200) · [`00b51248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b511c0.md#insn-00b51248) · [`00b511d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b511c0.md#insn-00b511d0)

~~~diff
- 00b4d8c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d8c4 ["INT_ADD", "register:40f0:8", ["const:b4d8c4:8", "const:4:8"]]
- 00b4d8c4 ["CALLIND", null, ["register:0:8"]]
+ 00b51200 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b51200 ["INT_ADD", "register:40f0:8", ["const:b51200:8", "const:4:8"]]
+ 00b51200 ["CALLIND", null, ["register:0:8"]]
- 00b4d8c4 bytes 00013fd6
+ 00b51200 bytes 00013fd6
- 00b4d90c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4d90c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f58:8"]]
- 00b4d90c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b51248 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b51248 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:dc8:8"]]
+ 00b51248 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4d90c bytes a0623d39
+ 00b51248 bytes a0223739
- 00b4d894 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b511d0 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4d894 bytes d52e00b0
+ 00b511d0 bytes 35300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fede5b8fc650ea800173aad092a77cc6"></a>

### [`00b4d920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md) → [`00b5125c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5125c.md) _ZN8firebase4util10long_class12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51298",
      "incomplete_value": true,
      "site": "00b51298",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:dc8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d95c",
      "incomplete_value": true,
      "site": "00b4d95c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:f58:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b512e8",
      "incomplete_value": true,
      "site": "00b512e8",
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
            "const:dc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4d9ac",
      "incomplete_value": true,
      "site": "00b4d9ac",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51274",
      "incomplete_value": true,
      "site": "00b51274",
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
      "definition_site": "00b4d938",
      "incomplete_value": true,
      "site": "00b4d938",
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
      "00b51270",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5127c",
      "READ",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51298",
      "WRITE",
      [
        "storage",
        "01126f58",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b51270",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5127c",
      "READ",
      [
        "storage",
        "01155dc8",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51298",
      "WRITE",
      [
        "storage",
        "01155dc8",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md#insn-00b4d95c) · [`00b4d9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md#insn-00b4d9a8) · [`00b4d9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d920.md#insn-00b4d9ac)
- 新版 [`00b51298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5125c.md#insn-00b51298) · [`00b512e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5125c.md#insn-00b512e4) · [`00b512e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5125c.md#insn-00b512e8)

~~~diff
- 00b4d95c ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4d95c ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4d95c ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f58:8"]]
- 00b4d95c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b51298 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b51298 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b51298 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:dc8:8"]]
+ 00b51298 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4d95c bytes bf623d39
+ 00b51298 bytes bf223739
- 00b4d9a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4d9a8 ["INT_ADD", "register:40f0:8", ["const:b4d9a8:8", "const:4:8"]]
- 00b4d9a8 ["CALLIND", null, ["register:0:8"]]
+ 00b512e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b512e4 ["INT_ADD", "register:40f0:8", ["const:b512e4:8", "const:4:8"]]
+ 00b512e4 ["CALLIND", null, ["register:0:8"]]
- 00b4d9a8 bytes 00013fd6
+ 00b512e4 bytes 00013fd6
- 00b4d9ac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f50:8"]]
- 00b4d9ac ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4d9ac ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b512e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc0:8"]]
+ 00b512e8 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b512e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4d9ac bytes 9faa07f9
+ 00b512e8 bytes 9fe206f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d15b98b02296a2869b75e79823512e6b"></a>

### [`00b4d9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d9c0.md) → [`00b512fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b512fc.md) _ZN8firebase4util10long_class14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4da00"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b5133c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4d9dc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4d9d4",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4d9dc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b51340"
      ]
    ],
    [
      "unmatched:00b4d9e4",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b51310",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51318",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b51340"
      ]
    ],
    [
      "00b51320",
      "PARAM",
      [
        "storage",
        "002b97a6",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4d9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d9c0.md#insn-00b4d9dc) · [`00b4d9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d9c0.md#insn-00b4d9f8) · [`00b4da00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4d9c0.md#insn-00b4da00)
- 新版 [`00b51334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b512fc.md#insn-00b51334)

~~~diff
- 00b4d9dc ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4d9dc ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00b4d9dc bytes 410100b5
- 00b4d9f8 ["INT_ADD", "register:40f0:8", ["const:b4d9f8:8", "const:4:8"]]
- 00b4d9f8 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51334 ["INT_ADD", "register:40f0:8", ["const:b51334:8", "const:4:8"]]
+ 00b51334 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4d9f8 bytes 123a0494
+ 00b51334 bytes 0b3a0494
- 00b4da00 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f50:8"]]
- 00b4da00 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4da00 bytes 80aa07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d0aceabd805ec16c3d719364bda441c"></a>

### [`00b4da6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md) → [`00b513a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b513a8.md) _ZN8firebase4util10long_class13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b513e8",
      "incomplete_value": true,
      "site": "00b513e8",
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
            "const:dc0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4daac",
      "incomplete_value": true,
      "site": "00b4daac",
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
            "const:f50:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b513c4",
      "incomplete_value": true,
      "site": "00b513c4",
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
      "definition_site": "00b4da88",
      "incomplete_value": true,
      "site": "00b4da88",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b513cc",
      "incomplete_value": false,
      "site": "00b513e0",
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
            "const:7a6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4da90",
      "incomplete_value": false,
      "site": "00b4daa4",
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
            "const:a93:8"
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
      "00b513bc",
      "READ",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ],
    [
      "00b513cc",
      "PARAM",
      [
        "storage",
        "002b8a93",
        null,
        "string"
      ]
    ],
    [
      "00b513e8",
      "WRITE",
      [
        "storage",
        "01126f50",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b513bc",
      "READ",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ],
    [
      "00b513cc",
      "PARAM",
      [
        "storage",
        "002b97a6",
        null,
        "string"
      ]
    ],
    [
      "00b513e8",
      "WRITE",
      [
        "storage",
        "01155dc0",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4daa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md#insn-00b4daa4) · [`00b4daac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md#insn-00b4daac) · [`00b4da78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4da6c.md#insn-00b4da78)
- 新版 [`00b513e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b513a8.md#insn-00b513e0) · [`00b513e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b513a8.md#insn-00b513e8) · [`00b513b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b513a8.md#insn-00b513b4)

~~~diff
- 00b4daa4 ["INT_ADD", "register:40f0:8", ["const:b4daa4:8", "const:4:8"]]
- 00b4daa4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b513e0 ["INT_ADD", "register:40f0:8", ["const:b513e0:8", "const:4:8"]]
+ 00b513e0 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4daa4 bytes e7390494
+ 00b513e0 bytes e0390494
- 00b4daac ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f50:8"]]
- 00b4daac ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b513e8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:dc0:8"]]
+ 00b513e8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4daac bytes 80aa07f9
+ 00b513e8 bytes 80e206f9
- 00b4da78 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b513b4 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4da78 bytes d42e00b0
+ 00b513b4 bytes 34300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-44fa5e7ae59fba1e487fe980f82d2a45"></a>

### [`00b4dadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md) → [`00b51418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51418.md) _ZN8firebase4util10long_class10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b51434",
      "incomplete_value": false,
      "site": "00b51438",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4daf8",
      "incomplete_value": false,
      "site": "00b4dafc",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b51444",
      "incomplete_value": true,
      "site": "00b51450",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4db08",
      "incomplete_value": true,
      "site": "00b4db14",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b51434",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b51444",
      "DATA",
      [
        "storage",
        "01126f70",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b51434",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b51444",
      "DATA",
      [
        "storage",
        "01155de0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md#insn-00b4dafc) · [`00b4daf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md#insn-00b4daf4) · [`00b4daf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dadc.md#insn-00b4daf8)
- 新版 [`00b51438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51418.md#insn-00b51438) · [`00b51430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51418.md#insn-00b51430) · [`00b51434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51418.md#insn-00b51434)

~~~diff
- 00b4dafc ["INT_ADD", "register:40f0:8", ["const:b4dafc:8", "const:4:8"]]
- 00b4dafc ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b51438 ["INT_ADD", "register:40f0:8", ["const:b51438:8", "const:4:8"]]
+ 00b51438 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4dafc bytes 0d3a0494
+ 00b51438 bytes 063a0494
- 00b4daf4 ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b51430 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4daf4 bytes e0baff90
+ 00b51430 bytes c0baffb0
- 00b4daf8 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4daf8 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4daf8 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4daf8 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b51434 ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b51434 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51434 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51434 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4daf8 bytes 003c1691
+ 00b51434 bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5ea4bfe5010d968cc7df56e8ec3352b"></a>

### [`00b4db18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md) → [`00b51454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51454.md) _ZN8firebase4util3map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEENS0_16Cla

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51480",
      "incomplete_value": true,
      "site": "00b51480",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4db44",
      "incomplete_value": true,
      "site": "00b4db44",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51468",
      "incomplete_value": true,
      "site": "00b51468",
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
      "definition_site": "00b4db2c",
      "incomplete_value": true,
      "site": "00b4db2c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b51474",
      "incomplete_value": false,
      "site": "00b51478",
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
            "const:28c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4db38",
      "incomplete_value": false,
      "site": "00b4db3c",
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
            "const:5ca:8"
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
      "00b51464",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51474",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b51480",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51464",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51474",
      "PARAM",
      [
        "storage",
        "002b228c",
        null,
        "string"
      ]
    ],
    [
      "00b51480",
      "WRITE",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4db3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md#insn-00b4db3c) · [`00b4db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md#insn-00b4db44) · [`00b4db24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db18.md#insn-00b4db24)
- 新版 [`00b51478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51454.md#insn-00b51478) · [`00b51480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51454.md#insn-00b51480) · [`00b51460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51454.md#insn-00b51460)

~~~diff
- 00b4db3c ["INT_ADD", "register:40f0:8", ["const:b4db3c:8", "const:4:8"]]
- 00b4db3c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51478 ["INT_ADD", "register:40f0:8", ["const:b51478:8", "const:4:8"]]
+ 00b51478 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4db3c bytes c1390494
+ 00b51478 bytes ba390494
- 00b4db44 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
- 00b4db44 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51480 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00b51480 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4db44 bytes 60be07f9
+ 00b51480 bytes 60f606f9
- 00b4db24 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51460 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4db24 bytes d32e00b0
+ 00b51460 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1053830f8370557e0c7b54d10b35f523"></a>

### [`00b4db58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db58.md) → [`00b51494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51494.md) _ZN8firebase4util3map19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9allocatorIS9_EEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4db84"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b514c0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b514a8",
      "incomplete_value": true,
      "site": "00b514a8",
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
      "definition_site": "00b4db6c",
      "incomplete_value": true,
      "site": "00b4db6c",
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
      "00b514a4",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4db74",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4db7c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b514a4",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b514b0",
      "PARAM",
      [
        "storage",
        "002b228c",
        null,
        "string"
      ]
    ],
    [
      "00b514b8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4db6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db58.md#insn-00b4db6c) · [`00b4db7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db58.md#insn-00b4db7c) · [`00b4db84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db58.md#insn-00b4db84)
- 新版 [`00b514a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51494.md#insn-00b514a8)

~~~diff
- 00b4db6c ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4db6c ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b514a8 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b514a8 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4db6c bytes e80000b5
+ 00b514a8 bytes e80000b5
- 00b4db7c ["INT_ADD", "register:40f0:8", ["const:b4db7c:8", "const:4:8"]]
- 00b4db7c ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4db7c bytes b1390494
- 00b4db84 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
- 00b4db84 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4db84 bytes 60be07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0e5ccf5dee39088a250a9fec62473cf6"></a>

### [`00b4db98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md) → [`00b514d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b514d4.md) _ZN8firebase4util3map10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51504",
      "incomplete_value": true,
      "site": "00b51504",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dbc8",
      "incomplete_value": true,
      "site": "00b4dbc8",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b514e8",
      "incomplete_value": true,
      "site": "00b514e8",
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
      "definition_site": "00b4dbac",
      "incomplete_value": true,
      "site": "00b4dbac",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b514f4",
      "incomplete_value": false,
      "site": "00b514fc",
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
            "const:28c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dbb8",
      "incomplete_value": false,
      "site": "00b4dbc0",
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
            "const:5ca:8"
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
      "00b514e4",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b514f4",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b51504",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b514e4",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b514f4",
      "PARAM",
      [
        "storage",
        "002b228c",
        null,
        "string"
      ]
    ],
    [
      "00b51504",
      "WRITE",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md#insn-00b4dbc0) · [`00b4dbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md#insn-00b4dbc8) · [`00b4dba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4db98.md#insn-00b4dba4)
- 新版 [`00b514fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b514d4.md#insn-00b514fc) · [`00b51504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b514d4.md#insn-00b51504) · [`00b514e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b514d4.md#insn-00b514e0)

~~~diff
- 00b4dbc0 ["INT_ADD", "register:40f0:8", ["const:b4dbc0:8", "const:4:8"]]
- 00b4dbc0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b514fc ["INT_ADD", "register:40f0:8", ["const:b514fc:8", "const:4:8"]]
+ 00b514fc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4dbc0 bytes a0390494
+ 00b514fc bytes 99390494
- 00b4dbc8 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
- 00b4dbc8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51504 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00b51504 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dbc8 bytes 60be07f9
+ 00b51504 bytes 60f606f9
- 00b4dba4 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b514e0 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4dba4 bytes d32e00b0
+ 00b514e0 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d4d0d77a45bb3be25161683e7680883"></a>

### [`00b4dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md) → [`00b51518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51518.md) _ZN8firebase4util3map10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51548",
      "incomplete_value": true,
      "site": "00b51548",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dc0c",
      "incomplete_value": true,
      "site": "00b4dc0c",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5152c",
      "incomplete_value": true,
      "site": "00b5152c",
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
      "definition_site": "00b4dbf0",
      "incomplete_value": true,
      "site": "00b4dbf0",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b51534",
      "incomplete_value": false,
      "site": "00b51540",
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
            "const:28c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dbf8",
      "incomplete_value": false,
      "site": "00b4dc04",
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
            "const:5ca:8"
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
      "00b51528",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51534",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b51548",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51528",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51534",
      "PARAM",
      [
        "storage",
        "002b228c",
        null,
        "string"
      ]
    ],
    [
      "00b51548",
      "WRITE",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md#insn-00b4dc04) · [`00b4dc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md#insn-00b4dc0c) · [`00b4dbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dbdc.md#insn-00b4dbe8)
- 新版 [`00b51540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51518.md#insn-00b51540) · [`00b51548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51518.md#insn-00b51548) · [`00b51524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51518.md#insn-00b51524)

~~~diff
- 00b4dc04 ["INT_ADD", "register:40f0:8", ["const:b4dc04:8", "const:4:8"]]
- 00b4dc04 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51540 ["INT_ADD", "register:40f0:8", ["const:b51540:8", "const:4:8"]]
+ 00b51540 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4dc04 bytes 8f390494
+ 00b51540 bytes 88390494
- 00b4dc0c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:f78:8"]]
- 00b4dc0c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51548 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:de8:8"]]
+ 00b51548 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dc0c bytes 60be07f9
+ 00b51548 bytes 60f606f9
- 00b4dbe8 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51524 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4dbe8 bytes d32e00b0
+ 00b51524 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-066facf2e89e087ccf18c4f784985453"></a>

### [`00b4dc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md) → [`00b51568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51568.md) _ZN8firebase4util3map15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b515f0",
      "incomplete_value": true,
      "site": "00b515f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:df0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dcb4",
      "incomplete_value": true,
      "site": "00b4dcb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:f80:8"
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
      "definition_site": "00b5159c",
      "incomplete_value": true,
      "site": "00b515a8",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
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
      "definition_site": "00b4dc60",
      "incomplete_value": true,
      "site": "00b4dc6c",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:f78:8"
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
      "00b5157c",
      "READ",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ],
    [
      "00b5159c",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b515f0",
      "WRITE",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b5157c",
      "READ",
      [
        "storage",
        "01155df0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b5159c",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b515f0",
      "WRITE",
      [
        "storage",
        "01155df0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dc6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md#insn-00b4dc6c) · [`00b4dcb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md#insn-00b4dcb4) · [`00b4dc3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dc2c.md#insn-00b4dc3c)
- 新版 [`00b515a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51568.md#insn-00b515a8) · [`00b515f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51568.md#insn-00b515f0) · [`00b51578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51568.md#insn-00b51578)

~~~diff
- 00b4dc6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4dc6c ["INT_ADD", "register:40f0:8", ["const:b4dc6c:8", "const:4:8"]]
- 00b4dc6c ["CALLIND", null, ["register:0:8"]]
+ 00b515a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b515a8 ["INT_ADD", "register:40f0:8", ["const:b515a8:8", "const:4:8"]]
+ 00b515a8 ["CALLIND", null, ["register:0:8"]]
- 00b4dc6c bytes 00013fd6
+ 00b515a8 bytes 00013fd6
- 00b4dcb4 ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4dcb4 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:f80:8"]]
- 00b4dcb4 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b515f0 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b515f0 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:df0:8"]]
+ 00b515f0 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4dcb4 bytes a0023e39
+ 00b515f0 bytes a0c23739
- 00b4dc3c ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b51578 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4dc3c bytes d52e00b0
+ 00b51578 bytes 35300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8025bc28ef777f8e03be97132bdfe29b"></a>

### [`00b4dcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md) → [`00b51604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51604.md) _ZN8firebase4util3map12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51640",
      "incomplete_value": true,
      "site": "00b51640",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:df0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dd04",
      "incomplete_value": true,
      "site": "00b4dd04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:f80:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51690",
      "incomplete_value": true,
      "site": "00b51690",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dd54",
      "incomplete_value": true,
      "site": "00b4dd54",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b5161c",
      "incomplete_value": true,
      "site": "00b5161c",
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
      "definition_site": "00b4dce0",
      "incomplete_value": true,
      "site": "00b4dce0",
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
      "00b51618",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51624",
      "READ",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51640",
      "WRITE",
      [
        "storage",
        "01126f80",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b51618",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51624",
      "READ",
      [
        "storage",
        "01155df0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51640",
      "WRITE",
      [
        "storage",
        "01155df0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md#insn-00b4dd04) · [`00b4dd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md#insn-00b4dd50) · [`00b4dd54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dcc8.md#insn-00b4dd54)
- 新版 [`00b51640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51604.md#insn-00b51640) · [`00b5168c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51604.md#insn-00b5168c) · [`00b51690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51604.md#insn-00b51690)

~~~diff
- 00b4dd04 ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4dd04 ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4dd04 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:f80:8"]]
- 00b4dd04 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b51640 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b51640 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b51640 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:df0:8"]]
+ 00b51640 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4dd04 bytes bf023e39
+ 00b51640 bytes bfc23739
- 00b4dd50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4dd50 ["INT_ADD", "register:40f0:8", ["const:b4dd50:8", "const:4:8"]]
- 00b4dd50 ["CALLIND", null, ["register:0:8"]]
+ 00b5168c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5168c ["INT_ADD", "register:40f0:8", ["const:b5168c:8", "const:4:8"]]
+ 00b5168c ["CALLIND", null, ["register:0:8"]]
- 00b4dd50 bytes 00013fd6
+ 00b5168c bytes 00013fd6
- 00b4dd54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
- 00b4dd54 ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4dd54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b51690 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
+ 00b51690 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b51690 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4dd54 bytes 9fbe07f9
+ 00b51690 bytes 9ff606f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b4b797eec0d97293d7197e558965e57"></a>

### [`00b4dd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md) → [`00b516a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b516a4.md) _ZN8firebase4util3map14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b516e4",
      "incomplete_value": true,
      "site": "00b516e4",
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
            "const:de8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dda8",
      "incomplete_value": true,
      "site": "00b4dda8",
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
            "const:f78:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b516c0",
      "incomplete_value": true,
      "site": "00b516c0",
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
      "definition_site": "00b4dd84",
      "incomplete_value": true,
      "site": "00b4dd84",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b516c8",
      "incomplete_value": false,
      "site": "00b516dc",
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
            "const:28c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dd8c",
      "incomplete_value": false,
      "site": "00b4dda0",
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
            "const:5ca:8"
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
      "00b516b8",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "00b516c8",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ],
    [
      "00b516e4",
      "WRITE",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b516b8",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b516c8",
      "PARAM",
      [
        "storage",
        "002b228c",
        null,
        "string"
      ]
    ],
    [
      "00b516e4",
      "WRITE",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md#insn-00b4dda0) · [`00b4dda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md#insn-00b4dda8) · [`00b4dd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dd68.md#insn-00b4dd74)
- 新版 [`00b516dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b516a4.md#insn-00b516dc) · [`00b516e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b516a4.md#insn-00b516e4) · [`00b516b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b516a4.md#insn-00b516b0)

~~~diff
- 00b4dda0 ["INT_ADD", "register:40f0:8", ["const:b4dda0:8", "const:4:8"]]
- 00b4dda0 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b516dc ["INT_ADD", "register:40f0:8", ["const:b516dc:8", "const:4:8"]]
+ 00b516dc ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4dda0 bytes 28390494
+ 00b516dc bytes 21390494
- 00b4dda8 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
- 00b4dda8 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b516e4 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:de8:8"]]
+ 00b516e4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dda8 bytes 80be07f9
+ 00b516e4 bytes 80f606f9
- 00b4dd74 ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b516b0 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4dd74 bytes d42e00b0
+ 00b516b0 bytes 34300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40f6876468436dee94a5f083d9cc72a6"></a>

### [`00b4ddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md) → [`00b51714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51714.md) _ZN8firebase4util3map11GetMethodIdENS1_6MethodE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5c2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2b0.md) · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 1件 [`00c5fbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fbd0.md) · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b51730",
      "incomplete_value": false,
      "site": "00b51734",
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
            "const:37:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4ddf4",
      "incomplete_value": false,
      "site": "00b4ddf8",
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
            "const:3d8:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b51740",
      "incomplete_value": true,
      "site": "00b5174c",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4de04",
      "incomplete_value": true,
      "site": "00b4de10",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b51730",
      "PARAM",
      [
        "storage",
        "002a83d8",
        null,
        "string"
      ]
    ],
    [
      "00b51740",
      "DATA",
      [
        "storage",
        "01126f88",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51730",
      "PARAM",
      [
        "storage",
        "002a9037",
        null,
        "string"
      ]
    ],
    [
      "00b51740",
      "DATA",
      [
        "storage",
        "01155df8",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4ddf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md#insn-00b4ddf8) · [`00b4ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md#insn-00b4ddf0) · [`00b4ddf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4ddd8.md#insn-00b4ddf4)
- 新版 [`00b51734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51714.md#insn-00b51734) · [`00b5172c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51714.md#insn-00b5172c) · [`00b51730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51714.md#insn-00b51730)

~~~diff
- 00b4ddf8 ["INT_ADD", "register:40f0:8", ["const:b4ddf8:8", "const:4:8"]]
- 00b4ddf8 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b51734 ["INT_ADD", "register:40f0:8", ["const:b51734:8", "const:4:8"]]
+ 00b51734 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4ddf8 bytes 4e390494
+ 00b51734 bytes 47390494
- 00b4ddf0 ["COPY", "register:4000:8", ["const:2a8000:8"]]
+ 00b5172c ["COPY", "register:4000:8", ["const:2a9000:8"]]
- 00b4ddf0 bytes c0bafff0
+ 00b5172c bytes c0baff90
- 00b4ddf4 ["COPY", "tmp:0:8", ["const:3d8:8"]]
- 00b4ddf4 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ddf4 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4ddf4 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b51730 ["COPY", "tmp:0:8", ["const:37:8"]]
+ 00b51730 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51730 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b51730 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4ddf4 bytes 00600f91
+ 00b51730 bytes 00dc0091
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab38b3533780b1cbfc492492322bbd10"></a>

### [`00b4de14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de14.md) → [`00b51750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51750.md) _ZN8firebase4util3map13CacheFieldIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c220.md) [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb40.md) [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 67.86% / 新版 67.86%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4de54"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b51790"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4de30"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00b4de28",
      "READ",
      [
        "storage",
        "01126f78",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4de30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b51794"
      ]
    ],
    [
      "unmatched:00b4de38",
      "PARAM",
      [
        "storage",
        "002b15ca",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00b51764",
      "READ",
      [
        "storage",
        "01155de8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5176c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00b51794"
      ]
    ],
    [
      "00b51774",
      "PARAM",
      [
        "storage",
        "002b228c",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4de30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de14.md#insn-00b4de30) · [`00b4de4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de14.md#insn-00b4de4c) · [`00b4de54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de14.md#insn-00b4de54)
- 新版 [`00b51788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51750.md#insn-00b51788)

~~~diff
- 00b4de30 ["INT_NOTEQUAL", "tmp:0:1", ["register:4008:8", "const:0:8"]]
- 00b4de30 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00b4de30 bytes 410100b5
- 00b4de4c ["INT_ADD", "register:40f0:8", ["const:b4de4c:8", "const:4:8"]]
- 00b4de4c ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51788 ["INT_ADD", "register:40f0:8", ["const:b51788:8", "const:4:8"]]
+ 00b51788 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4de4c bytes fd380494
+ 00b51788 bytes f6380494
- 00b4de54 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:f78:8"]]
- 00b4de54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4de54 bytes 80be07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74068078f2a7bd4016e28971981e298d"></a>

### [`00b4de84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md) → [`00b517c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517c0.md) _ZN8firebase4util3map10GetFieldIdENS1_5FieldE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fc50.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 80.00% / 新版 80.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b517dc",
      "incomplete_value": false,
      "site": "00b517e0",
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
            "const:1ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dea0",
      "incomplete_value": false,
      "site": "00b4dea4",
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
            "const:58f:8"
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00b517ec",
      "incomplete_value": true,
      "site": "00b517f8",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4deb0",
      "incomplete_value": true,
      "site": "00b4debc",
      "value": [
        "LOAD",
        "8",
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
              "INT_LEFT"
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
      "00b517dc",
      "PARAM",
      [
        "storage",
        "002a958f",
        null,
        "string"
      ]
    ],
    [
      "00b517ec",
      "DATA",
      [
        "storage",
        "01126fa0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00b517dc",
      "PARAM",
      [
        "storage",
        "002aa1ee",
        null,
        "string"
      ]
    ],
    [
      "00b517ec",
      "DATA",
      [
        "storage",
        "01155e10",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md#insn-00b4dea4) · [`00b4de9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md#insn-00b4de9c) · [`00b4dea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4de84.md#insn-00b4dea0)
- 新版 [`00b517e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517c0.md#insn-00b517e0) · [`00b517d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517c0.md#insn-00b517d8) · [`00b517dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517c0.md#insn-00b517dc)

~~~diff
- 00b4dea4 ["INT_ADD", "register:40f0:8", ["const:b4dea4:8", "const:4:8"]]
- 00b4dea4 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00b517e0 ["INT_ADD", "register:40f0:8", ["const:b517e0:8", "const:4:8"]]
+ 00b517e0 ["CALL", null, ["callee:00c5fc50:8"]]
- 00b4dea4 bytes 23390494
+ 00b517e0 bytes 1c390494
- 00b4de9c ["COPY", "register:4000:8", ["const:2a9000:8"]]
+ 00b517d8 ["COPY", "register:4000:8", ["const:2aa000:8"]]
- 00b4de9c bytes e0baff90
+ 00b517d8 bytes c0baffb0
- 00b4dea0 ["COPY", "tmp:0:8", ["const:58f:8"]]
- 00b4dea0 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 00b4dea0 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 00b4dea0 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 00b517dc ["COPY", "tmp:0:8", ["const:1ee:8"]]
+ 00b517dc ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 00b517dc ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 00b517dc ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 00b4dea0 bytes 003c1691
+ 00b517dc bytes 00b80791
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e03a82a4a0420f28b8787cc112b013e8"></a>

### [`00b4dec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md) → [`00b517fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517fc.md) _ZN8firebase4util22parcel_file_descriptor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloca

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51828",
      "incomplete_value": true,
      "site": "00b51828",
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
            "const:e18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4deec",
      "incomplete_value": true,
      "site": "00b4deec",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51810",
      "incomplete_value": true,
      "site": "00b51810",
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
      "definition_site": "00b4ded4",
      "incomplete_value": true,
      "site": "00b4ded4",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b5181c",
      "incomplete_value": false,
      "site": "00b51820",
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
            "const:7ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dee0",
      "incomplete_value": false,
      "site": "00b4dee4",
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
            "const:b22:8"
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
      "00b5180c",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5181c",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b51828",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b5180c",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5181c",
      "PARAM",
      [
        "storage",
        "002a47ed",
        null,
        "string"
      ]
    ],
    [
      "00b51828",
      "WRITE",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md#insn-00b4dee4) · [`00b4deec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md#insn-00b4deec) · [`00b4decc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dec0.md#insn-00b4decc)
- 新版 [`00b51820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517fc.md#insn-00b51820) · [`00b51828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517fc.md#insn-00b51828) · [`00b51808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b517fc.md#insn-00b51808)

~~~diff
- 00b4dee4 ["INT_ADD", "register:40f0:8", ["const:b4dee4:8", "const:4:8"]]
- 00b4dee4 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51820 ["INT_ADD", "register:40f0:8", ["const:b51820:8", "const:4:8"]]
+ 00b51820 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4dee4 bytes d7380494
+ 00b51820 bytes d0380494
- 00b4deec ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00b4deec ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51828 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e18:8"]]
+ 00b51828 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4deec bytes 60d607f9
+ 00b51828 bytes 600e07f9
- 00b4decc ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b51808 ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4decc bytes d32e00b0
+ 00b51808 bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7852c0543e5c52ab6a6006268f15047b"></a>

### [`00b4df00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df00.md) → [`00b5183c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5183c.md) _ZN8firebase4util22parcel_file_descriptor19CacheClassFromFilesEP7_JNIEnvP8_jobjectPKNSt6__ndk16vectorINS_8internal12EmbeddedFileENS6_9alloca

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 68.75% / 新版 68.75%

CFGの説明率　旧版 25.00% / 新版 33.33%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4df2c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b51868"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51850",
      "incomplete_value": true,
      "site": "00b51850",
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
      "definition_site": "00b4df14",
      "incomplete_value": true,
      "site": "00b4df14",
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
      "00b5184c",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4df1c",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4df24",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b5184c",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51858",
      "PARAM",
      [
        "storage",
        "002a47ed",
        null,
        "string"
      ]
    ],
    [
      "00b51860",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4df14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df00.md#insn-00b4df14) · [`00b4df24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df00.md#insn-00b4df24) · [`00b4df2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df00.md#insn-00b4df2c)
- 新版 [`00b51850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5183c.md#insn-00b51850)

~~~diff
- 00b4df14 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4df14 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b51850 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b51850 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4df14 bytes e80000b5
+ 00b51850 bytes e80000b5
- 00b4df24 ["INT_ADD", "register:40f0:8", ["const:b4df24:8", "const:4:8"]]
- 00b4df24 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4df24 bytes c7380494
- 00b4df2c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00b4df2c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4df2c bytes 60d607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56256da7b325242a94678987f958f29d"></a>

### [`00b4df40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df40.md) → [`00b5187c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5187c.md) _ZN8firebase4util22parcel_file_descriptor10CacheClassEP7_JNIEnvP8_jobjectNS0_16ClassRequirementE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_condition_or_target, branch_value, call, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 70.59% / 新版 70.59%

CFGの説明率　旧版 0.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00b4df70"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00b518ac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51890",
      "incomplete_value": true,
      "site": "00b51890",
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
      "definition_site": "00b4df54",
      "incomplete_value": true,
      "site": "00b4df54",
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
      "00b5188c",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00b4df60",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "unmatched:00b4df68",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ],
  "added": [
    [
      "00b5188c",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b5189c",
      "PARAM",
      [
        "storage",
        "002a47ed",
        null,
        "string"
      ]
    ],
    [
      "00b518a4",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c5fb60"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4df54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df40.md#insn-00b4df54) · [`00b4df68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df40.md#insn-00b4df68) · [`00b4df70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df40.md#insn-00b4df70)
- 新版 [`00b51890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b5187c.md#insn-00b51890)

~~~diff
- 00b4df54 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
- 00b4df54 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
+ 00b51890 ["INT_NOTEQUAL", "tmp:0:1", ["register:4040:8", "const:0:8"]]
+ 00b51890 ["CBRANCH", null, ["local:b2:8", "tmp:0:1"]]
- 00b4df54 bytes 080100b5
+ 00b51890 bytes 080100b5
- 00b4df68 ["INT_ADD", "register:40f0:8", ["const:b4df68:8", "const:4:8"]]
- 00b4df68 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4df68 bytes b6380494
- 00b4df70 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00b4df70 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4df70 bytes 60d607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-713d665ab57c321e332f8f19e77707df"></a>

### [`00b4df84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md) → [`00b518c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b518c0.md) _ZN8firebase4util22parcel_file_descriptor10CacheClassEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 88.24% / 新版 88.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b518f0",
      "incomplete_value": true,
      "site": "00b518f0",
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
            "const:e18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dfb4",
      "incomplete_value": true,
      "site": "00b4dfb4",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "ordinal": 3,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b518d4",
      "incomplete_value": true,
      "site": "00b518d4",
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
      "definition_site": "00b4df98",
      "incomplete_value": true,
      "site": "00b4df98",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b518dc",
      "incomplete_value": false,
      "site": "00b518e8",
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
            "const:7ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4dfa0",
      "incomplete_value": false,
      "site": "00b4dfac",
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
            "const:b22:8"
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
      "00b518d0",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b518dc",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b518f0",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b518d0",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b518dc",
      "PARAM",
      [
        "storage",
        "002a47ed",
        null,
        "string"
      ]
    ],
    [
      "00b518f0",
      "WRITE",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4dfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md#insn-00b4dfac) · [`00b4dfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md#insn-00b4dfb4) · [`00b4df90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4df84.md#insn-00b4df90)
- 新版 [`00b518e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b518c0.md#insn-00b518e8) · [`00b518f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b518c0.md#insn-00b518f0) · [`00b518cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b518c0.md#insn-00b518cc)

~~~diff
- 00b4dfac ["INT_ADD", "register:40f0:8", ["const:b4dfac:8", "const:4:8"]]
- 00b4dfac ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b518e8 ["INT_ADD", "register:40f0:8", ["const:b518e8:8", "const:4:8"]]
+ 00b518e8 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4dfac bytes a5380494
+ 00b518e8 bytes 9e380494
- 00b4dfb4 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fa8:8"]]
- 00b4dfb4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b518f0 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e18:8"]]
+ 00b518f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4dfb4 bytes 60d607f9
+ 00b518f0 bytes 600e07f9
- 00b4df90 ["COPY", "register:4098:8", ["const:1126000:8"]]
+ 00b518cc ["COPY", "register:4098:8", ["const:1155000:8"]]
- 00b4df90 bytes d32e00b0
+ 00b518cc bytes 33300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7161e3c0ea9551d251d09e52015d9864"></a>

### [`00b4dfd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md) → [`00b51910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51910.md) _ZN8firebase4util22parcel_file_descriptor15RegisterNativesEP7_JNIEnvPK15JNINativeMethodm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 94.87% / 新版 94.87%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51998",
      "incomplete_value": true,
      "site": "00b51998",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e05c",
      "incomplete_value": true,
      "site": "00b4e05c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:fb0:8"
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
      "definition_site": "00b51944",
      "incomplete_value": true,
      "site": "00b51950",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1155000:8"
              ],
              [
                "leaf",
                "const:e18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e008",
      "incomplete_value": true,
      "site": "00b4e014",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:1126000:8"
              ],
              [
                "leaf",
                "const:fa8:8"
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
      "00b51924",
      "READ",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51944",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51998",
      "WRITE",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b51924",
      "READ",
      [
        "storage",
        "01155e20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b51944",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51998",
      "WRITE",
      [
        "storage",
        "01155e20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md#insn-00b4e014) · [`00b4e05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md#insn-00b4e05c) · [`00b4dfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4d/00b4dfd4.md#insn-00b4dfe4)
- 新版 [`00b51950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51910.md#insn-00b51950) · [`00b51998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51910.md#insn-00b51998) · [`00b51920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51910.md#insn-00b51920)

~~~diff
- 00b4e014 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e014 ["INT_ADD", "register:40f0:8", ["const:b4e014:8", "const:4:8"]]
- 00b4e014 ["CALLIND", null, ["register:0:8"]]
+ 00b51950 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b51950 ["INT_ADD", "register:40f0:8", ["const:b51950:8", "const:4:8"]]
+ 00b51950 ["CALLIND", null, ["register:0:8"]]
- 00b4e014 bytes 00013fd6
+ 00b51950 bytes 00013fd6
- 00b4e05c ["COPY", "tmp:0:4", ["register:4000:4"]]
- 00b4e05c ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:fb0:8"]]
- 00b4e05c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
+ 00b51998 ["COPY", "tmp:0:4", ["register:4000:4"]]
+ 00b51998 ["INT_ADD", "tmp:1:8", ["register:40a8:8", "const:e20:8"]]
+ 00b51998 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:1"]]
- 00b4e05c bytes a0c23e39
+ 00b51998 bytes a0823839
- 00b4dfe4 ["COPY", "register:40a8:8", ["const:1126000:8"]]
+ 00b51920 ["COPY", "register:40a8:8", ["const:1155000:8"]]
- 00b4dfe4 bytes d52e00b0
+ 00b51920 bytes 35300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-082058d79b768552657b7e146019d11b"></a>

### [`00b4e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md) → [`00b519ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b519ac.md) _ZN8firebase4util22parcel_file_descriptor12ReleaseClassEP7_JNIEnv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_destination

命令の説明率　旧版 92.50% / 新版 92.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_destination` 2件

アドレスに依存する影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b519e8",
      "incomplete_value": true,
      "site": "00b519e8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:e20:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e0ac",
      "incomplete_value": true,
      "site": "00b4e0ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40a8:8"
          ],
          [
            "leaf",
            "const:fb0:8"
          ]
        ]
      ]
    },
    "ordinal": 5,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51a38",
      "incomplete_value": true,
      "site": "00b51a38",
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
            "const:e18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e0fc",
      "incomplete_value": true,
      "site": "00b4e0fc",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b519c4",
      "incomplete_value": true,
      "site": "00b519c4",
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
      "definition_site": "00b4e088",
      "incomplete_value": true,
      "site": "00b4e088",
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
      "00b519c0",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b519cc",
      "READ",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ],
    [
      "00b519e8",
      "WRITE",
      [
        "storage",
        "01126fb0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00b519c0",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b519cc",
      "READ",
      [
        "storage",
        "01155e20",
        null,
        "undefined1"
      ]
    ],
    [
      "00b519e8",
      "WRITE",
      [
        "storage",
        "01155e20",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e0ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md#insn-00b4e0ac) · [`00b4e0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md#insn-00b4e0f8) · [`00b4e0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e070.md#insn-00b4e0fc)
- 新版 [`00b519e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b519ac.md#insn-00b519e8) · [`00b51a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b519ac.md#insn-00b51a34) · [`00b51a38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b519ac.md#insn-00b51a38)

~~~diff
- 00b4e0ac ["COPY", "tmp:0:4", ["const:0:4"]]
- 00b4e0ac ["COPY", "tmp:1:4", ["tmp:0:4"]]
- 00b4e0ac ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:fb0:8"]]
- 00b4e0ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
+ 00b519e8 ["COPY", "tmp:0:4", ["const:0:4"]]
+ 00b519e8 ["COPY", "tmp:1:4", ["tmp:0:4"]]
+ 00b519e8 ["INT_ADD", "tmp:2:8", ["register:40a8:8", "const:e20:8"]]
+ 00b519e8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:1:1"]]
- 00b4e0ac bytes bfc23e39
+ 00b519e8 bytes bf823839
- 00b4e0f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b4e0f8 ["INT_ADD", "register:40f0:8", ["const:b4e0f8:8", "const:4:8"]]
- 00b4e0f8 ["CALLIND", null, ["register:0:8"]]
+ 00b51a34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b51a34 ["INT_ADD", "register:40f0:8", ["const:b51a34:8", "const:4:8"]]
+ 00b51a34 ["CALLIND", null, ["register:0:8"]]
- 00b4e0f8 bytes 00013fd6
+ 00b51a34 bytes 00013fd6
- 00b4e0fc ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
- 00b4e0fc ["COPY", "tmp:1:8", ["const:0:8"]]
- 00b4e0fc ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
+ 00b51a38 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e18:8"]]
+ 00b51a38 ["COPY", "tmp:1:8", ["const:0:8"]]
+ 00b51a38 ["STORE", null, ["const:1b1:8", "tmp:0:8", "tmp:1:8"]]
- 00b4e0fc bytes 9fd607f9
+ 00b51a38 bytes 9f0e07f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec82c67e8d3be9aef3357e439210ae51"></a>

### [`00b4e110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md) → [`00b51a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51a4c.md) _ZN8firebase4util22parcel_file_descriptor14CacheMethodIdsEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c240.md) [`00c5c260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5fb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb60.md) [`00c5fb80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fb80.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00b51a8c",
      "incomplete_value": true,
      "site": "00b51a8c",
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
            "const:e18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e150",
      "incomplete_value": true,
      "site": "00b4e150",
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
            "const:fa8:8"
          ]
        ]
      ]
    },
    "ordinal": 4,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00b51a68",
      "incomplete_value": true,
      "site": "00b51a68",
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
      "definition_site": "00b4e12c",
      "incomplete_value": true,
      "site": "00b4e12c",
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
    "ordinal": 0,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00b51a70",
      "incomplete_value": false,
      "site": "00b51a84",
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
            "const:7ed:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00b4e134",
      "incomplete_value": false,
      "site": "00b4e148",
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
            "const:b22:8"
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
      "00b51a60",
      "READ",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51a70",
      "PARAM",
      [
        "storage",
        "002a3b22",
        null,
        "string"
      ]
    ],
    [
      "00b51a8c",
      "WRITE",
      [
        "storage",
        "01126fa8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00b51a60",
      "READ",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ],
    [
      "00b51a70",
      "PARAM",
      [
        "storage",
        "002a47ed",
        null,
        "string"
      ]
    ],
    [
      "00b51a8c",
      "WRITE",
      [
        "storage",
        "01155e18",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00b4e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md#insn-00b4e148) · [`00b4e150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md#insn-00b4e150) · [`00b4e11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b4e/00b4e110.md#insn-00b4e11c)
- 新版 [`00b51a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51a4c.md#insn-00b51a84) · [`00b51a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51a4c.md#insn-00b51a8c) · [`00b51a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b51/00b51a4c.md#insn-00b51a58)

~~~diff
- 00b4e148 ["INT_ADD", "register:40f0:8", ["const:b4e148:8", "const:4:8"]]
- 00b4e148 ["CALL", null, ["callee:00c5fb60:8"]]
+ 00b51a84 ["INT_ADD", "register:40f0:8", ["const:b51a84:8", "const:4:8"]]
+ 00b51a84 ["CALL", null, ["callee:00c5fb60:8"]]
- 00b4e148 bytes 3e380494
+ 00b51a84 bytes 37380494
- 00b4e150 ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:fa8:8"]]
- 00b4e150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00b51a8c ["INT_ADD", "tmp:0:8", ["register:40a0:8", "const:e18:8"]]
+ 00b51a8c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00b4e150 bytes 80d607f9
+ 00b51a8c bytes 800e07f9
- 00b4e11c ["COPY", "register:40a0:8", ["const:1126000:8"]]
+ 00b51a58 ["COPY", "register:40a0:8", ["const:1155000:8"]]
- 00b4e11c bytes d42e0090
+ 00b51a58 bytes 34300090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

